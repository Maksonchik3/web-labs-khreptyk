@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js не встановлено. Завантаж LTS з https://nodejs.org і запусти цей файл знову. & pause & exit /b)
if not exist node_modules (echo Встановлення залежностей... & call npm install)
start "" cmd /c "timeout /t 3 >nul & start http://localhost:3000"
echo Сервер ЛР6 запускається. Щоб зупинити - Ctrl+C.
call npm start
pause
