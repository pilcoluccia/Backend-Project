@echo off
echo ========================================
echo  DESPLEGANDO BACKEND - Cloud Functions
echo ========================================
echo.

REM Cambiar al directorio donde está el script
cd /d "%~dp0"

echo Directorio actual: %CD%
echo.

if not exist "functions" (
    echo ERROR: No se encuentra la carpeta 'functions'
    echo Asegurate de ejecutar este script desde la raiz del proyecto
    pause
    exit /b 1
)

echo [1/3] Instalando dependencias...
cd functions
call npm install
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron instalar las dependencias
    pause
    exit /b 1
)

echo.
echo [2/3] Verificando proyecto Firebase...
cd ..
firebase use default
if %errorlevel% neq 0 (
    echo ERROR: No se pudo seleccionar el proyecto Firebase
    echo.
    echo Ejecuta primero: firebase login
    pause
    exit /b 1
)

echo.
echo [3/3] Desplegando Cloud Functions...
firebase deploy --only functions
if %errorlevel% neq 0 (
    echo ERROR: Fallo el despliegue
    pause
    exit /b 1
)

echo.
echo ========================================
echo  DESPLIEGUE COMPLETADO EXITOSAMENTE
echo ========================================
echo.
echo Funciones desplegadas:
echo  - onUserRegistered
echo  - onUserDeleted
echo  - updateUserProfile
echo  - notifyTaskAssigned
echo  - checkDueDateReminders
echo  - markOverdueTasks
echo  - enrollAndJoinGroup
echo  - dropAndLeaveGroup
echo  - notifyNewMessage
echo  - createUnitWithGroup
echo  - getStudentStats
echo  - getLecturerReport
echo  - computeWeeklyStats
echo.
echo Verifica en: https://console.firebase.google.com/project/stm-app-cihe/functions
echo.
pause
