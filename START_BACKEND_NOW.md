# 🚀 Start Backend Server - Quick Guide

## ⚡ Quick Start (3 Steps)

### Step 1: Open Command Prompt
Press `Win + R`, type `cmd`, press Enter

### Step 2: Navigate to Project
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
```

### Step 3: Start Backend
```cmd
start_backend.bat
```

**That's it!** The backend should start automatically.

---

## ✅ Verify It's Working

### Option 1: Check Terminal Output
You should see:
```
========================================
Starting API Server on http://localhost:5000
========================================

 * Running on http://0.0.0.0:5000
```

### Option 2: Test in Browser
Open: `http://localhost:5000/api/health`

You should see:
```json
{
  "status": "healthy",
  "service": "Food Detection API",
  "version": "1.0.0"
}
```

### Option 3: Run Test Script
In a new terminal:
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
python test_backend.py
```

---

## 🔧 If Batch File Doesn't Work

Run these commands manually:

```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
python -m venv venv
venv\Scripts\activate
cd python_backend
pip install -r requirements.txt
python api_server.py
```

---

## ⚠️ Important Notes

1. **Keep the terminal open** - The server must keep running
2. **Don't close the window** - Closing stops the server
3. **Check for errors** - If you see errors, read the messages
4. **Port 5000 must be free** - Close other apps using port 5000

---

## 🎯 After Backend Starts

1. ✅ Backend terminal shows "Running on http://0.0.0.0:5000"
2. ✅ Go back to your React app
3. ✅ Refresh the page
4. ✅ The "Backend API Not Connected" error should disappear!

---

## 🐛 Common Issues

### "python is not recognized"
→ Install Python from python.org and add to PATH

### "Port already in use"
→ Close other programs using port 5000, or change port in api_server.py

### "Module not found"
→ Run: `pip install -r requirements.txt` in the python_backend folder

---

**Need more help?** See `TROUBLESHOOTING_BACKEND.md`

