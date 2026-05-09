@echo off
echo ========================================
echo  COMPILANDO FRONTEND - Flutter
echo ========================================
echo.
echo Selecciona la plataforma:
echo  1. Windows (exe)
echo  2. Web (html/js)
echo  3. Android (apk)
echo  4. Todas las anteriores
echo.
set /p choice="Ingresa tu opcion (1-4): "

cd stm_app

echo.
echo Obteniendo dependencias...
call flutter pub get
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron obtener las dependencias
    pause
    exit /b 1
)

if "%choice%"=="1" goto windows
if "%choice%"=="2" goto web
if "%choice%"=="3" goto android
if "%choice%"=="4" goto all
echo Opcion invalida
pause
exit /b 1

:windows
echo.
echo Compilando para Windows...
flutter build windows --release
echo.
echo Build completado en: stm_app\build\windows\x64\runner\Release\
pause
exit /b 0

:web
echo.
echo Compilando para Web...
flutter build web --release
echo.
echo Build completado en: stm_app\build\web\
echo Para probar: cd build\web ^&^& python -m http.server 8000
pause
exit /b 0

:android
echo.
echo Compilando APK para Android...
flutter build apk --release
echo.
echo APK generado en: stm_app\build\app\outputs\flutter-apk\app-release.apk
pause
exit /b 0

:all
echo.
echo ========================================
echo Compilando para TODAS las plataformas
echo ========================================

echo.
echo [1/3] Compilando Windows...
flutter build windows --release

echo.
echo [2/3] Compilando Web...
flutter build web --release

echo.
echo [3/3] Compilando Android APK...
flutter build apk --release

echo.
echo ========================================
echo  COMPILACION COMPLETADA
echo ========================================
echo.
echo Archivos generados:
echo  - Windows: stm_app\build\windows\x64\runner\Release\
echo  - Web:     stm_app\build\web\
echo  - Android: stm_app\build\app\outputs\flutter-apk\app-release.apk
echo.
pause
