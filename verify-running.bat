@echo off
echo Checking if backend (port 8000) is running...
netstat -an | findstr :8000
if %errorlevel% == 0 (
    echo Backend is running on port 8000
) else (
    echo Backend is NOT running on port 8000
)

echo.
echo Checking if frontend (port 3000) is running...
netstat -an | findstr :3000
if %errorlevel% == 0 (
    echo Frontend is running on port 3000
) else (
    echo Frontend is NOT running on port 3000
)

echo.
echo To access the application:
echo - Backend API: http://localhost:8000
echo - Frontend UI: http://localhost:3000
echo - API Documentation: http://localhost:8000/docs
echo.
echo To stop the servers, run: taskkill /F /T /PID 2200 (backend) and taskkill /F /T /PID 14696 (frontend)