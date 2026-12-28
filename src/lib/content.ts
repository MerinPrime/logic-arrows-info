import fs from "node:fs";
import path from "node:path";
import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import type { z } from "zod";
import { type CollectionName, schemas } from "./schemas";

interface MdxModule {
	frontmatter?: Record<string, unknown>;
	Content: AstroComponentFactory;
}

export interface LocalizedDoc {
	title?: string;
	summary?: string;
	Content: AstroComponentFactory;
}

export interface EntityEntry<C extends CollectionName> {
	collection: C;
	slug: string;
	data: z.infer<(typeof schemas)[C]>;
	IndexContent: AstroComponentFactory;
	ru?: LocalizedDoc;
	en?: LocalizedDoc;
	hasRu: boolean;
	hasEn: boolean;
	displayTitleRu: string;
	displayTitleEn: string;
	displaySummaryRu: string;
	displaySummaryEn: string;
	fileSizes: Record<string, number>;
}

const indexModules = import.meta.glob<MdxModule>("/src/content/**/index.mdx", {
	eager: true,
});

const langModules = import.meta.glob<MdxModule>(
	"/src/content/**/{ru,en}.{md,mdx}",
	{
		eager: true,
	},
);

const langJsonModules = import.meta.glob<{
	title?: string;
	summary?: string;
}>("/src/content/**/{ru,en}.json", {
	eager: true,
	import: "default",
});

const CATEGORY_LABELS: Record<string, Record<string, string>> = {
	maps: {
		ram: "RAM",
		cpu: "CPU",
		display: "Display",
		logic: "Logic",
		game: "Game",
		other: "Other",
	},
	mods: {
		optimization: "Optimization",
		qol: "QoL",
		ui: "UI",
		visual: "Visual",
		other: "Other",
	},
};

function inferCategoryFromSlug(collection: string, slug: string): string {
	const prefix = slug.split("/")[0].toLowerCase();
	if (collection === "projects") return prefix;
	return (
		CATEGORY_LABELS[collection]?.[prefix] ??
		prefix.charAt(0).toUpperCase() + prefix.slice(1)
	);
}

function parseModulePath(
	filePath: string,
): { collection: string; slug: string; file: string } | null {
	const m = filePath.match(/^\/src\/content\/([^/]+)\/(.+)\/([^/]+)$/);
	if (!m) return null;
	return { collection: m[1], slug: m[2], file: m[3] };
}

function getFileSizes(
	collection: string,
	slug: string,
): Record<string, number> {
	const dir = path.resolve("./src/content", collection, slug);
	const sizes: Record<string, number> = {};
	if (!fs.existsSync(dir)) return sizes;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		if (!entry.isFile()) continue;
		const stat = fs.statSync(path.join(dir, entry.name));
		sizes[entry.name] = stat.size;
	}
	return sizes;
}

export function formatBytes(bytes?: number): string {
	if (bytes === undefined || Number.isNaN(bytes)) return "";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024)
		return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getCollection<C extends CollectionName>(
	collection: C,
): EntityEntry<C>[] {
	const entries: EntityEntry<C>[] = [];

	for (const [modPath, mod] of Object.entries(indexModules)) {
		const parsed = parseModulePath(modPath);
		if (!parsed || parsed.collection !== collection) continue;

		const { slug } = parsed;
		const rawMeta = { ...(mod.frontmatter ?? {}) };
		if (
			(collection === "maps" || collection === "projects") &&
			!rawMeta.category &&
			slug.includes("/")
		) {
			rawMeta.category = inferCategoryFromSlug(collection, slug);
		}
		const validated = schemas[collection].parse(rawMeta) as z.infer<
			(typeof schemas)[C]
		>;

		const findLang = (lang: "ru" | "en"): LocalizedDoc | undefined => {
			const mdxKey = `/src/content/${collection}/${slug}/${lang}.mdx`;
			const mdKey = `/src/content/${collection}/${slug}/${lang}.md`;
			const found = langModules[mdxKey] ?? langModules[mdKey];
			if (!found) return undefined;
			const fm = found.frontmatter ?? {};
			return {
				title: typeof fm.title === "string" ? fm.title : undefined,
				summary: typeof fm.summary === "string" ? fm.summary : undefined,
				Content: found.Content,
			};
		};

		const ru = findLang("ru");
		const en = findLang("en");
		const ruJson =
			langJsonModules[`/src/content/${collection}/${slug}/ru.json`];
		const enJson =
			langJsonModules[`/src/content/${collection}/${slug}/en.json`];
		const metaWithLang = validated as {
			title?: string;
			titleRu?: string;
			titleEn?: string;
			summaryRu?: string;
			summaryEn?: string;
		};
		const fallbackTitle = metaWithLang.title ?? slug;

		const indexFilePath = path.resolve("./src/content", collection, slug, "index.mdx");
		let indexRaw = "";
		try {
			if (fs.existsSync(indexFilePath)) {
				indexRaw = fs.readFileSync(indexFilePath, "utf8");
			}
		} catch {}
		const hasInlineRu = /<Ru[\s>]/.test(indexRaw) || Boolean(metaWithLang.titleRu || metaWithLang.summaryRu);
		const hasInlineEn = /<En[\s>]/.test(indexRaw) || Boolean(metaWithLang.titleEn || metaWithLang.summaryEn);

		entries.push({
			collection,
			slug,
			data: validated,
			IndexContent: mod.Content,
			ru,
			en,
			hasRu: Boolean(ru || ruJson || hasInlineRu),
			hasEn: Boolean(en || enJson || hasInlineEn),
			displayTitleRu:
				metaWithLang.titleRu ??
				ru?.title ??
				ruJson?.title ??
				metaWithLang.title ??
				en?.title ??
				enJson?.title ??
				fallbackTitle,
			displayTitleEn:
				metaWithLang.titleEn ??
				en?.title ??
				enJson?.title ??
				metaWithLang.title ??
				ru?.title ??
				ruJson?.title ??
				fallbackTitle,
			displaySummaryRu:
				metaWithLang.summaryRu ??
				ru?.summary ??
				ruJson?.summary ??
				metaWithLang.summaryEn ??
				en?.summary ??
				enJson?.summary ??
				"",
			displaySummaryEn:
				metaWithLang.summaryEn ??
				en?.summary ??
				enJson?.summary ??
				metaWithLang.summaryRu ??
				ru?.summary ??
				ruJson?.summary ??
				"",
			fileSizes: getFileSizes(collection, slug),
		});
	}

	return entries.sort((a, b) => {
		const sa = (a.data as { spoiler?: boolean }).spoiler ? 1 : 0;
		const sb = (b.data as { spoiler?: boolean }).spoiler ? 1 : 0;
		if (sa !== sb) return sa - sb;
		const da =
			(a.data as { updated?: string; date?: string }).updated ??
			(a.data as { date?: string }).date ??
			"";
		const db =
			(b.data as { updated?: string; date?: string }).updated ??
			(b.data as { date?: string }).date ??
			"";
		return db.localeCompare(da) || a.slug.localeCompare(b.slug);
	});
}

export function getEntry<C extends CollectionName>(
	collection: C,
	slug: string,
): EntityEntry<C> | undefined {
	return getCollection(collection).find((e) => e.slug === slug);
}
