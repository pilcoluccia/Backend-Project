@echo off
echo ========================================
echo  INICIANDO BACKEND - STM API Server
echo ========================================
echo.

REM Cambiar al directorio donde está el script
cd /d "%~dp0"

echo Directorio actual: %CD%
echo.

REM Verificar que existe package.json
if not exist "package.json" (
    echo ERROR: No se encuentra package.json
    echo Asegurate de ejecutar este script desde la carpeta backend
    pause
    exit /b 1
)

REM Verificar si existen las dependencias
if not exist "node_modules" (
    echo [1/2] Instalando dependencias (primera vez)
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: No se pudieron instalar las dependencias
        pause
        exit /b 1
    )
    echo.
)

REM Verificar archivo .env
if not exist ".env" (
    echo ADVERTENCIA: No se encuentra el archivo .env
    echo Copiando .env.example a .env...
    copy .env.example .env
    echo.
    echo IMPORTANTE: Edita el archivo .env con tu configuracion
    echo.
)

echo [2/2] Iniciando servidor
echo.
node server.js

pause
