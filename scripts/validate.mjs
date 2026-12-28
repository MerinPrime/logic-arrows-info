import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

const CONTENT_ROOT = path.resolve('./src/content');
const COLLECTIONS = ['maps', 'mods', 'projects', 'tech', 'changelog'];

const MAX_BLUEPRINT_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

const dateString = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD date');
const authorField = z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]);

const blueprintSchema = z.object({
  label: z.string().min(1),
  file: z.string().min(1),
  description: z.string().optional(),
  preview: z.string().optional(),
});

const schemas = {
  maps: z.object({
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
  }),
  mods: z.object({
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
    gameVersions: z.union([z.string().min(1), z.array(z.string().min(1))]).optional(),
    category: z.string().min(1).optional(),
    status: z.enum(['active', 'broken', 'archived']),
    tags: z.array(z.string().min(1)).default([]),
    images: z.array(z.string().min(1)).optional(),
  }),
  projects: z.object({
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
    status: z.enum(['active', 'broken', 'archived']),
    tags: z.array(z.string().min(1)).default([]),
    images: z.array(z.string().min(1)).optional(),
  }),
  tech: z.object({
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
  }),
  changelog: z.object({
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
    relatedMaps: z.array(z.string().min(1)).optional(),
    blueprints: z.array(blueprintSchema).optional(),
  }),
};

const errors = [];
const warnings = [];
const knownRoutes = new Set(['/', '/maps', '/mods', '/projects', '/tech', '/changelog']);
const seenSlugsByCol = new Map();

function addError(msg) {
  errors.push(msg);
}

function checkFile(slugDir, relLabel, filename, maxBytes) {
  const fullPath = path.join(slugDir, filename);
  if (!fs.existsSync(fullPath)) {
    addError(`${relLabel}: referenced file "${filename}" does not exist`);
    return;
  }
  const size = fs.statSync(fullPath).size;
  if (size > maxBytes) {
    addError(
      `${relLabel}: file "${filename}" is ${(size / (1024 * 1024)).toFixed(2)} MB (limit ${(maxBytes / (1024 * 1024)).toFixed(1)} MB)`,
    );
  }
}

function collectMarkdownLinks(markdownBody) {
  // Strip fenced code blocks and inline code
  const cleaned = markdownBody
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '');
  const links = [];
  for (const m of cleaned.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    links.push(m[1]);
  }
  return links;
}

const CATEGORY_LABELS = {
  maps: {
    ram: 'RAM',
    cpu: 'CPU',
    display: 'Display',
    logic: 'Logic',
    game: 'Game',
    other: 'Other',
  },
  mods: {
    optimization: 'Optimization',
    qol: 'QoL',
    ui: 'UI',
    visual: 'Visual',
    other: 'Other',
  },
};

function inferCategoryFromSlug(collection, slug) {
  const prefix = slug.split('/')[0].toLowerCase();
  if (collection === 'projects') return prefix;
  return CATEGORY_LABELS[collection]?.[prefix] ?? (prefix.charAt(0).toUpperCase() + prefix.slice(1));
}

function collectEntryDirs(dir, relPrefix = '', col = '') {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  if (relPrefix && fs.existsSync(path.join(dir, 'index.mdx'))) {
    results.push({ slug: relPrefix, slugDir: dir });
    return results;
  }

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const subdirs = entries.filter((e) => e.isDirectory());
  const files = entries.filter((e) => e.isFile());

  if (subdirs.length > 0) {
    for (const sub of subdirs) {
      const nextRel = relPrefix ? `${relPrefix}/${sub.name}` : sub.name;
      results.push(...collectEntryDirs(path.join(dir, sub.name), nextRel, col));
    }
  } else if (relPrefix && files.length > 0) {
    addError(`${col}/${relPrefix}: missing index.mdx`);
  }

  return results;
}

const pendingLinkChecks = [];
const pendingRelationChecks = [];

for (const col of COLLECTIONS) {
  const colDir = path.join(CONTENT_ROOT, col);
  const slugSet = new Set();
  seenSlugsByCol.set(col, slugSet);

  if (!fs.existsSync(colDir)) continue;

  for (const { slug, slugDir } of collectEntryDirs(colDir, '', col)) {
    const normalizedSlug = slug.toLowerCase();
    const relLabel = `${col}/${slug}`;

    // 2. Unique slug
    if (slugSet.has(normalizedSlug)) {
      addError(`${relLabel}: duplicate slug "${slug}" in collection "${col}"`);
    }
    slugSet.add(normalizedSlug);
    knownRoutes.add(`/${col}/${slug}`);

    const indexPath = path.join(slugDir, 'index.mdx');
    if (!fs.existsSync(indexPath)) {
      addError(`${relLabel}: missing index.mdx`);
      continue;
    }

    // 1. Zod metadata validation
    let parsedMeta;
    try {
      const raw = fs.readFileSync(indexPath, 'utf8');
      const { data, content } = matter(raw);
      if (
        (col === 'maps' || col === 'projects') &&
        !data.category &&
        slug.includes('/')
      ) {
        data.category = inferCategoryFromSlug(col, slug);
      }
      const result = schemas[col].safeParse(data);
      if (!result.success) {
        for (const issue of result.error.issues) {
          addError(`${relLabel}/index.mdx: [${issue.path.join('.')}] ${issue.message}`);
        }
        continue;
      }
      parsedMeta = result.data;
      if (content.trim()) {
        pendingLinkChecks.push({ relLabel: `${relLabel}/index.mdx`, slugDir, col, body: content });
      }
    } catch (err) {
      addError(`${relLabel}/index.mdx: failed to parse frontmatter (${err.message})`);
      continue;
    }

    // 3 & 4. File existence and size limits
    if (parsedMeta.preview) {
      checkFile(slugDir, relLabel, parsedMeta.preview, MAX_IMAGE_BYTES);
    }
    if (Array.isArray(parsedMeta.images)) {
      for (const img of parsedMeta.images) {
        checkFile(slugDir, relLabel, img, MAX_IMAGE_BYTES);
      }
    }
    if (Array.isArray(parsedMeta.blueprints)) {
      for (const bp of parsedMeta.blueprints) {
        checkFile(slugDir, relLabel, bp.file, MAX_BLUEPRINT_BYTES);
        if (bp.preview) {
          checkFile(slugDir, relLabel, bp.preview, MAX_IMAGE_BYTES);
        }
      }
    }

    // Check any other images/blueprints in the folder aren't exceeding limits
    for (const f of fs.readdirSync(slugDir, { withFileTypes: true })) {
      if (!f.isFile()) continue;
      const ext = path.extname(f.name).toLowerCase();
      const size = fs.statSync(path.join(slugDir, f.name)).size;
      if (ext === '.txt' && size > MAX_BLUEPRINT_BYTES) {
        addError(`${relLabel}: blueprint "${f.name}" exceeds 2 MB limit`);
      }
      if (['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext) && size > MAX_IMAGE_BYTES) {
        addError(`${relLabel}: image "${f.name}" exceeds 5 MB limit`);
      }
    }

    // 5. At least one translation exists (inline <Ru>/<En> in index.mdx OR separate ru/en files)
    const indexRaw = fs.readFileSync(indexPath, 'utf8');
    const hasInlineRu = /<Ru[\s>]/.test(indexRaw);
    const hasInlineEn = /<En[\s>]/.test(indexRaw);
    const langFiles = ['ru.md', 'ru.mdx', 'ru.json', 'en.md', 'en.mdx', 'en.json'].filter((f) =>
      fs.existsSync(path.join(slugDir, f)),
    );
    if (langFiles.length === 0 && !hasInlineRu && !hasInlineEn) {
      addError(`${relLabel}: must contain <Ru>/<En> in index.mdx or ru/en (.md, .mdx, .json) files`);
    } else {
      for (const lf of langFiles) {
        const raw = fs.readFileSync(path.join(slugDir, lf), 'utf8');
        if (lf.endsWith('.json')) {
          try {
            JSON.parse(raw);
          } catch (err) {
            addError(`${relLabel}/${lf}: invalid JSON (${err.message})`);
          }
          continue;
        }
        const { content } = matter(raw);
        pendingLinkChecks.push({ relLabel: `${relLabel}/${lf}`, slugDir, col, body: content });
      }
      const hasRu = hasInlineRu || langFiles.some((f) => f.startsWith('ru.'));
      const hasEn = hasInlineEn || langFiles.some((f) => f.startsWith('en.'));
      if (!hasRu || !hasEn) {
        warnings.push(`${relLabel}: missing ${hasRu ? 'en' : 'ru'} translation`);
      }
    }

    // Queue relation checks
    if (parsedMeta.relatedTech) {
      pendingRelationChecks.push({
        relLabel,
        targetCol: 'tech',
        slugs: parsedMeta.relatedTech,
      });
    }
    if (parsedMeta.relatedMaps) {
      pendingRelationChecks.push({
        relLabel,
        targetCol: 'maps',
        slugs: parsedMeta.relatedMaps,
      });
    }
  }
}

// Verify related slugs
for (const rel of pendingRelationChecks) {
  const targetSet = seenSlugsByCol.get(rel.targetCol) ?? new Set();
  for (const targetSlug of rel.slugs) {
    if (!targetSet.has(targetSlug.toLowerCase())) {
      addError(`${rel.relLabel}: related ${rel.targetCol} slug "${targetSlug}" not found`);
    }
  }
}

// 6. Broken internal relative links
for (const check of pendingLinkChecks) {
  for (const rawLink of collectMarkdownLinks(check.body)) {
    if (/^(https?:|mailto:|tel:|data:|#)/i.test(rawLink)) continue;
    const withoutHash = rawLink.split('#')[0];
    if (!withoutHash) continue;

    if (withoutHash.startsWith('/')) {
      const normalized = withoutHash.replace(/\/+$/, '') || '/';
      // Allow known internal routes or static content-assets paths
      if (normalized.startsWith('/content-assets/')) {
        const parts = normalized.split('/').filter(Boolean); // content-assets/<col>/<...slug>/<file>
        if (parts.length >= 4) {
          const targetFile = path.join(CONTENT_ROOT, ...parts.slice(1));
          if (!fs.existsSync(targetFile)) {
            addError(`${check.relLabel}: broken asset link "${rawLink}"`);
          }
        }
      } else if (!knownRoutes.has(normalized)) {
        addError(`${check.relLabel}: broken internal link "${rawLink}"`);
      }
    } else {
      const resolved = path.resolve(check.slugDir, withoutHash);
      if (!fs.existsSync(resolved)) {
        addError(`${check.relLabel}: broken relative link "${rawLink}"`);
      }
    }
  }
}

for (const w of warnings) {
  console.warn(`WARN: ${w}`);
}

if (errors.length > 0) {
  console.error(`\nValidation failed with ${errors.length} error(s):`);
  for (const e of errors) {
    console.error(`  ERROR: ${e}`);
  }
  process.exit(1);
}

console.log(`Validation passed: ${COLLECTIONS.map((c) => `${c}=${seenSlugsByCol.get(c)?.size ?? 0}`).join(', ')}`);
