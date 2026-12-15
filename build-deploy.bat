@echo off
REM ============================================================
REM  MPT - build the site and prepare the "deploy" folder
REM  Double-click this file. When it says DONE, upload the
REM  contents of the "deploy" folder to the server.
REM ============================================================

cd /d "%~dp0"
title MPT build and deploy folder

echo.
echo [1/3] Installing packages if needed...
if not exist "node_modules" (
    call npm install
    if errorlevel 1 goto :failed
)

echo.
echo [2/3] Building the site (this takes about a minute)...
call npm run build
if errorlevel 1 goto :failed

echo.
echo [3/3] Preparing the deploy folder...
if exist "deploy" rmdir /s /q "deploy"
xcopy ".next\standalone" "deploy" /e /i /h /q /y >nul
if errorlevel 1 goto :failed
xcopy ".next\static" "deploy\.next\static" /e /i /h /q /y >nul
if errorlevel 1 goto :failed
xcopy "public" "deploy\public" /e /i /h /q /y >nul
if errorlevel 1 goto :failed
> "deploy\app.js" echo require('./server.js');

if not exist "deploy\server.js" goto :failed

echo.
echo ============================================================
echo  DONE. The deploy folder is ready:
echo  %~dp0deploy
echo.
echo  Next steps:
echo   1. Upload everything inside "deploy" (including the hidden
echo      .next folder) to:
echo      /home/momspopstots/public_html/uat.momspopstots.com/
echo   2. Make sure API_URL and API_TOKEN are set on the host.
echo   3. Restart the app: touch tmp/restart.txt in that folder.
echo ============================================================
echo.
start "" explorer "%~dp0deploy"
pause
exit /b 0

:failed
echo.
echo ============================================================
echo  FAILED - read the messages above.
echo  Common causes: a code error (fix it, then run again) or
echo  not enough free space on drive C:.
echo ============================================================
echo.
pause
exit /b 1
