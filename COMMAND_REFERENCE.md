# Command Prompt Reference Guide

## 📋 Quick Command Reference

### Navigate to Project
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
```

---

## 🎯 Setup Commands

### 1. Frontend Setup (One-time)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
npm install
```

### 2. Backend Setup (One-time)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
python -m venv venv
venv\Scripts\activate
cd python_backend
pip install -r requirements.txt
```

---

## 🚀 Running the Application

### Option A: Using Batch Files (Easiest)

**Start Backend API:**
```cmd
start_backend.bat
```

**Start Real-time Detection:**
```cmd
start_realtime.bat
```

**Start Frontend:**
```cmd
npm run dev
```

### Option B: Manual Commands

#### Terminal 1 - Frontend
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
npm run dev
```

#### Terminal 2 - Backend API
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python api_server.py
```

#### Terminal 3 - Real-time Detection (Optional)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python realtime_detection.py
```

---

## 🧪 Testing Commands

### Test Camera Capture
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python camera_capture.py
```

### Test Food Detector
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python food_detector.py
```

### Run Examples
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python example_usage.py
```

---

## 🔧 Utility Commands

### Check Python Version
```cmd
python --version
```

### Check Node Version
```cmd
node --version
```

### Activate Virtual Environment
```cmd
venv\Scripts\activate
```

### Deactivate Virtual Environment
```cmd
deactivate
```

### Install Python Dependencies
```cmd
cd python_backend
pip install -r requirements.txt
```

### Install Frontend Dependencies
```cmd
npm install
```

### Update Python Packages
```cmd
venv\Scripts\activate
cd python_backend
pip install --upgrade -r requirements.txt
```

---

## 🌐 API Testing Commands

### Test Health Endpoint
```cmd
curl http://localhost:5000/api/health
```

### Capture and Detect (using curl)
```cmd
curl -X POST http://localhost:5000/api/detect/capture
```

### Get Detection History
```cmd
curl http://localhost:5000/api/history
```

---

## 📁 Directory Navigation

### Go to Project Root
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
```

### Go to Python Backend
```cmd
cd python_backend
```

### Go to Frontend Source
```cmd
cd src
```

### List Files
```cmd
dir
```

### List Files with Details
```cmd
dir /w
```

---

## 🐛 Troubleshooting Commands

### Check if Port is in Use
```cmd
netstat -ano | findstr :5000
```

### Kill Process on Port (replace PID)
```cmd
taskkill /PID <process_id> /F
```

### Check Python Packages
```cmd
venv\Scripts\activate
pip list
```

### Reinstall Python Dependencies
```cmd
venv\Scripts\activate
cd python_backend
pip uninstall -r requirements.txt -y
pip install -r requirements.txt
```

### Clear npm Cache
```cmd
npm cache clean --force
```

### Reinstall Frontend Dependencies
```cmd
rmdir /s /q node_modules
npm install
```

---

## 💾 Build Commands

### Build Frontend for Production
```cmd
npm run build
```

### Preview Production Build
```cmd
npm run preview
```

### Lint Frontend Code
```cmd
npm run lint
```

---

## 📝 VS Code Integration

### Open in VS Code
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
code .
```

### Open Specific File
```cmd
code python_backend\api_server.py
```

---

## 🔍 Useful PowerShell Commands (Alternative)

If using PowerShell instead of CMD:

### Activate Virtual Environment (PowerShell)
```powershell
.\venv\Scripts\Activate.ps1
```

### Run Multiple Commands
```powershell
# Start backend in background
Start-Process python -ArgumentList "python_backend\api_server.py"
```

---

## 📌 Quick Copy-Paste Commands

### Complete Setup (Copy all at once)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
npm install
python -m venv venv
venv\Scripts\activate
cd python_backend
pip install -r requirements.txt
cd ..
```

### Start Everything (3 separate terminals)
```cmd
# Terminal 1
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes" && npm run dev

# Terminal 2
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes" && venv\Scripts\activate && cd python_backend && python api_server.py

# Terminal 3
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes" && venv\Scripts\activate && cd python_backend && python realtime_detection.py
```

---

## ⚠️ Important Notes

1. **Always activate virtual environment** before running Python scripts
2. **Keep terminals open** while servers are running
3. **Use separate terminals** for frontend and backend
4. **Check camera permissions** if camera doesn't work
5. **Ensure ports 5000 and 5173** are not in use by other applications

---

## 🆘 Getting Help

If commands don't work:
1. Check you're in the correct directory
2. Verify Python/Node are installed
3. Ensure virtual environment is activated
4. Check error messages in terminal
5. Refer to SETUP_GUIDE.md for detailed instructions

