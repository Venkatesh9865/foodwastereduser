# Food Wastes Project - Complete Setup Guide

## Project Overview

This project combines a React frontend with a Python backend for food waste detection using AI and camera technology.

## Project Structure

```
Food Wastes/
├── src/                    # React frontend source code
│   ├── pages/             # React pages/components
│   ├── components/        # Reusable components
│   └── ...
├── python_backend/        # Python backend for AI detection
│   ├── camera_capture.py
│   ├── food_detector.py
│   ├── realtime_detection.py
│   ├── api_server.py
│   └── requirements.txt
├── package.json           # Node.js dependencies
├── requirements.txt       # Python dependencies (root level)
└── ...
```

## Command Prompt Setup Instructions

### Step 1: Open Command Prompt

Press `Win + R`, type `cmd`, and press Enter.

### Step 2: Navigate to Project Directory

```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
```

### Step 3: Frontend Setup (React)

1. **Check Node.js installation**:
   ```cmd
   node --version
   npm --version
   ```
   If not installed, download from [nodejs.org](https://nodejs.org/)

2. **Install frontend dependencies**:
   ```cmd
   npm install
   ```

3. **Start development server**:
   ```cmd
   npm run dev
   ```
   Frontend will be available at `http://localhost:5173` (or similar)

### Step 4: Backend Setup (Python)

1. **Open a NEW command prompt window** (keep frontend running)

2. **Navigate to project directory again**:
   ```cmd
   cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
   ```

3. **Check Python installation**:
   ```cmd
   python --version
   ```
   If not installed, download from [python.org](https://www.python.org/)

4. **Create virtual environment** (recommended):
   ```cmd
   python -m venv venv
   ```

5. **Activate virtual environment**:
   ```cmd
   venv\Scripts\activate
   ```
   You should see `(venv)` in your prompt.

6. **Navigate to Python backend**:
   ```cmd
   cd python_backend
   ```

7. **Install Python dependencies**:
   ```cmd
   pip install -r requirements.txt
   ```

8. **Start API server**:
   ```cmd
   python api_server.py
   ```
   Backend API will be available at `http://localhost:5000`

### Step 5: Verify Setup

1. **Frontend**: Open browser to `http://localhost:5173`
2. **Backend**: Test API at `http://localhost:5000/api/health`

## Quick Start Commands

### Start Frontend (Terminal 1)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
npm run dev
```

### Start Backend (Terminal 2)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python api_server.py
```

### Run Real-time Detection (Terminal 3 - Optional)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python realtime_detection.py
```

## VS Code Integration

### Opening in VS Code

1. **Open VS Code**

2. **Open Folder**:
   - File → Open Folder
   - Navigate to: `C:\Users\HP\OneDrive\Desktop\Food Wastes`
   - Click "Select Folder"

3. **Install VS Code Extensions** (recommended):
   - Python (by Microsoft)
   - ESLint
   - Prettier
   - React snippets

### VS Code Terminal Setup

VS Code has an integrated terminal. You can:

1. **Open Terminal**: `Ctrl + `` (backtick) or Terminal → New Terminal

2. **Split Terminal**: Click the split icon to run multiple commands

3. **Run Frontend**:
   ```cmd
   npm run dev
   ```

4. **Run Backend** (in split terminal):
   ```cmd
   venv\Scripts\activate
   cd python_backend
   python api_server.py
   ```

## Testing the System

### Test Camera Capture
```cmd
cd python_backend
python camera_capture.py
```

### Test Food Detection
```cmd
cd python_backend
python food_detector.py
```

### Test Real-time Detection
```cmd
cd python_backend
python realtime_detection.py
```

## Common Issues & Solutions

### Issue: "python is not recognized"
**Solution**: 
- Add Python to PATH during installation
- Or use full path: `C:\Python3x\python.exe`

### Issue: "npm is not recognized"
**Solution**: 
- Install Node.js from [nodejs.org](https://nodejs.org/)
- Restart command prompt after installation

### Issue: Camera not working
**Solution**:
- Check camera permissions in Windows Settings
- Ensure no other app is using the camera
- Try different camera index in code (0, 1, 2)

### Issue: Port already in use
**Solution**:
- Change port in `api_server.py` (default: 5000)
- Or kill process using the port

### Issue: Module not found (Python)
**Solution**:
- Ensure virtual environment is activated
- Reinstall: `pip install -r requirements.txt`

### Issue: CORS errors (Frontend-Backend)
**Solution**:
- Ensure Flask-CORS is installed
- Check `api_server.py` has `CORS(app)` enabled

## Development Workflow

1. **Start Backend First**: Ensures API is ready
2. **Start Frontend**: Connects to backend API
3. **Make Changes**: Edit files in VS Code
4. **Test**: Use browser and API endpoints
5. **Debug**: Check console logs in both terminals

## Production Build

### Frontend Build
```cmd
npm run build
```
Output will be in `dist/` folder

### Backend Deployment
- Use production WSGI server (Gunicorn, uWSGI)
- Configure environment variables
- Set up proper CORS origins

## Next Steps

1. ✅ Complete setup
2. ✅ Test camera capture
3. ✅ Test food detection
4. ✅ Integrate with React frontend
5. 🔄 Enhance AI model accuracy
6. 🔄 Add database storage
7. 🔄 Deploy to production

## Support

For issues or questions:
- Check `python_backend/README.md` for backend details
- Check main `README.md` for project overview
- Review error messages in terminal output

