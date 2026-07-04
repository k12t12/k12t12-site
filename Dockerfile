FROM node:18-alpine

WORKDIR /app

# Устанавливаем зависимости
COPY package*.json ./
RUN npm ci --legacy-peer-deps

# Копируем код
COPY . .

# Собираем сайт
RUN npm run build

# Устанавливаем сервер для статики
RUN npm install -g serve

# Открываем порт
EXPOSE 3000

# Запускаем serve
CMD ["serve", "-s", "public", "-l", "3000"]