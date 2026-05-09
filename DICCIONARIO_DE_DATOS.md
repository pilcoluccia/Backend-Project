# Diccionario de Datos — Student Task Management App
**Base de datos:** Cloud SQL (PostgreSQL 18)  
**Servicio Firebase:** `stm-app-cihe-service`  
**Instancia Cloud SQL:** `stm-app-cihe-instance`  
**Base de datos:** `stm-app-cihe-database`  
**Región:** `us-east4`  
**Acceso:** Firebase Data Connect (GraphQL) — no se accede con SQL directo desde la app

---

## Índice de Tablas

| Tabla SQL | Tipo GraphQL | Descripción |
|-----------|--------------|-------------|
| `user` | `User` | Usuarios del sistema (estudiantes y lecturers) |
| `unit` | `Unit` | Unidades/materias del programa académico |
| `enrollment` | `Enrollment` | Inscripciones de estudiantes en unidades |
| `task` | `Task` | Tareas asignadas a estudiantes |
| `group` | `Group` | Grupos de estudio por unidad |
| `group_member` | `GroupMember` | Miembros de cada grupo |
| `message` | `Message` | Mensajes del chat grupal |
| `notification` | `Notification` | Notificaciones para usuarios |

---

## 1. Tabla `user`

**Descripción:** Almacena todos los usuarios del sistema. Un usuario puede ser estudiante (`student`) o profesor (`lecturer`). El campo `uid` corresponde al UID de Firebase Authentication — es el vínculo entre Firebase Auth y la base de datos.

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `id` | `UUID` | `UUID` | NO | PK, auto-generado | Identificador único interno de PostgreSQL |
| `uid` | `TEXT` | `String!` | NO | UNIQUE | UID de Firebase Authentication |
| `email` | `TEXT` | `String!` | NO | UNIQUE | Correo electrónico del usuario |
| `name` | `TEXT` | `String!` | NO | — | Nombre completo |
| `role` | `TEXT` | `String!` | NO | — | Rol: `'student'` o `'lecturer'` |
| `created_at` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha de creación del perfil |
| `photo_url` | `TEXT` | `String` | SÍ | — | URL de foto de perfil |
| `student_id` | `TEXT` | `String` | SÍ | UNIQUE | Código de estudiante (ej: `STU001`) |
| `program` | `TEXT` | `String` | SÍ | — | Programa académico (ej: `'Computer Science'`) |
| `year` | `INTEGER` | `Int` | SÍ | — | Año de estudio (1, 2, 3…) |
| `department` | `TEXT` | `String` | SÍ | — | Departamento académico |

**Relaciones:** Es referenciada por `unit.lecturer_id`, `enrollment.student_id`, `task.assigned_to_id`, `task.created_by_id`, `group_member.user_id`, `message.sender_id`, `notification.user_id`.

**Nota importante:** Cuando un usuario hace login por primera vez, la app crea automáticamente su registro en esta tabla usando `uid` de Firebase Auth. El campo `id` (UUID de PostgreSQL) es el que se usa para todas las relaciones internas.

---

## 2. Tabla `unit`

**Descripción:** Representa una unidad académica (materia/asignatura). Cada unidad tiene un profesor responsable y puede tener múltiples estudiantes inscritos.

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `id` | `UUID` | `UUID` | NO | PK, auto-generado | Identificador único interno |
| `code` | `TEXT` | `String!` | NO | UNIQUE | Código de la unidad (ej: `'CS101'`) |
| `name` | `TEXT` | `String!` | NO | — | Nombre completo de la unidad |
| `lecturer_id` | `UUID` | `User!` | NO | FK → `user.id` | Profesor asignado |
| `credits` | `INTEGER` | `Int!` | NO | — | Créditos académicos |
| `semester` | `TEXT` | `String!` | NO | — | Semestre (ej: `'Semester 1 2026'`) |
| `max_students` | `INTEGER` | `Int!` | NO | — | Capacidad máxima de estudiantes |
| `created_at` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha de creación |
| `description` | `TEXT` | `String` | SÍ | — | Descripción de la unidad |

**Relaciones:** Referenciada por `enrollment.unit_id`, `task.unit_id`, `group.unit_id`.

---

## 3. Tabla `enrollment`

**Descripción:** Tabla de relación muchos-a-muchos entre estudiantes y unidades. Registra qué estudiantes están inscritos en qué unidades.

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `student_id` | `UUID` | `User!` | NO | PK, FK → `user.id` | Estudiante inscrito |
| `unit_id` | `UUID` | `Unit!` | NO | PK, FK → `unit.id` | Unidad en la que está inscrito |
| `enrolled_at` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha de inscripción |
| `status` | `TEXT` | `String!` | NO | — | Estado: `'active'`, `'dropped'`, `'completed'` |

**Clave primaria compuesta:** (`student_id`, `unit_id`) — un estudiante no puede inscribirse dos veces en la misma unidad.

---

## 4. Tabla `task`

**Descripción:** Tareas académicas asignadas por un lecturer a un estudiante específico dentro de una unidad. Los estudiantes pueden marcar su progreso pero no crear ni eliminar tareas (eso es exclusivo del lecturer).

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `id` | `UUID` | `UUID` | NO | PK, auto-generado | Identificador único |
| `title` | `TEXT` | `String!` | NO | — | Título de la tarea |
| `status` | `TEXT` | `String!` | NO | — | Estado: `'Pending'`, `'In Progress'`, `'Done'` |
| `priority` | `TEXT` | `String!` | NO | — | Prioridad: `'High'`, `'Medium'`, `'Low'` |
| `due_date` | `TIMESTAMPTZ` | `Timestamp!` | NO | — | Fecha límite de entrega |
| `assigned_to_id` | `UUID` | `User!` | NO | FK → `user.id` | Estudiante al que se asignó |
| `created_by_id` | `UUID` | `User!` | NO | FK → `user.id` | Lecturer que creó la tarea |
| `unit_id` | `UUID` | `Unit!` | NO | FK → `unit.id` | Unidad a la que pertenece |
| `created_at` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha de creación |
| `description` | `TEXT` | `String` | SÍ | — | Descripción detallada |
| `estimated_hours` | `FLOAT8` | `Float` | SÍ | — | Horas estimadas para completar |
| `completed_hours` | `FLOAT8` | `Float` | SÍ | — | Horas trabajadas hasta el momento |

**Referenciada por:** `notification.task_id`

---

## 5. Tabla `group`

**Descripción:** Grupos de estudio asociados a una unidad académica. Cada unidad puede tener un grupo de chat donde estudiantes y lecturer se comunican.

> ⚠️ `group` es una palabra reservada en PostgreSQL. Al escribir SQL directo debe usarse entre comillas dobles: `"group"`.

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `id` | `UUID` | `UUID` | NO | PK, auto-generado | Identificador único |
| `name` | `TEXT` | `String!` | NO | — | Nombre del grupo (ej: `'CS101 Study Group'`) |
| `unit_id` | `UUID` | `Unit!` | NO | FK → `unit.id` | Unidad a la que pertenece el grupo |
| `created_at` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha de creación |

**Relaciones:** Referenciada por `group_member.group_id`, `message.group_id`, `notification.group_id`.

---

## 6. Tabla `group_member`

**Descripción:** Tabla de relación entre usuarios y grupos. Define quién pertenece a cada grupo y con qué rol.

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `group_id` | `UUID` | `Group!` | NO | PK, FK → `"group".id` | Grupo al que pertenece |
| `user_id` | `UUID` | `User!` | NO | PK, FK → `user.id` | Usuario miembro |
| `role` | `TEXT` | `String!` | NO | — | Rol en el grupo: `'admin'` (lecturer) o `'member'` (estudiante) |
| `joined_at` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha en que se unió al grupo |

**Clave primaria compuesta:** (`group_id`, `user_id`)

---

## 7. Tabla `message`

**Descripción:** Mensajes enviados dentro de un grupo de chat. Cada mensaje tiene un remitente y pertenece a un grupo.

> ⚠️ `timestamp` es una palabra reservada en PostgreSQL. Al escribir SQL directo debe usarse entre comillas dobles: `"timestamp"`.

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `id` | `UUID` | `UUID` | NO | PK, auto-generado | Identificador único |
| `group_id` | `UUID` | `Group!` | NO | FK → `"group".id` | Grupo donde se envió el mensaje |
| `sender_id` | `UUID` | `User!` | NO | FK → `user.id` | Usuario que envió el mensaje |
| `text` | `TEXT` | `String!` | NO | — | Contenido del mensaje |
| `timestamp` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha y hora de envío |

---

## 8. Tabla `notification`

**Descripción:** Notificaciones generadas para un usuario. Pueden estar relacionadas a una tarea o a un grupo. El campo `read` indica si el usuario ya la vio.

| Columna | Tipo SQL | Tipo GraphQL | Nulo | Restricción | Descripción |
|---------|----------|--------------|------|-------------|-------------|
| `id` | `UUID` | `UUID` | NO | PK, auto-generado | Identificador único |
| `user_id` | `UUID` | `User!` | NO | FK → `user.id` | Usuario destinatario |
| `title` | `TEXT` | `String!` | NO | — | Título de la notificación |
| `body` | `TEXT` | `String!` | NO | — | Cuerpo del mensaje |
| `type` | `TEXT` | `String!` | NO | — | Tipo: `'task'`, `'message'`, `'general'` |
| `read` | `BOOLEAN` | `Boolean!` | NO | DEFAULT false | Si el usuario ya la leyó |
| `created_at` | `TIMESTAMPTZ` | `Timestamp!` | NO | DEFAULT now() | Fecha de creación |
| `task_id` | `UUID` | `Task` | SÍ | FK → `task.id` | Tarea relacionada (opcional) |
| `group_id` | `UUID` | `Group` | SÍ | FK → `"group".id` | Grupo relacionado (opcional) |

---

## Diagrama de Relaciones (ER simplificado)

```
user ─────────────────────────────────────────────┐
 │                                                 │
 ├──[lecturer_id]──► unit ──[unit_id]──► enrollment ◄──[student_id]──┤
 │                    │                                               │
 │                    ├──[unit_id]──► task ◄──[assigned_to_id]───────┤
 │                    │               │ ◄──[created_by_id]────────────┤
 │                    │               │                               │
 │                    ├──[unit_id]──► "group" ──[group_id]──► group_member ◄──[user_id]──┤
 │                    │                   │                                               │
 │                    │                   └──[group_id]──► message ◄──[sender_id]─────────┤
 │                                                                                        │
 └──[user_id]──► notification                                                             │
                     ├──[task_id]──► task                                                 │
                     └──[group_id]──► "group"                                             │
```

---

## Cómo se accede a los datos (API GraphQL)

La app **no usa SQL directo**. Todo se hace a través de **Firebase Data Connect** con operaciones GraphQL definidas en `dataconnect/example/connector.gql`.

### Operaciones disponibles (Queries)

| Operación | Descripción |
|-----------|-------------|
| `GetUser(uid)` | Obtiene perfil de usuario por Firebase UID |
| `ListAllUnits()` | Lista todas las unidades disponibles |
| `GetUnitByCode(code)` | Obtiene una unidad por su código |
| `ListEnrolledUnits(studentId)` | Unidades en las que está inscrito un estudiante |
| `ListTasksByUser(assignedToId)` | Tareas de un estudiante específico |
| `ListTasksByUnit(unitId, assignedToId)` | Tareas de un estudiante en una unidad |
| `GetGroupsForUser(userId)` | Grupos a los que pertenece un usuario |
| `GetGroupForUnit(unitId)` | Grupo de chat de una unidad |
| `ListGroupMembers(groupId)` | Miembros de un grupo |
| `ListMessages(groupId)` | Mensajes de un grupo |
| `ListNotifications(userId)` | Notificaciones de un usuario |

### Operaciones disponibles (Mutations)

| Operación | Descripción |
|-----------|-------------|
| `CreateUser(uid, email, name, role)` | Crea perfil en BD al registrarse |
| `CreateUnit(code, name, lecturerId, ...)` | Crea una nueva unidad (solo lecturer) |
| `EnrollInUnit(studentId, unitId)` | Inscribe un estudiante en una unidad |
| `DropUnit(studentId, unitId)` | Elimina inscripción de un estudiante |
| `CreateTask(title, status, priority, ...)` | Crea una tarea (solo lecturer) |
| `UpdateTaskStatus(id, status, completedHours)` | Estudiante actualiza su progreso |
| `DeleteTask(id)` | Elimina una tarea (solo lecturer) |
| `CreateGroup(name, unitId)` | Crea un grupo de chat |
| `AddGroupMember(groupId, userId, role)` | Agrega miembro a un grupo |
| `SendMessage(groupId, senderId, text)` | Envía mensaje en un grupo |
| `CreateNotification(userId, title, body, type)` | Crea notificación para un usuario |
| `MarkNotificationRead(id)` | Marca notificación como leída |

---

## Autenticación y Seguridad

- Todas las operaciones tienen `@auth(level: USER)` — requieren que el usuario esté autenticado con Firebase Auth
- El token de Firebase Auth se pasa automáticamente en cada request
- No existe acceso público a la BD — toda operación requiere sesión activa
- Los roles (`student` / `lecturer`) se verifican en la lógica de la app, no a nivel de BD

---

## Convenciones de Nombres

| GraphQL (schema) | SQL (PostgreSQL) | Ejemplo |
|------------------|------------------|---------|
| `camelCase` fields | `snake_case` columns | `dueDate` → `due_date` |
| Relation fields (`unit: Unit!`) | FK column con sufijo `_id` | `unit` → `unit_id` |
| Type names (`GroupMember`) | Tabla `snake_case` | `GroupMember` → `group_member` |
| `id` auto-generated | `UUID` con `gen_random_uuid()` | — |
| `Timestamp` | `TIMESTAMPTZ` | Zona horaria UTC |

---

*Generado para el proyecto Student Task Management — CIHE*  
*Fecha: Abril 2026*
