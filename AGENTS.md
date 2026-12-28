# Logic Arrows Info — правила проекта

## Добавление нового контента (`maps`, `mods`, `projects`, `tech`)

Перед созданием или завершением новой страницы (карты, мода, проекта, гайда или прохождения) **всегда уточняй недостающую информацию** — не подставляй молча `Unknown` или сегодняшнюю дату:

- **Дата публикации** (`YYYY-MM-DD`, и дата обновления `updated`, если известна).
- **Автор(ы)** — проверяй уже существующие канонические ники в `src/content/` / `/authors/` (например, `Chubrik`, `Gulg`, `MerinPrime`, `LolPopGames`, `LWJENNI`, `Alex_Ilya`), чтобы не плодить дубли.
- **Категория и теги** (для карт: `ram`, `cpu`, `display`, `logic`, `game`, `other`; для проектов: `emulator`, `viewer`, `tool`, `bot`, `other`; теги ЯП в проектах ставить первыми).
- **Картинки / превью** (`preview.png`, либо массив `images` для галереи).
- **Ссылки** — карта (`logic-arrows.io`), репозиторий (`repo`), скачивание (`download`), гайд установки (`guide`), сайт/пакет (`website` / `websiteLabel`).
- **Версия игры и статус** (`gameVersion` / `gameVersions`; для модов и проектов — `status`: `active`, `broken`, `archived`).
- **Дополнительно** — схемы (`blueprints`), характеристики (`specs`), флаг `spoiler: true` для прохождений уровней.

## Формат контента и ассетов

- Все Markdown-статьи хранятся в **одном файле `index.mdx`** с блоками `<Ru>` / `<En>` и полями `titleRu`/`titleEn`, `summaryRu`/`summaryEn` во frontmatter (без отдельных `ru.md` / `en.md`).
- Если dev-сервер уже запущен, при добавлении или замене картинок / `solution.txt` синхронизируй файлы также в `public/content-assets/`.
