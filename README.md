# simple-backend-app

API для постов на Express, TypeScript и PostgreSQL. Практика Prisma.

## Что умеет

- список постов, один пост, создание, замена и удаление
- лайк и снятие лайка
- картинка при создании. Файл открывается по `/uploads/имя`

## Запуск

Нужны Node.js 22 и Docker.

1. `npm install`
2. Скопировать `.env.example` в `.env`
3. `npm run db:up`
4. `npx prisma migrate deploy`
5. `npm run dev`

Сервер: http://localhost:3000

База: `localhost:5433`, имя `app`

Проверка: http://localhost:3000 и http://localhost:3000/db
