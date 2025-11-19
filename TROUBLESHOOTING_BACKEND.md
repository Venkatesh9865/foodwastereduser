# Backend API Connection Troubleshooting Guide

## 🔴 Error: "Backend API Not Connected"

This error means the React frontend cannot reach the Python backend server at `http://localhost:5000`.

---

## ✅ Quick Fix Steps

### Step 1: Verify Backend is Running

Open a **new Command Prompt** window and run:

```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
start_backend.bat
```

**Expected Output:**
```
========================================
Starting Food Detection Backend Server
========================================

Activating virtual environment...
Checking dependencies...
========================================
Starting API Server on http://localhost:5000
========================================

 * Running on http://0.0.0.0:5000
 * Debug mode: on
```

### Step 2: Verify Backend is Accessible

Open your browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "status": "healthy",
  "service": "Food Detection API",
  "version": "1.0.0"
}
```

If you see this, the backend is running correctly! ✅

### Step 3: Refresh React Frontend

Go back to your React app and refresh the page. The error should disappear.

---

## 🔍 Detailed Troubleshooting

### Issue 1: Port 5000 Already in Use

**Symptom:** Backend fails to start with "Address already in use"

**Solution:**
```cmd
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <process_id> /F

# Then restart backend
start_backend.bat
```

### Issue 2: Python Not Found

**Symptom:** "python is not recognized"

**Solution:**
1. Install Python from [python.org](https://www.python.org/downloads/)
2. During installation, check "Add Python to PATH"
3. Restart Command Prompt
4. Verify: `python --version`

### Issue 3: Virtual Environment Issues

**Symptom:** Import errors or module not found

**Solution:**
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"

# Remove old venv
rmdir /s /q venv

# Create new venv
python -m venv venv

# Activate
venv\Scripts\activate

# Install dependencies
cd python_backend
pip install -r requirements.txt

# Start server
python api_server.py
```

### Issue 4: Dependencies Not Installed

**Symptom:** "ModuleNotFoundError" or "No module named 'flask'"

**Solution:**
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
pip install -r requirements.txt
```

### Issue 5: Camera Not Available

**Symptom:** Backend starts but camera functions fail

**Solution:**
- Check camera permissions in Windows Settings
- Ensure no other app is using the camera
- Try different camera index (edit `camera_capture.py`)

### Issue 6: CORS Errors

**Symptom:** Browser console shows CORS errors

**Solution:**
- Verify `flask-cors` is installed: `pip install flask-cors`
- Check `api_server.py` has `CORS(app)` enabled
- Restart backend server

---

## 🧪 Test Backend Manually

### Test 1: Health Check
```cmd
curl http://localhost:5000/api/health
```

Or open in browser: `http://localhost:5000/api/health`

### Test 2: Capture Image
```cmd
curl -X POST http://localhost:5000/api/camera/capture
```

### Test 3: Full Detection
```cmd
curl -X POST http://localhost:5000/api/detect/capture
```

---

## 📋 Complete Startup Checklist

- [ ] Python 3.8+ installed
- [ ] Virtual environment created (`venv\`)
- [ ] Dependencies installed (`pip install -r requirements.txt`)
- [ ] Backend server started (`python api_server.py`)
- [ ] Health check works (`http://localhost:5000/api/health`)
- [ ] No firewall blocking port 5000
- [ ] React frontend can reach backend

---

## 🚀 Correct Startup Sequence

### Terminal 1 - Backend
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
start_backend.bat
```

**Keep this terminal open!** The server must keep running.

### Terminal 2 - Frontend
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
npm run dev
```

**Keep this terminal open too!**

### Browser
- Open `http://localhost:5173`
- Navigate to Add Waste Entry
- Click Camera Detection tab
- Should now work! ✅

---

## 🔧 Manual Backend Start (If Batch File Fails)

```cmd
# Step 1: Navigate to project
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"

# Step 2: Create venv (if not exists)
python -m venv venv

# Step 3: Activate venv
venv\Scripts\activate

# Step 4: Go to backend directory
cd python_backend

# Step 5: Install dependencies
pip install -r requirements.txt

# Step 6: Start server
python api_server.py
```

---

## 🐛 Common Error Messages

### "Connection refused"
- Backend is not running
- Start backend server first

### "Network error"
- Check firewall settings
- Verify backend is on port 5000
- Check if antivirus is blocking

### "CORS policy"
- Install flask-cors: `pip install flask-cors`
- Restart backend

### "Module not found"
- Activate virtual environment
- Install requirements: `pip install -r requirements.txt`

---

## ✅ Success Indicators

When everything is working, you should see:

1. **Backend Terminal:**
   ```
   * Running on http://0.0.0.0:5000
   * Debug mode: on
   ```

2. **Browser Health Check:**
   ```json
   {"status": "healthy", "service": "Food Detection API"}
   ```

3. **React App:**
   - No "Backend API Not Connected" warning
   - Camera preview works
   - Capture & Detect button works

---

## 📞 Still Having Issues?

1. **Check Backend Logs:** Look at the terminal running `api_server.py`
2. **Check Browser Console:** Press F12, look for errors
3. **Verify Ports:** Ensure 5000 (backend) and 5173 (frontend) are free
4. **Restart Everything:** Close all terminals, restart backend, then frontend

---

## 🎯 Quick Test Script

Create `test_backend.py` in project root:

```python
import requests

try:
    response = requests.get('http://localhost:5000/api/health')
    if response.status_code == 200:
        print("✅ Backend is running!")
        print(response.json())
    else:
        print("❌ Backend returned error:", response.status_code)
except Exception as e:
    print("❌ Cannot connect to backend:", str(e))
    print("Make sure backend is running on http://localhost:5000")
```

Run: `python test_backend.py`

---

**Remember:** The backend server must be running **before** you use the camera detection feature in the React app!

