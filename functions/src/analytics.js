// PERSONA 4 — Analytics, Reportes y Deploy Final
// Funciones: getStudentStats, getLecturerReport, computeWeeklyStats

const functions = require('firebase-functions');
const { callDataConnect } = require('./dataconnect');

// ── 4.1 getStudentStats ───────────────────────────────────────────────────────
// HTTP Callable: la app llama a esto desde el dashboard/perfil del estudiante.
// Calcula y retorna estadísticas completas del estudiante.
// Parámetros: { studentId }
const getStudentStats = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { studentId } = data;

  if (!studentId) {
    throw new functions.https.HttpsError('invalid-argument', 'studentId es requerido.');
  }

  const result = await callDataConnect('ListTasksByUser', { assignedToId: studentId });
  const tasks = result.tasks || [];

  const now = new Date();

  const totalTasks       = tasks.length;
  const completedTasks   = tasks.filter((t) => t.status === 'Done').length;
  const pendingTasks     = tasks.filter((t) => t.status === 'Pending').length;
  const inProgressTasks  = tasks.filter((t) => t.status === 'In Progress').length;
  const overdueTasks     = tasks.filter((t) => {
    const due = new Date(t.dueDate);
    return due < now && t.status !== 'Done';
  }).length;

  const completionRate       = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const totalEstimatedHours  = tasks.reduce((sum, t) => sum + (t.estimatedHours || 0), 0);
  const totalCompletedHours  = tasks.reduce((sum, t) => sum + (t.completedHours || 0), 0);

  const tasksByPriority = { High: 0, Medium: 0, Low: 0 };
  tasks.forEach((t) => {
    if (tasksByPriority[t.priority] !== undefined) tasksByPriority[t.priority]++;
  });

  // Agrupar por unidad
  const unitMap = {};
  tasks.forEach((t) => {
    const code = t.unit?.code || 'Unknown';
    const name = t.unit?.name || 'Unknown';
    if (!unitMap[code]) unitMap[code] = { unitCode: code, unitName: name, completed: 0, total: 0 };
    unitMap[code].total++;
    if (t.status === 'Done') unitMap[code].completed++;
  });

  functions.logger.info(`[getStudentStats] Stats calculadas para ${studentId}`);

  return {
    totalTasks,
    completedTasks,
    pendingTasks,
    inProgressTasks,
    overdueTasks,
    completionRate,
    totalEstimatedHours: Math.round(totalEstimatedHours * 10) / 10,
    totalCompletedHours: Math.round(totalCompletedHours * 10) / 10,
    tasksByPriority,
    tasksByUnit: Object.values(unitMap),
  };
});

// ── 4.2 getLecturerReport ─────────────────────────────────────────────────────
// HTTP Callable: el lecturer llama a esto desde su dashboard.
// Retorna un reporte de progreso de todos sus estudiantes por unidad.
// Parámetros: { lecturerId, unitId (opcional) }
// PENDIENTE: agregar query ListUnitsByLecturer a connector.gql
const getLecturerReport = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'Debes estar autenticado.');
  }

  const { lecturerId, unitId } = data;

  if (!lecturerId) {
    throw new functions.https.HttpsError('invalid-argument', 'lecturerId es requerido.');
  }

  const unitsData = await callDataConnect('ListUnitsByLecturer', { lecturerId });
  let units = unitsData.units || [];

  // Si se especifica unitId, filtrar solo esa unidad
  if (unitId) {
    units = units.filter((u) => u.id === unitId);
  }

  const report = [];
  for (const unit of units) {
    const students = unit.enrollments?.map((e) => e.student) || [];
    const studentStats = [];

    for (const student of students) {
      const tasksData = await callDataConnect('ListTasksByUnit', {
        unitId: unit.id,
        assignedToId: student.id,
      });
      const tasks = tasksData.tasks || [];
      const completed = tasks.filter((t) => t.status === 'Done').length;
      const total = tasks.length;
      const overdue = tasks.filter((t) => {
        const due = new Date(t.dueDate);
        return due < new Date() && t.status !== 'Done';
      }).length;

      studentStats.push({
        name: student.name,
        email: student.email,
        studentId: student.id,
        completed,
        total,
        overdue,
      });
    }

    const avgCompletion = studentStats.length > 0
      ? Math.round(
          studentStats.reduce((sum, s) => {
            return sum + (s.total > 0 ? (s.completed / s.total) * 100 : 0);
          }, 0) / studentStats.length
        )
      : 0;

    report.push({
      unitCode: unit.code,
      unitName: unit.name,
      totalStudents: students.length,
      averageCompletion: avgCompletion,
      students: studentStats,
    });
  }

  functions.logger.info(`[getLecturerReport] Reporte generado para lecturer ${lecturerId}`);
  return { units: report };
});

// ── 4.3 computeWeeklyStats ────────────────────────────────────────────────────
// Cron: se ejecuta todos los domingos a las 23:59 UTC.
// Calcula el resumen semanal de cada estudiante y crea una notificación.
// PENDIENTE: agregar query ListAllStudents a connector.gql
const computeWeeklyStats = functions.pubsub
  .schedule('59 23 * * 0')
  .timeZone('UTC')
  .onRun(async () => {
    functions.logger.info('[computeWeeklyStats] Ejecutando resumen semanal...');

    try {
      const allUsersData = await callDataConnect('ListAllUsers', {});
      const students = allUsersData.users.filter((u) => u.role === 'student');

      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - 7);

      let notificationsSent = 0;
      for (const student of students) {
        const tasksData = await callDataConnect('ListTasksByUser', {
          assignedToId: student.id,
        });
        const tasks = tasksData.tasks || [];

        // Filtrar tareas creadas esta semana
        const weekTasks = tasks.filter((t) => {
          const created = new Date(t.createdAt);
          return created >= weekStart;
        });

        const completed = weekTasks.filter((t) => t.status === 'Done').length;
        const total = weekTasks.length;
        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

        if (total > 0) {
          await callDataConnect('CreateNotification', {
            userId: student.id,
            title: 'Resumen semanal',
            body: `Esta semana completaste ${completed} de ${total} tareas (${pct}%).`,
            type: 'general',
          });
          notificationsSent++;
        }
      }

      functions.logger.info(`[computeWeeklyStats] ${notificationsSent} resúmenes semanales enviados`);
    } catch (err) {
      functions.logger.error('[computeWeeklyStats] Error:', err);
    }
  });

module.exports = { getStudentStats, getLecturerReport, computeWeeklyStats };
