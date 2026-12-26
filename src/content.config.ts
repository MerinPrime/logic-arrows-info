import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const makeCollection = (dir: string) =>
	defineCollection({
		loader: glob({ pattern: "**/index.mdx", base: `./src/content/${dir}` }),
	});

export const collections = {
	maps: makeCollection("maps"),
	mods: makeCollection("mods"),
	projects: makeCollection("projects"),
	tech: makeCollection("tech"),
	changelog: makeCollection("changelog"),
};
