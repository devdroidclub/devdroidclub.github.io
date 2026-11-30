# DevDroidClub

Коммерческий сайт независимой студии цифровых продуктов d.d.c., управляемый и развиваемый через DDC.

- Production: <https://devdroidclub.site/>
- Stack: один статический `index.html` — HTML, inline CSS и vanilla JavaScript; без framework и сборки
- Project knowledge: `AGENTS.md`
- Визуальная система: `design.md`

Текущая корневая версия — согласованная редакционная система Product
Dossier: тёплая бумага, графит, сигнальный оранжевый, крупная типографика,
исходная иконографика DDC и монохромные кадры проектов. Старый адрес
`/alternative/` оставлен как `noindex`-редирект на `/`, чтобы прежние ссылки не
ломались. Главное меню и раздел «Журнал» связаны в единый публичный маршрут.

Форма на главной отправляет заявку в бесплатный hosted-сервис Formgong. После
проверки сервер возвращает результат в интерфейс, показывает нативное состояние
успеха и передаёт заявку владельцу на подтверждённую почту и в Telegram.
Публичный ключ формы находится в HTML по назначению сервиса; токены Telegram и
приватные API-ключи во фронтенд не попадают.

## Локальный запуск

Из корня репозитория:

```bash
python3 -m http.server 8000
```

Открыть `http://localhost:8000/`.

В DDC проект физически расположен в `projects/devdroidclub/` и сохраняет собственный независимый Git-репозиторий.

## Редакционный модуль

Публичный раздел «Журнал» находится в [`journal/`](journal/) и доступен по
каноническому адресу <https://devdroidclub.site/journal/>. Страницы используют
общую редакционную систему, RU/EN, canonical metadata и Article structured data.

Исходники автопостинга для раздела «Журнал» находятся в
[`automation/blog-autoposting/`](automation/blog-autoposting/README.md).
Модуль хранит n8n workflow, промпт, схему черновика и команды VS Code; по
умолчанию он создаёт только черновики и не публикует их в `main`.

Еженедельный отбор тем и готовый текст для ручной публикации в Telegram работают
отдельно, без n8n: [`automation/journal-report/`](automation/journal-report/README.md).
Задание запускается GitHub Actions по понедельникам в 10:00 МСК, ничего не
записывает в репозиторий и не публикует сайт.

Основа Journal уже содержит независимый core-контракт и проверку статусов:

```bash
node --test journal/tests/*.test.mjs
node journal/scripts/validate-article.mjs journal/fixtures/article.example.json
```

Публичной считается только статья со статусом `published`; переходы между
редакционными состояниями проверяются в `journal/scripts/journal-core.mjs`.
