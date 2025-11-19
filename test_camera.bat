@echo off
echo ========================================
echo Testing Camera and Fruit Detection
echo ========================================
echo.

REM Activate virtual environment
if exist "venv\Scripts\activate.bat" (
    echo Activating virtual environment...
    call venv\Scripts\activate.bat
) else (
    echo Virtual environment not found. Please run start_backend.bat first.
    pause
    exit /b 1
)

REM Navigate to backend directory
cd python_backend

REM Run test script
echo.
echo Running camera and detection tests...
echo.
python test_camera_detection.py

echo.
echo Test completed!
pause