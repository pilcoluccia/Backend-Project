const admin = require('firebase-admin');

// En Cloud Functions, admin ya está inicializado en functions/index.js
// Solo exportamos las referencias a los servicios
const db = admin.firestore();
const auth = admin.auth();

module.exports = { admin, db, auth };
