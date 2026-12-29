import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

// Configure `base` for GitHub Pages (username.github.io/<repo>).
// If a custom domain is attached later, set SITE_BASE=/ (or remove `base`).
const repoBase = process.env.SITE_BASE ?? '/logic-arrows-info';
const normalizedBase = repoBase === '/' ? '' : repoBase.replace(/\/+$/, '');
const siteUrl = process.env.SITE_URL ?? 'https://merinprime.github.io';

/**
 * Copies non-Markdown/MDX entity assets (blueprints .txt, images .png/.jpg/.webp/.gif/.svg)
 * from src/content/<collection>/<slug>/ into public/content-assets/<collection>/<slug>/
 * so authors can place preview.png and *.txt right next to index.mdx.
 */
function copyContentAssets() {
  const contentRoot = path.resolve('./src/content');
  const outRoot = path.resolve('./public/content-assets');
  const allowedExts = new Set(['.txt', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.json', '.js']);
  const collections = ['maps', 'mods', 'projects', 'tech', 'changelog'];

  const sync = () => {
    const validFiles = new Set();
    const walk = (srcDir, destDir) => {
      for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const srcPath = path.join(srcDir, entry.name);
        const destPath = path.join(destDir, entry.name);
        if (entry.isDirectory()) {
          walk(srcPath, destPath);
        } else if (entry.isFile()) {
          const ext = path.extname(entry.name).toLowerCase();
          if (!allowedExts.has(ext)) continue;
          validFiles.add(destPath);
          fs.mkdirSync(destDir, { recursive: true });
          const srcStat = fs.statSync(srcPath);
          const needsCopy =
            !fs.existsSync(destPath) ||
            fs.statSync(destPath).size !== srcStat.size ||
            fs.statSync(destPath).mtimeMs < srcStat.mtimeMs;
          if (needsCopy) {
            fs.copyFileSync(srcPath, destPath);
          }
        }
      }
    };

    const prune = (dir) => {
      if (!fs.existsSync(dir)) return;
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          prune(fullPath);
          if (fs.readdirSync(fullPath).length === 0) {
            fs.rmdirSync(fullPath);
          }
        } else if (!validFiles.has(fullPath)) {
          fs.rmSync(fullPath, { force: true });
        }
      }
    };

    if (fs.existsSync(contentRoot)) {
      for (const col of collections) {
        const colDir = path.join(contentRoot, col);
        if (!fs.existsSync(colDir)) continue;
        walk(colDir, path.join(outRoot, col));
      }
    }
    prune(outRoot);
  };

  return {
    name: 'copy-content-assets',
    hooks: {
      'astro:config:setup': () => sync(),
      'astro:build:start': () => sync(),
    },
  };
}

/**
 * Rehype plugin that prefixes root-relative href/src inside Markdown/MDX
 * with the configured GitHub Pages `base` path.
 */
function rehypePrefixBase() {
  const prefix = (url) => {
    if (!normalizedBase || typeof url !== 'string') return url;
    if (!url.startsWith('/') || url.startsWith('//')) return url;
    if (url === normalizedBase || url.startsWith(`${normalizedBase}/`)) return url;
    return `${normalizedBase}${url}`;
  };

  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'raw' && typeof node.value === 'string') {
      node.value = node.value.replace(
        /\b(href|src)="(\/[^"/][^"]*)"/g,
        (_, attr, url) => `${attr}="${prefix(url)}"`,
      );
    }
    if (node.type === 'element' && node.properties) {
      if (typeof node.properties.href === 'string') {
        node.properties.href = prefix(node.properties.href);
      }
      if (typeof node.properties.src === 'string') {
        node.properties.src = prefix(node.properties.src);
      }
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) walk(child);
    }
  };

  return (tree) => walk(tree);
}

/**
 * Rehype plugin that opens external http(s) links in a new tab safely.
 */
function rehypeExternalLinks() {
  const walk = (node) => {
    if (!node || typeof node !== 'object') return;
    if (
      node.type === 'element' &&
      node.tagName === 'a' &&
      node.properties &&
      typeof node.properties.href === 'string' &&
      /^https?:\/\//i.test(node.properties.href)
    ) {
      node.properties.target = '_blank';
      node.properties.rel = 'noopener noreferrer';
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) walk(child);
    }
  };

  return (tree) => walk(tree);
}

export default defineConfig({
  site: siteUrl,
  base: repoBase,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx(), copyContentAssets()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    rehypePlugins: [rehypePrefixBase, rehypeExternalLinks],
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
