#!/usr/bin/env python3
"""
Simple API Server - Image Upload Only
No camera required
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from pathlib import Path
from simple_fruit_detector import SimpleFruitDetector
from waste_storage import WasteStorage
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

Path(UPLOAD_FOLDER).mkdir(exist_ok=True)
detector = SimpleFruitDetector()
storage = WasteStorage()

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'Simple Fruit Detection API',
        'fruits': detector.target_fruits
    })

@app.route('/api/detect/upload', methods=['POST'])
def detect_uploaded_image():
    """Detect fruits in uploaded image"""
    try:
        if 'image' not in request.files:
            return jsonify({'success': False, 'error': 'No image provided'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No file selected'}), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            filepath = os.path.join(UPLOAD_FOLDER, filename)
            file.save(filepath)
            
            result = detector.detect_fruits(filepath)
            return jsonify(result)
        else:
            return jsonify({'success': False, 'error': 'Invalid file type'}), 400
            
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/waste/add', methods=['POST'])
def add_waste_entry():
    """Add new waste entry"""
    try:
        data = request.get_json()
        
        required_fields = ['name', 'type', 'quantity', 'unit', 'date', 'location']
        for field in required_fields:
            if field not in data:
                return jsonify({'success': False, 'error': f'Missing field: {field}'}), 400
        
        entry = storage.add_entry(data)
        return jsonify({'success': True, 'entry': entry})
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/waste/entries', methods=['GET'])
def get_waste_entries():
    """Get waste entries"""
    try:
        limit = request.args.get('limit', type=int)
        entries = storage.get_entries(limit)
        return jsonify({'success': True, 'entries': entries})
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/waste/stats', methods=['GET'])
def get_waste_stats():
    """Get waste statistics"""
    try:
        stats = storage.get_stats()
        return jsonify({'success': True, 'stats': stats})
        
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    print("🍎 Simple Fruit Detection API")
    print("Available at: http://localhost:5000")
    print("Supported fruits:", detector.target_fruits)
    app.run(debug=True, host='0.0.0.0', port=5000)