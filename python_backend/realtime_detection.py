"""
Real-time Food Detection System
Combines camera capture with AI detection for real-time food waste monitoring
"""

import cv2
import time
from camera_capture import CameraCapture
from food_detector import FoodDetector
import json
from pathlib import Path


class RealtimeFoodDetection:
    def __init__(self, save_images=True, detection_interval=2.0):
        """
        Initialize real-time detection system
        
        Args:
            save_images: Whether to save detected images
            detection_interval: Time between detections in seconds
        """
        self.camera = CameraCapture()
        self.detector = FoodDetector()
        self.save_images = save_images
        self.detection_interval = detection_interval
        self.running = False
        self.detection_count = 0
        
    def start_detection(self, display_preview=True):
        """
        Start real-time detection loop
        
        Args:
            display_preview: Whether to display camera preview window
        """
        if not self.camera.initialize_camera():
            print("Failed to initialize camera")
            return
        
        self.running = True
        last_detection_time = 0
        
        print("Starting real-time food detection...")
        print("Press 'q' to quit, 's' to save current frame, 'd' to detect now")
        
        try:
            while self.running:
                frame = self.camera.capture_frame()
                
                if frame is None:
                    continue
                
                current_time = time.time()
                
                # Display preview
                if display_preview:
                    display_frame = cv2.resize(frame, (800, 600))
                    cv2.imshow('Food Detection - Real-time', display_frame)
                
                # Perform detection at intervals
                if current_time - last_detection_time >= self.detection_interval:
                    print(f"\n[{time.strftime('%H:%M:%S')}] Performing detection...")
                    result = self.detector.detect_realtime(frame)
                    
                    if result['success']:
                        self.detection_count += 1
                        summary = result['summary']
                        
                        print(f"Detection #{self.detection_count}:")
                        print(f"  - Total items: {summary['total_items']}")
                        print(f"  - Vegetables: {summary['has_vegetables']}")
                        print(f"  - Fruits: {summary['has_fruits']}")
                        print(f"  - Breads: {summary['has_breads']}")
                        
                        # Save image if detections found
                        if self.save_images and summary['total_items'] > 0:
                            filename = f"detected_food_{self.detection_count}_{int(current_time)}.jpg"
                            self.camera.save_image(frame, filename)
                    
                    last_detection_time = current_time
                
                # Handle keyboard input
                key = cv2.waitKey(1) & 0xFF
                if key == ord('q'):
                    print("\nStopping detection...")
                    self.running = False
                elif key == ord('s'):
                    filename = f"manual_capture_{int(time.time())}.jpg"
                    self.camera.save_image(frame, filename)
                    print(f"Frame saved: {filename}")
                elif key == ord('d'):
                    print("Manual detection triggered...")
                    result = self.detector.detect_realtime(frame)
                    print(json.dumps(result, indent=2))
        
        except KeyboardInterrupt:
            print("\nInterrupted by user")
        finally:
            self.stop_detection()
    
    def stop_detection(self):
        """Stop detection and cleanup resources"""
        self.running = False
        self.camera.release_camera()
        cv2.destroyAllWindows()
        
        # Save detection history
        if self.detector.detection_history:
            self.detector.save_detection_history()
            print(f"\nTotal detections: {self.detection_count}")
            print("Detection history saved")


if __name__ == "__main__":
    # Run real-time detection
    detector = RealtimeFoodDetection(save_images=True, detection_interval=3.0)
    detector.start_detection(display_preview=True)

