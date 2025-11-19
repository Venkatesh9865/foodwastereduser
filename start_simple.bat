@echo off
echo ========================================
echo Simple Fruit Detection (No Camera)
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Navigate to backend directory
cd python_backend

REM Install basic requirements
echo Installing requirements...
pip install flask flask-cors opencv-python numpy pathlib

REM Start simple API
echo.
echo ========================================
echo Starting Simple API on http://localhost:5000
echo ========================================
echo.
python simple_api.py

pause