# Дмитрий — разработка под ключ

Продающий сайт-портфолио на Nuxt 3: автоматизация, Telegram-боты, веб-сервисы и интеграции.

## Быстрый старт

```bash
cp .env.example .env
pnpm install
pnpm dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Конфигурация

Все контакты и секреты — в `.env` (см. `.env.example`):

| Переменная | Назначение |
|---|---|
| `NUXT_PUBLIC_SITE_URL` | Канонический URL сайта (SEO, sitemap, OG) |
| `NUXT_PUBLIC_TELEGRAM_USERNAME` | Ник для ссылок в футере |
| `NUXT_PUBLIC_EMAIL_CONTACT` | Email для ссылок в футере |
| `NUXT_PUBLIC_YANDEX_METRIKA_ID` | ID счётчика Яндекс.Метрики |
| `NUXT_TELEGRAM_BOT_TOKEN` / `NUXT_TELEGRAM_CHAT_ID` | Уведомления о заявках в Telegram |
| `NUXT_SMTP_*` / `NUXT_MAIL_*` | Дублирование заявок на email |

Если Telegram и SMTP не настроены, заявки пишутся в лог сервера (удобно для локальной проверки).

## Контент без правок вёрстки

| Файл | Что менять |
|---|---|
| `app/data/projects.ts` | Проекты портфолио |
| `app/data/reviews.ts` | Отзывы и рейтинг |
| `app/data/services.ts` | Блок «Что я решаю» |
| `app/data/process.ts` | Этапы работы и «Почему со мной» |
| `app/data/site.ts` | Название и пункты меню |
| `public/images/projects/` | Картинки интерфейсов |

## Форма заявок

`POST /api/lead` принимает заявку с honeypot + rate limit, отправляет в Telegram и на email.

## Сборка

```bash
pnpm build
pnpm preview
```

Статическая генерация (без серверного API формы):

```bash
pnpm generate
```

Для продакшена с формой нужен `pnpm build` (Node-сервер / Nitro).

> Если `npm install` падает с ошибкой arborist — используйте `pnpm` (уже указан в `packageManager`).
