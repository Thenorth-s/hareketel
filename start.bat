@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. https://nodejs.org adresinden kur, sonra tekrar dene.
  pause
  exit /b
)
start "Yapboz sunucusu" cmd /k node server.js
timeout /t 2 /nobreak >nul
start "" "http://localhost:8010/gesture-puzzle.html"
