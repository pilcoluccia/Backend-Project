// PERSONA 1 — Autenticación y Gestión de Usuarios
// Funciones: onUserRegistered, onUserDeleted, updateUserProfile

const functions = require('firebase-functions');
const { callDataConnect } = require('./dataconnect');

// ── 1.1 onUserRegistered ──────────────────────────────────────────────────────
// Se ejecuta AUTOMÁTICAMENTE cada vez que alguien se registra en Firebase Auth.
// Crea el perfil del usuario en la tabla `user` de la BD.
const onUserRegistered = functions.auth.user().onCreate(async (user) => {
  const { uid, email, displayName } = user;

  // Determina el rol según el email
  let role = 'student';
  if (email) {
    const emailLower = email.toLowerCase();
    if (emailLower.includes('admin')) {
      role = 'admin';
    } else if (emailLower.includes('lecturer')) {
      role = 'lecturer';
    }
  }

  const name = displayName || (email ? email.split('@')[0] : 'User');

  try {
    await callDataConnect('CreateUser', {
      uid,
      email: email || '',
      name,
      role,
    });
    functions.logger.info(`[onUserRegistered] Perfil creado para ${email} con rol ${role}`);
  } catch (err) {
    functions.logger.error(`[onUserRegistered] Error creando perfil para ${uid}:`, err);
  }
});

// ── 1.2 onUserDeleted ─────────────────────────────────────────────────────────
// Se ejecuta AUTOMÁTICAMENTE cuando se elimina un usuario de Firebase Auth.
// El CASCADE en la BD elimina sus enrollments, tasks, group_members, etc.
const onUserDeleted = functions.auth.user().onDelete(async (user) => {
  try {
    await callDataConnect('DeleteUserByUid', { uid: user.uid });
    functions.logger.info(`[onUserDeleted] Perfil eliminado para ${user.uid}`);
  } catch (err) {
    functions.logger.error(`[onUserDeleted] Error eliminando perfil para ${user.uid}:`, err);
  }
});

// ── 1.3 updateUserProfile ─────────────────────────────────────────────────────
// HTTP Callable: la app llama a esta función para actualizar el perfil del usuario.
// Parámetros: { name, program, year, department, photoUrl }
const updateUserProfile = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { name, program, year, department, photoUrl } = data;

  try {
    await callDataConnect('UpdateUserProfile', {
      uid: context.auth.uid,
      name,
      program,
      year,
      department,
      photoUrl,
    });
    functions.logger.info(`[updateUserProfile] Perfil actualizado para ${context.auth.uid}`);
    return { success: true, message: 'Perfil actualizado correctamente' };
  } catch (err) {
    functions.logger.error(`[updateUserProfile] Error:`, err);
    throw new functions.https.HttpsError('internal', 'Error actualizando perfil');
  }
});

module.exports = { onUserRegistered, onUserDeleted, updateUserProfile };
