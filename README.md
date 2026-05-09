# 🎓 Student Task Management App - CIHE

Sistema completo de gestión de tareas académicas para estudiantes, lecturers y administradores.

---

## 🚀 Inicio Rápido

### **Backend (Cloud Functions)**
```bash
# Windows:
deploy-backend.bat

# Mac/Linux/Git Bash:
./deploy-backend.sh
```

### **Frontend (Flutter App)**
```bash
# Ejecutar en Windows:
run-frontend-windows.bat

# Ejecutar en Web:
run-frontend-web.bat

# Ejecutar en Android:
run-frontend-android.bat

# Compilar para producción:
build-frontend.bat
```

📖 **Guía completa:** Lee [COMO_EJECUTAR.md](COMO_EJECUTAR.md)

---

## 📁 Estructura del Proyecto

```
Project2/
├── stm_app/                          # Frontend Flutter
│   ├── lib/
│   │   ├── pages/                    # Páginas de la app
│   │   │   ├── admin_*.dart          # Páginas de Admin (4)
│   │   │   ├── lecturer_*.dart       # Páginas de Lecturer (2)
│   │   │   ├── dashboard_page.dart   # Páginas de Student (6)
│   │   │   └── ...
│   │   ├── services/                 # Servicios (Auth, Tasks)
│   │   └── dataconnect_generated/    # SDK de Data Connect (36 ops)
│   └── pubspec.yaml
│
├── functions/                        # Backend Cloud Functions
│   ├── src/
│   │   ├── auth.js                   # 3 funciones de Auth
│   │   ├── tasks.js                  # 3 funciones de Tasks
│   │   ├── groups.js                 # 4 funciones de Groups
│   │   ├── analytics.js              # 3 funciones de Analytics
│   │   └── dataconnect.js            # Helper para Data Connect
│   ├── index.js                      # Exporta las 13 funciones
│   └── package.json
│
├── dataconnect/                      # Firebase Data Connect
│   └── example/
│       └── connector.gql             # 36 operaciones GraphQL
│
├── deploy-backend.bat/.sh            # Scripts de despliegue
├── run-frontend-*.bat                # Scripts para ejecutar la app
├── build-frontend.bat                # Script para compilar
└── COMO_EJECUTAR.md                  # Guía completa
```

---

## 🎯 Funcionalidades

### **Por Rol:**

| Rol | Funcionalidades |
|-----|----------------|
| **Student** | Dashboard, Calendario, Tareas, Unidades, Analytics, Perfil |
| **Lecturer** | Dashboard, Crear/asignar tareas, Ver estudiantes, Progreso |
| **Admin** | Dashboard del sistema, Gestión de usuarios, Gestión de unidades, Envío de notificaciones |

### **Backend (Automático):**
- ✅ Crear perfil al registrarse
- ✅ Notificaciones al asignar tareas
- ✅ Recordatorios diarios (8:00 AM UTC)
- ✅ Marcar tareas vencidas (00:01 AM UTC)
- ✅ Resumen semanal (domingos 23:59 UTC)
- ✅ Gestión automática de grupos
- ✅ Reportes de progreso

---

## 🛠️ Tecnologías

- **Frontend:** Flutter 3.x (Dart)
- **Backend:** Firebase Cloud Functions (Node.js 20)
- **Base de Datos:** PostgreSQL 18 (Cloud SQL)
- **API:** Firebase Data Connect (GraphQL)
- **Auth:** Firebase Authentication
- **Hosting:** Firebase

---

## 📊 Estado del Proyecto

| Componente | Estado |
|------------|--------|
| Frontend Student | ✅ 100% (6 páginas) |
| Frontend Lecturer | ✅ 100% (3 páginas) |
| Frontend Admin | ✅ 100% (4 páginas) |
| Data Connect | ✅ 100% (36 operaciones) |
| Cloud Functions | ✅ 100% (13 funciones) |
| Base de Datos | ✅ 100% (8 tablas) |

**TOTAL: Proyecto completo y listo para producción** 🎉

---

## 📱 Plataformas Soportadas

- ✅ Windows (Aplicación de escritorio)
- ✅ Web (Chrome, Firefox, Safari)
- ✅ Android (APK)
- ✅ iOS (requiere Mac para compilar)

---

## 🔐 Usuarios de Prueba

| Email | Rol | Descripción |
|-------|-----|-------------|
| admin@cihe.edu | Admin | Acceso completo al sistema |
| lecturer@cihe.edu | Lecturer | Crear tareas, ver estudiantes |
| pilco.luccia@gmail.com | Student | Vista de estudiante |
| student@cihe.edu | Student | Vista de estudiante |

---

## 📖 Documentación

- [COMO_EJECUTAR.md](COMO_EJECUTAR.md) - Guía completa de instalación y ejecución
- [DISTRIBUCION_BACKEND.md](DISTRIBUCION_BACKEND.md) - Arquitectura del backend
- [DICCIONARIO_DE_DATOS.md](DICCIONARIO_DE_DATOS.md) - Schema de la base de datos
- [ENTREGABLE_LUCIA.md](ENTREGABLE_LUCIA.md) - Documentación de entrega

---

## 🌐 URLs del Proyecto

- **Firebase Console:** https://console.firebase.google.com/project/stm-app-cihe
- **Cloud Functions:** https://console.firebase.google.com/project/stm-app-cihe/functions
- **Database:** https://console.cloud.google.com/sql/instances?project=stm-app-cihe

---

## 👥 Créditos

**Proyecto:** Student Task Management App  
**Cliente:** Crown Institute of Higher Education (CIHE)  
**Metodología:** Agile Scrum (Sprints de 2 semanas)  
**Año:** 2026

---

## 📞 Soporte

Para problemas o preguntas, revisa:
1. [COMO_EJECUTAR.md](COMO_EJECUTAR.md) - Sección "Solución de Problemas"
2. Firebase Console → Functions → Logs
3. Flutter doctor (`flutter doctor`)

---

**¡Proyecto listo para producción!** 🚀
