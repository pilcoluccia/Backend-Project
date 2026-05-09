const express = require('express');
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Crear notificación
router.post('/', verifyToken, async (req, res) => {
  try {
    const { userId, title, body, type } = req.body;

    const notificationDoc = {
      userId,
      title,
      body,
      type: type || 'general',
      isRead: false,
      createdAt: new Date()
    };

    const notificationRef = await db.collection('notifications').add(notificationDoc);

    res.json({ success: true, notificationId: notificationRef.id });
  } catch (error) {
    console.error('Error creating notification:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar notificaciones de un usuario
router.get('/user/:userId', verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { unreadOnly } = req.query;

    let query = db.collection('notifications')
      .where('userId', '==', userId);

    if (unreadOnly === 'true') {
      query = query.where('isRead', '==', false);
    }

    const notificationsSnapshot = await query
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const notifications = [];
    notificationsSnapshot.forEach(doc => {
      notifications.push({ id: doc.id, ...doc.data() });
    });

    res.json({ notifications });
  } catch (error) {
    console.error('Error listing notifications:', error);
    res.status(500).json({ error: error.message });
  }
});

// Marcar notificación como leída
router.put('/:notificationId/read', verifyToken, async (req, res) => {
  try {
    const { notificationId } = req.params;

    await db.collection('notifications').doc(notificationId).update({
      isRead: true,
      readAt: new Date()
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({ error: error.message });
  }
});

// Marcar todas las notificaciones como leídas
router.put('/user/:userId/read-all', verifyToken, async (req, res) => {
  try {
    const { userId } = req.params;

    const notificationsSnapshot = await db.collection('notifications')
      .where('userId', '==', userId)
      .where('isRead', '==', false)
      .get();

    const batch = db.batch();
    notificationsSnapshot.forEach(doc => {
      batch.update(doc.ref, { isRead: true, readAt: new Date() });
    });

    await batch.commit();

    res.json({ success: true, count: notificationsSnapshot.size });
  } catch (error) {
    console.error('Error marking all notifications as read:', error);
    res.status(500).json({ error: error.message });
  }
});

// Eliminar notificación
router.delete('/:notificationId', verifyToken, async (req, res) => {
  try {
    const { notificationId } = req.params;
    await db.collection('notifications').doc(notificationId).delete();

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
