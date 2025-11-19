@echo off
echo ========================================
echo Camera Fix Tool
echo ========================================
echo.

echo Checking camera access...

if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
) else (
    echo Installing OpenCV...
    pip install opencv-python
)

cd python_backend

echo.
echo Running camera diagnostics...
python fix_camera.py

echo.
echo If camera still not working:
echo 1. Close Skype, Teams, other camera apps
echo 2. Check Windows Camera privacy settings
echo 3. Run as administrator
echo 4. Restart computer

pause