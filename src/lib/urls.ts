/**
 * Build a URL respecting `import.meta.env.BASE_URL` so the site works both under
 * `username.github.io/<repo>` and under a custom domain (`base: '/'`).
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL || '/';
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

export function assetUrl(collection: string, slug: string, filename: string): string {
  return withBase(`/content-assets/${collection}/${slug}/${filename}`);
}
