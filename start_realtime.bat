@echo off
echo ========================================
echo Starting Real-time Food Detection
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Creating virtual environment...
    python -m venv venv
    echo.
)

REM Activate virtual environment
echo Activating virtual environment...
call venv\Scripts\activate.bat

REM Navigate to backend directory
cd python_backend

REM Check if requirements are installed
echo Checking dependencies...
pip show opencv-python >nul 2>&1
if errorlevel 1 (
    echo Installing dependencies...
    pip install -r requirements.txt
    echo.
)

REM Start real-time detection
echo.
echo ========================================
echo Starting Real-time Detection
echo Press 'q' to quit
echo ========================================
echo.
python realtime_detection.py

pause

