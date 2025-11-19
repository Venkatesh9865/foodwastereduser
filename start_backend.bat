@echo off
echo ========================================
echo Starting Food Detection Backend Server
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
pip show flask >nul 2>&1
if errorlevel 1 (
    echo Installing dependencies...
    pip install -r requirements.txt
    echo.
)

REM Start the API server
echo.
echo ========================================
echo Starting API Server on http://localhost:5000
echo ========================================
echo.
python api_server.py

pause

