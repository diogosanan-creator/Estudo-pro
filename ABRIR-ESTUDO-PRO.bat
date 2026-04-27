@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js nao foi encontrado neste computador.
  echo Instale o Node.js e tente novamente.
  pause
  exit /b 1
)

for /f %%i in ('powershell -NoProfile -Command "try { (Invoke-WebRequest -UseBasicParsing http://localhost:3035 -TimeoutSec 2).StatusCode } catch { 0 }"') do set STATUS=%%i

if "%STATUS%"=="200" (
  start "" "http://localhost:3035"
  echo Projeto aberto no navegador.
  endlocal
  exit /b 0
)

echo Iniciando servidor do Estudo PRO...
start "Servidor Estudo PRO" cmd /k "node scripts\serve-study.js"
powershell -NoProfile -Command "Start-Sleep -Seconds 2"
start "" "http://localhost:3035"

echo Projeto aberto no navegador.
endlocal
