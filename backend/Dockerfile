# Backend - Node.js + Express
FROM node:20-alpine

# Directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar el código fuente
COPY . .

# Exponer puerto 5000
EXPOSE 5000

# Comando para iniciar
CMD ["node", "server.js"]
