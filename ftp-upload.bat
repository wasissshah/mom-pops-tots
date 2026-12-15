@echo off
REM ============================================================
REM  MPT - upload the "deploy" folder to the hosting over FTP
REM  Double-click this file after build-deploy.bat has finished.
REM  First run creates ftp-settings.ini for your FTP login.
REM  Uses only curl.exe built into Windows - nothing to install.
REM ============================================================
cd /d "%~dp0"
title MPT FTP upload
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0ftp-upload.ps1"
echo.
pause
