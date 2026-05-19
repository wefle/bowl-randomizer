FROM node:20-alpine

WORKDIR /app

# Abhängigkeiten installieren
COPY package*.json ./
RUN npm install

# Code kopieren
COPY . .

# Build-Dependencies (falls benötigt)
RUN npm run build || true

# Port exponieren
EXPOSE 3000

# Startkommando
CMD ["npm", "run", "dev"]