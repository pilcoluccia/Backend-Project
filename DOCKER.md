# 🐳 GUÍA DOCKER - STM App

Todo dockerizado para ejecutar en **UN SOLO COMANDO**.

---

## ✅ **REQUISITOS**

Solo necesitas **Docker Desktop** instalado:

### Windows:
- Descarga: https://www.docker.com/products/docker-desktop/
- Instala Docker Desktop
- Asegúrate que esté corriendo (ícono de Docker en la bandeja del sistema)

### Verificar instalación:
```bash
docker --version
docker-compose --version
```

---

## 🚀 **LEVANTAR TODO (1 comando)**

```bash
# En la raíz del proyecto
docker-compose up --build
```

**Eso es todo.** Docker descargará, compilará y levantará todo automáticamente.

### Primera vez:
- Tardará 5-10 minutos (descarga imágenes, compila Flutter)
- Verás logs de backend y frontend

### Siguientes veces:
- Tardará solo 30 segundos (usa cache)

---

## ✅ **VERIFICAR QUE FUNCIONA**

Cuando veas estos mensajes:

```
stm-backend    | ✅ Firebase Admin SDK inicializado correctamente
stm-backend    | 🚀 Servidor escuchando en: http://localhost:5000
stm-frontend   | [notice] 1#1: start worker processes
```

**¡Listo!** Abre tu navegador:

### 🌐 Frontend (App):
```
http://localhost
```

### 🔧 Backend (API):
```
http://localhost:5000/health
```

---

## 🛑 **DETENER TODO**

### Opción 1: Ctrl+C en la terminal

### Opción 2: Comando
```bash
docker-compose down
```

---

## 🔄 **COMANDOS ÚTILES**

### Levantar en background (sin ver logs):
```bash
docker-compose up -d
```

### Ver logs:
```bash
docker-compose logs -f
```

### Ver solo logs del backend:
```bash
docker-compose logs -f backend
```

### Ver solo logs del frontend:
```bash
docker-compose logs -f frontend
```

### Reiniciar todo:
```bash
docker-compose restart
```

### Ver contenedores corriendo:
```bash
docker ps
```

### Detener y borrar todo (limpieza completa):
```bash
docker-compose down -v
```

### Reconstruir desde cero:
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up
```

---

## 📁 **ESTRUCTURA DOCKERIZADA**

```
Project2/
├── docker-compose.yml          ← Orquesta todo
│
├── backend/
│   ├── Dockerfile             ← Imagen del backend
│   ├── .dockerignore
│   └── ...
│
└── stm_app/
    ├── Dockerfile             ← Imagen del frontend
    ├── nginx.conf             ← Config de servidor web
    ├── .dockerignore
    └── ...
```

---

## 🎯 **FLUJO COMPLETO (Desde clonar)**

```bash
# 1. Clonar
git clone https://github.com/pilcoluccia/proyecto-final.git
cd proyecto-final

# 2. Levantar con Docker
docker-compose up --build

# 3. Abrir navegador
# http://localhost
```

**¡3 pasos!** Sin instalar Flutter, Node.js, ni nada más.

---

## 🔧 **DESARROLLO**

### Modo desarrollo (auto-reload):

El `docker-compose.yml` ya está configurado con volúmenes para desarrollo:

```bash
docker-compose up
```

Los cambios en el código se reflejan automáticamente (backend).

Para frontend, necesitas reconstruir:
```bash
docker-compose up --build frontend
```

---

## 🐛 **TROUBLESHOOTING**

### Error: "port is already allocated"

```bash
# Ver qué está usando el puerto 5000 o 80
netstat -ano | findstr :5000
netstat -ano | findstr :80

# Detener Docker Compose
docker-compose down

# Matar proceso manualmente o cambiar puertos en docker-compose.yml
```

### Error: "Cannot connect to Docker daemon"

- Abre Docker Desktop
- Espera que inicie completamente
- Vuelve a intentar

### Error durante build:

```bash
# Limpiar todo y reconstruir
docker-compose down -v
docker system prune -a
docker-compose build --no-cache
docker-compose up
```

### Frontend no carga (pantalla blanca):

```bash
# Verificar logs
docker-compose logs frontend

# Reconstruir solo frontend
docker-compose up --build frontend
```

---

## 📊 **MONITOREO**

### Ver recursos usados:
```bash
docker stats
```

### Ver espacio usado:
```bash
docker system df
```

### Limpiar espacio:
```bash
docker system prune -a
```

---

## 🌍 **PRODUCCIÓN**

Para producción, crea `docker-compose.prod.yml`:

```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    restart: always
    environment:
      - NODE_ENV=production
  
  frontend:
    build: ./stm_app
    ports:
      - "80:80"
    restart: always
```

Ejecutar:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## ✅ **VENTAJAS DE DOCKER**

- ✅ **No necesitas instalar** Flutter, Node.js, ni dependencias
- ✅ **Funciona igual** en cualquier PC (Windows, Mac, Linux)
- ✅ **1 comando** para levantar todo
- ✅ **No hay conflictos** de versiones
- ✅ **Fácil de compartir** con compañeros
- ✅ **Ambiente aislado** - no contamina tu PC

---

## 🎓 **PARA EL PROFESOR**

Envía estas instrucciones:

```
1. Instalar Docker Desktop
2. git clone <repo>
3. docker-compose up --build
4. Abrir http://localhost
```

**Eso es todo.** El proyecto correrá sin problemas de dependencias.

---

**¡Proyecto dockerizado y listo!** 🐳🚀
