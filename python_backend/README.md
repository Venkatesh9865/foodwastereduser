# Python Backend - Food Detection System

This Python backend provides camera capture and AI-based food detection capabilities for the Food Wastes application.

## Features

- 📷 **Camera Capture**: Capture images from laptop camera
- 🤖 **AI Detection**: Detect vegetables, fruits, and breads in images
- ⚡ **Real-time Processing**: Real-time detection with camera preview
- 🌐 **REST API**: Flask API server for React frontend integration
- 💾 **Image Storage**: Automatic saving of captured and detected images

## Project Structure

```
python_backend/
├── camera_capture.py      # Camera capture module
├── food_detector.py       # AI food detection module
├── realtime_detection.py  # Real-time detection system
├── api_server.py          # Flask API server
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── captured_images/      # Saved camera images (auto-created)
├── uploads/              # Uploaded images (auto-created)
└── detection_history.json # Detection history (auto-created)
```

## Installation

### Prerequisites

- Python 3.8 or higher
- Webcam/camera connected to your laptop
- pip (Python package manager)

### Setup Steps

1. **Navigate to the project directory** (from command prompt):
   ```cmd
   cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
   ```

2. **Create virtual environment** (recommended):
   ```cmd
   python -m venv venv
   ```

3. **Activate virtual environment**:
   ```cmd
   venv\Scripts\activate
   ```

4. **Navigate to Python backend directory**:
   ```cmd
   cd python_backend
   ```

5. **Install dependencies**:
   ```cmd
   pip install -r requirements.txt
   ```

## Usage

### 1. Real-time Detection (Standalone)

Run the real-time detection system:

```cmd
python realtime_detection.py
```

**Controls:**
- `q` - Quit
- `s` - Save current frame
- `d` - Trigger manual detection

### 2. API Server (For React Integration)

Start the Flask API server:

```cmd
python api_server.py
```

The API will be available at `http://localhost:5000`

### 3. Individual Modules

**Test Camera Capture:**
```cmd
python camera_capture.py
```

**Test Food Detector:**
```cmd
python food_detector.py
```

## API Endpoints

### Health Check
```
GET /api/health
```

### Camera Operations
```
POST /api/camera/capture     - Capture image from camera
GET  /api/camera/preview     - Get camera preview (base64)
```

### Detection Operations
```
POST /api/detect/upload      - Detect food in uploaded image
POST /api/detect/path        - Detect food in image by path
POST /api/detect/capture     - Capture and detect in one call
```

### History Operations
```
GET    /api/history          - Get detection history
DELETE /api/history          - Clear detection history
```

## Example API Usage

### Capture and Detect
```bash
curl -X POST http://localhost:5000/api/detect/capture
```

### Upload Image for Detection
```bash
curl -X POST -F "image=@path/to/image.jpg" http://localhost:5000/api/detect/upload
```

### Get Detection History
```bash
curl http://localhost:5000/api/history
```

## Integration with React Frontend

The React frontend can integrate with the Python backend by making HTTP requests to the API endpoints.

Example in React:
```javascript
// Capture and detect
const response = await fetch('http://localhost:5000/api/detect/capture', {
  method: 'POST'
});
const result = await response.json();
console.log(result);
```

## Configuration

### Camera Settings
- Default camera index: 0 (primary camera)
- Can be changed in `camera_capture.py`

### Detection Settings
- Detection interval: 2-3 seconds (configurable)
- Image save directory: `captured_images/`
- Upload directory: `uploads/`

## Troubleshooting

### Camera Not Working
1. Check if camera is connected and not used by another application
2. Try changing camera index (0, 1, 2, etc.)
3. Check camera permissions in Windows settings

### Import Errors
1. Ensure virtual environment is activated
2. Reinstall dependencies: `pip install -r requirements.txt`

### API Connection Issues
1. Ensure Flask server is running
2. Check firewall settings
3. Verify CORS is enabled in `api_server.py`

## Future Enhancements

- [ ] Integrate YOLO or TensorFlow models for better accuracy
- [ ] Add database storage for detection history
- [ ] Implement food freshness detection
- [ ] Add batch processing capabilities
- [ ] WebSocket support for real-time updates

## Notes

- The current detection uses color-based analysis as a placeholder
- For production use, integrate a trained ML model (YOLO, TensorFlow, etc.)
- Images are saved locally; consider cloud storage for production

