import { getCollection, type CollectionEntry } from 'astro:content';
import type { CategoryKey } from '@data/categories';

export type ArticleEntry = CollectionEntry<'articles'>;

export function normalizePermalink(permalink: string): string {
  const clean = permalink.replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

export function estimateReadingMinutes(body: string | undefined): number {
  if (!body) return 3;
  const plain = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/[#>*_`|[\]()-]/g, ' ')
    .replace(/\s+/g, '');
  const chars = plain.length;
  return Math.max(2, Math.ceil(chars / 420));
}

export function countChineseChars(body: string | undefined): number {
  if (!body) return 0;
  const matches = body.match(/[\u4e00-\u9fa5]/g);
  return matches ? matches.length : 0;
}

export async function getPublishedArticles(): Promise<ArticleEntry[]> {
  const all = await getCollection('articles', ({ data }) => !data.draft);
  return all.sort((a, b) => {
    const dateDiff =
      new Date(b.data.updatedAt).getTime() - new Date(a.data.updatedAt).getTime();
    if (dateDiff !== 0) return dateDiff;
    return a.data.permalink.localeCompare(b.data.permalink);
  });
}

export async function getArticlesByCategory(
  category: CategoryKey
): Promise<ArticleEntry[]> {
  const all = await getPublishedArticles();
  return all.filter((entry) => entry.data.category === category);
}

export async function getRelatedArticles(
  current: ArticleEntry,
  limit = 6
): Promise<ArticleEntry[]> {
  const all = await getPublishedArticles();
  const byPermalink = new Map(all.map((a) => [a.data.permalink, a]));

  const picked: ArticleEntry[] = [];
  const seen = new Set<string>([current.data.permalink]);

  for (const rel of current.data.relatedPermalinks) {
    const clean = rel.replace(/^\/+|\/+$/g, '');
    const found = byPermalink.get(clean);
    if (found && !seen.has(found.data.permalink)) {
      picked.push(found);
      seen.add(found.data.permalink);
    }
  }

  if (picked.length < limit) {
    const currentTags = new Set(current.data.tags);
    const scored = all
      .filter((a) => !seen.has(a.data.permalink))
      .map((a) => {
        let score = 0;
        if (a.data.category === current.data.category) score += 3;
        for (const t of a.data.tags) {
          if (currentTags.has(t)) score += 2;
        }
        return { article: a, score };
      })
      .sort((a, b) => b.score - a.score);

    for (const item of scored) {
      if (picked.length >= limit) break;
      picked.push(item.article);
      seen.add(item.article.data.permalink);
    }
  }

  return picked.slice(0, limit);
}
