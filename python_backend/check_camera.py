import cv2
import sys

print("Checking camera access...")

# Try basic camera access
cap = cv2.VideoCapture(0)

if cap.isOpened():
    print("✅ Camera opened successfully")
    
    ret, frame = cap.read()
    if ret:
        print(f"✅ Frame captured: {frame.shape}")
        cv2.imwrite("test_frame.jpg", frame)
        print("✅ Test image saved as test_frame.jpg")
    else:
        print("❌ Could not capture frame")
    
    cap.release()
else:
    print("❌ Cannot open camera")
    print("Trying different methods...")
    
    # Try with DirectShow
    cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
    if cap.isOpened():
        print("✅ Camera works with DirectShow")
        ret, frame = cap.read()
        if ret:
            cv2.imwrite("test_frame.jpg", frame)
            print("✅ Test image saved")
        cap.release()
    else:
        print("❌ Camera not accessible")

print("Camera check complete.")