# 🚀 Guía Completa: Cómo Ejecutar el Proyecto

## 📋 Requisitos Previos

### **1. Node.js y npm**
- Descarga desde: https://nodejs.org/
- Instala la versión LTS (Long Term Support)
- Verifica: `node --version` y `npm --version`

### **2. Firebase CLI**
```bash
npm install -g firebase-tools
firebase login
```

### **3. Flutter**
- Descarga desde: https://flutter.dev/docs/get-started/install
- Agrega Flutter al PATH
- Verifica: `flutter --version`
- Ejecuta: `flutter doctor` para verificar la instalación

---

## 🔥 LEVANTAR EL BACKEND (Cloud Functions)

### **Opción A: Usar el script automático (Recomendado)**

#### En Windows:
```bash
# Doble click en el archivo o ejecuta en CMD:
deploy-backend.bat
```

#### En Mac/Linux/Git Bash:
```bash
chmod +x deploy-backend.sh
./deploy-backend.sh
```

### **Opción B: Paso a paso manual**

```bash
# 1. Ir a la carpeta functions
cd functions

# 2. Instalar dependencias
npm install

# 3. Volver a la raíz del proyecto
cd ..

# 4. Desplegar a Firebase
firebase deploy --only functions
```

### **Verificar que funcionó:**
1. Ve a https://console.firebase.google.com/project/stm-app-cihe/functions
2. Deberías ver 13 funciones en estado "Active" ✅

---

## 📱 LEVANTAR EL FRONTEND (Flutter App)

### **Opción 1: Ejecutar en Windows (Aplicación de Escritorio)**

```bash
# Doble click en:
run-frontend-windows.bat

# O ejecuta manualmente:
cd stm_app
flutter pub get
flutter run -d windows
```

### **Opción 2: Ejecutar en Navegador Web**

```bash
# Doble click en:
run-frontend-web.bat

# O ejecuta manualmente:
cd stm_app
flutter pub get
flutter run -d chrome
```

La app se abrirá automáticamente en Chrome en `http://localhost:XXXXX`

### **Opción 3: Ejecutar en Android (Celular/Emulador)**

**Primero conecta tu celular Android:**
1. Activa "Opciones de desarrollador" en tu celular
2. Activa "Depuración USB"
3. Conecta el cable USB
4. Autoriza la conexión en el celular

**O inicia el emulador de Android:**
1. Abre Android Studio
2. AVD Manager → Start emulator

**Luego ejecuta:**
```bash
# Doble click en:
run-frontend-android.bat

# O ejecuta manualmente:
cd stm_app
flutter pub get
flutter run
```

### **Opción 4: Compilar para producción**

```bash
# Doble click en:
build-frontend.bat

# Sigue las instrucciones en pantalla
```

Esto generará:
- **Windows:** `stm_app\build\windows\x64\runner\Release\stm_app.exe`
- **Web:** `stm_app\build\web\` (súbelo a un servidor web)
- **Android:** `stm_app\build\app\outputs\flutter-apk\app-release.apk`

---

## 🧪 PROBAR EL SISTEMA COMPLETO

### **Test 1: Registro de usuario**
1. Ejecuta el frontend
2. Registra un nuevo usuario con email que contenga "admin", "lecturer" o nada (student)
3. Verifica en Firebase Console → Authentication que el usuario se creó
4. Verifica en Firebase Console → Functions → Logs que `onUserRegistered` se ejecutó
5. La app debería mostrar las páginas según el rol

### **Test 2: Crear tarea (Lecturer)**
1. Inicia sesión como lecturer (email con "lecturer")
2. Ve a la página "Tasks"
3. Selecciona una unidad
4. Selecciona un estudiante
5. Crea una tarea
6. Verifica que el estudiante reciba una notificación

### **Test 3: Verificar cron jobs**
1. Ve a Firebase Console → Functions
2. Busca `checkDueDateReminders` y `markOverdueTasks`
3. Estas se ejecutarán automáticamente todos los días

---

## 📊 URLs Importantes

| Servicio | URL |
|----------|-----|
| Firebase Console | https://console.firebase.google.com/project/stm-app-cihe |
| Cloud Functions | https://console.firebase.google.com/project/stm-app-cihe/functions |
| Authentication | https://console.firebase.google.com/project/stm-app-cihe/authentication |
| Database (Cloud SQL) | https://console.cloud.google.com/sql/instances?project=stm-app-cihe |
| Data Connect | https://console.firebase.google.com/project/stm-app-cihe/dataconnect |

---

## 🐛 Solución de Problemas

### **Error: "firebase: command not found"**
```bash
# Instala Firebase CLI:
npm install -g firebase-tools
firebase login
```

### **Error: "flutter: command not found"**
- Instala Flutter desde https://flutter.dev/docs/get-started/install
- Agrega Flutter al PATH
- Reinicia la terminal

### **Error: "No se pueden instalar las dependencias (npm)"**
```bash
# Limpia la caché:
cd functions
rm -rf node_modules
rm package-lock.json
npm install
```

### **Error: "No se pueden obtener dependencias (Flutter)"**
```bash
# Limpia y reinstala:
cd stm_app
flutter clean
flutter pub get
```

### **Error al desplegar Cloud Functions**
```bash
# Verifica que estés logueado:
firebase login

# Verifica el proyecto:
firebase projects:list
firebase use stm-app-cihe

# Intenta desplegar solo una función para probar:
firebase deploy --only functions:onUserRegistered
```

### **La app no se conecta a Firebase**
1. Verifica que `stm_app/lib/firebase_options.dart` existe
2. Verifica que el archivo `.firebaserc` tenga el proyecto correcto
3. Ejecuta `flutter clean` y `flutter pub get`

---

## ✅ Checklist de Verificación

### **Backend:**
- [ ] Node.js instalado (`node --version`)
- [ ] Firebase CLI instalado (`firebase --version`)
- [ ] Logueado en Firebase (`firebase login`)
- [ ] Dependencias instaladas (`cd functions && npm install`)
- [ ] Cloud Functions desplegadas (`firebase deploy --only functions`)
- [ ] 13 funciones activas en Firebase Console

### **Frontend:**
- [ ] Flutter instalado (`flutter --version`)
- [ ] Flutter doctor sin errores críticos (`flutter doctor`)
- [ ] Dependencias instaladas (`cd stm_app && flutter pub get`)
- [ ] App ejecutándose en al menos una plataforma
- [ ] Login funciona
- [ ] Navegación por roles funciona (student/lecturer/admin)

---

## 📞 ¿Necesitas ayuda?

Si algo no funciona:
1. Revisa los logs en Firebase Console → Functions → Logs
2. Revisa la terminal donde ejecutaste los comandos
3. Verifica que todas las dependencias estén instaladas

---

**¡Listo! Tu proyecto está completo y funcionando.** 🎉
