@echo off
setlocal
title Teh SariWangi - Next.js Dev Server
cd /d "%~dp0"

set "PORT=3000"
set "URL=http://localhost:%PORT%"

echo ==================================================
echo   Teh SariWangi - Next.js Landing Page ^& Katalog
echo ==================================================
echo.

where npm >nul 2>nul
if not %errorlevel%==0 (
  echo [ERROR] Node.js / npm tidak ditemukan di PATH.
  echo Silakan instal Node.js terlebih dahulu di https://nodejs.org
  pause
  goto :end
)

if not exist "node_modules" (
  echo Menginstal dependensi Next.js pertama kali...
  call npm install
  if not %errorlevel%==0 (
    echo [ERROR] Gagal menjalankan npm install.
    pause
    goto :end
  )
  echo.
)

echo Menjalankan Next.js di %URL% ...
echo Tekan Ctrl+C untuk menghentikan server.
echo.
start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process '%URL%'"
call npm run dev

:end
endlocal
