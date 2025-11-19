# 🔴 Fix: "Backend API Not Connected" Error

## 🎯 The Problem
Your React app is trying to connect to the Python backend at `http://localhost:5000`, but the backend server is not running.

## ✅ The Solution (Simple 3-Step Fix)

### Step 1: Open Command Prompt
- Press `Windows Key + R`
- Type: `cmd`
- Press `Enter`

### Step 2: Run This Command
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes" && start_backend.bat
```

**OR** if that doesn't work, run these one by one:
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
start_backend.bat
```

### Step 3: Wait for Server to Start
You should see output like:
```
========================================
Starting API Server on http://localhost:5000
========================================

 * Running on http://0.0.0.0:5000
```

**✅ Keep this window open!** The server must keep running.

---

## 🧪 Verify It's Working

### Test 1: Open in Browser
Go to: `http://localhost:5000/api/health`

You should see:
```json
{"status":"healthy","service":"Food Detection API","version":"1.0.0"}
```

### Test 2: Go Back to React App
1. Go to your React app (usually `http://localhost:5173`)
2. Refresh the page (F5)
3. Navigate to "Add Waste Entry" → "Camera Detection" tab
4. The error should be gone! ✅

---

## 🔧 Alternative: Manual Start

If the batch file doesn't work, run these commands:

```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
python -m venv venv
venv\Scripts\activate
cd python_backend
pip install -r requirements.txt
python api_server.py
```

---

## ⚠️ Important Reminders

1. **Backend must be running BEFORE using camera detection**
2. **Keep the backend terminal window open** (don't close it)
3. **Start backend first, then use React app**
4. **If you close backend, React will show the error again**

---

## 🐛 Still Not Working?

### Check 1: Is Python installed?
```cmd
python --version
```
Should show Python 3.8 or higher.

### Check 2: Is port 5000 free?
```cmd
netstat -ano | findstr :5000
```
If something is using it, close that program.

### Check 3: Are dependencies installed?
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
pip install -r requirements.txt
```

---

## 📋 Quick Checklist

- [ ] Command Prompt opened
- [ ] Navigated to project folder
- [ ] Ran `start_backend.bat`
- [ ] See "Running on http://0.0.0.0:5000" message
- [ ] Browser test works (`http://localhost:5000/api/health`)
- [ ] React app refreshed
- [ ] Error message gone

---

## 🎉 Success!

Once you see "Running on http://0.0.0.0:5000" in the terminal, your backend is ready!

Go back to your React app and the camera detection should work perfectly! 🚀

---

**Need more help?** See:
- `TROUBLESHOOTING_BACKEND.md` - Detailed troubleshooting
- `START_BACKEND_NOW.md` - Quick start guide

