# Etapa 1: Build
FROM node:trixie-slim AS builder

# Establecer directorio de trabajo
WORKDIR /app

# Copiar archivos necesarios
COPY package.json yarn.lock ./

# Instalar dependencias
RUN yarn install --frozen-lockfile

# Copiar el resto del código
COPY . .

# Compilar el proyecto NestJS
RUN yarn build

# Etapa 2: Producción
FROM node:trixie-slim AS production

WORKDIR /app

# Copiar solo lo necesario desde el builder
COPY --from=builder /app/package.json ./
COPY --from=builder /app/yarn.lock ./
COPY --from=builder /app/dist ./dist

# Instalar solo dependencias de producción
RUN yarn install --production --frozen-lockfile

# Exponer el puerto por defecto de Nest
EXPOSE 3000

# Comando para ejecutar la app
CMD ["yarn", "start:prod"]
