import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Published (non-draft) posts, newest first. Optionally filtered by language. */
export async function getPublishedPosts(lang?: 'bn' | 'en'): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => {
    if (data.draft) return false;
    if (lang && data.lang !== lang) return false;
    return true;
  });
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date, lang: 'bn' | 'en'): string {
  return date.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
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
