@echo off
echo ========================================
echo   STM APP - DOCKER
echo ========================================
echo.
echo Levantando Backend + Frontend con Docker...
echo.
echo Primera vez: Tardara 5-10 minutos
echo Siguientes veces: 30 segundos
echo.
pause

docker-compose up --build

pause
