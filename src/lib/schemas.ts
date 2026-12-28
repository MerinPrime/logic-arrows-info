import { z } from "zod";

const dateString = z
	.string()
	.regex(/^\d{4}-\d{2}-\d{2}$/, "Expected YYYY-MM-DD date");
const authorField = z.union([
	z.string().min(1),
	z.array(z.string().min(1)).min(1),
]);

export const blueprintSchema = z.object({
	label: z.string().min(1),
	file: z.string().min(1),
	description: z.string().optional(),
	preview: z.string().optional(),
});

export const mapSchema = z.object({
	title: z.string().optional(),
	titleRu: z.string().optional(),
	titleEn: z.string().optional(),
	summaryRu: z.string().optional(),
	summaryEn: z.string().optional(),
	author: authorField,
	date: dateString,
	updated: dateString.optional(),
	gameVersion: z.string().min(1),
	category: z.string().min(1),
	tags: z.array(z.string().min(1)).default([]),
	preview: z.string().optional(),
	images: z.array(z.string().min(1)).optional(),
	blueprints: z.array(blueprintSchema).default([]),
	links: z
		.array(
			z.object({
				label: z.string().min(1),
				url: z.string().min(1),
			}),
		)
		.optional(),
	relatedTech: z.array(z.string().min(1)).optional(),
	specs: z
		.array(
			z.object({
				labelRu: z.string(),
				labelEn: z.string(),
				valueRu: z.string(),
				valueEn: z.string(),
			}),
		)
		.optional(),
});

export const modSchema = z.object({
	title: z.string().optional(),
	titleRu: z.string().optional(),
	titleEn: z.string().optional(),
	summaryRu: z.string().optional(),
	summaryEn: z.string().optional(),
	author: authorField,
	date: dateString,
	updated: dateString.optional(),
	repo: z.string().url().optional(),
	download: z.string().url().optional(),
	downloadLabel: z
		.object({
			ru: z.string().min(1),
			en: z.string().min(1),
		})
		.optional(),
	guide: z
		.union([
			z.string().url(),
			z.object({
				ru: z.string().url(),
				en: z.string().url(),
			}),
		])
		.optional(),
	gameVersions: z
		.union([z.string().min(1), z.array(z.string().min(1))])
		.optional(),
	category: z.string().min(1).optional(),
	status: z.enum(["active", "broken", "archived"]),
	tags: z.array(z.string().min(1)).default([]),
	images: z.array(z.string().min(1)).optional(),
});

export const projectSchema = z.object({
	title: z.string().optional(),
	titleRu: z.string().optional(),
	titleEn: z.string().optional(),
	summaryRu: z.string().optional(),
	summaryEn: z.string().optional(),
	author: authorField,
	date: dateString,
	updated: dateString.optional(),
	repo: z.string().url().optional(),
	download: z.string().url().optional(),
	downloadLabel: z
		.object({
			ru: z.string().min(1),
			en: z.string().min(1),
		})
		.optional(),
	website: z.string().url().optional(),
	websiteLabel: z
		.object({
			ru: z.string().min(1),
			en: z.string().min(1),
		})
		.optional(),
	category: z.string().min(1),
	status: z.enum(["active", "broken", "archived"]),
	tags: z.array(z.string().min(1)).default([]),
	images: z.array(z.string().min(1)).optional(),
});

export const articleSchema = z.object({
	title: z.string().optional(),
	titleRu: z.string().optional(),
	titleEn: z.string().optional(),
	summaryRu: z.string().optional(),
	summaryEn: z.string().optional(),
	author: authorField.optional(),
	date: dateString,
	updated: dateString.optional(),
	category: z.string().optional(),
	tags: z.array(z.string().min(1)).default([]),
	preview: z.string().optional(),
	spoiler: z.boolean().optional(),
	relatedMaps: z.array(z.string().min(1)).optional(),
	blueprints: z.array(blueprintSchema).optional(),
});

export const schemas = {
	maps: mapSchema,
	mods: modSchema,
	projects: projectSchema,
	tech: articleSchema,
	changelog: articleSchema,
} as const;

export type CollectionName = keyof typeof schemas;
export type MapMeta = z.infer<typeof mapSchema>;
export type ModMeta = z.infer<typeof modSchema>;
export type ProjectMeta = z.infer<typeof projectSchema>;
export type ArticleMeta = z.infer<typeof articleSchema>;
export type BlueprintItem = z.infer<typeof blueprintSchema>;

export function formatAuthors(author?: string | string[]): string {
	if (!author) return "";
	return Array.isArray(author) ? author.join(", ") : author;
}
