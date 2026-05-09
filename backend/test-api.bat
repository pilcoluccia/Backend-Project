@echo off
echo ========================================
echo  PROBANDO API - STM Backend
echo ========================================
echo.

echo [1] Health Check...
curl http://localhost:5000/
echo.
echo.

echo [2] Status...
curl http://localhost:5000/health
echo.
echo.

echo ========================================
echo NOTA: Para probar endpoints protegidos
echo necesitas un token de Firebase Auth
echo.
echo Ejemplo:
echo curl -H "Authorization: Bearer TU_TOKEN" http://localhost:5000/api/users
echo ========================================
echo.
pause
