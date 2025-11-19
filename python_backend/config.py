"""
Configuration file for Food Detection System
"""

import os
from pathlib import Path

# Base directory
BASE_DIR = Path(__file__).parent

# Directories
CAPTURED_IMAGES_DIR = BASE_DIR / "captured_images"
UPLOADS_DIR = BASE_DIR / "uploads"
MODELS_DIR = BASE_DIR / "models"

# Create directories if they don't exist
CAPTURED_IMAGES_DIR.mkdir(exist_ok=True)
UPLOADS_DIR.mkdir(exist_ok=True)
MODELS_DIR.mkdir(exist_ok=True)

# Camera settings
CAMERA_INDEX = int(os.getenv("CAMERA_INDEX", "0"))
CAMERA_WIDTH = int(os.getenv("CAMERA_WIDTH", "640"))
CAMERA_HEIGHT = int(os.getenv("CAMERA_HEIGHT", "480"))

# Detection settings
DETECTION_INTERVAL = float(os.getenv("DETECTION_INTERVAL", "2.0"))
CONFIDENCE_THRESHOLD = float(os.getenv("CONFIDENCE_THRESHOLD", "0.5"))
SAVE_DETECTED_IMAGES = os.getenv("SAVE_DETECTED_IMAGES", "true").lower() == "true"

# API settings
API_HOST = os.getenv("API_HOST", "0.0.0.0")
API_PORT = int(os.getenv("API_PORT", "5000"))
API_DEBUG = os.getenv("API_DEBUG", "true").lower() == "true"

# File upload settings
MAX_UPLOAD_SIZE = 16 * 1024 * 1024  # 16MB
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}

# Model settings (for future ML model integration)
MODEL_PATH = os.getenv("MODEL_PATH", None)
MODEL_TYPE = os.getenv("MODEL_TYPE", "color_based")  # color_based, yolo, tensorflow

# Food categories
FOOD_CATEGORIES = {
    'vegetables': [
        'carrot', 'broccoli', 'tomato', 'potato', 'onion', 'pepper',
        'cucumber', 'lettuce', 'spinach', 'cabbage', 'cauliflower',
        'zucchini', 'eggplant', 'mushroom', 'corn'
    ],
    'fruits': [
        'apple', 'banana', 'orange', 'grape', 'strawberry', 'blueberry',
        'mango', 'pineapple', 'watermelon', 'kiwi', 'peach', 'pear',
        'cherry', 'plum', 'avocado', 'lemon', 'lime'
    ],
    'breads': [
        'bread', 'baguette', 'croissant', 'bagel', 'roll', 'bun',
        'loaf', 'sourdough', 'white_bread', 'whole_wheat', 'rye_bread',
        'pita', 'naan', 'tortilla'
    ]
}

