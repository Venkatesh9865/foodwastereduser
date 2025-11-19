"""
Example Usage Script
Demonstrates how to use the food detection system
"""

from camera_capture import CameraCapture
from food_detector import FoodDetector
from realtime_detection import RealtimeFoodDetection
import time


def example_single_capture():
    """Example: Capture a single image"""
    print("\n=== Example 1: Single Image Capture ===")
    
    camera = CameraCapture()
    
    if camera.initialize_camera():
        print("Camera initialized")
        
        # Capture and save
        saved_path = camera.capture_and_save()
        if saved_path:
            print(f"Image saved to: {saved_path}")
        
        camera.release_camera()
    else:
        print("Failed to initialize camera")


def example_detection():
    """Example: Detect food in an image"""
    print("\n=== Example 2: Food Detection ===")
    
    detector = FoodDetector()
    
    # You need to have an image file first
    image_path = "captured_images/test_image.jpg"
    
    # For this example, capture an image first
    camera = CameraCapture()
    if camera.initialize_camera():
        image_path = camera.capture_and_save("test_image.jpg")
        camera.release_camera()
    
    if image_path:
        result = detector.detect_food(image_path)
        
        if result['success']:
            print(f"Detection successful!")
            print(f"Found {result['summary']['total_items']} items")
            print(f"Categories: {result['summary']['categories_found']}")
            
            for detection in result['detections']:
                print(f"  - {detection['category']}: {detection['item']} "
                      f"(confidence: {detection['confidence']:.2f})")
        else:
            print(f"Detection failed: {result.get('error', 'Unknown error')}")


def example_realtime():
    """Example: Real-time detection (runs for 10 seconds)"""
    print("\n=== Example 3: Real-time Detection (10 seconds) ===")
    print("This will run for 10 seconds, then stop automatically")
    
    detector = RealtimeFoodDetection(save_images=True, detection_interval=2.0)
    
    # Note: This will open a camera window
    # In a real scenario, you'd call detector.start_detection()
    # For this example, we'll just show the setup
    print("Real-time detector initialized")
    print("Call detector.start_detection() to begin")
    print("Press 'q' in the camera window to quit")


def example_api_usage():
    """Example: How to use the API endpoints"""
    print("\n=== Example 4: API Usage ===")
    print("""
    To use the API, first start the server:
        python api_server.py
    
    Then use these endpoints:
    
    1. Health Check:
       GET http://localhost:5000/api/health
    
    2. Capture Image:
       POST http://localhost:5000/api/camera/capture
    
    3. Capture and Detect:
       POST http://localhost:5000/api/detect/capture
    
    4. Upload Image for Detection:
       POST http://localhost:5000/api/detect/upload
       (with form-data: image=@path/to/image.jpg)
    
    5. Get Detection History:
       GET http://localhost:5000/api/history
    
    Example using curl:
        curl -X POST http://localhost:5000/api/detect/capture
    
    Example using Python requests:
        import requests
        response = requests.post('http://localhost:5000/api/detect/capture')
        result = response.json()
        print(result)
    """)


def main():
    """Run all examples"""
    print("=" * 50)
    print("Food Detection System - Example Usage")
    print("=" * 50)
    
    # Example 1: Single capture
    example_single_capture()
    
    time.sleep(1)
    
    # Example 2: Detection
    example_detection()
    
    time.sleep(1)
    
    # Example 3: Real-time (info only)
    example_realtime()
    
    time.sleep(1)
    
    # Example 4: API usage
    example_api_usage()
    
    print("\n" + "=" * 50)
    print("Examples completed!")
    print("=" * 50)
    print("\nNext steps:")
    print("1. Run 'python realtime_detection.py' for live detection")
    print("2. Run 'python api_server.py' to start the API server")
    print("3. Integrate with React frontend using API endpoints")


if __name__ == "__main__":
    main()

