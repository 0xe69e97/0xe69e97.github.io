import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getSortedPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getSortedPosts();

  return rss({
    title: '离殊的书房',
    description: '在数字喧嚣里重建一间安静的书房——关于投资思考、技术手记与长期主义阅读的个人空间。',
    site: context.site ?? 'https://0xe69e97.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.subtitle || post.data.description,
      link: `/posts/${post.id}/`,
      categories: [post.data.category, ...(post.data.tags ?? [])],
    })),
    customData: '<language>zh-cn</language>',
  });
}
