@echo off
echo ========================================
echo  EJECUTANDO FRONTEND - Flutter Windows
echo ========================================
echo.

cd stm_app

echo [1/3] Obteniendo dependencias...
call flutter pub get
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron obtener las dependencias
    pause
    exit /b 1
)

echo.
echo [2/3] Verificando dispositivos disponibles...
flutter devices

echo.
echo [3/3] Ejecutando app en Windows...
echo.
flutter run -d windows

pause
