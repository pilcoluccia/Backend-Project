/**
 * Script para sincronizar usuarios de Firebase Auth con Firestore
 *
 * Uso:
 *   node scripts/syncUsers.js
 */

const { admin, db } = require('../config/firebase');

async function syncUsers() {
  try {
    console.log('🔄 Iniciando sincronización de usuarios...\n');

    const created = [];
    const skipped = [];
    const errors = [];

    // Obtener todos los usuarios de Firebase Auth
    let nextPageToken;
    let totalAuthUsers = 0;

    do {
      const listUsersResult = await admin.auth().listUsers(1000, nextPageToken);
      totalAuthUsers += listUsersResult.users.length;

      for (const userRecord of listUsersResult.users) {
        try {
          // Verificar si el usuario ya existe en Firestore
          const userDoc = await db.collection('users').doc(userRecord.uid).get();

          if (userDoc.exists) {
            skipped.push(userRecord.email || 'No email');
            process.stdout.write('⏭️  ');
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
          process.stdout.write('✅ ');
        } catch (err) {
          errors.push({ email: userRecord.email || 'No email', error: err.message });
          process.stdout.write('❌ ');
        }
      }

      nextPageToken = listUsersResult.pageToken;
    } while (nextPageToken);

    console.log('\n\n📊 Resumen de sincronización:');
    console.log('─────────────────────────────────────');
    console.log(`Total en Firebase Auth:  ${totalAuthUsers}`);
    console.log(`✅ Creados en Firestore: ${created.length}`);
    console.log(`⏭️  Ya existían:          ${skipped.length}`);
    console.log(`❌ Errores:              ${errors.length}`);

    if (created.length > 0) {
      console.log('\n✅ Usuarios creados:');
      created.forEach(email => console.log(`   - ${email}`));
    }

    if (errors.length > 0) {
      console.log('\n❌ Errores:');
      errors.forEach(e => console.log(`   - ${e.email}: ${e.error}`));
    }

    console.log('\n✅ Sincronización completada!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error fatal:', error);
    process.exit(1);
  }
}

syncUsers();
