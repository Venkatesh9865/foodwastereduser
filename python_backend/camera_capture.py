"""
Camera Capture Module
Captures images from laptop camera for food waste detection
"""

import cv2
import os
from datetime import datetime
from pathlib import Path


class CameraCapture:
    def __init__(self, save_directory="captured_images"):
        """
        Initialize camera capture
        
        Args:
            save_directory: Directory to save captured images
        """
        self.save_directory = Path(save_directory)
        self.save_directory.mkdir(exist_ok=True)
        self.camera = None
        
    def initialize_camera(self, camera_index=0):
        """
        Simple camera initialization
        
        Args:
            camera_index: Camera device index (default: 0 for primary camera)
        
        Returns:
            bool: True if camera initialized successfully
        """
        try:
            # Release existing camera
            if self.camera is not None:
                self.camera.release()
                self.camera = None
            
            print(f"Trying to open camera {camera_index}...")
            
            # Try basic camera first
            self.camera = cv2.VideoCapture(camera_index)
            
            if not self.camera.isOpened():
                print("Basic camera failed, trying DirectShow...")
                self.camera = cv2.VideoCapture(camera_index, cv2.CAP_DSHOW)
            
            if self.camera.isOpened():
                print("Camera opened, testing capture...")
                ret, frame = self.camera.read()
                if ret and frame is not None:
                    print(f"✅ Camera working! Frame: {frame.shape}")
                    return True
                else:
                    print("❌ Camera opened but no frame")
            else:
                print("❌ Cannot open camera")
            
            return False
            
        except Exception as e:
            print(f"❌ Camera error: {str(e)}")
            return False
    
    def capture_frame(self):
        """
        Simple frame capture
        
        Returns:
            numpy.ndarray or None: Captured frame or None if failed
        """
        if self.camera is None or not self.camera.isOpened():
            print("❌ Camera not ready")
            return None
        
        try:
            ret, frame = self.camera.read()
            if ret and frame is not None:
                return frame
            else:
                print("❌ No frame captured")
                return None
        except Exception as e:
            print(f"❌ Error: {str(e)}")
            return None
    
    def save_image(self, frame, filename=None):
        """
        Save captured frame to disk
        
        Args:
            frame: Image frame to save
            filename: Optional custom filename (default: timestamp-based)
        
        Returns:
            str: Path to saved image
        """
        if frame is None:
            return None
        
        if filename is None:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
            filename = f"food_image_{timestamp}.jpg"
        
        filepath = self.save_directory / filename
        
        try:
            cv2.imwrite(str(filepath), frame)
            print(f"Image saved: {filepath}")
            return str(filepath)
        except Exception as e:
            print(f"Error saving image: {str(e)}")
            return None
    
    def capture_and_save(self, filename=None):
        """
        Capture frame and save to disk in one operation
        
        Args:
            filename: Optional custom filename
        
        Returns:
            str: Path to saved image or None if failed
        """
        frame = self.capture_frame()
        if frame is not None:
            return self.save_image(frame, filename)
        return None
    
    def get_camera_preview(self, width=640, height=480):
        """
        Get camera preview with specified dimensions
        
        Args:
            width: Preview width
            height: Preview height
        
        Returns:
            numpy.ndarray or None: Resized frame or None if failed
        """
        frame = self.capture_frame()
        if frame is not None:
            return cv2.resize(frame, (width, height))
        return None
    
    def release_camera(self):
        """Release camera resources"""
        if self.camera is not None:
            self.camera.release()
            self.camera = None
            print("Camera released")
    
    def __del__(self):
        """Cleanup on object destruction"""
        self.release_camera()


if __name__ == "__main__":
    # Test camera capture
    print("Testing camera capture...")
    camera = CameraCapture()
    
    if camera.initialize_camera():
        print("Camera initialized successfully")
        
        # Capture and save test image
        saved_path = camera.capture_and_save()
        if saved_path:
            print(f"Test image saved to: {saved_path}")
        
        camera.release_camera()
    else:
        print("Failed to initialize camera")

