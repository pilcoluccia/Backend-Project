# Entregable Frontend + Infraestructura — Lucía Pilco
**Proyecto:** Student Task Management App  
**Rol:** Frontend Developer + Database Architect  
**Fecha de entrega al equipo backend:** Abril 2026  

---

## Resumen ejecutivo

Lucía entrega una aplicación Flutter **completamente funcional**, conectada a una base de datos real en producción (Cloud SQL vía Firebase Data Connect). El equipo backend recibe un sistema ya operativo — su trabajo es **agregar lógica de servidor encima** de lo que ya funciona, no construir desde cero.

---

## 1. Infraestructura de Base de Datos — 100% LISTA

### Cloud SQL (PostgreSQL 18) en producción
- **Instancia:** `stm-app-cihe-instance` — región `us-east4`
- **Base de datos:** `stm-app-cihe-database`
- **Estado:** desplegada, activa y con datos de prueba cargados

### Schema diseñado e implementado (8 tablas)
| Tabla | Registros de prueba | Estado |
|-------|-------------------|--------|
| `user` | 4 usuarios (3 students + 1 lecturer) | ✅ Activa |
| `unit` | 2 unidades (CS101, CS201) | ✅ Activa |
| `enrollment` | 6 inscripciones | ✅ Activa |
| `task` | 9 tareas distribuidas | ✅ Activa |
| `group` | 2 grupos de estudio | ✅ Activa |
| `group_member` | 8 membresías | ✅ Activa |
| `message` | 9 mensajes de prueba | ✅ Activa |
| `notification` | 6 notificaciones | ✅ Activa |

### Firebase Data Connect configurado
- Servicio: `stm-app-cihe-service`
- **23 operaciones GraphQL** definidas en `connector.gql`:
  - 11 Queries (lectura de datos)
  - 12 Mutations (escritura de datos)
- SDK Dart generado automáticamente en `lib/dataconnect_generated/`
- Autenticación: todas las operaciones protegidas con `@auth(level: USER)`

---

## 2. Aplicación Flutter — 100% FUNCIONAL

### Pantallas implementadas (15 páginas)

#### Autenticación
| Pantalla | Archivo | Funcionalidad |
|----------|---------|---------------|
| Login | `login_page.dart` | Email/password + Google Sign-In, manejo de errores amigable |
| Register | `register_page.dart` | Registro con validación, auto-asignación de rol |

#### Estudiante
| Pantalla | Archivo | Funcionalidad |
|----------|---------|---------------|
| Home | `home_page.dart` | Navegación principal con bottom nav bar |
| Dashboard | `dashboard_page.dart` | Resumen de tareas: total, completadas, pendientes |
| Tasks | `tasks_page.dart` | Lista de tareas con filtros por prioridad (All/High/Medium/Low) |
| Calendar | `calendar_page.dart` | Vista mensual con puntos de color por prioridad, lista del día |
| Units | `units_page.dart` | Catálogo de unidades con opción de inscribirse/darse de baja |
| Subject Detail | `subject_detail_page.dart` | Detalle de unidad: tareas del curso + acceso al grupo |
| Task Board | `task_board_page.dart` | Vista Kanban por status |
| Group Page | `group_page.dart` | Vista del grupo de chat de una unidad |
| Group Chat | `group_chat_page.dart` | Chat en tiempo real con botón de refresh (bloqueo 30 seg) |
| Profile | `profile_page.dart` | Perfil del usuario logueado, opción de logout |

#### Lecturer
| Pantalla | Archivo | Funcionalidad |
|----------|---------|---------------|
| Lecturer Dashboard | `lecturer_dashboard_page.dart` | Vista general del lecturer con tareas de sus estudiantes |
| Lecturer Page | `lecturer_page.dart` | Gestión de unidades y tareas |

### Servicios de datos implementados (conectados a BD real)

| Servicio | Archivo | Responsabilidad |
|----------|---------|-----------------|
| `AuthService` | `auth_service.dart` | Firebase Auth + creación de perfil en BD, clase `AppUser` |
| `TaskService` | `task_service.dart` | Cargar, actualizar y eliminar tareas desde Cloud SQL |
| `UnitsService` | `units_service.dart` | Cargar unidades, inscribirse, darse de baja |
| `GroupsService` | `groups_service.dart` | Cargar grupos del usuario |
| `ChatService` | `chat_service.dart` | Enviar y cargar mensajes del grupo |

### Modelos de datos
- `Task` — modelo completo con todos los campos de la BD
- `UnitModel`, `GroupModel`, `MessageModel` — modelos sincronizados con schema

---

## 3. Integración Firebase — 100% CONFIGURADA

| Servicio Firebase | Estado |
|------------------|--------|
| Firebase Auth (email/password) | ✅ Activo |
| Firebase Auth (Google Sign-In) | ✅ Activo |
| Firebase Data Connect | ✅ Activo y desplegado |
| Cloud SQL (PostgreSQL) | ✅ Activo en producción |
| `google-services.json` / `firebase_options.dart` | ✅ Configurados |

---

## 4. Funcionalidades de la App — Detalle

### Lo que puede hacer un ESTUDIANTE
- [x] Registrarse e iniciar sesión (email o Google)
- [x] Ver resumen de sus tareas en el dashboard
- [x] Ver todas sus tareas con filtros por prioridad
- [x] Ver tareas en calendario (con indicadores de color por prioridad)
- [x] Marcar tareas como completadas y actualizar horas
- [x] Ver todas las unidades disponibles
- [x] Inscribirse en una unidad / darse de baja
- [x] Ver el detalle de su unidad con las tareas del curso
- [x] Acceder al grupo de chat de su unidad
- [x] Enviar mensajes en el grupo
- [x] Refrescar mensajes del chat (con control anti-spam de 30 segundos)
- [x] Ver y editar su perfil
- [x] Cerrar sesión

### Lo que puede hacer un LECTURER
- [x] Iniciar sesión con cuenta de lecturer
- [x] Ver el dashboard del lecturer con resumen de estudiantes
- [x] Ver las tareas de sus unidades
- [x] Acceder a la gestión de unidades

---

## 5. Lo que el equipo backend recibe listo

### SDK Dart completo (24 archivos generados)
El SDK en `lib/dataconnect_generated/` expone todas las operaciones como métodos Dart tipados. El backend puede agregar nuevas operaciones a `connector.gql` y regenerar el SDK con un solo comando.

### Documentación entregada
| Documento | Contenido |
|-----------|-----------|
| `DICCIONARIO_DE_DATOS.md` | Todas las tablas, columnas, tipos, restricciones y relaciones |
| `DISTRIBUCION_BACKEND.md` | Plan de 12 días con las 10 Cloud Functions a implementar |
| `seed_data.sql` | Script SQL con datos de prueba para desarrollo |
| `dataconnect/schema/schema.gql` | Schema GraphQL completo de la BD |
| `dataconnect/example/connector.gql` | Las 23 operaciones GraphQL disponibles |

### Datos de prueba en producción
Los siguientes usuarios están activos en Firebase Auth y con perfil en la BD:

| Email | Rol | Nombre |
|-------|-----|--------|
| `lecturer@cihe.edu` | Lecturer | Dr. James Chen |
| `pilco.luccia@gmail.com` | Student | Lucía Pilco |
| `tchoden145@gmail.com` | Student | Tchoden Dorji |
| `willy.toys14@gmail.com` | Student | Willy Torres |

---

## 6. Alcance del trabajo del equipo backend

El equipo backend **NO necesita**:
- ❌ Diseñar la base de datos (ya está hecha)
- ❌ Crear la app Flutter (ya está hecha)
- ❌ Configurar Firebase (ya está hecho)
- ❌ Crear los datos de prueba (ya están en producción)
- ❌ Entender Flutter/Dart

El equipo backend **SÍ debe**:
- ✅ Crear la carpeta `functions/` con `firebase init functions`
- ✅ Implementar las 10 Cloud Functions descritas en `DISTRIBUCION_BACKEND.md`
- ✅ Usar la API de Data Connect para leer/escribir en la BD (ejemplo incluido)
- ✅ Hacer el deploy final con `firebase deploy --only functions`

---

## 7. Estadísticas del código entregado

| Categoría | Cantidad |
|-----------|----------|
| Pantallas Flutter | 15 páginas |
| Servicios de datos | 5 servicios |
| Modelos de datos | 2 modelos |
| Archivos SDK generados | 24 archivos |
| Operaciones GraphQL | 23 (11 queries + 12 mutations) |
| Tablas en base de datos | 8 tablas |
| Líneas de código (app) | ~4,800 líneas |
| Tiempo de build | < 30 segundos |

---

## 8. Cómo correr el proyecto

```bash
# 1. Clonar / copiar el proyecto
# 2. Entrar a la carpeta de la app
cd stm_app

# 3. Instalar dependencias
flutter pub get

# 4. Correr la app
flutter run
```

No se requiere ninguna configuración adicional — Firebase ya está configurado con `google-services.json` y `firebase_options.dart`.

---

*Entregable preparado por Lucía Pilco — Frontend Developer*  
*Proyecto STM — CIHE — Abril 2026*
