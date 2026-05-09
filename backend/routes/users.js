const express = require('express');
const { db, admin } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Crear usuario (se llama automáticamente después de registro)
router.post('/create', verifyToken, async (req, res) => {
  try {
    const { uid, email, name, role } = req.body;

    const userDoc = {
      uid,
      email: email || '',
      name: name || email?.split('@')[0] || 'User',
      role: role || 'student',
      studentId: null,
      program: null,
      year: null,
      department: null,
      photoUrl: null,
      createdAt: new Date()
    };

    await db.collection('users').doc(uid).set(userDoc);

    res.json({ success: true, user: userDoc });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: error.message });
  }
});

// Obtener usuario por UID
router.get('/:uid', verifyToken, async (req, res) => {
  try {
    const { uid } = req.params;
    const userDoc = await db.collection('users').doc(uid).get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: userDoc.data() });
  } catch (error) {
    console.error('Error getting user:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar todos los usuarios (solo admin)
router.get('/', verifyToken, async (req, res) => {
  try {
    const { role } = req.query;

    let query = db.collection('users');

    // Filtrar por rol si se proporciona
    if (role) {
      query = query.where('role', '==', role);
    } else {
      // Solo ordenar si no hay filtro (para evitar necesidad de índice)
      query = query.orderBy('createdAt', 'desc');
    }

    const usersSnapshot = await query.get();

    const users = [];
    usersSnapshot.forEach(doc => {
      users.push({ id: doc.id, ...doc.data() });
    });

    // Ordenar en memoria si había filtro de rol
    if (role) {
      users.sort((a, b) => {
        const dateA = a.createdAt?.toDate?.() || new Date(0);
        const dateB = b.createdAt?.toDate?.() || new Date(0);
        return dateB - dateA; // Descendente
      });
    }

    res.json({ users });
  } catch (error) {
    console.error('Error listing users:', error);
    res.status(500).json({ error: error.message });
  }
});

// Actualizar perfil de usuario
router.put('/:uid/profile', verifyToken, async (req, res) => {
  try {
    const { uid } = req.params;
    const { name, program, year, department, photoUrl } = req.body;

    const updates = {};
    if (name !== undefined) updates.name = name;
    if (program !== undefined) updates.program = program;
    if (year !== undefined) updates.year = year;
    if (department !== undefined) updates.department = department;
    if (photoUrl !== undefined) updates.photoUrl = photoUrl;

    await db.collection('users').doc(uid).update(updates);

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: error.message });
  }
});

// Actualizar rol de usuario (solo admin)
router.put('/:uid/role', verifyToken, async (req, res) => {
  try {
    const { uid } = req.params;
    const { role } = req.body;

    if (!['student', 'lecturer', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    await db.collection('users').doc(uid).update({ role });

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating role:', error);
    res.status(500).json({ error: error.message });
  }
});

// Eliminar usuario
router.delete('/:uid', verifyToken, async (req, res) => {
  try {
    const { uid } = req.params;
    await db.collection('users').doc(uid).delete();

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: error.message });
  }
});

// Sincronizar usuarios de Firebase Auth con Firestore
router.post('/sync-auth-users', verifyToken, async (req, res) => {
  try {
    const created = [];
    const skipped = [];
    const errors = [];

    // Obtener todos los usuarios de Firebase Auth
    let nextPageToken;
    do {
      const listUsersResult = await admin.auth().listUsers(1000, nextPageToken);

      for (const userRecord of listUsersResult.users) {
        try {
          // Verificar si el usuario ya existe en Firestore
          const userDoc = await db.collection('users').doc(userRecord.uid).get();

          if (userDoc.exists) {
            skipped.push(userRecord.email);
            continue;
          }

          // Determinar rol basado en el email
          const email = userRecord.email || '';
          let role = 'student';
          if (email.toLowerCase().includes('admin')) {
            role = 'admin';
          } else if (email.toLowerCase().includes('lecturer')) {
            role = 'lecturer';
          }

          // Crear documento en Firestore
          const newUserDoc = {
            uid: userRecord.uid,
            email: email,
            name: userRecord.displayName || email.split('@')[0] || 'User',
            role: role,
            studentId: null,
            program: null,
            year: null,
            department: null,
            photoUrl: userRecord.photoURL || null,
            createdAt: new Date(userRecord.metadata.creationTime)
          };

          await db.collection('users').doc(userRecord.uid).set(newUserDoc);
          created.push(email);
        } catch (err) {
          errors.push({ email: userRecord.email, error: err.message });
        }
      }

      nextPageToken = listUsersResult.pageToken;
    } while (nextPageToken);

    res.json({
      success: true,
      summary: {
        created: created.length,
        skipped: skipped.length,
        errors: errors.length
      },
      details: {
        created,
        skipped,
        errors
      }
    });
  } catch (error) {
    console.error('Error syncing users:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
