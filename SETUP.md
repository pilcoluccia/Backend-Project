# 🚀 GUÍA DE INSTALACIÓN - STM App

Esta guía te ayudará a clonar y ejecutar el proyecto en cualquier computadora desde cero.

---

## 📋 **ARQUITECTURA DEL PROYECTO**

```
┌─────────────────────────────────────┐
│  TU COMPUTADORA (LOCAL)             │
├─────────────────────────────────────┤
│  Terminal 1: Backend Express        │
│  → Node.js + Express                │
│  → Puerto 5000                      │
│                                     │
│  Terminal 2: Frontend Flutter       │
│  → Flutter Web/Desktop              │
│  → Chrome o Windows App             │
└─────────────────────────────────────┘
           ↕ ↕ ↕ (HTTP)
┌─────────────────────────────────────┐
│  FIREBASE (NUBE) ☁️                 │
├─────────────────────────────────────┤
│  • Firebase Authentication          │
│    (Login y Registro)               │
│                                     │
│  • Cloud Firestore                  │
│    (Base de datos NoSQL)            │
└─────────────────────────────────────┘
```

**IMPORTANTE:** Backend y Frontend se ejecutan LOCALMENTE. Solo Firebase Auth y Firestore están en la nube.

---

## ✅ **REQUISITOS PREVIOS**

Antes de empezar, instala:

### 1. **Flutter** (para el frontend)
```bash
flutter --version
```
- Si no está instalado: https://docs.flutter.dev/get-started/install
- Versión recomendada: 3.0 o superior

### 2. **Node.js y npm** (para el backend)
```bash
node --version
npm --version
```
- Si no está instalado: https://nodejs.org/
- Versión recomendada: Node 18 o superior

### 3. **Git**
```bash
git --version
```

### 4. **Un navegador** (Chrome recomendado)

---

## 📥 **PASO 1: CLONAR EL REPOSITORIO**

```bash
git clone <URL_DEL_REPOSITORIO>
cd Project2
```

---

## 🔑 **PASO 2: CONFIGURAR CREDENCIALES DE FIREBASE**

⚠️ **Este es el paso MÁS IMPORTANTE**

El proyecto necesita credenciales de Firebase para conectarse a la base de datos.

### 2.1. Obtener el archivo de credenciales:

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona el proyecto: **`stm-app-cihe`**
3. Click en el ⚙️ (Settings) → **Project Settings**
4. Ve a la pestaña **Service Accounts**
5. Click en **"Generate New Private Key"**
6. Se descargará un archivo JSON (aprox. 2 KB)

### 2.2. Guardar el archivo en el proyecto:

Renombra el archivo descargado a `serviceAccountKey.json` y guárdalo en:

```
backend/config/serviceAccountKey.json
```

La ruta completa debe ser:
```
Project2/
└── backend/
    └── config/
        └── serviceAccountKey.json  ← AQUÍ
```

### 2.3. Verificar que existe:

**Windows:**
```cmd
dir backend\config\serviceAccountKey.json
```

**Mac/Linux:**
```bash
ls -la backend/config/serviceAccountKey.json
```

Si ves el archivo listado, ✅ correcto. Si no, repite el paso 2.1.

⚠️ **IMPORTANTE:** Este archivo NO se sube a Git (está en .gitignore). Cada persona que clone el proyecto debe descargarlo.

---

## 📦 **PASO 3: INSTALAR DEPENDENCIAS**

### 3.1. Backend (Node.js):

```bash
cd backend
npm install
```

Espera a que termine (30 segundos - 1 minuto).

Deberías ver:
```
added XXX packages
```

### 3.2. Frontend (Flutter):

```bash
cd ../stm_app
flutter pub get
```

Espera a que termine (1-3 minutos la primera vez).

Deberías ver al final:
```
Got dependencies!
```

### 3.3. Volver a la raíz:

```bash
cd ..
```

---

## ▶️ **PASO 4: LEVANTAR EL PROYECTO**

Necesitas **2 TERMINALES ABIERTAS** simultáneamente.

### 🟦 **TERMINAL 1: Backend**

**Windows (usando el script):**
```cmd
cd backend
start-server.bat
```

**Mac/Linux (manual):**
```bash
cd backend
node server.js
```

**✅ DEBERÍAS VER:**
```
╔════════════════════════════════════════════════════╗
║        STM BACKEND API - SERVIDOR ACTIVO          ║
╚════════════════════════════════════════════════════╝

🚀 Servidor escuchando en: http://localhost:5000
📅 Iniciado: [fecha y hora]

Endpoints disponibles:
├─ GET  /                        (Health check)
├─ GET  /health                  (Status)
├─ POST /api/users/create        (Crear usuario)
...
```

⚠️ **IMPORTANTE:** DEJA ESTA TERMINAL ABIERTA. Si la cierras, el backend se detiene.

---

### 🟩 **TERMINAL 2: Frontend**

Abre una **NUEVA TERMINAL** (la del backend sigue corriendo).

**Para ejecutar en Chrome (recomendado):**
```bash
cd stm_app
flutter run -d chrome
```

**Para ejecutar en Windows Desktop:**
```bash
cd stm_app
flutter run -d windows
```

**Para ver dispositivos disponibles:**
```bash
flutter devices
```

**Primera vez:** La compilación tardará 1-3 minutos. Las siguientes veces serán más rápidas.

**✅ DEBERÍAS VER:**
```
Launching lib\main.dart on Chrome in debug mode...
...
Flutter run key commands.
...
```

Y **Chrome se abrirá automáticamente** con la app.

---

## 🧪 **PASO 5: VERIFICAR QUE TODO FUNCIONA**

### 5.1. Backend funcionando:

Abre en tu navegador:
```
http://localhost:5000/health
```

Deberías ver:
```json
{"status":"healthy","uptime":XX.XX}
```

### 5.2. Frontend funcionando:

Deberías ver la **pantalla de login** de la app en Chrome.

### 5.3. Probar login:

Intenta crear una cuenta nueva o usa:
- Email: `admin@cihe.com` (si existe)
- O crea una cuenta nueva

---

## 🛑 **DETENER EL PROYECTO**

Cuando termines de trabajar:

1. **Frontend:** Presiona `Ctrl+C` en la terminal del frontend
2. **Backend:** Presiona `Ctrl+C` en la terminal del backend

O simplemente cierra las terminales.

---

## 🔧 **SOLUCIÓN DE PROBLEMAS COMUNES**

### ❌ Error: "Puerto 5000 ya está en uso"

Significa que el backend ya está corriendo o algo más usa el puerto 5000.

**Windows:**
```powershell
# Ver qué proceso usa el puerto 5000
netstat -ano | findstr :5000

# Matar el proceso (reemplaza PID con el número que aparece)
taskkill /F /PID <PID>
```

**Mac/Linux:**
```bash
# Matar proceso en puerto 5000
lsof -ti:5000 | xargs kill -9
```

Luego vuelve a ejecutar `node server.js`

---

### ❌ Error: "serviceAccountKey.json not found"

Falta el archivo de credenciales de Firebase.

**Solución:** Ve al PASO 2 y descarga el archivo.

---

### ❌ Error: "Failed to get dependencies" (Flutter)

```bash
cd stm_app
flutter clean
flutter pub get
```

---

### ❌ Error: "CORS policy" en Chrome

El backend no está corriendo o la URL está mal configurada.

**Verifica:**
1. Backend esté corriendo en http://localhost:5000
2. En `stm_app/lib/services/api_service.dart` línea 7:
   ```dart
   static const String baseUrl = 'http://localhost:5000/api';
   ```

---

### ❌ Backend se ejecuta pero aparecen errores en la terminal

**Error común:** "Firebase Admin SDK initialization failed"

**Causa:** Archivo `serviceAccountKey.json` incorrecto o corrupto.

**Solución:**
1. Borra `backend/config/serviceAccountKey.json`
2. Descarga uno nuevo desde Firebase Console (PASO 2)

---

### ❌ Flutter no encuentra dispositivos

```bash
flutter doctor
```

Este comando te dirá qué falta instalar.

Para Chrome:
```bash
flutter devices
```

Deberías ver `Chrome (web)` en la lista.

---

## 📁 **ESTRUCTURA DEL PROYECTO**

```
Project2/
│
├── backend/                      # Backend Express (Node.js)
│   ├── config/
│   │   ├── firebase.js          # Configuración de Firebase Admin
│   │   └── serviceAccountKey.json  # ⚠️ CREDENCIALES (NO SUBIR A GIT)
│   │
│   ├── routes/                  # Endpoints de la API
│   │   ├── users.js             # /api/users/*
│   │   ├── tasks.js             # /api/tasks/*
│   │   ├── units.js             # /api/units/*
│   │   ├── enrollments.js       # /api/enrollments/*
│   │   ├── notifications.js     # /api/notifications/*
│   │   └── studySessions.js     # /api/study-sessions/*
│   │
│   ├── middleware/
│   │   └── auth.js              # Verificación de tokens
│   │
│   ├── scripts/
│   │   └── syncUsers.js         # Script para sincronizar usuarios
│   │
│   ├── server.js                # ⭐ Archivo principal del backend
│   ├── package.json
│   └── start-server.bat         # Script para Windows
│
├── stm_app/                     # Frontend Flutter
│   ├── lib/
│   │   ├── main.dart            # Punto de entrada
│   │   │
│   │   ├── pages/               # Pantallas de la app
│   │   │   ├── login_page.dart
│   │   │   ├── register_page.dart
│   │   │   ├── home_page.dart   # Dashboard estudiante
│   │   │   ├── tasks_page.dart
│   │   │   ├── calendar_page.dart
│   │   │   ├── lecturer_*.dart  # Páginas de profesor
│   │   │   └── admin_*.dart     # Páginas de admin
│   │   │
│   │   ├── services/
│   │   │   ├── api_service.dart # ⭐ Cliente HTTP para backend
│   │   │   └── auth_service.dart # Lógica de autenticación
│   │   │
│   │   ├── analytics.dart
│   │   └── study.dart
│   │
│   └── pubspec.yaml             # Dependencias de Flutter
│
├── SETUP.md                     # ⭐ Esta guía
├── README.md                    # Información general
└── .gitignore                   # Archivos que no se suben a Git
```

---

## 🔐 **ARCHIVOS SENSIBLES (NO SUBIR A GIT)**

Estos archivos **NUNCA** deben estar en el repositorio Git:

- ❌ `backend/config/serviceAccountKey.json` (credenciales de Firebase)
- ❌ `backend/node_modules/` (dependencias de Node)
- ❌ `stm_app/.dart_tool/` (cache de Flutter)
- ❌ `stm_app/build/` (archivos compilados)
- ❌ Cualquier archivo `.env`

Todos estos ya están en `.gitignore`. Solo asegúrate de NO quitarlos del `.gitignore`.

---

## 🎯 **RESUMEN - COMANDOS RÁPIDOS**

### Primera vez (instalación):
```bash
# 1. Clonar
git clone <url>
cd Project2

# 2. Descargar serviceAccountKey.json y guardarlo en backend/config/

# 3. Instalar dependencias
cd backend && npm install && cd ..
cd stm_app && flutter pub get && cd ..
```

### Cada vez que trabajes:
```bash
# Terminal 1 - Backend
cd backend
start-server.bat  # Windows
# O: node server.js  # Mac/Linux

# Terminal 2 - Frontend (en otra terminal)
cd stm_app
flutter run -d chrome
```

---

## 📞 **¿NECESITAS AYUDA?**

Si sigues teniendo problemas:

1. **Verifica pre-requisitos:** `flutter doctor` y `node --version`
2. **Revisa esta guía** sección "Solución de problemas"
3. **Verifica que `serviceAccountKey.json` exista** en `backend/config/`
4. **Asegúrate de tener 2 terminales abiertas** (backend + frontend)

---

## ✅ **CHECKLIST FINAL**

Antes de empezar a trabajar, verifica:

- [ ] Flutter instalado (`flutter --version`)
- [ ] Node.js instalado (`node --version`)
- [ ] Repositorio clonado
- [ ] `backend/config/serviceAccountKey.json` existe
- [ ] Dependencias de backend instaladas (`npm install`)
- [ ] Dependencias de Flutter instaladas (`flutter pub get`)
- [ ] Backend corriendo (Terminal 1)
- [ ] Frontend corriendo (Terminal 2)
- [ ] http://localhost:5000/health responde
- [ ] Pantalla de login visible en Chrome

---

**¡Listo! Ya puedes trabajar en el proyecto.** 🚀

Para más información sobre la arquitectura y funcionalidades, lee el [README.md](README.md)
