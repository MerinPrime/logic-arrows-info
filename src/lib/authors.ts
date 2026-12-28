import { getCollection, type EntityEntry } from './content';

export function authorSlug(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9а-яё_-]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

export function normalizeAuthors(author?: string | string[]): string[] {
  if (!author) return [];
  return Array.isArray(author)
    ? author.map((a) => a.trim()).filter(Boolean)
    : [author.trim()].filter(Boolean);
}

export interface AuthorProfile {
  slug: string;
  name: string;
  maps: EntityEntry<'maps'>[];
  mods: EntityEntry<'mods'>[];
  projects: EntityEntry<'projects'>[];
  tech: EntityEntry<'tech'>[];
  total: number;
}

export function getAllAuthors(): AuthorProfile[] {
  const bySlug = new Map<string, AuthorProfile>();

  const ensure = (name: string): AuthorProfile => {
    const slug = authorSlug(name);
    let profile = bySlug.get(slug);
    if (!profile) {
      profile = {
        slug,
        name,
        maps: [],
        mods: [],
        projects: [],
        tech: [],
        total: 0,
      };
      bySlug.set(slug, profile);
    }
    return profile;
  };

  for (const entry of getCollection('maps')) {
    for (const name of normalizeAuthors(entry.data.author)) {
      const p = ensure(name);
      p.maps.push(entry);
      p.total++;
    }
  }
  for (const entry of getCollection('mods')) {
    for (const name of normalizeAuthors(entry.data.author)) {
      const p = ensure(name);
      p.mods.push(entry);
      p.total++;
    }
  }
  for (const entry of getCollection('projects')) {
    for (const name of normalizeAuthors(entry.data.author)) {
      const p = ensure(name);
      p.projects.push(entry);
      p.total++;
    }
  }
  for (const entry of getCollection('tech')) {
    for (const name of normalizeAuthors(entry.data.author)) {
      const p = ensure(name);
      p.tech.push(entry);
      p.total++;
    }
  }

  return [...bySlug.values()].sort(
    (a, b) => b.total - a.total || a.name.localeCompare(b.name),
  );
}
