#!/usr/bin/env python3
"""
Simple camera test to verify camera is working
"""

import cv2
import numpy as np

def test_camera():
    print("🔍 Testing camera access...")
    
    # Try different camera indices and backends
    for idx in range(3):
        print(f"\n📷 Testing camera index {idx}")
        
        # Try DirectShow first (Windows)
        cap = cv2.VideoCapture(idx, cv2.CAP_DSHOW)
        
        if cap.isOpened():
            print(f"✅ Camera {idx} opened with DirectShow")
            
            # Test frame capture
            ret, frame = cap.read()
            if ret and frame is not None:
                print(f"✅ Frame captured: {frame.shape}")
                
                # Show the frame
                cv2.imshow(f'Camera {idx} Test - Press any key to continue', frame)
                cv2.waitKey(2000)  # Show for 2 seconds
                cv2.destroyAllWindows()
                
                cap.release()
                return True
            else:
                print(f"❌ Failed to capture frame from camera {idx}")
        else:
            print(f"❌ Could not open camera {idx}")
        
        cap.release()
    
    print("\n❌ No working camera found")
    return False

def test_live_camera():
    print("\n🎥 Testing live camera feed...")
    
    cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
    
    if not cap.isOpened():
        print("❌ Cannot open camera")
        return
    
    print("✅ Camera opened. Press 'q' to quit, 's' to save frame")
    
    frame_count = 0
    while True:
        ret, frame = cap.read()
        
        if ret:
            frame_count += 1
            
            # Add frame counter to image
            cv2.putText(frame, f'Frame: {frame_count}', (10, 30), 
                       cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
            
            cv2.imshow('Live Camera - Press Q to quit, S to save', frame)
            
            key = cv2.waitKey(1) & 0xFF
            if key == ord('q'):
                break
            elif key == ord('s'):
                filename = f'test_frame_{frame_count}.jpg'
                cv2.imwrite(filename, frame)
                print(f"📸 Saved: {filename}")
        else:
            print("❌ Failed to read frame")
            break
    
    cap.release()
    cv2.destroyAllWindows()
    print("🏁 Camera test completed")

if __name__ == "__main__":
    print("🍎 Simple Camera Test")
    print("=" * 30)
    
    if test_camera():
        response = input("\nTest live camera feed? (y/n): ").lower()
        if response == 'y':
            test_live_camera()
    else:
        print("\n💡 Troubleshooting tips:")
        print("1. Make sure camera is connected")
        print("2. Close other apps using camera (Skype, Teams, etc.)")
        print("3. Check Windows camera privacy settings")
        print("4. Try running as administrator")