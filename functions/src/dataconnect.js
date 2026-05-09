// Helper compartido: llama a la API REST de Firebase Data Connect
// Todas las Cloud Functions usan esta función para leer/escribir en la BD

const admin = require('firebase-admin');
const fetch = require('node-fetch');

const PROJECT_ID = 'stm-app-cihe';
const LOCATION   = 'us-east4';
const SERVICE_ID = 'stm-app-cihe-service';
const CONNECTOR  = 'example';

const DATA_CONNECT_URL =
  `https://firebasedataconnect.googleapis.com/v1beta/projects/${PROJECT_ID}/locations/${LOCATION}/services/${SERVICE_ID}/connectors/${CONNECTOR}:executeGraphql`;

// Obtiene el access token del service account de Cloud Functions
async function getAccessToken() {
  const token = await admin.app().options.credential.getAccessToken();
  return token.access_token;
}

// Llama a una operación GraphQL definida en connector.gql
// operationName: nombre exacto de la query o mutation (ej: 'CreateTask')
// variables: objeto con los parámetros (ej: { title: 'Tarea 1', status: 'Pending' })
async function callDataConnect(operationName, variables = {}) {
  const token = await getAccessToken();

  const response = await fetch(DATA_CONNECT_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ operationName, variables }),
  });

  const json = await response.json();

  if (json.errors && json.errors.length > 0) {
    throw new Error(`DataConnect [${operationName}] error: ${JSON.stringify(json.errors)}`);
  }

  return json.data;
}

module.exports = { callDataConnect };
