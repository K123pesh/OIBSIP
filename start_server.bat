@echo off
title TechNova & OIBSIP Projects Local Server
echo ====================================================================
echo      Starting Local Web Server for Web Development Projects
echo ====================================================================
echo.

:: Try starting python server
where python >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [SUCCESS] Python is installed.
    echo Starting Python HTTP server on port 8080 (binding to 127.0.0.1)...
    echo The website will open automatically. Keep this terminal open!
    echo.
    start http://127.0.0.1:8080
    python -m http.server 8080 --bind 127.0.0.1
    goto end
)

:: Try starting node http-server
where npx >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo [SUCCESS] Node.js is installed.
    echo Starting npx http-server on port 8080 (binding to 127.0.0.1)...
    echo The website will open automatically. Keep this terminal open!
    echo.
    start http://127.0.0.1:8080
    npx http-server -p 8080 -a 127.0.0.1
    goto end
)

echo [WARNING] Neither Python nor Node.js (npx) was found in your system PATH.
echo.
echo Launching index.html directly using your default web browser instead...
echo.
start "" "%~dp0index.html"
pause

:end
