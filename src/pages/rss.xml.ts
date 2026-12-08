import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: 'Nisan Ray — Blog',
    description:
      'প্রযুক্তি নিয়ে বাংলা ও ইংরেজি ব্লগ। A bilingual Bangla and English blog about technology.',
    site: context.site ?? 'https://blog.nisanray.dev',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/posts/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>bn</language>',
  });
}
