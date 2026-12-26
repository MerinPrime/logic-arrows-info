# Logic Arrows Info

Static bilingual (RU / EN) community hub for **Logic Arrows** — maps, mods, third-party projects, guides, and the version/bundle archive.

Built with **Astro** + **Tailwind CSS** and deployed to **GitHub Pages** via `.github/workflows/deploy.yml`.

## Commands

```bash
npm run dev       # Build search index and start Astro dev server
npm run validate  # Validate schemas, slugs, assets, file sizes, and internal links
npm run check     # Validate + build search index + full production build
npm run build     # Build search index and production site into dist/
npm run preview   # Preview built dist/ locally
```

## Content structure

Entries live under `src/content/` and are automatically grouped in the sidebar by category folder:

```text
src/content/
├── maps/<category>/<slug>/       # ram, cpu, display, logic, game, other
├── mods/<category>/<slug>/       # optimization, qol, ui, visual, other
├── projects/<category>/<slug>/   # emulator, viewer, tool, bot, other
├── tech/<slug>/
└── changelog/versions/
```

Each entry folder contains:

- `index.mdx` — frontmatter metadata validated with Zod (`src/lib/schemas.ts` & `scripts/validate.mjs`).
- `ru.md` / `en.md` (or `.mdx`) — localized content (at least one language is required).
- Optional co-located assets (`.txt`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.svg`, `.json`, `.js`), synced automatically to `public/content-assets/` during dev and build.
