@echo off
setlocal
title God's Eye View
cd /d "%~dp0"

echo ============================================
echo   God's Eye View - Launcher
echo ============================================
echo.

if not exist node_modules (
  echo [Setup] First run detected - installing dependencies with "npm ci".
  echo         This can take a few minutes, please wait...
  echo.
  call npm ci > npm-ci-log.txt 2>&1
  if errorlevel 1 (
    type npm-ci-log.txt
    echo.
    echo [Error] npm ci failed. See the messages above for details.
    echo         Common causes: Node.js not installed/too old ^(need 24.x or 26.x^),
    echo         or no internet connection.
    echo         Full log saved to npm-ci-log.txt
    echo.
    pause
    exit /b 1
  )
  echo.
  echo [Setup] Dependencies installed.
  echo.
)

echo [Start] Launching the God's Eye View server...
echo         Your browser will open automatically in a few seconds.
echo         Keep this window open while you use the app - closing it stops the server.
echo.

start "" cmd /c "timeout /t 5 >nul & start http://localhost:4173/"

call npm run dev

echo.
echo Server stopped.
pause
