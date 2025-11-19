# Food Wastes Project - Complete Structure

## 📁 Project Directory Structure

```
Food Wastes/
│
├── 📂 src/                          # React Frontend
│   ├── 📂 pages/                   # Page components
│   │   ├── Dashboard.tsx
│   │   ├── Settings.tsx
│   │   ├── AddWaste.tsx
│   │   ├── FoodWaste.tsx
│   │   ├── Analytics.tsx
│   │   ├── Profile.tsx
│   │   ├── Schedule.tsx
│   │   ├── Login.tsx
│   │   └── SignUp.tsx
│   │
│   ├── 📂 components/              # Reusable components
│   │   ├── Layout.tsx
│   │   └── 📂 UI/                 # UI components
│   │
│   ├── 📂 styles/                 # CSS styles
│   ├── 📂 assets/                 # Images, logos
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # Entry point
│   └── index.css
│
├── 📂 python_backend/              # Python Backend (NEW)
│   ├── 📄 camera_capture.py       # Camera capture module
│   ├── 📄 food_detector.py        # AI food detection
│   ├── 📄 realtime_detection.py   # Real-time detection
│   ├── 📄 api_server.py           # Flask API server
│   ├── 📄 config.py               # Configuration
│   ├── 📄 requirements.txt        # Python dependencies
│   ├── 📄 README.md               # Backend documentation
│   ├── 📄 .gitignore             # Git ignore rules
│   │
│   ├── 📂 captured_images/        # Auto-created: Saved images
│   ├── 📂 uploads/                # Auto-created: Uploaded images
│   └── 📂 models/                 # Auto-created: ML models (future)
│
├── 📂 public/                      # Static files
├── 📂 dist/                        # Build output
├── 📂 node_modules/                # Node dependencies
│
├── 📄 package.json                 # Node.js dependencies
├── 📄 package-lock.json
├── 📄 vite.config.ts              # Vite configuration
├── 📄 tsconfig.json               # TypeScript config
├── 📄 tailwind.config.js          # Tailwind CSS config
├── 📄 eslint.config.js            # ESLint config
│
├── 📄 SETUP_GUIDE.md              # Detailed setup instructions
├── 📄 QUICK_START.md              # Quick start guide
├── 📄 PROJECT_STRUCTURE.md        # This file
└── 📄 README.md                   # Main project README

```

## 🔄 Data Flow

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Camera    │────────▶│   Python     │────────▶│   React     │
│  (Laptop)   │         │   Backend    │         │  Frontend   │
└─────────────┘         └──────────────┘         └─────────────┘
                              │
                              │ AI Detection
                              ▼
                        ┌──────────────┐
                        │   Results    │
                        │  (JSON/DB)   │
                        └──────────────┘
```

## 🎯 Component Responsibilities

### Frontend (React)
- **User Interface**: Display food waste data, settings, analytics
- **API Integration**: Communicate with Python backend
- **User Experience**: Forms, dashboards, visualizations

### Backend (Python)
- **Camera Capture**: Access laptop camera, capture images
- **AI Detection**: Identify vegetables, fruits, breads
- **API Server**: REST endpoints for frontend communication
- **Image Storage**: Save captured and detected images

## 🔌 Integration Points

### API Endpoints (Backend → Frontend)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/health` | GET | Health check |
| `/api/camera/capture` | POST | Capture image |
| `/api/camera/preview` | GET | Get preview |
| `/api/detect/upload` | POST | Detect from upload |
| `/api/detect/capture` | POST | Capture & detect |
| `/api/history` | GET/DELETE | Detection history |

### Frontend Integration Example

```javascript
// In React component
const captureAndDetect = async () => {
  const response = await fetch('http://localhost:5000/api/detect/capture', {
    method: 'POST'
  });
  const result = await response.json();
  // Use result.detections, result.summary, etc.
};
```

## 📊 File Types & Purposes

### Python Files
- `.py` - Python source code
- `requirements.txt` - Python package dependencies
- `.gitignore` - Git ignore patterns

### React/TypeScript Files
- `.tsx` - React TypeScript components
- `.ts` - TypeScript files
- `.css` - Stylesheets
- `package.json` - Node.js dependencies

### Configuration Files
- `vite.config.ts` - Vite build tool config
- `tsconfig.json` - TypeScript compiler config
- `tailwind.config.js` - Tailwind CSS config
- `config.py` - Python backend config

### Documentation
- `.md` - Markdown documentation files

## 🗂️ Auto-Generated Directories

These directories are created automatically when you run the code:

- `python_backend/captured_images/` - Camera captures
- `python_backend/uploads/` - User uploaded images
- `python_backend/models/` - ML model files (future)
- `dist/` - Frontend build output
- `node_modules/` - Node.js packages
- `venv/` - Python virtual environment (if created)

## 🔐 Security Notes

- Never commit `venv/` or `node_modules/` to git
- Keep API keys in environment variables
- Use `.gitignore` for sensitive files
- Validate all user inputs in API

## 🚀 Deployment Structure

### Development
```
Frontend: localhost:5173 (Vite dev server)
Backend:  localhost:5000 (Flask dev server)
```

### Production (Future)
```
Frontend: Static files (Nginx/CDN)
Backend:  WSGI server (Gunicorn/uWSGI)
Database: PostgreSQL/MongoDB (optional)
Storage:  Cloud storage (AWS S3, etc.)
```

## 📝 Next Steps for Enhancement

1. **Database Integration**: Add SQLite/PostgreSQL for persistent storage
2. **ML Model Integration**: Replace color-based detection with YOLO/TensorFlow
3. **Authentication**: Add user authentication system
4. **Cloud Storage**: Integrate cloud storage for images
5. **Real-time Updates**: WebSocket support for live updates
6. **Mobile App**: React Native version

