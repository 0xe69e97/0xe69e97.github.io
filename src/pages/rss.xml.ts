import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getSortedPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getSortedPosts();

  return rss({
    title: '卡皮巴拉的池塘',
    description: '在数字喧嚣里留一片松弛安静的池塘——关于 AI 实践、投资思考、技术手记与长期主义阅读的个人空间。',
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
