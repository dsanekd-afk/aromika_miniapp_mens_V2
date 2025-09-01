# Aromika_Perfume — Мужской каталог (Telegram Mini App, Next.js)

## Деплой на Vercel
1. Импортируйте папку как новый проект.
2. В **Settings → Environment Variables** добавьте:
   - `TELEGRAM_BOT_TOKEN` = 7998061365:AAHA974Bp6MzHJe3Xc0cO5TShnTgBzayQ7k
   - `TELEGRAM_OWNER_CHAT_ID` = 538375748
3. Redeploy и откройте домен (например, https://aromika-men.vercel.app).
4. В BotFather задайте Web App URL = ваш домен.

## Функции
- Полный список мужских ароматов из каталога.
- Lazy load: по 6 карточек, кнопка «Показать ещё».
- Выбор объёма и цены, оформление заказа (имя + телефон).
- Уведомление владельцу + автоответ клиенту в Telegram.
