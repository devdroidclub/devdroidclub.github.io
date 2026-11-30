# DDC Journal Report

Автономное еженедельное редакционное задание без n8n.

По понедельникам в 10:00 МСК GitHub Actions:

1. запускает исследование через OpenAI Responses API и web search;
2. выбирает три темы для DDC Journal и оценивает их;
3. готовит один короткий пост только при достаточном качестве источников;
4. отправляет отчёт владельцу в Telegram;
5. не изменяет репозиторий, не создаёт commit и не публикует сайт.

Telegram здесь является delivery adapter. Он не входит в Journal core и не
может менять статус материала.

## GitHub Secrets

В репозитории GitHub откройте **Settings → Secrets and variables → Actions** и
добавьте:

- `OPENAI_API_KEY` — API-ключ OpenAI;
- `TELEGRAM_BOT_TOKEN` — токен бота от BotFather;
- `TELEGRAM_CHAT_ID` — ID личного чата или группы.

Опциональная repository variable:

- `OPENAI_MODEL` — модель Responses API; по умолчанию `gpt-5.4-mini`.

Секреты нельзя добавлять в `.env`, workflow JSON или другие файлы репозитория.

## Первый запуск

1. Напишите созданному Telegram-боту `/start`.
2. Узнайте ID чата локально, не вставляя токен в URL или файлы:

   ```bash
   TELEGRAM_BOT_TOKEN=... node automation/journal-report/telegram-chat-id.mjs
   ```

3. Укажите secrets в GitHub.
4. Откройте **Actions → DDC Journal weekly report → Run workflow**.
5. Первый раз оставьте `Send the generated report to Telegram` выключенным:
   это проверит генерацию без отправки.
6. Повторите ручной запуск с включённой отправкой.

После этого отчёт будет приходить автоматически каждый понедельник.

## Локальная проверка без API

```bash
node --test automation/journal-report/tests/*.test.mjs
node automation/journal-report/run.mjs --fixture
```

Команда `--fixture` использует локальный тестовый отчёт, не вызывает OpenAI и
не отправляет сообщение в Telegram.

Готовый проверенный JSON можно прогнать без обращения к OpenAI:

```bash
node automation/journal-report/run.mjs --input automation/journal-report/runs/2026-09-02.json
```

Для реального локального запуска переменные передаются только через окружение:

```bash
OPENAI_API_KEY=... \
TELEGRAM_BOT_TOKEN=... \
TELEGRAM_CHAT_ID=... \
SEND_TO_TELEGRAM=true \
node automation/journal-report/run.mjs
```

Не сохраняйте эту команду с реальными значениями в историю shell.

## Доставка через локальный Agent Mulder

Workflow `n8n/agent-mulder-delivery.workflow.json` — отдельный транспортный
адаптер. Он не исследует темы и не пишет статьи: раз в минуту проверяет
`ddc-journal-outbox.json`, валидирует сообщения и отправляет их через уже
настроенный Telegram credential Agent Mulder.

`n8n/prepare-local-import.mjs` создаёт временный import-файл: берёт ссылку на
credential и разрешённый owner chat из существующего Telegram Polling workflow,
но не читает и не экспортирует токен бота.

Чтобы положить проверенный отчёт в outbox:

```bash
DELIVERY_TRANSPORT=n8n \
N8N_OUTBOX_PATH=/Users/stasivstas/agent-mulder/n8n/n8n_data/ddc-journal-outbox.json \
node automation/journal-report/run.mjs --input automation/journal-report/runs/2026-09-02.json
```

Запись атомарная: сначала создаётся временный файл, затем он переименовывается
в outbox. После успешной отправки n8n перемещает его в
`ddc-journal-delivered.json`; при ошибке остаётся
`ddc-journal-processing.json` для ручной проверки.

## Формат сообщения

Telegram получает:

- дату и период исследования;
- три темы с оценкой, business value и прямыми источниками;
- редакционную рекомендацию;
- готовый текст одного поста, если `readyToPost: true`.

Сообщения длиннее лимита Telegram автоматически делятся по границам абзацев.
