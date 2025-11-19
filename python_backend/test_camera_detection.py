#!/usr/bin/env python3
"""
Test script for camera capture and fruit detection
"""

import cv2
import time
from camera_capture import CameraCapture
from food_detector import FoodDetector
import json

def test_camera_only():
    """Test camera capture functionality"""
    print("=== Testing Camera Capture ===")
    
    camera = CameraCapture()
    
    if not camera.initialize_camera():
        print("❌ Camera initialization failed")
        return False
    
    print("✅ Camera initialized successfully")
    
    # Test frame capture
    frame = camera.capture_frame()
    if frame is not None:
        print(f"✅ Frame captured: {frame.shape}")
        
        # Save test image
        saved_path = camera.save_image(frame, "test_capture.jpg")
        if saved_path:
            print(f"✅ Image saved: {saved_path}")
        else:
            print("❌ Failed to save image")
    else:
        print("❌ Failed to capture frame")
        return False
    
    camera.release_camera()
    print("✅ Camera released")
    return True

def test_detection_only():
    """Test fruit detection on existing images"""
    print("\n=== Testing Fruit Detection ===")
    
    detector = FoodDetector()
    
    # Test with captured image
    test_image = "captured_images/test_capture.jpg"
    
    try:
        result = detector.detect_food(test_image)
        print(f"Detection result: {json.dumps(result, indent=2)}")
        
        if result['success']:
            print(f"✅ Detection successful: {result['summary']['total_items']} items found")
            for detection in result.get('detections', []):
                print(f"  - {detection['item']}: {detection['confidence']:.2f} confidence")
        else:
            print(f"❌ Detection failed: {result.get('error', 'Unknown error')}")
            
    except Exception as e:
        print(f"❌ Detection error: {str(e)}")

def test_live_detection():
    """Test live camera detection"""
    print("\n=== Testing Live Detection ===")
    
    camera = CameraCapture()
    detector = FoodDetector()
    
    if not camera.initialize_camera():
        print("❌ Camera initialization failed")
        return
    
    print("✅ Camera ready for live detection")
    print("Press 'c' to capture and detect, 'q' to quit")
    
    while True:
        frame = camera.capture_frame()
        if frame is not None:
            # Show preview
            cv2.imshow('Fruit Detection - Press C to detect, Q to quit', frame)
            
            key = cv2.waitKey(1) & 0xFF
            
            if key == ord('c'):
                print("📸 Capturing and detecting...")
                
                # Save frame
                saved_path = camera.save_image(frame, f"live_capture_{int(time.time())}.jpg")
                
                if saved_path:
                    # Detect fruits
                    result = detector.detect_food(saved_path)
                    
                    if result['success']:
                        detections = result.get('detections', [])
                        print(f"🎯 Found {len(detections)} fruits:")
                        for detection in detections:
                            print(f"  - {detection['item']}: {detection['confidence']:.2f}")
                    else:
                        print(f"❌ Detection failed: {result.get('error')}")
                else:
                    print("❌ Failed to save image")
            
            elif key == ord('q'):
                break
        else:
            print("❌ Failed to get camera frame")
            break
    
    cv2.destroyAllWindows()
    camera.release_camera()

def main():
    """Run all tests"""
    print("🍎 Fruit Detection System Test")
    print("=" * 40)
    
    # Test 1: Camera only
    camera_ok = test_camera_only()
    
    if camera_ok:
        # Test 2: Detection only
        test_detection_only()
        
        # Test 3: Live detection (optional)
        response = input("\nRun live detection test? (y/n): ").lower().strip()
        if response == 'y':
            test_live_detection()
    
    print("\n🏁 Test completed!")

if __name__ == "__main__":
    main()