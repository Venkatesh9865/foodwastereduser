@echo off
echo ========================================
echo Simple Camera Test
echo ========================================
echo.

REM Activate virtual environment
if exist "venv\Scripts\activate.bat" (
    call venv\Scripts\activate.bat
) else (
    echo Please run start_backend.bat first to create virtual environment
    pause
    exit /b 1
)

cd python_backend

echo Testing camera...
python simple_camera_test.py

pause