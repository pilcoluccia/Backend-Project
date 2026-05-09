const admin = require('firebase-admin');
const functions = require('firebase-functions');

admin.initializeApp();

const authFunctions      = require('./src/auth');
const taskFunctions      = require('./src/tasks');
const groupFunctions     = require('./src/groups');
const analyticsFunctions = require('./src/analytics');
const apiApp             = require('./src/api');

// ── API REST COMPLETA ─────────────────────────────────────────────────────────
// Expone todo el backend Express en /api/*
exports.api = functions.https.onRequest(apiApp);

// ── PERSONA 1 — Autenticación y Usuarios ─────────────────────────────────────
exports.onUserRegistered  = authFunctions.onUserRegistered;
exports.onUserDeleted     = authFunctions.onUserDeleted;
exports.updateUserProfile = authFunctions.updateUserProfile;

// ── PERSONA 2 — Tareas y Notificaciones ──────────────────────────────────────
exports.notifyTaskAssigned     = taskFunctions.notifyTaskAssigned;
exports.checkDueDateReminders  = taskFunctions.checkDueDateReminders;
exports.markOverdueTasks       = taskFunctions.markOverdueTasks;

// ── PERSONA 3 — Grupos y Chat ─────────────────────────────────────────────────
exports.enrollAndJoinGroup  = groupFunctions.enrollAndJoinGroup;
exports.dropAndLeaveGroup   = groupFunctions.dropAndLeaveGroup;
exports.notifyNewMessage    = groupFunctions.notifyNewMessage;
exports.createUnitWithGroup = groupFunctions.createUnitWithGroup;

// ── PERSONA 4 — Analytics y Deploy Final ──────────────────────────────────────
exports.getStudentStats    = analyticsFunctions.getStudentStats;
exports.getLecturerReport  = analyticsFunctions.getLecturerReport;
exports.computeWeeklyStats = analyticsFunctions.computeWeeklyStats;
