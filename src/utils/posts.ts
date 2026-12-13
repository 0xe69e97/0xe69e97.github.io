import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'posts'>;

export interface SearchablePost {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  category: string;
  tags: string[];
  date: string;
  readingTime: string;
}

export async function getSortedPosts(): Promise<BlogPost[]> {
  try {
    const posts = await getCollection('posts');
    return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  } catch {
    return [];
  }
}

export function getFeaturedPost(posts: BlogPost[]): BlogPost | undefined {
  return posts.find((post) => post.data.featured) ?? posts[0];
}

export function formatDateCN(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
}

export function formatDateYearMonth(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  return `${year}年${month}月`;
}

export function formatDateDots(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

export function parseReadingMinutes(readingTime?: string, wordCount?: number): number {
  if (readingTime) {
    const match = readingTime.match(/\d+/);
    if (match) return Math.max(1, parseInt(match[0], 10));
  }
  if (wordCount) {
    return Math.max(1, Math.round(wordCount / 400));
  }
  return 8;
}

export function serializeSearchPosts(posts: BlogPost[]): SearchablePost[] {
  return posts.map((post) => ({
    slug: post.id,
    title: post.data.title,
    subtitle: post.data.subtitle,
    description: post.data.description,
    category: post.data.category,
    tags: post.data.tags ?? [],
    date: formatDateDots(post.data.date),
    readingTime: post.data.readingTime,
  }));
}

export const DESK_SHELF = [
  {
    title: '《金钱心理学》',
    author: '摩根·豪泽尔',
    note: '财富的本质往往是克制、复利与睡眠质量',
    tint: 'indigo',
  },
  {
    title: '《版式设计原理》',
    author: '约瑟夫·米勒-布罗克曼',
    note: '网格、留白与克制的文字节奏',
    tint: 'magenta',
  },
  {
    title: '《纳瓦尔宝典》',
    author: '埃里克·乔根森',
    note: '专长、杠杆与长期主义的个人操作系统',
    tint: 'sky',
  },
] as const;
