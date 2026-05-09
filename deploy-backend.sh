#!/bin/bash

echo "========================================"
echo " DESPLEGANDO BACKEND - Cloud Functions"
echo "========================================"
echo ""

cd functions

echo "[1/3] Instalando dependencias..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: No se pudieron instalar las dependencias"
    exit 1
fi

echo ""
echo "[2/3] Verificando proyecto Firebase..."
cd ..
firebase use default
if [ $? -ne 0 ]; then
    echo "ERROR: No se pudo seleccionar el proyecto Firebase"
    exit 1
fi

echo ""
echo "[3/3] Desplegando Cloud Functions..."
firebase deploy --only functions
if [ $? -ne 0 ]; then
    echo "ERROR: Falló el despliegue"
    exit 1
fi

echo ""
echo "========================================"
echo " DESPLIEGUE COMPLETADO EXITOSAMENTE"
echo "========================================"
echo ""
echo "Funciones desplegadas:"
echo " - onUserRegistered"
echo " - onUserDeleted"
echo " - updateUserProfile"
echo " - notifyTaskAssigned"
echo " - checkDueDateReminders"
echo " - markOverdueTasks"
echo " - enrollAndJoinGroup"
echo " - dropAndLeaveGroup"
echo " - notifyNewMessage"
echo " - createUnitWithGroup"
echo " - getStudentStats"
echo " - getLecturerReport"
echo " - computeWeeklyStats"
echo ""
echo "Verifica en: https://console.firebase.google.com/project/stm-app-cihe/functions"
echo ""
