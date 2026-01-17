@echo off
echo ========================================
echo   Запуск локального веб-сервера
echo ========================================
echo.
echo Запускаю PowerShell сервер...
echo.

powershell.exe -ExecutionPolicy Bypass -File "%~dp0start-server.ps1"

pause

