# Quick Start Guide - Food Wastes Project

## 🚀 Fast Setup (5 Minutes)

### Prerequisites Check
```cmd
node --version    # Should show v16+ 
python --version  # Should show v3.8+
```

### 1. Frontend Setup (First Terminal)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
npm install
npm run dev
```

### 2. Backend Setup (Second Terminal)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
python -m venv venv
venv\Scripts\activate
cd python_backend
pip install -r requirements.txt
python api_server.py
```

### 3. Test Real-time Detection (Optional - Third Terminal)
```cmd
cd "C:\Users\HP\OneDrive\Desktop\Food Wastes"
venv\Scripts\activate
cd python_backend
python realtime_detection.py
```

## ✅ Verification

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health
- Real-time Detection: Camera window should open

## 🎯 What You Can Do

1. **Capture Images**: Use camera to capture food photos
2. **Detect Food**: AI identifies vegetables, fruits, breads
3. **Real-time Mode**: Continuous detection with live preview
4. **API Integration**: Connect React frontend to Python backend

## 📝 Notes

- Keep both terminals running for full functionality
- Camera permissions may be requested on first use
- Images saved in `python_backend/captured_images/`

For detailed setup, see `SETUP_GUIDE.md`

