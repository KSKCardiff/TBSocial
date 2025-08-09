\
@echo off
setlocal

where node >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
  echo Node.js yüklu degil. Lutfen https://nodejs.org sitesinden LTS surumunu kurun.
  pause
  exit /b 1
)

echo Bagimliliklar yukleniyor...
npm i

echo Gelistirme sunucusu baslatiliyor...
npm run dev
