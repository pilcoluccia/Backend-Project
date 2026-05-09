const express = require('express');
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Crear sesión de estudio
router.post('/', verifyToken, async (req, res) => {
  try {
    const { userId, durationSeconds, sessionType, taskId, unitId } = req.body;

    const sessionDoc = {
      userId,
      durationSeconds,
      sessionType: sessionType || 'focus', // focus, break
      taskId: taskId || null,
      unitId: unitId || null,
      createdAt: new Date()
    };

    const sessionRef = await db.collection('studySessions').add(sessionDoc);

    res.json({ success: true, sessionId: sessionRef.id });
  } catch (error) {
    console.error('Error creating study session:', error);
    res.status(500).json({ error: error.message });
  }
});

// Obtener total de horas estudiadas por usuario
router.get('/total/:userId', verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;

    const sessionsSnapshot = await db.collection('studySessions')
      .where('userId', '==', userId)
      .where('sessionType', '==', 'focus')
      .get();

    let totalSeconds = 0;
    sessionsSnapshot.forEach(doc => {
      const data = doc.data();
      totalSeconds += data.durationSeconds || 0;
    });

    res.json({ totalSeconds, totalHours: totalSeconds / 3600 });
  } catch (error) {
    console.error('Error getting total study time:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar sesiones de estudio por usuario
router.get('/user/:userId', verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit } = req.query;

    let query = db.collection('studySessions')
      .where('userId', '==', userId);

    // No orderBy para evitar índice
    const sessionsSnapshot = await query.get();

    const sessions = [];
    sessionsSnapshot.forEach(doc => {
      sessions.push({ id: doc.id, ...doc.data() });
    });

    // Ordenar en memoria por fecha
    sessions.sort((a, b) => {
      const dateA = a.createdAt?.toDate?.() || new Date(0);
      const dateB = b.createdAt?.toDate?.() || new Date(0);
      return dateB - dateA; // Más recientes primero
    });

    // Limitar resultados si se especifica
    const result = limit ? sessions.slice(0, parseInt(limit)) : sessions;

    res.json({ sessions: result });
  } catch (error) {
    console.error('Error listing study sessions:', error);
    res.status(500).json({ error: error.message });
  }
});

// Obtener estadísticas de estudio por unidad
router.get('/stats/:userId', verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;

    const sessionsSnapshot = await db.collection('studySessions')
      .where('userId', '==', userId)
      .where('sessionType', '==', 'focus')
      .get();

    const statsByUnit = {};
    let totalSeconds = 0;

    sessionsSnapshot.forEach(doc => {
      const data = doc.data();
      const duration = data.durationSeconds || 0;
      totalSeconds += duration;

      if (data.unitId) {
        if (!statsByUnit[data.unitId]) {
          statsByUnit[data.unitId] = 0;
        }
        statsByUnit[data.unitId] += duration;
      }
    });

    res.json({
      totalSeconds,
      totalHours: totalSeconds / 3600,
      byUnit: statsByUnit,
      sessionCount: sessionsSnapshot.size
    });
  } catch (error) {
    console.error('Error getting study stats:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
