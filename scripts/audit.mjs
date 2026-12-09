import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const articlesDir = path.resolve('src/content/articles');

function walk(dir) {
  let out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(p));
    else out.push(p);
  }
  return out;
}

const htmlFiles = walk(distDir).filter((f) => f.endsWith('.html'));
const titles = new Map();
const descs = new Map();
const dupTitles = [];
const dupDescs = [];
const multiH1 = [];
const missingCanonical = [];
const badNoindex = [];
const forbiddenHits = [];
const brokenLinks = [];

const forbidden = ['梯子馆', 'TIZIGUAN CLUB', '梯子维基'];

for (const file of htmlFiles) {
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  for (const word of forbidden) {
    if (html.includes(word)) forbiddenHits.push({ rel, word });
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (titles.has(title)) dupTitles.push({ title, a: titles.get(title), b: rel });
  else titles.set(title, rel);

  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (descs.has(desc)) dupDescs.push({ desc: desc.slice(0, 40), a: descs.get(desc), b: rel });
  else descs.set(desc, rel);

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) multiH1.push({ rel, h1Count });

  if (!html.includes('rel="canonical" href="https://tiziwiki.top/')) {
    missingCanonical.push(rel);
  }

  if (rel !== '/404.html' && html.includes('noindex')) {
    badNoindex.push(rel);
  }

  const hrefRegex = /href="(\/[^"#?]*)/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const target = m[1];
    if (
      target.startsWith('/pagefind/') ||
      target === '/sitemap-index.xml' ||
      target === '/rss.xml' ||
      target === '/favicon.svg' ||
      target.startsWith('/_astro/')
    ) {
      continue;
    }
    const diskPath = target.endsWith('/')
      ? path.join(distDir, target, 'index.html')
      : path.join(distDir, target);
    const altIndex = path.join(distDir, target, 'index.html');
    if (!fs.existsSync(diskPath) && !fs.existsSync(altIndex)) {
      brokenLinks.push({ from: rel, to: target });
    }
  }
}

const sitemapIndex = fs.readFileSync(path.join(distDir, 'sitemap-index.xml'), 'utf8');
const subSitemaps = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapUrls = [];
for (const sub of subSitemaps) {
  const fname = sub.replace('https://tiziwiki.top/', '');
  const xml = fs.readFileSync(path.join(distDir, fname), 'utf8');
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    sitemapUrls.push(m[1]);
  }
}
const robotsTxt = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8').trim();
const rssExists = fs.existsSync(path.join(distDir, 'rss.xml'));
const pagefindExists = fs.existsSync(path.join(distDir, 'pagefind', 'pagefind-ui.js'));

const badSitemapUrls = sitemapUrls.filter(
  (u) =>
    !u.startsWith('https://tiziwiki.top/') ||
    u.includes('localhost') ||
    u.includes('/404') ||
    u.includes('/draft')
);
const dupSitemapUrls = sitemapUrls.length - new Set(sitemapUrls).size;

const mdFiles = walk(articlesDir).filter((f) => f.endsWith('.md'));
let totalZh = 0;
for (const f of mdFiles) {
  const c = fs.readFileSync(f, 'utf8');
  totalZh += (c.match(/[\u4e00-\u9fa5]/g) || []).length;
}

const kwContent = fs.readFileSync(path.resolve('src/data/keywords.ts'), 'utf8');
const kwSeedMatches = kwContent.match(/keywords:\s*\[[^\]]+\]/g) || [];
let keywordCount = 0;
for (const block of kwSeedMatches) {
  const items = block.match(/'[^']+'/g) || [];
  keywordCount += items.length;
}

console.log(
  JSON.stringify(
    {
      htmlPages: htmlFiles.length,
      articleCount: mdFiles.length,
      totalChineseCharsInArticles: totalZh,
      keywordCount,
      subSitemaps,
      sitemapUrlCount: sitemapUrls.length,
      badSitemapUrls,
      dupSitemapUrls,
      robotsTxt,
      rssExists,
      pagefindExists,
      dupTitles,
      dupDescs,
      multiH1,
      missingCanonical,
      badNoindex,
      forbiddenHits,
      brokenLinksCount: brokenLinks.length,
      brokenLinksSample: brokenLinks.slice(0, 20),
    },
    null,
    2
  )
);
