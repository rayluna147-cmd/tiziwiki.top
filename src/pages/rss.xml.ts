import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@data/site';
import { getPublishedArticles, normalizePermalink } from '@utils/articles';

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();
  return rss({
    title: `${SITE.brandFull} — 最新文章与网络技术档案`,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.url,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: new Date(article.data.updatedAt),
      link: normalizePermalink(article.data.permalink),
    })),
    customData: `<language>zh-cn</language>`,
  });
}
