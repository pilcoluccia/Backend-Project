const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importar rutas
const usersRouter = require('./routes/users');
const tasksRouter = require('./routes/tasks');
const unitsRouter = require('./routes/units');
const enrollmentsRouter = require('./routes/enrollments');
const notificationsRouter = require('./routes/notifications');
const studySessionsRouter = require('./routes/studySessions');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Permitir peticiones desde Flutter
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log de peticiones
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Ruta de health check
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'STM Backend API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

// Rutas de la API
app.use('/api/users', usersRouter);
app.use('/api/tasks', tasksRouter);
app.use('/api/units', unitsRouter);
app.use('/api/enrollments', enrollmentsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/study-sessions', studySessionsRouter);

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Manejo de errores globales
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════════════╗');
  console.log('║                                                    ║');
  console.log('║        STM BACKEND API - SERVIDOR ACTIVO          ║');
  console.log('║                                                    ║');
  console.log('╚════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`  🚀 Servidor escuchando en: http://localhost:${PORT}`);
  console.log(`  📅 Iniciado: ${new Date().toLocaleString()}`);
  console.log('');
  console.log('  Endpoints disponibles:');
  console.log('  ├─ GET  /                        (Health check)');
  console.log('  ├─ GET  /health                  (Status)');
  console.log('  ├─ POST /api/users/create        (Crear usuario)');
  console.log('  ├─ GET  /api/users/:uid          (Obtener usuario)');
  console.log('  ├─ GET  /api/users               (Listar usuarios)');
  console.log('  ├─ POST /api/tasks               (Crear tarea)');
  console.log('  ├─ GET  /api/tasks/user/:userId  (Tareas por usuario)');
  console.log('  ├─ POST /api/units               (Crear unidad)');
  console.log('  ├─ GET  /api/units               (Listar unidades)');
  console.log('  ├─ POST /api/enrollments         (Inscribir)');
  console.log('  └─ GET  /api/notifications/...   (Notificaciones)');
  console.log('');
  console.log('  Presiona Ctrl+C para detener el servidor');
  console.log('');
  console.log('════════════════════════════════════════════════════════');
});

// Manejo de cierre graceful
process.on('SIGINT', () => {
  console.log('\n\n🛑 Servidor detenido por el usuario');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n\n🛑 Servidor detenido');
  process.exit(0);
});
