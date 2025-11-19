"""
Flask API Server for Food Detection
Provides REST API endpoints for React frontend integration
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from pathlib import Path
from camera_capture import CameraCapture
from food_detector import FoodDetector
from werkzeug.utils import secure_filename
import base64
import cv2
import numpy as np

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
MAX_FILE_SIZE = 16 * 1024 * 1024  # 16MB

# Create necessary directories
Path(UPLOAD_FOLDER).mkdir(exist_ok=True)
Path('captured_images').mkdir(exist_ok=True)

# Initialize components
camera = CameraCapture()
detector = FoodDetector()

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE


def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'Food Detection API',
        'version': '1.0.0'
    })


@app.route('/api/camera/capture', methods=['POST'])
def capture_image():
    """Capture image from camera"""
    try:
        if not camera.camera or not camera.camera.isOpened():
            if not camera.initialize_camera():
                return jsonify({
                    'success': False,
                    'error': 'Failed to initialize camera'
                }), 500
        
        saved_path = camera.capture_and_save()
        
        if saved_path:
            return jsonify({
                'success': True,
                'image_path': saved_path,
                'message': 'Image captured successfully'
            })
        else:
            return jsonify({
                'success': False,
                'error': 'Failed to capture image'
            }), 500
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/camera/preview', methods=['GET'])
def get_preview():
    """Get camera preview - simple and reliable"""
    try:
        # Initialize camera if needed
        if not camera.camera or not camera.camera.isOpened():
            print("Initializing camera for preview...")
            if not camera.initialize_camera():
                return jsonify({
                    'success': False,
                    'error': 'Camera not available. Please check camera connection.'
                }), 500
        
        # Capture frame
        frame = camera.capture_frame()
        
        if frame is not None:
            # Resize for web display
            height, width = frame.shape[:2]
            if width > 640:
                scale = 640 / width
                new_width = 640
                new_height = int(height * scale)
                frame = cv2.resize(frame, (new_width, new_height))
            
            # Encode as JPEG
            success, buffer = cv2.imencode('.jpg', frame, [cv2.IMWRITE_JPEG_QUALITY, 80])
            
            if success:
                img_base64 = base64.b64encode(buffer).decode('utf-8')
                
                return jsonify({
                    'success': True,
                    'image': f'data:image/jpeg;base64,{img_base64}'
                })
        
        return jsonify({
            'success': False,
            'error': 'No frame captured from camera'
        }), 500
            
    except Exception as e:
        print(f"Preview error: {str(e)}")
        return jsonify({
            'success': False,
            'error': f'Camera preview failed: {str(e)}'
        }), 500


@app.route('/api/detect/upload', methods=['POST'])
def detect_uploaded_image():
    """Detect food in uploaded image"""
    try:
        if 'image' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No image file provided'
            }), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No file selected'
            }), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            
            # Perform detection
            result = detector.detect_food(filepath)
            
            return jsonify(result)
        else:
            return jsonify({
                'success': False,
                'error': 'Invalid file type'
            }), 400
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/detect/path', methods=['POST'])
def detect_image_path():
    """Detect food in image by file path"""
    try:
        data = request.get_json()
        
        if 'image_path' not in data:
            return jsonify({
                'success': False,
                'error': 'No image_path provided'
            }), 400
        
        image_path = data['image_path']
        
        if not Path(image_path).exists():
            return jsonify({
                'success': False,
                'error': 'Image file not found'
            }), 404
        
        # Perform detection
        result = detector.detect_food(image_path)
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/detect/capture', methods=['POST'])
def capture_and_detect():
    """Capture image from camera and detect fruits"""
    try:
        # Ensure camera is properly initialized
        if not camera.camera or not camera.camera.isOpened():
            if not camera.initialize_camera():
                return jsonify({
                    'success': False,
                    'error': 'Camera not available. Please check camera connection.'
                }), 500
        
        # Capture high-quality image for detection
        frame = camera.capture_frame()
        if frame is None:
            return jsonify({
                'success': False,
                'error': 'Failed to capture image from camera'
            }), 500
        
        # Save captured image
        saved_path = camera.save_image(frame)
        if not saved_path:
            return jsonify({
                'success': False,
                'error': 'Failed to save captured image'
            }), 500
        
        # Perform fruit detection
        result = detector.detect_food(saved_path)
        
        # Add capture info to result
        if result['success']:
            result['captured_image'] = saved_path
            result['image_size'] = f"{frame.shape[1]}x{frame.shape[0]}"
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Capture and detection failed: {str(e)}'
        }), 500


@app.route('/api/history', methods=['GET'])
def get_detection_history():
    """Get detection history"""
    try:
        return jsonify({
            'success': True,
            'history': detector.detection_history,
            'total_detections': len(detector.detection_history)
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/history', methods=['DELETE'])
def clear_detection_history():
    """Clear detection history"""
    try:
        detector.detection_history = []
        return jsonify({
            'success': True,
            'message': 'Detection history cleared'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


if __name__ == '__main__':
    print("Starting Food Detection API Server...")
    print("API will be available at http://localhost:5000")
    print("\nAvailable endpoints:")
    print("  GET  /api/health - Health check")
    print("  POST /api/camera/capture - Capture image from camera")
    print("  GET  /api/camera/preview - Get camera preview")
    print("  POST /api/detect/upload - Detect food in uploaded image")
    print("  POST /api/detect/path - Detect food in image by path")
    print("  POST /api/detect/capture - Capture and detect")
    print("  GET  /api/history - Get detection history")
    print("  DELETE /api/history - Clear detection history")
    
    app.run(debug=True, host='0.0.0.0', port=5000)

