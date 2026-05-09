/**
 * Cloud Function HTTP que expone el backend Express completo
 * Permite que todas las rutas de /backend funcionen en la nube
 */

const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');

// Importar rutas del backend
const usersRouter = require('./routes/users');
const tasksRouter = require('./routes/tasks');
const unitsRouter = require('./routes/units');
const enrollmentsRouter = require('./routes/enrollments');
const notificationsRouter = require('./routes/notifications');
const studySessionsRouter = require('./routes/studySessions');

const app = express();

// Middleware
app.use(cors({ origin: true })); // Permitir peticiones desde cualquier origen
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log de peticiones (solo en desarrollo)
if (process.env.FUNCTIONS_EMULATOR === 'true') {
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
  });
}

// Ruta de health check
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'STM Backend API (Cloud Function)',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    environment: 'cloud-function'
  });
});

// Rutas de la API
app.use('/users', usersRouter);
app.use('/tasks', tasksRouter);
app.use('/units', unitsRouter);
app.use('/enrollments', enrollmentsRouter);
app.use('/notifications', notificationsRouter);
app.use('/study-sessions', studySessionsRouter);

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

module.exports = app;
