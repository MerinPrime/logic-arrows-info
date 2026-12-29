# Единый гайд по оформлению страниц Logic Arrows Info

Этот документ задаёт обязательный стандарт для всех страниц (`maps`, `mods`, `projects`, `tech`) в `src/content/`. Цель — чтобы любые две страницы одного раздела выглядели и читались одинаково.

---

## 1. Файл и языки

- Одна страница = одна папка с единственным файлом **`index.mdx`** (без отдельных `ru.md` / `en.md`).
- Контент размещается внутри блоков `<Ru>` и `<En>` с пустой строкой после открывающего и перед закрывающим тегом:

```mdx
<Ru>

Текст на русском.

</Ru>

<En>

Text in English.

</En>
```

- Оба блока должны быть **зеркальны по структуре**: одинаковые заголовки, порядок и количество пунктов в списках, таблицы и ссылки.
- Если dev-сервер запущен, при добавлении или замене картинок / `solution.txt` синхронизировать файлы также в `public/content-assets/`.

---

## 2. Язык, тон и форматирование

### Терминология и тон

- **Название игры**: в русском и английском тексте всегда **Logic Arrows** (без «Стрелочки» / «в стрелочках»).
- **Термины в RU-тексте**: использовать русские сокращения и термины — `ОЗУ`, `Т-триггер`, `Б` / `КБ`, `ПКМ` / `ЛКМ`. Названия логических вентилей и специфических англоязычных элементов оставлять на английском в обратных кавычках: `` `XOR` ``, `` `OR` ``, `` `AND` ``, `` `NOT` ``.
- **Тон**: нейтрально-справочный (безлично). Обращение на «вы» допускается **только** в пошаговых инструкциях вроде `## Быстрый старт`.
- **Первый абзац и `summary`**: `summaryRu` / `summaryEn` — 1–2 коротких предложения для карточки и SEO (без Markdown). Первый абзац статьи должен быть более развёрнутым (для прохождений уровней допустимо совпадение).
- **Авторы**: не дублировать авторов и их роли в тексте статьи — они указываются только во frontmatter (`author`) и отображаются в таблице характеристик.

### Markdown

- **Пункты маркированного списка**: всегда формат `- **Заголовок** — описание.` (длинное тире `—`, не двоеточие `:`). Если у пункта нет пояснения — `- **Заголовок**.`.
- **Точка в конце пунктов списка**: ставить **всегда**.
- **Внешние ссылки в тексте**: обычный Markdown `[текст](url)` (без HTML `<a>` и без стрелки `↗`).
- **Внутренние ссылки**: обычный Markdown с завершающим слэшем, например `[Компьютер v1](/maps/cpu/computer-v1/)`.
- **Горячие клавиши**: слитно в одном блоке кода — `` `Shift+Enter` ``, `` `Ctrl+LMB` ``, `` `Alt+ЛКМ` ``.
- **Числа, единицы и размеры**:
  - Объём: `256 Б`, `1 КБ`, `32 КБ` (RU) / `256 B`, `1 KB`, `32 KB` (EN).
  - Десятичные дроби: запятая в RU (`1,1719`), точка в EN (`1.1719`).
  - Размеры полей: знак умножения `×` (`4×4`) в тексте и таблицах.

---

## 3. Frontmatter: порядок, категории, теги

### Единый порядок ключей

1. Заголовки: `title`, (при отличии перевода — `titleRu`, `titleEn`).
2. Авторство и даты: `author` (опционально для `tech`), `date`, `updated` (при необходимости).
3. Метаданные: `gameVersion` / `gameVersions`, `category` (кроме `mods`), `status`, `spoiler`, `tags`.
4. Ресурсы: `preview`, `images`, `blueprints` (только если не пустой!), `links` / `repo` / `download` / `downloadLabel` / `guide` / `website` / `websiteLabel`.
5. Характеристики (для карт): `specs`.
6. Описание для карточек и SEO: `summaryRu`, `summaryEn` (всегда последними).

### Правила полей

- **`title` / `titleRu` / `titleEn`**: задавать `titleRu` и `titleEn` **только когда перевод отличается от `title`**. Если заголовок одинаков в обоих языках (например, `Wordle`, `PDP-8`, `GraphDLC`), указывать только `title`.
- **`date` / `updated`**: строго `'YYYY-MM-DD'` в одинарных кавычках. Не подставлять сегодняшнюю дату наугад — уточнять.
- **`author`**: использовать канонические ники из `src/content/` / `/authors/` (`Chubrik`, `Gulg`, `MerinPrime`, `LolPopGames`, `LWJENNI`, `Alex_Ilya` и др.). Для нескольких авторов — YAML-массив.
- **`category`**:
  - В **`maps`**, **`projects`**, **`tech`**: всегда **в нижнем регистре** (`cpu`, `ram`, `display`, `logic`, `game`, `other`, `emulator`, `viewer`, `tool`, `bot`, `hard`, `tutorial`).
  - В **`mods`**: `category` не используется (фильтрация по тегам).
- **`blueprints`**: опускать, если схем нет (схема подставит `[]` автоматически).
- **`tags`**:
  - Строгий `kebab-case`.
  - Каждый новый тег добавлять в `ui.tagLabels` в `src/i18n/ui.ts`; неиспользуемые теги не держать.
  - Не добавлять тег `spoiler` — для спойлеров используется только флаг `spoiler: true`.
  - **Сортировка по фиксированному приоритету** (основная категория/тип → уточняющие):
    - `maps`: тип карты (`cpu`, `ram`, `game`, `neural-network`, …) → уточняющие (`computer`, …).
    - `mods`: `optimization` → `qol` → уточняющие.
    - `projects`: язык программирования (`python`, `typescript`, …) → тип (`emulator`, `library`, …) → уточняющие (`schematic`, …).
    - `tech`: для уровней `levels` → `steam` → `hard`; для статей — тема (`ram`, …) → `evolution`.

---

## 4. Изображения, кнопки и таблицы

- **Расположение изображений**: на всех типах страниц (`maps`, `mods`, `projects`) `preview` / `images` выводятся **после текста статьи**.
- **Кнопки (`links` в картах)**: использовать локализованный объект `label: { ru: '...', en: '...' }`, как `downloadLabel` и `websiteLabel` в модах и проектах.
- **Таблица характеристик в картах (`specs`)**: `MapLayout.astro` автоматически выводит строки `Автор` / `Author`, `Версия игры` / `Game version` и `Теги` / `Tags`. В `specs` указывать **только предметные характеристики** (например, `Архитектура`, `Память`, `Объём`, `Поле`).

---

## 5. Шаблоны по разделам

### 5.1. Карты (`src/content/maps/<category>/<slug>/index.mdx`)

Разделы `## Особенности` и `## Быстрый старт` **не обязательны** — для простых карт достаточно вводного абзаца, для сложных можно добавить список сразу после абзаца и опциональный `## Быстрый старт`.

```mdx
---
title: Map Title
titleRu: Название карты
titleEn: Map Title
author: AuthorNick
date: "2026-12-29"
gameVersion: Web
category: cpu
tags:
  - cpu
  - computer
preview: preview.png
links:
  - label:
      ru: Карта
      en: Map
    url: https://logic-arrows.io/map-XXXXXXXX
specs:
  - labelRu: Архитектура
    labelEn: Architecture
    valueRu: 8-битная
    valueEn: 8-bit
summaryRu: Краткое описание карты в 1–2 предложения.
summaryEn: Short description of the map in 1–2 sentences.
---

<Ru>

Развёрнутое описание карты в Logic Arrows.

- **Особенность** — краткое пояснение.

</Ru>

<En>

Expanded description of the map in Logic Arrows.

- **Feature** — short explanation.

</En>
```

### 5.2. Моды (`src/content/mods/<slug>/index.mdx`)

`category` не указывается. `Author`, `Status`, `Game version` и `Tags` выводятся автоматически.

```mdx
---
title: Mod Name
author: AuthorNick
date: "2026-12-29"
updated: "2026-12-29"
gameVersions:
  - Web 1.4
status: active
tags:
  - optimization
  - qol
repo: "https://github.com/user/repo"
download: "https://github.com/user/repo/releases"
downloadLabel:
  ru: Скачать
  en: Download
guide: "https://github.com/user/repo/blob/main/README.md#installation"
summaryRu: Краткое описание мода в 1–2 предложения.
summaryEn: Short description of the mod in 1–2 sentences.
---

<Ru>

Развёрнутое описание мода для Logic Arrows и поддерживаемых платформ.

## Возможности

- **Функция** — краткое пояснение.

</Ru>

<En>

Expanded description of the mod for Logic Arrows and supported platforms.

## Features

- **Feature** — short explanation.

</En>
```

### 5.3. Проекты (`src/content/projects/<category>/<slug>/index.mdx`)

```mdx
---
title: Project Name
author: AuthorNick
date: "2026-12-29"
category: tool
status: active
tags:
  - python
  - library
repo: "https://github.com/user/repo"
summaryRu: Краткое описание проекта в 1–2 предложения.
summaryEn: Short description of the project in 1–2 sentences.
---

<Ru>

Развёрнутое описание проекта и требований.

## Возможности

- **Особенность** — краткое пояснение.

## Примеры

- [Демо](https://github.com/user/repo/blob/main/examples/demo.py)

</Ru>

<En>

Expanded description of the project and requirements.

## Features

- **Feature** — short explanation.

## Examples

- [Demo](https://github.com/user/repo/blob/main/examples/demo.py)

</En>
```

### 5.4. Технологии (`src/content/tech/<slug>/index.mdx`)

```mdx
---
title: Tech Name
titleRu: Название технологии
titleEn: Tech Name
date: "2026-12-29"
category: other
tags:
  - evolution
summaryRu: Краткое описание технологии в 1–2 предложения.
summaryEn: Short description of the tech in 1–2 sentences.
---

<Ru>

Вводный абзац.

## Основной принцип

Пояснение с элементами `XOR`, `AND`, `NOT`.

</Ru>

<En>

Introductory paragraph.

## Core principle

Explanation with `XOR`, `AND`, `NOT` gates.

</En>
```

### 5.5. Прохождения уровней (`src/content/tech/levels/steam/<difficulty>/level-<N>/index.mdx`)

```mdx
---
title: Hard N
date: "YYYY-MM-DD"
category: hard
spoiler: true
tags:
  - levels
  - steam
  - hard
preview: preview.png
blueprints:
  - label: Схема решения / Solution
    file: solution.txt
summaryRu: Скриншот прохождения уровня Hard N.
summaryEn: Screenshot of the Hard N solution.
---

<Ru>

Скриншот прохождения уровня Hard N.

![Скриншот прохождения уровня Hard N](preview.png)

</Ru>

<En>

Screenshot of the Hard N solution.

![Hard N solution screenshot](preview.png)

</En>
```
