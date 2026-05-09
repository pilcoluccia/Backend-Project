# ✅ CHECKLIST - Antes de clonar el proyecto

Usa esta lista para asegurarte de que todo esté listo.

---

## 📋 **PRE-INSTALACIÓN (en la nueva PC)**

Verifica que tengas instalado:

### 1. Flutter
```bash
flutter --version
```
- [ ] Versión 3.0 o superior instalada
- [ ] Si no: https://docs.flutter.dev/get-started/install

### 2. Node.js y npm
```bash
node --version
npm --version
```
- [ ] Node.js versión 18 o superior
- [ ] Si no: https://nodejs.org/

### 3. Git
```bash
git --version
```
- [ ] Git instalado
- [ ] Si no: https://git-scm.com/downloads

### 4. Chrome (recomendado)
- [ ] Google Chrome instalado

---

## 📥 **DESPUÉS DE CLONAR**

### 1. Obtener credenciales de Firebase
- [ ] Ir a [Firebase Console](https://console.firebase.google.com/)
- [ ] Proyecto: `stm-app-cihe`
- [ ] Settings → Service Accounts → Generate New Private Key
- [ ] Descargar el archivo JSON
- [ ] Guardar como `backend/config/serviceAccountKey.json`
- [ ] Verificar que existe: `dir backend\config\serviceAccountKey.json`

### 2. Instalar dependencias Backend
```bash
cd backend
npm install
```
- [ ] Sin errores
- [ ] Mensaje "added XXX packages"

### 3. Instalar dependencias Frontend
```bash
cd stm_app
flutter pub get
```
- [ ] Sin errores
- [ ] Mensaje "Got dependencies!"

---

## ▶️ **PRIMER EJECUCIÓN**

### Terminal 1 - Backend
```bash
cd backend
start-server.bat  # Windows
# O: node server.js  # Mac/Linux
```
- [ ] Mensaje "STM BACKEND API - SERVIDOR ACTIVO"
- [ ] Sin errores rojos
- [ ] http://localhost:5000/health responde

### Terminal 2 - Frontend
```bash
cd stm_app
flutter run -d chrome
```
- [ ] Compila sin errores
- [ ] Chrome se abre automáticamente
- [ ] Pantalla de login visible

---

## 🧪 **VERIFICACIÓN FINAL**

- [ ] Backend corriendo (Terminal 1 abierta)
- [ ] Frontend corriendo (Terminal 2 abierta)
- [ ] http://localhost:5000/health responde JSON
- [ ] Pantalla de login visible en Chrome
- [ ] Puedo crear una cuenta nueva
- [ ] Puedo hacer login

---

## ❌ **SI ALGO FALLA**

Lee la sección **"SOLUCIÓN DE PROBLEMAS"** en [SETUP.md](SETUP.md)

Errores comunes:
- Puerto 5000 en uso → Ver SETUP.md
- serviceAccountKey.json no encontrado → Paso 1 de "Después de clonar"
- Errores de Flutter → `flutter clean && flutter pub get`
- Errores de npm → Borrar `node_modules/` y ejecutar `npm install`

---

## ⚡ **INICIO RÁPIDO (después de la primera vez)**

**Opción 1: Script automático (Windows)**
```bash
START-ALL.bat
```

**Opción 2: Manual**
```bash
# Terminal 1
cd backend && start-server.bat

# Terminal 2 (nueva terminal)
cd stm_app && flutter run -d chrome
```

---

✅ **Si todos los checks están marcados, el proyecto está funcionando correctamente.**
