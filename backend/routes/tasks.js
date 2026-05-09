const express = require('express');
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Crear tarea
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      dueDate,
      estimatedHours,
      assignedToId,
      unitId
    } = req.body;

    const taskDoc = {
      title,
      description: description || '',
      status: status || 'Pending',
      priority: priority || 'medium',
      dueDate: new Date(dueDate),
      estimatedHours: estimatedHours || 0,
      completedHours: 0,
      assignedToId,
      createdById: req.user.uid,
      unitId,
      createdAt: new Date()
    };

    const taskRef = await db.collection('tasks').add(taskDoc);

    // Crear notificación para el estudiante asignado
    await db.collection('notifications').add({
      userId: assignedToId,
      title: 'Nueva tarea asignada',
      body: `Se te ha asignado la tarea: "${title}"`,
      type: 'task',
      isRead: false,
      createdAt: new Date()
    });

    res.json({ success: true, taskId: taskRef.id });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar tareas por usuario
router.get('/user/:userId', verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { status } = req.query;

    let query = db.collection('tasks').where('assignedToId', '==', userId);

    if (status) {
      query = query.where('status', '==', status);
    }

    // No usar orderBy para evitar índice compuesto
    const tasksSnapshot = await query.get();

    const tasks = [];
    tasksSnapshot.forEach(doc => {
      tasks.push({ id: doc.id, ...doc.data() });
    });

    // Ordenar por fecha de vencimiento en memoria
    tasks.sort((a, b) => {
      const dateA = a.dueDate?.toDate?.() || new Date(a.dueDate) || new Date(0);
      const dateB = b.dueDate?.toDate?.() || new Date(b.dueDate) || new Date(0);
      return dateA - dateB; // Ascendente (más próximas primero)
    });

    res.json({ tasks });
  } catch (error) {
    console.error('Error listing tasks:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar tareas por unidad
router.get('/unit/:unitId', verifyToken, async (req, res) => {
  try {
    const { unitId } = req.params;
    const { assignedToId } = req.query;

    let query = db.collection('tasks').where('unitId', '==', unitId);

    if (assignedToId) {
      query = query.where('assignedToId', '==', assignedToId);
    }

    // No usar orderBy para evitar índice compuesto
    const tasksSnapshot = await query.get();

    const tasks = [];
    tasksSnapshot.forEach(doc => {
      tasks.push({ id: doc.id, ...doc.data() });
    });

    // Ordenar por fecha de creación en memoria
    tasks.sort((a, b) => {
      const dateA = a.createdAt?.toDate?.() || new Date(0);
      const dateB = b.createdAt?.toDate?.() || new Date(0);
      return dateB - dateA; // Descendente (más recientes primero)
    });

    res.json({ tasks });
  } catch (error) {
    console.error('Error listing tasks by unit:', error);
    res.status(500).json({ error: error.message });
  }
});

// Actualizar estado de tarea
router.put('/:taskId/status', verifyToken, async (req, res) => {
  try {
    const { taskId } = req.params;
    const { status, completedHours } = req.body;

    const updates = { status };
    if (completedHours !== undefined) {
      updates.completedHours = completedHours;
    }

    await db.collection('tasks').doc(taskId).update(updates);

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).json({ error: error.message });
  }
});

// Eliminar tarea
router.delete('/:taskId', verifyToken, async (req, res) => {
  try {
    const { taskId } = req.params;
    await db.collection('tasks').doc(taskId).delete();

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: error.message });
  }
});

// Tareas próximas a vencer (24 horas)
router.get('/due-soon', verifyToken, async (req, res) => {
  try {
    const now = new Date();
    const next24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const tasksSnapshot = await db.collection('tasks')
      .where('dueDate', '>', now)
      .where('dueDate', '<=', next24h)
      .where('status', 'in', ['Pending', 'In Progress'])
      .get();

    const tasks = [];
    tasksSnapshot.forEach(doc => {
      tasks.push({ id: doc.id, ...doc.data() });
    });

    res.json({ tasks });
  } catch (error) {
    console.error('Error getting due soon tasks:', error);
    res.status(500).json({ error: error.message });
  }
});

// Tareas vencidas
router.get('/overdue', verifyToken, async (req, res) => {
  try {
    const now = new Date();

    const tasksSnapshot = await db.collection('tasks')
      .where('dueDate', '<', now)
      .where('status', 'in', ['Pending', 'In Progress'])
      .get();

    const tasks = [];
    tasksSnapshot.forEach(doc => {
      tasks.push({ id: doc.id, ...doc.data() });
    });

    res.json({ tasks });
  } catch (error) {
    console.error('Error getting overdue tasks:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
