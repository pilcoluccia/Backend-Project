const express = require('express');
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

// Inscribir estudiante en unidad
router.post('/', verifyToken, async (req, res) => {
  try {
    const { studentId, unitId } = req.body;

    // Verificar que no esté ya inscrito
    const existingSnapshot = await db.collection('enrollments')
      .where('studentId', '==', studentId)
      .where('unitId', '==', unitId)
      .limit(1)
      .get();

    if (!existingSnapshot.empty) {
      return res.status(400).json({ error: 'Student already enrolled in this unit' });
    }

    const enrollmentDoc = {
      studentId,
      unitId,
      status: 'active',
      enrolledAt: new Date()
    };

    const enrollmentRef = await db.collection('enrollments').add(enrollmentDoc);

    // Agregar al grupo de la unidad
    const groupsSnapshot = await db.collection('groups')
      .where('unitId', '==', unitId)
      .limit(1)
      .get();

    if (!groupsSnapshot.empty) {
      const groupId = groupsSnapshot.docs[0].id;
      await db.collection('groupMembers').add({
        groupId,
        userId: studentId,
        role: 'member',
        joinedAt: new Date()
      });
    }

    res.json({ success: true, enrollmentId: enrollmentRef.id });
  } catch (error) {
    console.error('Error enrolling student:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar inscripciones de un estudiante
router.get('/student/:studentId', verifyToken, async (req, res) => {
  try {
    const { studentId } = req.params;

    const enrollmentsSnapshot = await db.collection('enrollments')
      .where('studentId', '==', studentId)
      .where('status', '==', 'active')
      .get();

    const enrollments = [];
    for (const doc of enrollmentsSnapshot.docs) {
      const enrollment = doc.data();

      // Obtener datos de la unidad
      const unitDoc = await db.collection('units').doc(enrollment.unitId).get();

      enrollments.push({
        id: doc.id,
        ...enrollment,
        unit: unitDoc.exists ? { id: unitDoc.id, ...unitDoc.data() } : null
      });
    }

    res.json({ enrollments });
  } catch (error) {
    console.error('Error listing student enrollments:', error);
    res.status(500).json({ error: error.message });
  }
});

// Listar estudiantes inscritos en una unidad
router.get('/unit/:unitId', verifyToken, async (req, res) => {
  try {
    const { unitId } = req.params;

    const enrollmentsSnapshot = await db.collection('enrollments')
      .where('unitId', '==', unitId)
      .where('status', '==', 'active')
      .get();

    const enrollments = [];
    for (const doc of enrollmentsSnapshot.docs) {
      const enrollment = doc.data();

      // Obtener datos del estudiante
      const studentDoc = await db.collection('users').doc(enrollment.studentId).get();

      enrollments.push({
        id: doc.id,
        ...enrollment,
        student: studentDoc.exists ? { id: studentDoc.id, ...studentDoc.data() } : null
      });
    }

    res.json({ enrollments });
  } catch (error) {
    console.error('Error listing unit enrollments:', error);
    res.status(500).json({ error: error.message });
  }
});

// Dar de baja (drop) una inscripción
router.delete('/', verifyToken, async (req, res) => {
  try {
    const { studentId, unitId } = req.body;

    // Buscar la inscripción
    const enrollmentsSnapshot = await db.collection('enrollments')
      .where('studentId', '==', studentId)
      .where('unitId', '==', unitId)
      .limit(1)
      .get();

    if (enrollmentsSnapshot.empty) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    const enrollmentId = enrollmentsSnapshot.docs[0].id;

    // Cambiar estado a inactive
    await db.collection('enrollments').doc(enrollmentId).update({
      status: 'inactive',
      droppedAt: new Date()
    });

    // Remover del grupo
    const groupsSnapshot = await db.collection('groups')
      .where('unitId', '==', unitId)
      .limit(1)
      .get();

    if (!groupsSnapshot.empty) {
      const groupId = groupsSnapshot.docs[0].id;
      const membersSnapshot = await db.collection('groupMembers')
        .where('groupId', '==', groupId)
        .where('userId', '==', studentId)
        .get();

      membersSnapshot.forEach(async (doc) => {
        await doc.ref.delete();
      });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error dropping enrollment:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
