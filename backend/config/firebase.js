const admin = require('firebase-admin');
const path = require('path');

// Cargar credenciales desde el archivo JSON
const serviceAccountPath = path.join(__dirname, 'serviceAccountKey.json');
const serviceAccount = require(serviceAccountPath);

// Inicializar Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: 'stm-app-cihe'
});

const db = admin.firestore();
const auth = admin.auth();

console.log('✅ Firebase Admin SDK inicializado correctamente');
console.log('📦 Proyecto:', serviceAccount.project_id);

module.exports = { admin, db, auth };
