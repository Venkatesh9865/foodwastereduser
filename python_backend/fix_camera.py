#!/usr/bin/env python3
"""
Camera fix script - tries to get camera working
"""

import cv2
import os
import sys

def check_camera_permissions():
    """Check if camera is accessible"""
    print("🔍 Checking camera permissions...")
    
    # Check if camera device exists
    if os.name == 'nt':  # Windows
        import subprocess
        try:
            result = subprocess.run(['powershell', 'Get-PnpDevice -Class Camera'], 
                                  capture_output=True, text=True)
            if 'OK' in result.stdout:
                print("✅ Camera device found in system")
            else:
                print("❌ No camera device found")
        except:
            print("⚠️ Could not check camera devices")

def test_opencv_camera():
    """Test OpenCV camera access"""
    print("\n🎥 Testing OpenCV camera access...")
    
    methods = [
        ("Default", lambda: cv2.VideoCapture(0)),
        ("DirectShow", lambda: cv2.VideoCapture(0, cv2.CAP_DSHOW)),
        ("MSMF", lambda: cv2.VideoCapture(0, cv2.CAP_MSMF)),
    ]
    
    for name, method in methods:
        print(f"\nTrying {name}...")
        try:
            cap = method()
            if cap.isOpened():
                print(f"✅ {name} - Camera opened")
                
                ret, frame = cap.read()
                if ret and frame is not None:
                    print(f"✅ {name} - Frame captured: {frame.shape}")
                    
                    # Save test image
                    filename = f"test_{name.lower()}.jpg"
                    cv2.imwrite(filename, frame)
                    print(f"✅ {name} - Saved {filename}")
                    
                    cap.release()
                    return True
                else:
                    print(f"❌ {name} - No frame captured")
            else:
                print(f"❌ {name} - Could not open camera")
            
            cap.release()
        except Exception as e:
            print(f"❌ {name} - Error: {str(e)}")
    
    return False

def fix_camera_issues():
    """Try to fix common camera issues"""
    print("\n🔧 Attempting to fix camera issues...")
    
    fixes = [
        "1. Close other applications using camera (Skype, Teams, etc.)",
        "2. Check Windows Camera privacy settings",
        "3. Update camera drivers",
        "4. Restart camera service",
        "5. Run as administrator"
    ]
    
    for fix in fixes:
        print(f"💡 {fix}")

def main():
    print("🍎 Camera Fix Tool")
    print("=" * 40)
    
    check_camera_permissions()
    
    if test_opencv_camera():
        print("\n✅ Camera is working!")
        print("You can now use the fruit detection system.")
    else:
        print("\n❌ Camera not working")
        fix_camera_issues()
        
        print("\nTry these steps:")
        print("1. Run this script as administrator")
        print("2. Restart your computer")
        print("3. Check Device Manager for camera issues")

if __name__ == "__main__":
    main()