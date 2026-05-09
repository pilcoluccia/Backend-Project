@echo off
echo ========================================
echo  EJECUTANDO FRONTEND - Flutter Web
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
echo [2/3] Compilando para web...
echo.
echo La app se abrira automaticamente en tu navegador
echo URL: http://localhost:XXXX (el puerto se mostrara abajo)
echo.

echo [3/3] Ejecutando app en navegador...
flutter run -d chrome

pause
