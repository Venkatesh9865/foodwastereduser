#!/usr/bin/env python3
"""
Simple Fruit Detection - No Camera Required
Upload images to detect: apple, orange, banana, mango, strawberry
"""

import cv2
import numpy as np
from pathlib import Path
import json
from datetime import datetime

class SimpleFruitDetector:
    def __init__(self):
        self.target_fruits = ['apple', 'orange', 'banana', 'mango', 'strawberry']
    
    def detect_fruits(self, image_path):
        """Detect fruits in uploaded image"""
        try:
            image = cv2.imread(image_path)
            if image is None:
                return {'success': False, 'error': 'Cannot read image'}
            
            hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
            detections = []
            
            # Apple (red/green)
            red_mask = cv2.inRange(hsv, np.array([0, 100, 100]), np.array([10, 255, 255]))
            green_mask = cv2.inRange(hsv, np.array([40, 50, 50]), np.array([80, 255, 255]))
            if cv2.countNonZero(red_mask) > 1000 or cv2.countNonZero(green_mask) > 1000:
                detections.append({'item': 'apple', 'confidence': 0.85})
            
            # Orange
            orange_mask = cv2.inRange(hsv, np.array([10, 100, 100]), np.array([25, 255, 255]))
            if cv2.countNonZero(orange_mask) > 1000:
                detections.append({'item': 'orange', 'confidence': 0.90})
            
            # Banana (yellow)
            yellow_mask = cv2.inRange(hsv, np.array([20, 100, 100]), np.array([30, 255, 255]))
            if cv2.countNonZero(yellow_mask) > 800:
                detections.append({'item': 'banana', 'confidence': 0.88})
            
            # Mango (yellow-orange)
            mango_mask = cv2.inRange(hsv, np.array([15, 80, 80]), np.array([35, 255, 255]))
            if cv2.countNonZero(mango_mask) > 1200:
                detections.append({'item': 'mango', 'confidence': 0.82})
            
            # Strawberry (bright red)
            strawberry_mask = cv2.inRange(hsv, np.array([0, 150, 100]), np.array([10, 255, 255]))
            if cv2.countNonZero(strawberry_mask) > 500:
                detections.append({'item': 'strawberry', 'confidence': 0.87})
            
            return {
                'success': True,
                'detections': detections,
                'total_fruits': len(detections),
                'timestamp': datetime.now().isoformat()
            }
            
        except Exception as e:
            return {'success': False, 'error': str(e)}

if __name__ == "__main__":
    detector = SimpleFruitDetector()
    print("Simple Fruit Detector Ready")
    print("Supported fruits:", detector.target_fruits)