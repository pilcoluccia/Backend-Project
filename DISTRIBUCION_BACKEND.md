# Distribución Backend — 4 Personas × 3 Días
**Proyecto:** Student Task Management App  
**Tecnología backend:** Firebase Cloud Functions (Node.js)  
**Regla:** cada persona termina, entrega la carpeta `functions/` al siguiente. Sin ramas, sin paralelo.

---

## Por qué Cloud Functions

Firebase Data Connect maneja la BD, pero hay lógica que **no debe vivir en la app** porque:
- Se ejecutaría solo en el dispositivo del usuario (inseguro)
- Requiere acceso a datos de otros usuarios
- Debe correr aunque nadie esté conectado (tareas programadas)
- Debe dispararse automáticamente ante eventos del sistema

Cloud Functions corren en los servidores de Google, siempre disponibles.

---

## Orden de entrega

```
Persona 1 (Días 1–3)
    └── entrega functions/ con Auth + Users
         └── Persona 2 (Días 4–6)
              └── entrega functions/ con Tasks + Notificaciones
                   └── Persona 3 (Días 7–9)
                        └── entrega functions/ con Groups + Chat
                             └── Persona 4 (Días 10–12)
                                  └── entrega functions/ FINAL con Analytics + Deploy
```

---

## PERSONA 1 — Autenticación y Gestión de Usuarios (Días 1–3)

### Objetivo
Mover la creación de perfiles de usuario desde la app al servidor. Actualmente la app crea el perfil en la BD al hacer login — eso es frágil. El servidor debe hacerlo automáticamente.

### Funciones a implementar

#### 1.1 `onUserRegistered` — Auth Trigger
```
Tipo: Firebase Auth trigger (onCreate)
Cuándo se ejecuta: automáticamente cada vez que alguien se registra en Firebase Auth
Qué hace:
  1. Recibe el UID y email del nuevo usuario
  2. Llama a la Data Connect API para crear el registro en la tabla `user`
  3. Asigna rol 'student' por defecto (si el email termina en @cihe.edu y
     el dominio indica lecturer, asigna 'lecturer')
  4. Registra el evento en Cloud Logging
```

#### 1.2 `onUserDeleted` — Auth Trigger
```
Tipo: Firebase Auth trigger (onDelete)
Cuándo se ejecuta: cuando se elimina un usuario de Firebase Auth
Qué hace:
  1. Elimina el registro del usuario en la tabla `user`
  2. Esto activa el CASCADE en la BD que limpia enrollments, tasks, etc.
```

#### 1.3 `updateUserProfile` — HTTP Callable
```
Tipo: HTTP Callable (llamada desde la app)
Parámetros: { name, program, year, department, photoUrl }
Qué hace:
  1. Verifica que el usuario esté autenticado (token Firebase)
  2. Actualiza los campos del perfil en la tabla `user`
  3. Retorna el perfil actualizado
```

### Entregables al terminar
- Carpeta `functions/` inicializada con `firebase init functions`
- Los 3 archivos de función implementados y probados
- `functions/package.json` con dependencias instaladas
- Documentación de cómo se llama `updateUserProfile` desde la app

### Lo que NO debe tocar
- Nada fuera de la carpeta `functions/`
- No modificar la app Flutter

---

## PERSONA 2 — Gestión de Tareas y Notificaciones (Días 4–6)

### Objetivo
Automatizar el ciclo de vida de las tareas: notificar al estudiante cuando le asignan una tarea, recordarle antes de la fecha límite, y marcar tareas vencidas.

### Funciones a implementar

#### 2.1 `notifyTaskAssigned` — HTTP Callable
```
Tipo: HTTP Callable (llamada desde la app cuando el lecturer crea una tarea)
Parámetros: { taskId, assignedToId, taskTitle, dueDate }
Qué hace:
  1. Verifica que quien llama tiene rol 'lecturer'
  2. Crea una notificación en la tabla `notification` para el estudiante:
       title: "Nueva tarea asignada"
       body:  "Tienes una nueva tarea: [taskTitle]. Vence el [dueDate]."
       type:  "task"
       task_id: taskId
  3. (Opcional) Envía push notification via Firebase Cloud Messaging si el
     estudiante tiene token FCM registrado
```

#### 2.2 `checkDueDateReminders` — Scheduled Function
```
Tipo: Scheduled (cron) — se ejecuta todos los días a las 8:00 AM UTC
Qué hace:
  1. Consulta la tabla `task` buscando tareas donde:
       - due_date está entre ahora y ahora + 24 horas
       - status != 'Done'
  2. Para cada tarea encontrada, crea una notificación en `notification`:
       title: "Tarea próxima a vencer"
       body:  "[taskTitle] vence mañana."
       type:  "task"
  3. Evita duplicados verificando que no exista ya una notificación del mismo
     tipo para esa tarea en las últimas 24 horas
```

#### 2.3 `markOverdueTasks` — Scheduled Function
```
Tipo: Scheduled (cron) — se ejecuta todos los días a las 00:01 AM UTC
Qué hace:
  1. Busca tareas donde due_date < NOW() y status = 'Pending' o 'In Progress'
  2. Actualiza su status a 'Overdue' via Data Connect mutation UpdateTaskStatus
  3. Crea notificación para el estudiante:
       title: "Tarea vencida"
       body:  "[taskTitle] ha vencido."
       type:  "task"
```

### Entregables al terminar
- Las 3 funciones agregadas a la carpeta `functions/` que recibió de Persona 1
- Instrucciones de cómo el lecturer llama `notifyTaskAssigned` desde la app
- Las cron functions configuradas con Cloud Scheduler

### Lo que NO debe tocar
- Las funciones de Persona 1
- Nada fuera de `functions/`

---

## PERSONA 3 — Grupos y Chat (Días 7–9)

### Objetivo
Automatizar la gestión de grupos: cuando un estudiante se inscribe en una unidad, debe quedar automáticamente en el grupo de chat de esa unidad. Cuando alguien manda un mensaje, los demás deben ser notificados.

### Funciones a implementar

#### 3.1 `enrollAndJoinGroup` — HTTP Callable
```
Tipo: HTTP Callable (reemplaza la llamada directa a EnrollInUnit en la app)
Parámetros: { studentId, unitId }
Qué hace:
  1. Verifica que el estudiante no esté ya inscrito
  2. Llama a Data Connect: EnrollInUnit(studentId, unitId)
  3. Busca el grupo de la unidad: GetGroupForUnit(unitId)
  4. Si el grupo existe, llama a AddGroupMember(groupId, studentId, 'member')
  5. Si el grupo no existe, lo crea primero con CreateGroup, luego agrega al estudiante
  6. Retorna confirmación { enrolled: true, groupId }
```

#### 3.2 `dropAndLeaveGroup` — HTTP Callable
```
Tipo: HTTP Callable (reemplaza la llamada directa a DropUnit en la app)
Parámetros: { studentId, unitId }
Qué hace:
  1. Llama a Data Connect: DropUnit(studentId, unitId)
  2. Elimina al estudiante del grupo de la unidad
  3. Retorna confirmación { dropped: true }
```

#### 3.3 `notifyNewMessage` — HTTP Callable
```
Tipo: HTTP Callable (llamada desde la app al enviar mensaje)
Parámetros: { groupId, senderId, senderName, messageText }
Qué hace:
  1. Llama a Data Connect: SendMessage(groupId, senderId, messageText)
  2. Obtiene todos los miembros del grupo: ListGroupMembers(groupId)
  3. Para cada miembro que NO sea el sender, crea notificación:
       title: "Nuevo mensaje en [groupName]"
       body:  "[senderName]: [primeros 80 caracteres del mensaje]"
       type:  "message"
       group_id: groupId
  4. (Opcional) Envía push notification a cada miembro vía FCM
```

#### 3.4 `createUnitWithGroup` — HTTP Callable
```
Tipo: HTTP Callable (llamada desde el Lecturer Dashboard al crear unidad)
Parámetros: { code, name, credits, semester, maxStudents, description }
Qué hace:
  1. Verifica que quien llama tiene rol 'lecturer'
  2. Crea la unidad: CreateUnit(...)
  3. Crea el grupo de chat automáticamente: CreateGroup(unitName + " Group", unitId)
  4. Agrega al lecturer como admin del grupo: AddGroupMember(groupId, lecturerId, 'admin')
  5. Retorna { unitId, groupId }
```

### Entregables al terminar
- Las 4 funciones agregadas a `functions/` que recibió de Persona 2
- Nota de qué llamadas en la app deben cambiarse para usar estas funciones
  (EnrollInUnit, DropUnit, SendMessage, CreateUnit en los services)

### Lo que NO debe tocar
- Las funciones de Persona 1 y 2

---

## PERSONA 4 — Analytics, Reportes y Deploy Final (Días 10–12)

### Objetivo
Calcular estadísticas de progreso para estudiantes y lecturers, y hacer el deploy final de todas las funciones a producción.

### Funciones a implementar

#### 4.1 `getStudentStats` — HTTP Callable
```
Tipo: HTTP Callable (llamada desde la app en la pantalla de perfil/dashboard)
Parámetros: { studentId }
Qué hace:
  1. Obtiene todas las tareas del estudiante
  2. Calcula y retorna:
     {
       totalTasks: número total,
       completedTasks: tareas con status 'Done',
       pendingTasks: tareas con status 'Pending',
       inProgressTasks: tareas 'In Progress',
       overdueTasks: tareas vencidas,
       completionRate: porcentaje (completadas / total),
       totalEstimatedHours: suma de estimated_hours,
       totalCompletedHours: suma de completed_hours,
       tasksByPriority: { High: n, Medium: n, Low: n },
       tasksByUnit: [ { unitCode, unitName, completed, total } ]
     }
```

#### 4.2 `getLecturerReport` — HTTP Callable
```
Tipo: HTTP Callable (llamada desde el Lecturer Dashboard)
Parámetros: { lecturerId, unitId (opcional) }
Qué hace:
  1. Verifica que quien llama tiene rol 'lecturer'
  2. Para cada unidad del lecturer (o solo la unitId indicada):
     - Obtiene todos los estudiantes inscritos
     - Para cada estudiante: total de tareas, completadas, pendientes
  3. Retorna:
     {
       units: [
         {
           unitCode, unitName,
           totalStudents: n,
           averageCompletion: porcentaje,
           students: [
             { name, email, studentId, completed, total, overdue }
           ]
         }
       ]
     }
```

#### 4.3 `computeWeeklyStats` — Scheduled Function
```
Tipo: Scheduled (cron) — todos los domingos a las 23:59 UTC
Qué hace:
  1. Para cada estudiante activo, calcula sus stats de la semana
  2. Las guarda en una tabla de resumen (o en un documento de Firestore auxiliar)
  3. Genera notificación semanal para el estudiante:
       title: "Resumen semanal"
       body:  "Esta semana completaste X de Y tareas (Z%)."
       type:  "general"
```

#### 4.4 Deploy Final
```
Qué hace:
  1. Revisa que todas las funciones de Personas 1, 2 y 3 estén sin errores
  2. Corre: firebase deploy --only functions
  3. Verifica en Firebase Console que todas las funciones estén activas
  4. Prueba cada función con datos reales
  5. Documenta las URLs de las HTTP Callable functions para que la app las use
```

### Entregables finales
- Todas las funciones desplegadas y activas en Firebase Console
- Documento con las URLs/nombres de cada Callable function
- Resultado de pruebas (qué funciona, qué tuvo que ajustarse)

---

## Resumen de funciones por persona

| # | Persona | Días | Funciones | Tipo |
|---|---------|------|-----------|------|
| 1 | Auth & Users | 1–3 | `onUserRegistered`, `onUserDeleted`, `updateUserProfile` | Auth trigger + HTTP |
| 2 | Tasks & Notifs | 4–6 | `notifyTaskAssigned`, `checkDueDateReminders`, `markOverdueTasks` | HTTP + Scheduled |
| 3 | Groups & Chat | 7–9 | `enrollAndJoinGroup`, `dropAndLeaveGroup`, `notifyNewMessage`, `createUnitWithGroup` | HTTP |
| 4 | Analytics & Deploy | 10–12 | `getStudentStats`, `getLecturerReport`, `computeWeeklyStats` + deploy | HTTP + Scheduled |

---

## Setup inicial (antes de que empiece Persona 1)

Alguien debe correr esto una sola vez:
```bash
# En la raíz del proyecto (d:\Proyectos\Lucia\Project2)
firebase init functions
# Seleccionar: JavaScript, No ESLint, Yes install dependencies
```
Esto crea la carpeta `functions/` que se pasa de persona en persona.

---

## Cómo se conectan las Functions con la BD

Las Cloud Functions **no acceden a PostgreSQL directamente**. Usan la misma API de Data Connect que usa la app:

```javascript
// Ejemplo en una Cloud Function
const { initializeApp } = require('firebase-admin/app');
const fetch = require('node-fetch');

// Llamar a una operación GraphQL de Data Connect
async function callDataConnect(operationName, variables, idToken) {
  const response = await fetch(
    'https://firebasedataconnect.googleapis.com/v1beta/projects/stm-app-cihe/locations/us-east4/services/stm-app-cihe-service/connectors/example:executeGraphql',
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${idToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ operationName, variables })
    }
  );
  return response.json();
}
```

---

*Distribución diseñada para trabajo secuencial sin control de versiones*  
*Proyecto STM — CIHE — Abril 2026*
