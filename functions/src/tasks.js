// PERSONA 2 — Gestión de Tareas y Notificaciones
// Funciones: notifyTaskAssigned, checkDueDateReminders, markOverdueTasks

const functions = require('firebase-functions');
const { callDataConnect } = require('./dataconnect');

// ── 2.1 notifyTaskAssigned ────────────────────────────────────────────────────
// HTTP Callable: el lecturer llama a esta función al crear una tarea.
// Crea una notificación en la BD para el estudiante asignado.
// Parámetros: { taskId, assignedToId, taskTitle, dueDate }
const notifyTaskAssigned = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { assignedToId, taskTitle, dueDate } = data;

  if (!assignedToId || !taskTitle) {
    throw new functions.https.HttpsError('invalid-argument', 'Faltan campos requeridos.');
  }

  const formattedDate = new Date(dueDate).toLocaleDateString('es-AR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  });

  await callDataConnect('CreateNotification', {
    userId: assignedToId,
    title: 'Nueva tarea asignada',
    body: `Tienes una nueva tarea: ${taskTitle}. Vence el ${formattedDate}.`,
    type: 'task',
  });

  functions.logger.info(`[notifyTaskAssigned] Notificación creada para ${assignedToId}`);
  return { success: true };
});

// ── 2.2 checkDueDateReminders ─────────────────────────────────────────────────
// Cron: se ejecuta todos los días a las 8:00 AM UTC.
// Busca tareas que vencen en las próximas 24 horas y crea recordatorios.
const checkDueDateReminders = functions.pubsub
  .schedule('0 8 * * *')
  .timeZone('UTC')
  .onRun(async () => {
    functions.logger.info('[checkDueDateReminders] Ejecutando...');

    try {
      const data = await callDataConnect('ListTasksDueSoon', {});
      const now = Date.now();
      const next24h = now + (24 * 60 * 60 * 1000);

      let notificationCount = 0;
      for (const task of data.tasks) {
        const dueTime = task.dueDate.seconds * 1000;

        // Solo notificar si vence en las próximas 24 horas
        if (dueTime > now && dueTime <= next24h) {
          const formattedDate = new Date(dueTime).toLocaleDateString('es-AR', {
            day: '2-digit', month: '2-digit', year: 'numeric',
          });

          await callDataConnect('CreateNotification', {
            userId: task.assignedTo.id,
            title: 'Tarea próxima a vencer',
            body: `"${task.title}" vence el ${formattedDate}.`,
            type: 'task',
          });
          notificationCount++;
        }
      }

      functions.logger.info(`[checkDueDateReminders] ${notificationCount} recordatorios enviados`);
    } catch (err) {
      functions.logger.error('[checkDueDateReminders] Error:', err);
    }
  });

// ── 2.3 markOverdueTasks ──────────────────────────────────────────────────────
// Cron: se ejecuta todos los días a las 00:01 AM UTC.
// Busca tareas vencidas y cambia su status a 'Overdue'.
const markOverdueTasks = functions.pubsub
  .schedule('1 0 * * *')
  .timeZone('UTC')
  .onRun(async () => {
    functions.logger.info('[markOverdueTasks] Ejecutando...');

    try {
      const data = await callDataConnect('ListOverdueTasks', {});
      const now = Date.now();

      let markedCount = 0;
      for (const task of data.tasks) {
        const dueTime = task.dueDate.seconds * 1000;

        // Solo marcar si ya venció
        if (dueTime < now) {
          await callDataConnect('UpdateTaskStatus', {
            id: task.id,
            status: 'Overdue',
            completedHours: 0,
          });

          await callDataConnect('CreateNotification', {
            userId: task.assignedTo.id,
            title: 'Tarea vencida',
            body: `"${task.title}" ha vencido.`,
            type: 'task',
          });
          markedCount++;
        }
      }

      functions.logger.info(`[markOverdueTasks] ${markedCount} tareas marcadas como vencidas`);
    } catch (err) {
      functions.logger.error('[markOverdueTasks] Error:', err);
    }
  });

module.exports = { notifyTaskAssigned, checkDueDateReminders, markOverdueTasks };
