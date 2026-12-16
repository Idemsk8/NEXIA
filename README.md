# NEXIA CLUB

Учебный проект по пособию Москалевой Ю. П. (2024).

## Запуск

Установите Node.js 22 и запустите MongoDB локально.

```bash
npm install
npm run seed
npm start
```

Откройте http://localhost:3000.

Docker: `docker compose up -d --build`, затем `docker compose exec app npm run seed`.

Учебная версия для локального запуска; перед публичным развёртыванием необходимы HTTPS, CSRF-защита, ограничение попыток входа и собственный SESSION_SECRET.

Ветки отражают этапы реализации, а не даты фактической самостоятельной работы.
