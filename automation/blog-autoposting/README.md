# DDC Blog Autoposting

Исходники редакционного модуля для раздела «Журнал» сайта d.d.c.

- Основная рубрика: **Практика бизнеса и ИИ**.
- Машинный идентификатор: `business-ai`.
- Режим по умолчанию: `draft`.
- Публикация: только после проверки человеком через отдельную ветку и pull request.

Модуль рассчитан на локальный n8n, уже запущенный в Docker, и хранится в Git,
чтобы сценарии, промпты и формат материалов можно было менять из VS Code.

## Что находится в модуле

```text
automation/blog-autoposting/
├── config/editorial.json        редакционная конфигурация
├── drafts/                      черновики, подготовленные n8n
├── examples/draft.example.json  пример корректного материала
├── prompts/editor.ru.md         системная инструкция редактору
├── schemas/draft.schema.json    контракт обмена с n8n
├── scripts/validate-draft.mjs   локальная проверка без зависимостей
└── workflows/                   экспортируемые JSON-сценарии n8n
```

## Быстрый старт в VS Code

1. Откройте папку `projects/devdroidclub` в VS Code.
2. Откройте **Terminal → Run Task**.
3. Запустите `DDC Blog: validate example`.
4. В n8n откройте меню workflow, выберите **Import from File** и импортируйте
   `workflows/ddc-blog-draft-intake.json`.
5. Выполните workflow вручную. Результатом станет нормализованный черновик,
   соответствующий `schemas/draft.schema.json`.

Workflow специально не содержит credentials, API-ключей и автоматического push
в `main`. AI-модель, источники, Telegram и GitHub подключаются в n8n через
Credentials. После настройки экспортируйте обновлённый workflow обратно в эту
папку и проверьте diff перед commit.

## Как добавить черновик

Сохраните JSON в `drafts/<slug>.json`, затем выполните:

```bash
node automation/blog-autoposting/scripts/validate-draft.mjs \
  automation/blog-autoposting/drafts/<slug>.json
```

Валидатор проверяет обязательные RU/EN-поля, slug, HTTPS-источники, даты,
рубрику и запрещает переводить материал в `published` внутри автопайплайна.

## Целевой поток

```text
расписание / Telegram-команда
→ поиск кандидатов
→ проверка первоисточников
→ RU-черновик
→ EN-адаптация
→ JSON в drafts/
→ локальная проверка
→ отдельная ветка / PR
→ ручное подтверждение
→ публикация на GitHub Pages
```

Публичный маршрут «Журнала» и генерация HTML из подтверждённых материалов —
отдельный следующий этап. До его реализации этот модуль не меняет production.
