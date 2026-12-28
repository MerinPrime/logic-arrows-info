import type { Lang } from "../lib/config";

export interface LocalizedPair {
	ru: string;
	en: string;
}

export const ui = {
	siteName: { ru: "Logic Arrows Info", en: "Logic Arrows Info" },
	siteTagline: {
		ru: "Каталог-хаб карт, схем, технологий и обновлений Logic Arrows",
		en: "Catalog hub for Logic Arrows maps, blueprints, tech guides, and updates",
	},
	nav: {
		home: { ru: "Главная", en: "Home" },
		maps: { ru: "Карты", en: "Maps" },
		mods: { ru: "Моды", en: "Mods" },
		projects: { ru: "Проекты", en: "Projects" },
		tech: { ru: "Технологии", en: "Tech" },
		changelog: { ru: "Обновления", en: "Updates" },
		playGame: { ru: "Играть", en: "Play Game" },
	},
	mapCategories: {
		ram: { ru: "ОЗУ", en: "RAM" },
		cpu: { ru: "Процессоры", en: "CPU" },
		display: { ru: "Дисплеи", en: "Display" },
		logic: { ru: "Логика", en: "Logic" },
		game: { ru: "Игры", en: "Games" },
		other: { ru: "Прочее", en: "Other" },
	},
	modCategories: {
		optimization: { ru: "Оптимизация", en: "Optimization" },
		qol: { ru: "Удобство (QoL)", en: "QoL" },
		ui: { ru: "Интерфейс", en: "UI" },
		visual: { ru: "Визуал", en: "Visual" },
		other: { ru: "Другое", en: "Other" },
	},
	projectCategories: {
		emulator: { ru: "Эмуляторы", en: "Emulators" },
		viewer: { ru: "Вьюверы", en: "Viewers" },
		tool: { ru: "Утилиты", en: "Tools" },
		bot: { ru: "Боты", en: "Bots" },
		other: { ru: "Другое", en: "Other" },
	},
	techCategories: {
		ram: { ru: "ОЗУ", en: "RAM" },
		levels: { ru: "Прохождение уровней", en: "Level Walkthroughs" },
		steam: { ru: "Steam", en: "Steam" },
		hard: { ru: "Hard", en: "Hard" },
		tutorial: { ru: "Tutorial", en: "Tutorial" },
		other: { ru: "Другое", en: "Other" },
	},
	tagLabels: {
		optimization: { ru: "Оптимизация", en: "Optimization" },
		qol: { ru: "QoL", en: "QoL" },
		python: { ru: "Python", en: "Python" },
		typescript: { ru: "TypeScript", en: "TypeScript" },
		emulator: { ru: "Эмулятор", en: "Emulator" },
		library: { ru: "Библиотека", en: "Library" },
		schematic: { ru: "Схемы", en: "Schematic" },
		ram: { ru: "ОЗУ", en: "RAM" },
		memory: { ru: "Память", en: "Memory" },
		"ring-cell": { ru: "Кольцевая ячейка", en: "Ring Cell" },
		"1kb": { ru: "1 КБ", en: "1 KB" },
		trigger: { ru: "Триггер", en: "Trigger" },
		evolution: { ru: "Эволюция", en: "Evolution" },
		updates: { ru: "Обновления", en: "Updates" },
		changelog: { ru: "Чейнджлог", en: "Changelog" },
		versions: { ru: "Версии", en: "Versions" },
		bundle: { ru: "Бандл", en: "Bundle" },
		"dark-theme": { ru: "Тёмная тема", en: "Dark Theme" },
		debug: { ru: "Отладка", en: "Debug" },
		game: { ru: "Игра", en: "Game" },
		wordle: { ru: "Wordle", en: "Wordle" },
		saves: { ru: "Сохранения", en: "Saves" },
		snapshots: { ru: "Снимки", en: "Snapshots" },
		spoiler: { ru: "Спойлер", en: "Spoiler" },
		levels: { ru: "Уровни", en: "Levels" },
		steam: { ru: "Steam", en: "Steam" },
		hard: { ru: "Hard", en: "Hard" },
		tutorial: { ru: "Tutorial", en: "Tutorial" },
		cpu: { ru: "Процессор", en: "CPU" },
		computer: { ru: "Компьютер", en: "Computer" },
		"neural-network": { ru: "Нейросеть", en: "Neural Network" },
	},
	common: {
		search: {
			ru: "Поиск по названию, описанию, автору или тегам...",
			en: "Search by title, description, author, or tags...",
		},
		allTags: { ru: "Все теги", en: "All tags" },
		allCategories: { ru: "Все категории", en: "All categories" },
		allAuthors: { ru: "Все авторы", en: "All authors" },
		allValues: { ru: "Все", en: "All" },
		allStatuses: { ru: "Все статусы", en: "All statuses" },
		filters: { ru: "Фильтры", en: "Filters" },
		clearFilters: { ru: "Сбросить", en: "Reset" },
		noResults: {
			ru: "По вашему запросу ничего не найдено.",
			en: "No matching entries found.",
		},
		emptySection: {
			ru: "В этом разделе пока нет записей.",
			en: "There are no entries in this section yet.",
		},
		published: { ru: "Опубликовано", en: "Published" },
		updated: { ru: "Обновлено", en: "Updated" },
		author: { ru: "Автор", en: "Author" },
		authors: { ru: "Авторы", en: "Authors" },
		gameVersion: { ru: "Версия игры", en: "Game version" },
		category: { ru: "Категория", en: "Category" },
		status: { ru: "Статус", en: "Status" },
		tags: { ru: "Теги", en: "Tags" },
		backToList: { ru: "Назад к списку", en: "Back to catalog" },
		noTranslation: {
			ru: "Перевода на русский пока нет — показана английская версия.",
			en: "No English translation yet — showing the Russian version.",
		},
		repository: { ru: "Репозиторий", en: "Repository" },
		download: { ru: "Скачать", en: "Download" },
		installGuide: { ru: "Установка", en: "Installation" },
		website: { ru: "Сайт", en: "Website" },
		relatedTech: { ru: "Связанные технологии", en: "Related tech" },
		relatedMaps: { ru: "Связанные карты", en: "Related maps" },
		spoilerBadge: { ru: "Спойлер", en: "Spoiler" },
		spoilerWarning: {
			ru: "Осторожно: статья содержит спойлеры к прохождению уровня. Нажмите на изображение, чтобы открыть его.",
			en: "Warning: this article contains level solution spoilers. Click an image to reveal it.",
		},
		spoilerHiddenSummary: {
			ru: "Описание скрыто — статья содержит спойлеры.",
			en: "Description hidden — this article contains spoilers.",
		},
		blueprints: { ru: "Схемы (Blueprints)", en: "Blueprints" },
		copy: { ru: "Копировать", en: "Copy" },
		copied: { ru: "Скопировано!", en: "Copied!" },
		copyError: { ru: "Ошибка", en: "Error" },
		gallery: { ru: "Изображения", en: "Gallery" },
		viewerSlotTitle: {
			ru: "Интерактивный просмотрщик схем",
			en: "Interactive Blueprint Viewer",
		},
		viewerSlotDesc: {
			ru: "Слот зарезервирован под будущий canvas/wasm-вьювер схем Logic Arrows.",
			en: "Slot reserved for a future Logic Arrows canvas/wasm blueprint viewer.",
		},
		resultsCount: { ru: "Найдено", en: "Results" },
	},
	home: {
		badge: { ru: "База знаний сообщества", en: "Community Knowledge Base" },
		heroTitle: {
			ru: "Информация о Logic Arrows",
			en: "Logic Arrows Information",
		},
		heroLead: {
			ru: "Logic Arrows — песочница-симулятор цифровых схем на бесконечном клеточном поле, где вся логика собирается из стрелок, вентилей, задержек и разветвителей.",
			en: "Logic Arrows is a digital circuit sandbox on an infinite grid, where logic is built out of arrows, gates, delays, and splitters.",
		},
		heroBody: {
			ru: "Сигналы передаются между соседними клетками по тикам, из-за чего на простых правилах строят ОЗУ, дисплеи, процессоры и целые компьютеры. Здесь собраны карты сообщества, моды, сторонние проекты, гайды и архив версий игры.",
			en: "Signals propagate across neighboring cells tick by tick, making it possible to build RAM, displays, CPUs, and full computers from simple rules. Here you'll find community maps, mods, third-party projects, guides, and the game version archive.",
		},
		openGame: { ru: "Открыть logic-arrows.io", en: "Open logic-arrows.io" },
		browseMaps: { ru: "Смотреть карты", en: "Browse maps" },
		sectionsTitle: { ru: "Разделы", en: "Sections" },
		mapsDesc: {
			ru: "Карты и схемы от сообщества.",
			en: "Community maps and blueprints.",
		},
		modsDesc: {
			ru: "Моды и расширения от сообщества.",
			en: "Community mods and extensions.",
		},
		projectsDesc: {
			ru: "Утилиты, эмуляторы и прочие проекты от сообщества.",
			en: "Community utilities, emulators, and other projects.",
		},
		techDesc: {
			ru: "Эволюция технологий: ячейки памяти, механизмы и гайды.",
			en: "Tech evolution: memory cells, mechanisms, and guides.",
		},
		changelogDesc: {
			ru: "Архив обновлений игры с датами выхода и списками изменений.",
			en: "Archive of game updates with release dates and changelogs.",
		},
	},
	cta: {
		mapTitle: {
			ru: "Нет вашей карты или схемы?",
			en: "Missing your map or blueprint?",
		},
		modTitle: { ru: "Знаете полезный мод?", en: "Know a useful mod?" },
		projectTitle: {
			ru: "Делаете эмулятор или утилиту?",
			en: "Building an emulator or tool?",
		},
		techTitle: {
			ru: "Хотите поделиться гайдом или технологией?",
			en: "Want to share a guide or tech?",
		},
		defaultTitle: {
			ru: "Предложить контент или сообщить о баге",
			en: "Suggest content or report a bug",
		},
		action: {
			ru: "Предложить в GitHub Issues",
			en: "Submit via GitHub Issues",
		},
		bugLink: {
			ru: "Нашли баг или ошибку перевода?",
			en: "Found a bug or translation issue?",
		},
	},
	footer: {
		builtWith: {
			ru: "Статический сайт сообщества на Astro + Tailwind CSS. Деплой через GitHub Pages.",
			en: "Static community site powered by Astro + Tailwind CSS. Deployed on GitHub Pages.",
		},
		github: { ru: "GitHub репозиторий", en: "GitHub repository" },
	},
	status: {
		active: { ru: "Активен", en: "Active" },
		broken: { ru: "Сломан", en: "Broken" },
		archived: { ru: "В архиве", en: "Archived" },
	},
	theme: {
		toggle: { ru: "Переключить тему", en: "Toggle theme" },
		light: { ru: "Светлая", en: "Light" },
		dark: { ru: "Тёмная", en: "Dark" },
	},
	lang: {
		toggle: { ru: "Сменить язык", en: "Switch language" },
	},
} as const satisfies Record<string, Record<string, LocalizedPair>>;

export function getCategoryLabel(
	collection: string | undefined,
	category: string,
): LocalizedPair {
	const key = category.toLowerCase();
	const dicts: Record<string, Record<string, LocalizedPair>> = {
		maps: ui.mapCategories,
		tech: ui.techCategories,
		mods: ui.modCategories,
		projects: ui.projectCategories,
	};
	const dict = collection ? dicts[collection] : undefined;
	return dict?.[key] ?? { ru: category, en: category };
}

const singularCategoryOverrides: Record<string, Record<string, LocalizedPair>> = {
	maps: {
		cpu: { ru: "Процессор", en: "CPU" },
		display: { ru: "Дисплей", en: "Display" },
		game: { ru: "Игра", en: "Game" },
	},
	projects: {
		emulator: { ru: "Эмулятор", en: "Emulator" },
		viewer: { ru: "Вьювер", en: "Viewer" },
		tool: { ru: "Утилита", en: "Tool" },
		bot: { ru: "Бот", en: "Bot" },
	},
};

export function getCategorySingularLabel(
	collection: string | undefined,
	category: string,
): LocalizedPair {
	const key = category.toLowerCase();
	const override = collection ? singularCategoryOverrides[collection]?.[key] : undefined;
	return override ?? getCategoryLabel(collection, category);
}

export function getTagLabel(tag: string): LocalizedPair {
	const key = tag.toLowerCase();
	const known = (ui.tagLabels as Record<string, LocalizedPair>)[key];
	if (known) return known;
	const formatted = tag
		.split("-")
		.map((part) => (part ? part.charAt(0).toUpperCase() + part.slice(1) : ""))
		.join(" ");
	return { ru: formatted, en: formatted };
}

export function t(pair: LocalizedPair, lang: Lang): string {
	return pair[lang];
}
