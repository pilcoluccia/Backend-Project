# ⚡ INSTALACIÓN RÁPIDA - STM App

Guía simplificada para proyectos estudiantiles.

---

## ✅ **REQUISITOS**

Instala solo si no los tienes:

1. **Flutter** → https://docs.flutter.dev/get-started/install
2. **Node.js** → https://nodejs.org/
3. **Git** → https://git-scm.com/downloads

Verifica:
```bash
flutter --version
node --version
git --version
```

---

## 📥 **INSTALACIÓN (Primera vez)**

```bash
# 1. Clonar
git clone <URL-REPO>
cd Project2

# 2. Instalar dependencias Backend
cd backend
npm install
cd ..

# 3. Instalar dependencias Frontend
cd stm_app
flutter pub get
cd ..
```

✅ **Listo.** No necesitas configurar nada más.

---

## 🚀 **EJECUTAR**

### **Opción 1: Script automático (Recomendado)**
```bash
START-ALL.bat
```

### **Opción 2: Manual (2 terminales)**

**Terminal 1 - Backend:**
```bash
cd backend
node server.js
```

**Terminal 2 - Frontend:**
```bash
cd stm_app
flutter run -d chrome
```

---

## ✅ **VERIFICAR**

**Backend:**
```
http://localhost:5000/health
```

**Frontend:**
Chrome se abre automáticamente con la pantalla de login.

---

## 🛑 **DETENER**

Presiona `Ctrl+C` en cada terminal.

---

## 🔧 **PROBLEMAS COMUNES**

### Puerto 5000 ocupado:
```bash
netstat -ano | findstr :5000
taskkill /F /PID <PID>
```

### Limpiar Flutter:
```bash
cd stm_app
flutter clean
flutter pub get
```

### Reinstalar Backend:
```bash
cd backend
rm -rf node_modules
npm install
```

---

## 📝 **NOTAS**

- ✅ **Credenciales incluidas:** `serviceAccountKey.json` ya está en el repo (es privado)
- ✅ **No necesitas Firebase CLI** para ejecutar el proyecto
- ✅ **Todo funciona offline** excepto login/registro (usa Firebase Auth en la nube)

---

## 🎯 **RESUMEN**

```bash
# Primera vez
git clone <url>
cd Project2
cd backend && npm install && cd ..
cd stm_app && flutter pub get && cd ..

# Cada vez que trabajes
START-ALL.bat
```

**¡Eso es todo!** 🚀
