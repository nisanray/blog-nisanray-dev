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
