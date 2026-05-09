// PERSONA 3 — Grupos y Chat
// Funciones: enrollAndJoinGroup, dropAndLeaveGroup, notifyNewMessage, createUnitWithGroup

const functions = require('firebase-functions');
const { callDataConnect } = require('./dataconnect');

// ── 3.1 enrollAndJoinGroup ────────────────────────────────────────────────────
// HTTP Callable: reemplaza la llamada directa a EnrollInUnit en la app.
// Inscribe al estudiante Y lo agrega automáticamente al grupo de la unidad.
// Parámetros: { studentId, unitId }
const enrollAndJoinGroup = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { studentId, unitId } = data;

  if (!studentId || !unitId) {
    throw new functions.https.HttpsError('invalid-argument', 'studentId y unitId son requeridos.');
  }

  // 1. Inscribir en la unidad
  await callDataConnect('EnrollInUnit', { studentId, unitId });

  // 2. Buscar el grupo de esa unidad
  const groupData = await callDataConnect('GetGroupForUnit', { unitId });
  let groupId;

  if (groupData.groups && groupData.groups.length > 0) {
    groupId = groupData.groups[0].id;
  } else {
    // Si no existe el grupo, crearlo
    const createResult = await callDataConnect('CreateGroup', {
      name: 'Study Group',
      unitId,
    });
    groupId = createResult.group_insert.id;
  }

  // 3. Agregar al estudiante al grupo
  await callDataConnect('AddGroupMember', {
    groupId,
    userId: studentId,
    role: 'member',
  });

  functions.logger.info(`[enrollAndJoinGroup] Estudiante ${studentId} inscrito en unidad ${unitId}, grupo ${groupId}`);
  return { enrolled: true, groupId };
});

// ── 3.2 dropAndLeaveGroup ─────────────────────────────────────────────────────
// HTTP Callable: reemplaza la llamada directa a DropUnit en la app.
// Da de baja al estudiante de la unidad y lo elimina del grupo.
// Parámetros: { studentId, unitId }
// PENDIENTE: agregar mutation RemoveGroupMember a connector.gql
const dropAndLeaveGroup = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { studentId, unitId } = data;

  // 1. Dar de baja de la unidad
  await callDataConnect('DropUnit', { studentId, unitId });

  // 2. Eliminar del grupo
  const groupData = await callDataConnect('GetGroupForUnit', { unitId });
  if (groupData.groups && groupData.groups.length > 0) {
    await callDataConnect('RemoveGroupMember', {
      groupId: groupData.groups[0].id,
      userId: studentId,
    });
  }

  functions.logger.info(`[dropAndLeaveGroup] Estudiante ${studentId} dado de baja de unidad ${unitId} y removido del grupo`);
  return { dropped: true };
});

// ── 3.3 notifyNewMessage ──────────────────────────────────────────────────────
// HTTP Callable: reemplaza la llamada directa a SendMessage en la app.
// Guarda el mensaje Y notifica a todos los miembros del grupo.
// Parámetros: { groupId, senderId, senderName, messageText }
const notifyNewMessage = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { groupId, senderId, senderName, messageText } = data;

  if (!groupId || !senderId || !messageText) {
    throw new functions.https.HttpsError('invalid-argument', 'Faltan campos requeridos.');
  }

  // 1. Guardar el mensaje en la BD
  await callDataConnect('SendMessage', {
    groupId,
    senderId,
    text: messageText,
  });

  // 2. Obtener todos los miembros del grupo
  const membersData = await callDataConnect('ListGroupMembers', { groupId });
  const members = membersData.groupMembers || [];

  // 3. Notificar a cada miembro (excepto quien envió)
  const preview = messageText.length > 80
    ? messageText.substring(0, 80) + '...'
    : messageText;

  const notifications = members
    .filter((m) => m.user.id !== senderId)
    .map((m) =>
      callDataConnect('CreateNotification', {
        userId: m.user.id,
        title: 'Nuevo mensaje en el grupo',
        body: `${senderName}: ${preview}`,
        type: 'message',
      })
    );

  await Promise.all(notifications);

  functions.logger.info(`[notifyNewMessage] Mensaje enviado en grupo ${groupId}, ${notifications.length} notificaciones creadas`);
  return { sent: true };
});

// ── 3.4 createUnitWithGroup ───────────────────────────────────────────────────
// HTTP Callable: el lecturer crea una unidad y automáticamente se crea su grupo.
// Parámetros: { code, name, credits, semester, maxStudents, lecturerId }
const createUnitWithGroup = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { code, name, credits, semester, maxStudents, lecturerId } = data;

  if (!code || !name || !lecturerId) {
    throw new functions.https.HttpsError('invalid-argument', 'code, name y lecturerId son requeridos.');
  }

  // 1. Crear la unidad
  const unitResult = await callDataConnect('CreateUnit', {
    code,
    name,
    lecturerId,
    credits: credits || 3,
    semester: semester || 'Semester 1 2026',
    maxStudents: maxStudents || 30,
  });
  const unitId = unitResult.unit_insert.id;

  // 2. Crear el grupo de chat de esa unidad
  const groupResult = await callDataConnect('CreateGroup', {
    name: `${name} Group`,
    unitId,
  });
  const groupId = groupResult.group_insert.id;

  // 3. Agregar al lecturer como admin del grupo
  await callDataConnect('AddGroupMember', {
    groupId,
    userId: lecturerId,
    role: 'admin',
  });

  functions.logger.info(`[createUnitWithGroup] Unidad ${code} creada con grupo ${groupId}`);
  return { unitId, groupId };
});

module.exports = {
  enrollAndJoinGroup,
  dropAndLeaveGroup,
  notifyNewMessage,
  createUnitWithGroup,
};
