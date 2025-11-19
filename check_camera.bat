@echo off
echo Checking camera...

if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
)

cd python_backend
python check_camera.py

pause