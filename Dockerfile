# Этап сборки TypeScript-приложения
FROM node:22-alpine AS builder

WORKDIR /app

# Установка зависимостей для сборки
COPY package.json package-lock.json ./
RUN npm ci

# Копирование исходников и компиляция
COPY tsconfig.json ./
COPY cmd ./cmd
COPY internal ./internal
RUN npm run build

# Финальный образ с runtime-зависимостями
FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder /app/dist ./dist

EXPOSE 8080
CMD ["npm", "start"]
