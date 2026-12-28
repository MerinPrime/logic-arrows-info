import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_ROOT = path.resolve('./src/content');
const OUT_FILE = path.resolve('./public/search-index.json');
const COLLECTIONS = ['maps', 'mods', 'projects', 'tech', 'changelog'];

function stripMarkdown(md) {
  return md
    .replace(/import\s+.*?;?\s*$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#*_>`~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatAuthor(author) {
  if (!author) return '';
  return Array.isArray(author) ? author.join(', ') : String(author);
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

function collectEntryDirs(dir, relPrefix = '') {
  const results = [];
  if (!fs.existsSync(dir)) return results;

  if (relPrefix && fs.existsSync(path.join(dir, 'index.mdx'))) {
    results.push({ slug: relPrefix, slugDir: dir });
    return results;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const nextRel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
    results.push(...collectEntryDirs(path.join(dir, entry.name), nextRel));
  }

  return results;
}

const records = [];

for (const col of COLLECTIONS) {
  const colDir = path.join(CONTENT_ROOT, col);
  if (!fs.existsSync(colDir)) continue;

  for (const { slug, slugDir } of collectEntryDirs(colDir)) {
    const indexPath = path.join(slugDir, 'index.mdx');
    if (!fs.existsSync(indexPath)) continue;

    const { data: meta, content: indexBody } = matter(fs.readFileSync(indexPath, 'utf8'));
    const fallbackCategory =
      (col === 'maps' || col === 'projects') &&
      !meta.category &&
      slug.includes('/')
        ? inferCategoryFromSlug(col, slug)
        : '';
    const isSpoiler = Boolean(meta.spoiler);

    for (const lang of ['ru', 'en']) {
      const mdxPath = path.join(slugDir, `${lang}.mdx`);
      const mdPath = path.join(slugDir, `${lang}.md`);
      const jsonPath = path.join(slugDir, `${lang}.json`);
      const chosen = fs.existsSync(mdxPath)
        ? mdxPath
        : fs.existsSync(mdPath)
          ? mdPath
          : fs.existsSync(jsonPath)
            ? jsonPath
            : null;

      if (!chosen) {
        const tagName = lang === 'ru' ? 'Ru' : 'En';
        const blockMatch = indexBody.match(
          new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)</${tagName}>`),
        );
        const titleKey = lang === 'ru' ? 'titleRu' : 'titleEn';
        const summaryKey = lang === 'ru' ? 'summaryRu' : 'summaryEn';
        const fallbackTitleKey = lang === 'ru' ? 'titleEn' : 'titleRu';
        const fallbackSummaryKey = lang === 'ru' ? 'summaryEn' : 'summaryRu';
        if (!blockMatch && !meta[titleKey] && !meta[summaryKey] && !meta.title) {
          continue;
        }
        records.push({
          collection: col,
          slug,
          lang,
          title: meta[titleKey] || meta.title || meta[fallbackTitleKey] || slug,
          summary: isSpoiler ? '' : (meta[summaryKey] || meta[fallbackSummaryKey] || ''),
          text: isSpoiler ? '' : stripMarkdown(blockMatch ? blockMatch[1] : indexBody).slice(0, 4000),
          author: formatAuthor(meta.author),
          date: meta.date || '',
          category: meta.category || fallbackCategory,
          status: meta.status || '',
          tags: Array.isArray(meta.tags) ? meta.tags : [],
          spoiler: isSpoiler,
        });
        continue;
      }

      if (chosen.endsWith('.json')) {
        const json = JSON.parse(fs.readFileSync(chosen, 'utf8'));
        const flatStrings = [];
        const walk = (val) => {
          if (typeof val === 'string') flatStrings.push(val);
          else if (Array.isArray(val)) val.forEach(walk);
          else if (val && typeof val === 'object') Object.values(val).forEach(walk);
        };
        walk(json.versions ?? json);
        records.push({
          collection: col,
          slug,
          lang,
          title: json.title || meta.title || slug,
          summary: isSpoiler ? '' : (json.summary || ''),
          text: isSpoiler ? '' : stripMarkdown(flatStrings.join(' ')).slice(0, 4000),
          author: formatAuthor(meta.author),
          date: meta.date || '',
          category: meta.category || fallbackCategory,
          status: meta.status || '',
          tags: Array.isArray(meta.tags) ? meta.tags : [],
          spoiler: isSpoiler,
        });
        continue;
      }

      const { data: langMeta, content } = matter(fs.readFileSync(chosen, 'utf8'));
      records.push({
        collection: col,
        slug,
        lang,
        title: langMeta.title || meta.title || slug,
        summary: isSpoiler ? '' : (langMeta.summary || ''),
        text: isSpoiler ? '' : stripMarkdown(content).slice(0, 4000),
        author: formatAuthor(meta.author),
        date: meta.date || '',
        category: meta.category || fallbackCategory,
        status: meta.status || '',
        tags: Array.isArray(meta.tags) ? meta.tags : [],
        spoiler: isSpoiler,
      });
    }
  }
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(records, null, 2), 'utf8');
console.log(`Built search index with ${records.length} entries -> ${OUT_FILE}`);
