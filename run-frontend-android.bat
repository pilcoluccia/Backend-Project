@echo off
echo ========================================
echo  EJECUTANDO FRONTEND - Flutter Android
echo ========================================
echo.
echo IMPORTANTE: Conecta tu celular Android via USB
echo           O abre el emulador de Android
echo.
pause

cd stm_app

echo [1/3] Obteniendo dependencias...
call flutter pub get
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron obtener las dependencias
    pause
    exit /b 1
)

echo.
echo [2/3] Verificando dispositivos Android conectados...
adb devices

echo.
echo [3/3] Ejecutando app en Android...
flutter run

pause
