@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js nao encontrado. Instale o Node.js para abrir o projeto.
  pause
  exit /b 1
)

for /f %%i in ('powershell -NoProfile -Command "try { (Invoke-WebRequest -UseBasicParsing http://localhost:3035 -TimeoutSec 2).StatusCode } catch { 0 }"') do set STATUS=%%i

if "%STATUS%"=="200" (
  start "" "http://localhost:3035"
  endlocal
  exit /b 0
)

start "Estudo PRO Server" cmd /k "node scripts\serve-study.js"
powershell -NoProfile -Command "Start-Sleep -Seconds 2"
start "" "http://localhost:3035"

endlocal
