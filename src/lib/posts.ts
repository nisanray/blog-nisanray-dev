import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Published (non-draft) posts, newest first. Optionally filtered by language. */
export async function getPublishedPosts(lang?: 'bn' | 'en'): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => {
    if (data.draft) return false;
    if (lang && data.lang !== lang) return false;
    return true;
  });
  return posts.sort((a, b) =>
    b.data.date.valueOf() - a.data.date.valueOf() ||
    (b.data.number ?? 0) - (a.data.number ?? 0) ||
    b.id.localeCompare(a.id),
  );
}

export function formatDate(date: Date, lang: 'bn' | 'en'): string {
  return date.toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Dhaka',
  });
}

/** Post numbers across all published posts, oldest first: first post is 1. */
export async function getPostNumbers(): Promise<Map<string, number>> {
  const posts = await getPublishedPosts();
  const chronological = [...posts].sort(
    (a, b) => a.data.date.valueOf() - b.data.date.valueOf() || a.id.localeCompare(b.id),
  );
  const numbers = new Map<string, number>();
  let next = 1;
  for (const post of chronological) {
    if (post.data.number) {
      numbers.set(post.id, post.data.number);
      next = Math.max(next, post.data.number + 1);
    }
  }
  for (const post of chronological) {
    if (!numbers.has(post.id)) numbers.set(post.id, next++);
  }
  return numbers;
}

export function formatPostNumber(n: number): string {
  return `#${String(n).padStart(3, '0')}`;
}

export function slugify(value: string): string {
  return value.toLowerCase().trim().replace(/[^a-z0-9\u0980-\u09FF]+/g, '-').replace(/^-+|-+$/g, '');
}

export async function getTags(): Promise<{ name: string; slug: string; count: number }[]> {
  const posts = await getPublishedPosts();
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) for (const tag of post.data.tags) {
    const slug = slugify(tag);
    const entry = map.get(slug) ?? { name: tag, slug, count: 0 };
    entry.count++; map.set(slug, entry);
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export async function getCategories(): Promise<{ name: string; slug: string; count: number }[]> {
  const posts = await getPublishedPosts();
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) {
    const slug = slugify(post.data.category);
    const entry = map.get(slug) ?? { name: post.data.category, slug, count: 0 };
    entry.count++; map.set(slug, entry);
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function readingTime(body: string | undefined, lang: 'bn' | 'en'): string {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 180));
  return lang === 'bn' ? `${mins} মিনিট পড়া` : `${mins} min read`;
}
