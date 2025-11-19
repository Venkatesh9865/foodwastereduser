"""
Food Detection Module using AI
Detects vegetables, fruits, and breads in images
"""

import cv2
import numpy as np
from pathlib import Path
import json
from datetime import datetime


class FoodDetector:
    def __init__(self, model_path=None):
        """
        Initialize food detector
        
        Args:
            model_path: Path to pre-trained model (optional, uses default if None)
        """
        self.model_path = model_path
        self.detection_history = []
        
        # Food categories to detect
        self.food_categories = {
            'vegetables': [
                'carrot', 'broccoli', 'tomato', 'potato', 'onion', 'pepper',
                'cucumber', 'lettuce', 'spinach', 'cabbage', 'cauliflower'
            ],
            'fruits': [
                'apple', 'banana', 'orange', 'grape', 'strawberry', 'blueberry',
                'mango', 'pineapple', 'watermelon', 'kiwi', 'peach', 'pear'
            ],
            'breads': [
                'bread', 'baguette', 'croissant', 'bagel', 'roll', 'bun',
                'loaf', 'sourdough', 'white_bread', 'whole_wheat'
            ]
        }
    
    def detect_food(self, image_path):
        """
        Detect food items in an image
        
        Args:
            image_path: Path to image file
        
        Returns:
            dict: Detection results with categories and confidence
        """
        if not Path(image_path).exists():
            return {
                'success': False,
                'error': 'Image file not found',
                'detections': []
            }
        
        try:
            # Read image
            image = cv2.imread(image_path)
            if image is None:
                return {
                    'success': False,
                    'error': 'Failed to read image',
                    'detections': []
                }
            
            # For now, using color-based detection as placeholder
            # In production, replace with actual ML model (YOLO, TensorFlow, etc.)
            detections = self._analyze_image(image)
            
            result = {
                'success': True,
                'image_path': image_path,
                'timestamp': datetime.now().isoformat(),
                'detections': detections,
                'summary': self._generate_summary(detections)
            }
            
            # Save to history
            self.detection_history.append(result)
            
            return result
            
        except Exception as e:
            return {
                'success': False,
                'error': str(e),
                'detections': []
            }
    
    def _analyze_image(self, image):
        """
        Advanced fruit detection with improved color analysis and shape detection
        
        Args:
            image: OpenCV image array
        
        Returns:
            list: List of detected food items
        """
        detections = []
        
        # Preprocessing for better detection
        # Apply Gaussian blur to reduce noise
        blurred = cv2.GaussianBlur(image, (5, 5), 0)
        
        # Convert to HSV for better color analysis
        hsv = cv2.cvtColor(blurred, cv2.COLOR_BGR2HSV)
        height, width = image.shape[:2]
        total_pixels = height * width
        
        # Define more precise color ranges for each fruit
        fruit_ranges = {
            'apple': {
                'red': ([0, 120, 70], [10, 255, 255]),
                'red2': ([170, 120, 70], [180, 255, 255]),  # Red wraps around in HSV
                'green': ([35, 40, 40], [85, 255, 255])
            },
            'orange': {
                'orange': ([5, 150, 150], [25, 255, 255])
            },
            'banana': {
                'yellow': ([20, 100, 100], [30, 255, 255])
            },
            'mango': {
                'yellow_orange': ([15, 100, 100], [35, 255, 255]),
                'green_mango': ([35, 50, 50], [85, 200, 200])
            },
            'strawberry': {
                'red': ([0, 150, 100], [10, 255, 255]),
                'red2': ([170, 150, 100], [180, 255, 255])
            }
        }
        
        for fruit_name, color_ranges in fruit_ranges.items():
            combined_mask = np.zeros(hsv.shape[:2], dtype=np.uint8)
            
            # Combine all color ranges for this fruit
            for color_name, (lower, upper) in color_ranges.items():
                mask = cv2.inRange(hsv, np.array(lower), np.array(upper))
                combined_mask = cv2.bitwise_or(combined_mask, mask)
            
            # Apply morphological operations to clean up the mask
            kernel = np.ones((5, 5), np.uint8)
            combined_mask = cv2.morphologyEx(combined_mask, cv2.MORPH_CLOSE, kernel)
            combined_mask = cv2.morphologyEx(combined_mask, cv2.MORPH_OPEN, kernel)
            
            # Find contours for shape analysis
            contours, _ = cv2.findContours(combined_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            
            for contour in contours:
                area = cv2.contourArea(contour)
                
                # Set minimum area thresholds for each fruit
                min_areas = {
                    'apple': total_pixels * 0.01,
                    'orange': total_pixels * 0.01,
                    'banana': total_pixels * 0.008,
                    'mango': total_pixels * 0.01,
                    'strawberry': total_pixels * 0.005
                }
                
                if area > min_areas.get(fruit_name, total_pixels * 0.01):
                    # Calculate shape features
                    perimeter = cv2.arcLength(contour, True)
                    if perimeter > 0:
                        circularity = 4 * np.pi * area / (perimeter * perimeter)
                        
                        # Get bounding box
                        x, y, w, h = cv2.boundingRect(contour)
                        aspect_ratio = float(w) / h
                        
                        # Fruit-specific shape validation
                        is_valid_shape = self._validate_fruit_shape(fruit_name, circularity, aspect_ratio)
                        
                        if is_valid_shape:
                            confidence = min(0.95, area / (total_pixels * 0.2))
                            
                            # Boost confidence based on shape characteristics
                            if fruit_name == 'banana' and aspect_ratio > 2.0:
                                confidence = min(0.98, confidence * 1.2)
                            elif fruit_name in ['apple', 'orange'] and 0.7 < circularity < 1.3:
                                confidence = min(0.98, confidence * 1.1)
                            
                            detections.append({
                                'category': 'fruits',
                                'item': fruit_name,
                                'confidence': confidence,
                                'bbox': {
                                    'x': int(x),
                                    'y': int(y),
                                    'width': int(w),
                                    'height': int(h)
                                },
                                'area': int(area),
                                'circularity': round(circularity, 2),
                                'aspect_ratio': round(aspect_ratio, 2)
                            })
        
        # Remove duplicate detections (same fruit detected multiple times)
        detections = self._remove_duplicate_detections(detections)
        
        return detections
    
    def _validate_fruit_shape(self, fruit_name, circularity, aspect_ratio):
        """
        Validate if detected shape matches expected fruit characteristics
        
        Args:
            fruit_name: Name of the fruit
            circularity: Shape circularity (1.0 = perfect circle)
            aspect_ratio: Width/height ratio
        
        Returns:
            bool: True if shape is valid for the fruit
        """
        shape_criteria = {
            'apple': {'circularity': (0.5, 1.5), 'aspect_ratio': (0.7, 1.4)},
            'orange': {'circularity': (0.6, 1.4), 'aspect_ratio': (0.8, 1.3)},
            'banana': {'circularity': (0.1, 0.8), 'aspect_ratio': (1.5, 5.0)},
            'mango': {'circularity': (0.3, 1.2), 'aspect_ratio': (0.6, 1.8)},
            'strawberry': {'circularity': (0.4, 1.3), 'aspect_ratio': (0.6, 1.5)}
        }
        
        if fruit_name not in shape_criteria:
            return True
        
        criteria = shape_criteria[fruit_name]
        circ_min, circ_max = criteria['circularity']
        ratio_min, ratio_max = criteria['aspect_ratio']
        
        return (circ_min <= circularity <= circ_max and 
                ratio_min <= aspect_ratio <= ratio_max)
    
    def _remove_duplicate_detections(self, detections):
        """
        Remove duplicate detections based on overlap
        
        Args:
            detections: List of detection results
        
        Returns:
            list: Filtered detections without duplicates
        """
        if len(detections) <= 1:
            return detections
        
        # Sort by confidence (highest first)
        detections.sort(key=lambda x: x['confidence'], reverse=True)
        
        filtered = []
        for detection in detections:
            is_duplicate = False
            
            for existing in filtered:
                if (detection['item'] == existing['item'] and 
                    self._calculate_overlap(detection['bbox'], existing['bbox']) > 0.5):
                    is_duplicate = True
                    break
            
            if not is_duplicate:
                filtered.append(detection)
        
        return filtered
    
    def _calculate_overlap(self, bbox1, bbox2):
        """
        Calculate overlap ratio between two bounding boxes
        
        Args:
            bbox1, bbox2: Bounding box dictionaries with x, y, width, height
        
        Returns:
            float: Overlap ratio (0.0 to 1.0)
        """
        x1, y1, w1, h1 = bbox1['x'], bbox1['y'], bbox1['width'], bbox1['height']
        x2, y2, w2, h2 = bbox2['x'], bbox2['y'], bbox2['width'], bbox2['height']
        
        # Calculate intersection
        x_overlap = max(0, min(x1 + w1, x2 + w2) - max(x1, x2))
        y_overlap = max(0, min(y1 + h1, y2 + h2) - max(y1, y2))
        
        if x_overlap == 0 or y_overlap == 0:
            return 0.0
        
        intersection = x_overlap * y_overlap
        area1 = w1 * h1
        area2 = w2 * h2
        union = area1 + area2 - intersection
        
        return intersection / union if union > 0 else 0.0
    
    def _get_bounding_box(self, mask):
        """
        Get bounding box from mask
        
        Args:
            mask: Binary mask
        
        Returns:
            dict: Bounding box coordinates
        """
        contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        if contours:
            # Get largest contour
            largest_contour = max(contours, key=cv2.contourArea)
            x, y, w, h = cv2.boundingRect(largest_contour)
            return {
                'x': int(x),
                'y': int(y),
                'width': int(w),
                'height': int(h)
            }
        return None
    
    def _generate_summary(self, detections):
        """
        Generate summary of detections
        
        Args:
            detections: List of detection results
        
        Returns:
            dict: Summary statistics
        """
        categories_found = {}
        total_items = len(detections)
        
        for detection in detections:
            category = detection['category']
            if category not in categories_found:
                categories_found[category] = 0
            categories_found[category] += 1
        
        return {
            'total_items': total_items,
            'categories_found': categories_found,
            'has_vegetables': 'vegetables' in categories_found,
            'has_fruits': 'fruits' in categories_found,
            'has_breads': 'breads' in categories_found
        }
    
    def detect_realtime(self, frame):
        """
        Real-time detection on camera frame
        
        Args:
            frame: OpenCV image frame
        
        Returns:
            dict: Detection results
        """
        # Save temporary frame
        temp_path = "temp_frame.jpg"
        cv2.imwrite(temp_path, frame)
        
        # Detect
        result = self.detect_food(temp_path)
        
        # Cleanup
        if Path(temp_path).exists():
            Path(temp_path).unlink()
        
        return result
    
    def save_detection_history(self, filepath="detection_history.json"):
        """
        Save detection history to JSON file
        
        Args:
            filepath: Path to save history file
        """
        try:
            with open(filepath, 'w') as f:
                json.dump(self.detection_history, f, indent=2)
            print(f"Detection history saved to {filepath}")
        except Exception as e:
            print(f"Error saving detection history: {str(e)}")
    
    def load_detection_history(self, filepath="detection_history.json"):
        """
        Load detection history from JSON file
        
        Args:
            filepath: Path to history file
        """
        try:
            if Path(filepath).exists():
                with open(filepath, 'r') as f:
                    self.detection_history = json.load(f)
                print(f"Detection history loaded from {filepath}")
        except Exception as e:
            print(f"Error loading detection history: {str(e)}")


if __name__ == "__main__":
    # Test food detector
    print("Testing food detector...")
    detector = FoodDetector()
    
    # Test with a sample image if available
    test_image = "captured_images/test_image.jpg"
    if Path(test_image).exists():
        result = detector.detect_food(test_image)
        print(f"Detection result: {json.dumps(result, indent=2)}")
    else:
        print(f"Test image not found: {test_image}")

