@echo off
echo ========================================
echo   STM APP - INICIO COMPLETO
echo ========================================
echo.
echo Este script abre 2 terminales:
echo   1. Backend (Express - Puerto 5000)
echo   2. Frontend (Flutter - Chrome)
echo.
pause

echo.
echo [1/2] Abriendo Backend...
start cmd /k "cd /d "%~dp0backend" && echo ===== BACKEND ===== && start-server.bat"

echo [2/2] Esperando 3 segundos antes de abrir Frontend...
timeout /t 3 /nobreak >nul

echo Abriendo Frontend...
start cmd /k "cd /d "%~dp0stm_app" && echo ===== FRONTEND ===== && flutter run -d chrome"

echo.
echo ========================================
echo   AMBOS COMPONENTES INICIADOS
echo ========================================
echo.
echo Backend: http://localhost:5000
echo Frontend: Se abrirá en Chrome
echo.
echo Para detener: Cierra las ventanas de terminal
echo               o presiona Ctrl+C en cada una
echo.
pause
