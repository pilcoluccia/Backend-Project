const express = require('express');
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Crear unidad
router.post('/', verifyToken, async (req, res) => {
  try {
    const {
      code,
      name,
      description,
      credits,
      semester,
      maxStudents,
      lecturerId
    } = req.body;

    const unitDoc = {
      code,
      name,
      description: description || '',
      credits,
      semester,
      maxStudents,
      lecturerId,
      createdAt: new Date()
    };

    const unitRef = await db.collection('units').add(unitDoc);

    // Crear grupo automáticamente para la unidad
    await db.collection('groups').add({
      name: `${code} - ${name}`,
      unitId: unitRef.id,
      createdAt: new Date()
    });

    res.json({ success: true, unitId: unitRef.id });
  } catch (error) {
    console.error('Error creating unit:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar todas las unidades
router.get('/', verifyToken, async (req, res) => {
  try {
    const { lecturerId } = req.query;

    let query = db.collection('units');

    if (lecturerId) {
      query = query.where('lecturerId', '==', lecturerId);
    } else {
      // Solo ordenar si no hay filtro (para evitar necesidad de índice)
      query = query.orderBy('createdAt', 'desc');
    }

    const unitsSnapshot = await query.get();

    const units = [];
    unitsSnapshot.forEach(doc => {
      units.push({ id: doc.id, ...doc.data() });
    });

    // Ordenar en memoria si había filtro
    if (lecturerId) {
      units.sort((a, b) => {
        const dateA = a.createdAt?.toDate?.() || new Date(0);
        const dateB = b.createdAt?.toDate?.() || new Date(0);
        return dateB - dateA; // Descendente
      });
    }

    res.json({ units });
  } catch (error) {
    console.error('Error listing units:', error);
    res.status(500).json({ error: error.message });
  }
});

// Obtener unidad por código
router.get('/code/:code', verifyToken, async (req, res) => {
  try {
    const { code } = req.params;

    const unitsSnapshot = await db.collection('units')
      .where('code', '==', code)
      .limit(1)
      .get();

    if (unitsSnapshot.empty) {
      return res.status(404).json({ error: 'Unit not found' });
    }

    const unitDoc = unitsSnapshot.docs[0];
    res.json({ unit: { id: unitDoc.id, ...unitDoc.data() } });
  } catch (error) {
    console.error('Error getting unit:', error);
    res.status(500).json({ error: error.message });
  }
});

// Obtener unidad por ID
router.get('/:unitId', verifyToken, async (req, res) => {
  try {
    const { unitId } = req.params;
    const unitDoc = await db.collection('units').doc(unitId).get();

    if (!unitDoc.exists) {
      return res.status(404).json({ error: 'Unit not found' });
    }

    res.json({ unit: { id: unitDoc.id, ...unitDoc.data() } });
  } catch (error) {
    console.error('Error getting unit:', error);
    res.status(500).json({ error: error.message });
  }
});

// Eliminar unidad
router.delete('/:unitId', verifyToken, async (req, res) => {
  try {
    const { unitId } = req.params;
    await db.collection('units').doc(unitId).delete();

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting unit:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
