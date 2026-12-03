# Catalog Engine Pro

Универсальный интерактивный каталог на Next.js (App Router) + TypeScript + Tailwind CSS.

## Быстрый старт

```bash
npm install
cp .env.example .env.local
# заполните TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

Заявки из формы уходят на `POST /api/order` и доставляются в Telegram. Токен бота остаётся только на сервере.

## Docker (локально)

```bash
docker build -t catalog-engine-pro .
docker run -d -p 3000:3000 --env-file .env.production --name catalog-app catalog-engine-pro
```

Переменные `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` передаются только в рантайме (`--env-file` / `-e`), в образ не попадают.

## Продакшен: Docker Compose + Caddy (HTTPS)

1. В `Caddyfile` замените `yourdomain.kz` на ваш домен.
2. Направьте A-записи `@` и `www` на IP VPS, откройте порты `80` и `443`.
3. Убедитесь, что есть `.env.production` с Telegram-ключами.
4. Запуск:

```bash
docker compose up -d --build
docker compose logs -f caddy
```

Обновление только каталога (без простоя Caddy / сертификатов):

```bash
docker compose up -d --build catalog-app
```

Приложение слушает `3000` только внутри Docker-сети; наружу открыты только `80`/`443` через Caddy.

## CI/CD (push → VPS)

При пуше в `main` workflow `.github/workflows/deploy.yml` по SSH обновляет код на сервере и пересобирает только `catalog-app` (`--no-deps`, Caddy не трогается).

Секреты репозитория (Settings → Secrets and variables → Actions):

| Secret | Назначение |
|--------|------------|
| `VPS_HOST` | IP сервера |
| `VPS_USER` | SSH-пользователь (`root` / `ubuntu`) |
| `VPS_SSH_KEY` | Приватный SSH-ключ целиком |
| `PROJECT_PATH` | Путь к проекту на VPS, напр. `/var/www/catalog-engine-pro` |
| `VPS_PORT` | Опционально, если SSH не на `22` |

Для приватного репозитория на VPS нужен Deploy Key с правом чтения. Файл `.env.production` на сервере не в git — `git reset --hard` его не затрёт.

## Конфигурация

Все тексты, валюта и акцентный цвет бренда — в `src/config/siteConfig.ts`.

Данные витрины — в `src/data/items.ts` (тип `CatalogItem` в `src/types/catalog.ts`).

Смена акцента: `accentColor: 'emerald' | 'blue' | 'violet' | 'amber' | 'rose'`.

## Возможности

- Поиск с дебаунсом 300 мс
- Динамические категории со счётчиками
- Сортировка по цене и рейтингу
- Модалка деталей и форма заявки с итогом
- Empty state со сбросом фильтров
