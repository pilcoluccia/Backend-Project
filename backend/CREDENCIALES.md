# 🔑 Cómo obtener las credenciales de Firebase

Para que el backend pueda conectarse a Firestore, necesitas un archivo de credenciales.

## Pasos:

### 1. Ir a Firebase Console

Abre: https://console.firebase.google.com/project/stm-app-cihe/settings/serviceaccounts/adminsdk

O navega manualmente:
- Firebase Console → stm-app-cihe → ⚙️ Settings → Service Accounts

### 2. Generar clave privada

1. Click en el botón **"Generate New Private Key"**
2. Confirma en el diálogo que aparece
3. Se descargará un archivo JSON (algo como `stm-app-cihe-firebase-adminsdk-xxxxx.json`)

### 3. Colocar el archivo en el proyecto

1. **Renombra** el archivo descargado a: `serviceAccountKey.json`
2. **Muévelo** a la carpeta: `backend/config/`

La ruta final debe ser:
```
backend/config/serviceAccountKey.json
```

### 4. Verificar

Asegúrate de que el archivo **NO** esté en Git:
- Ya está en `.gitignore` para que no se suba accidentalmente
- NUNCA lo compartas públicamente (tiene acceso total a tu proyecto)

### 5. Listo

Ahora puedes ejecutar el servidor:

```bash
cd backend
start-server.bat
```

---

## ⚠️ Seguridad

- ❌ **NUNCA** subas este archivo a GitHub, GitLab, etc.
- ❌ **NUNCA** lo compartas en Discord, Slack, email, etc.
- ✅ Mantenlo solo en tu máquina local
- ✅ Para producción (AWS), usa variables de entorno o AWS Secrets Manager

---

## Alternativa: Variable de entorno

Si prefieres NO tener el archivo en tu proyecto:

### Windows CMD:
```bash
set GOOGLE_APPLICATION_CREDENTIALS=C:\Users\TU_USUARIO\Downloads\serviceAccountKey.json
```

### Windows PowerShell:
```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS="C:\Users\TU_USUARIO\Downloads\serviceAccountKey.json"
```

Luego ejecuta el servidor desde la misma terminal.

---

**Listo para usar** ✅
