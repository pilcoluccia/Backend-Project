# 🚀 STM Backend API

Backend REST API para el Student Task Management App.

## 📋 Tecnologías

- **Node.js** + **Express** (Servidor HTTP)
- **Firebase Admin SDK** (Autenticación)
- **Firestore** (Base de datos NoSQL)

---

## 🔧 Instalación y Configuración

### 1. Instalar dependencias

```bash
cd backend
npm install
```

### 2. Configurar credenciales de Firebase

**Opción A: Usar archivo de credenciales (Recomendado para desarrollo)**

1. Ve a [Firebase Console](https://console.firebase.google.com/project/stm-app-cihe/settings/serviceaccounts/adminsdk)
2. Click en "Generate New Private Key"
3. Guarda el archivo como `backend/config/serviceAccountKey.json`
4. **NO lo subas a Git** (ya está en .gitignore)

**Opción B: Usar variable de entorno**

```bash
# Windows CMD
set GOOGLE_APPLICATION_CREDENTIALS=C:\ruta\completa\al\serviceAccountKey.json

# Windows PowerShell
$env:GOOGLE_APPLICATION_CREDENTIALS="C:\ruta\completa\al\serviceAccountKey.json"

# Linux/Mac
export GOOGLE_APPLICATION_CREDENTIALS="/ruta/completa/al/serviceAccountKey.json"
```

### 3. Configurar variables de entorno

```bash
# Copia el archivo de ejemplo
copy .env.example .env

# Edita .env y ajusta si es necesario
```

---

## ▶️ Ejecutar el servidor

### Windows (Fácil)

```bash
# Doble click en:
start-server.bat
```

### Manual

```bash
cd backend
node server.js
```

### Con auto-restart (desarrollo)

```bash
npm run dev
```

El servidor se levantará en: **http://localhost:5000**

---

## 📡 API Endpoints

### Health Check

```http
GET http://localhost:5000/
GET http://localhost:5000/health
```

### Usuarios

```http
POST   /api/users/create              # Crear usuario
GET    /api/users/:uid                # Obtener usuario por UID
GET    /api/users                     # Listar todos los usuarios
PUT    /api/users/:uid/profile        # Actualizar perfil
PUT    /api/users/:uid/role           # Cambiar rol (admin only)
DELETE /api/users/:uid                # Eliminar usuario
```

### Tareas

```http
POST   /api/tasks                     # Crear tarea
GET    /api/tasks/user/:userId        # Tareas de un usuario
GET    /api/tasks/unit/:unitId        # Tareas de una unidad
GET    /api/tasks/due-soon            # Tareas próximas a vencer
GET    /api/tasks/overdue             # Tareas vencidas
PUT    /api/tasks/:taskId/status      # Actualizar estado
DELETE /api/tasks/:taskId             # Eliminar tarea
```

### Unidades

```http
POST   /api/units                     # Crear unidad
GET    /api/units                     # Listar unidades
GET    /api/units/code/:code          # Buscar por código
GET    /api/units/:unitId             # Obtener unidad
DELETE /api/units/:unitId             # Eliminar unidad
```

### Inscripciones

```http
POST   /api/enrollments               # Inscribir estudiante
GET    /api/enrollments/student/:id   # Inscripciones de estudiante
GET    /api/enrollments/unit/:id      # Estudiantes de una unidad
DELETE /api/enrollments                # Dar de baja
```

### Notificaciones

```http
POST   /api/notifications                    # Crear notificación
GET    /api/notifications/user/:userId       # Listar notificaciones
PUT    /api/notifications/:id/read           # Marcar como leída
PUT    /api/notifications/user/:userId/read-all  # Marcar todas
DELETE /api/notifications/:id                # Eliminar
```

---

## 🔐 Autenticación

Todas las rutas (excepto `/` y `/health`) requieren un token de Firebase Auth.

**Header requerido:**

```http
Authorization: Bearer <FIREBASE_ID_TOKEN>
```

**Cómo obtener el token desde Flutter:**

```dart
final user = FirebaseAuth.instance.currentUser;
final token = await user?.getIdToken();

final response = await http.get(
  Uri.parse('http://localhost:5000/api/users'),
  headers: {'Authorization': 'Bearer $token'},
);
```

---

## 📦 Estructura del Proyecto

```
backend/
├── config/
│   └── firebase.js              # Configuración Firebase Admin
├── middleware/
│   └── auth.js                  # Verificación de tokens
├── routes/
│   ├── users.js                 # Endpoints de usuarios
│   ├── tasks.js                 # Endpoints de tareas
│   ├── units.js                 # Endpoints de unidades
│   ├── enrollments.js           # Endpoints de inscripciones
│   └── notifications.js         # Endpoints de notificaciones
├── .env.example                 # Variables de entorno (ejemplo)
├── .gitignore                   # Archivos a ignorar en Git
├── package.json                 # Dependencias
├── server.js                    # Punto de entrada
├── start-server.bat             # Script para Windows
└── README.md                    # Este archivo
```

---

## 🌐 Desplegar a AWS

### Opción 1: EC2 (Máquina virtual)

1. Crear instancia EC2 con Ubuntu
2. Instalar Node.js:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
3. Subir el código:
   ```bash
   scp -r backend ubuntu@<IP>:/home/ubuntu/
   ```
4. Instalar PM2 (gestor de procesos):
   ```bash
   sudo npm install -g pm2
   pm2 start server.js --name stm-backend
   pm2 startup
   pm2 save
   ```
5. Configurar puerto 80/443 con Nginx o abrir puerto 5000 en Security Group

### Opción 2: Elastic Beanstalk (PaaS)

1. Instalar EB CLI:
   ```bash
   pip install awsebcli
   ```
2. Inicializar:
   ```bash
   eb init
   ```
3. Crear entorno:
   ```bash
   eb create stm-backend-prod
   ```
4. Desplegar:
   ```bash
   eb deploy
   ```

### Opción 3: Lambda + API Gateway (Serverless)

Requiere adaptar el código para usar el framework Serverless o AWS SAM.

---

## 🧪 Probar el API

### Con CURL

```bash
# Health check
curl http://localhost:5000/

# Listar usuarios (requiere token)
curl -H "Authorization: Bearer <TOKEN>" http://localhost:5000/api/users
```

### Con Postman

1. Importa la colección desde `postman_collection.json` (si existe)
2. O crea requests manualmente con los endpoints de arriba

### Con Thunder Client (VS Code)

Instala la extensión Thunder Client y crea requests.

---

## 🐛 Troubleshooting

### Error: "Cannot find module 'express'"

```bash
npm install
```

### Error: "Firebase app not initialized"

Verifica que el archivo `serviceAccountKey.json` exista en `config/` o que la variable `GOOGLE_APPLICATION_CREDENTIALS` esté configurada.

### Error: "Port 5000 already in use"

Cambia el puerto en `.env`:

```
PORT=3000
```

### Error: "Invalid token"

El token de Firebase expiró. Obtén uno nuevo desde Flutter:

```dart
await FirebaseAuth.instance.currentUser?.getIdToken(true);
```

---

## 📞 Soporte

Para problemas o preguntas sobre el backend:

1. Revisa los logs del servidor
2. Verifica que Firestore esté configurado en Firebase Console
3. Confirma que las credenciales sean correctas

---

**¡Backend listo para desarrollo y producción!** 🎉
