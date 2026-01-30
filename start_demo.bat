@echo off
echo ========================================
echo   ANTIGRAVITY IoT DEMO - DUAL TERMINAL
echo ========================================
echo.
echo Starting Hardware Agent and Human Interface in parallel...
echo.
echo Press Ctrl+C to stop
echo.

start "Hardware Agent - Sensor Stream" cmd /k "python hardware_agent.py"
timeout /t 2 /nobreak >nul
start "Human Interface - AI Nudges" cmd /k "python human_interface.py"

echo.
echo ✅ Both terminals launched!
echo.
echo Check the new windows for:
echo   1. Hardware Agent - Live sensor telemetry
echo   2. Human Interface - AI-generated nudges
echo.
pause
