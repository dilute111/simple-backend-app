# simple-backend-app

Учебный API на Express и TypeScript. Позже тот же способ деления слоёв переносится в Nest.

## Стек

- Node.js 22, ESM (`"type": "module"`)
- Express 5, запуск через `tsx`
- Prisma 7 и PostgreSQL 18 в Docker
- База снаружи: `localhost:5433`, имя базы `app`

## Запуск

- `npm run db:up` поднимает PostgreSQL
- `npm run dev` запускает сервер на порту 3000 и перезапускает его при сохранении файлов
- `npm start` запускает сервер без перезапуска
- Адрес базы лежит в `.env` как `DATABASE_URL`. Этот файл не коммитить

## База

- Клиент создаётся один раз: `export const prisma` в `src/db.ts`
- Другие файлы только импортируют `prisma` и не вызывают `new PrismaClient`
- Старт вызывает `await prisma.$connect()` в `src/main.ts`
- Таблица `Post`: `id`, `author`, `title`, `content`, `picture`
- `picture` — только имя файла, не содержимое картинки

## Слои

- `src/posts/posts.routes.ts` — контроллер. Принимает запрос, вызывает проверку и сервис, ставит HTTP-статус
- `src/posts/create-post.ts` — проверка тела `POST /posts`
- `src/posts/posts.service.ts` — чтение и запись постов
- `src/types/post.ts` — форма уже сохранённого поста
- Общие адреса `/` и `/db` лежат в `src/routes`

## Адреса

- `GET /` — сервер отвечает
- `GET /db` — база отвечает
- `GET /posts` — список постов
- `POST /posts` — создать пост. Тело: `author`, `title`, `content`, `picture`
