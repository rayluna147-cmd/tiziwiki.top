import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const distDir = path.resolve('dist');
const articlesDir = path.resolve('src/content/articles');
const checkLive = process.argv.includes('--live');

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
const pageHtml = new Map();
const pageIds = new Map();

for (const file of htmlFiles) {
  const rel = '/' + path.relative(distDir, file).replace(/\\/g, '/');
  const route = rel === '/index.html' ? '/' : rel.replace(/\/index\.html$/, '/');
  const html = fs.readFileSync(file, 'utf8');
  pageHtml.set(route, html);

  const ids = new Set();
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) {
    ids.add(m[1]);
  }
  pageIds.set(route, ids);
}

const titles = new Map();
const descs = new Map();
const dupTitles = [];
const dupDescs = [];
const multiH1 = [];
const missingCanonical = [];
const badNoindex = [];
const forbiddenHits = [];
const brokenInternal = [];
const brokenAnchors = [];
const missingAssets = [];

const forbidden = ['梯子馆', 'TIZIGUAN CLUB', '梯子维基'];
let totalInternalLinks = 0;
let totalExternalLinks = 0;

for (const [route, html] of pageHtml.entries()) {
  for (const word of forbidden) {
    if (html.includes(word)) forbiddenHits.push({ route, word });
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (titles.has(title)) dupTitles.push({ title, a: titles.get(title), b: route });
  else titles.set(title, route);

  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  const desc = descMatch ? descMatch[1].trim() : '';
  if (descs.has(desc)) dupDescs.push({ desc: desc.slice(0, 40), a: descs.get(desc), b: route });
  else descs.set(desc, route);

  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) multiH1.push({ route, h1Count });

  if (!html.includes('rel="canonical" href="https://tiziwiki.top/')) {
    missingCanonical.push(route);
  }

  if (route !== '/404.html' && html.includes('noindex')) {
    badNoindex.push(route);
  }

  for (const m of html.matchAll(/href="([^"]+)"/g)) {
    const raw = m[1];
    if (raw.startsWith('mailto:') || raw.startsWith('javascript:')) continue;
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      totalExternalLinks++;
      continue;
    }
    if (raw.startsWith('#')) {
      const id = decodeURIComponent(raw.slice(1));
      if (id && !pageIds.get(route)?.has(id)) {
        brokenAnchors.push({ from: route, to: raw });
      }
      continue;
    }
    if (raw.startsWith('/')) {
      totalInternalLinks++;
      const [pathPart, hashPart] = raw.split('#');
      const cleanPath = pathPart.split('?')[0];
      if (
        cleanPath.startsWith('/pagefind/') ||
        cleanPath.startsWith('/_astro/') ||
        cleanPath === '/favicon.svg' ||
        cleanPath === '/sitemap-index.xml' ||
        cleanPath === '/rss.xml'
      ) {
        if (!fs.existsSync(path.join(distDir, cleanPath))) {
          missingAssets.push({ from: route, asset: cleanPath });
        }
        continue;
      }
      const norm = cleanPath.endsWith('/') ? cleanPath : cleanPath + '/';
      if (!pageHtml.has(norm)) {
        brokenInternal.push({ from: route, to: raw });
      } else if (hashPart) {
        const decodedHash = decodeURIComponent(hashPart);
        const ids = pageIds.get(norm);
        if (!ids || !ids.has(decodedHash)) {
          brokenAnchors.push({ from: route, to: raw });
        }
      }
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

const mdFiles = walk(articlesDir).filter((f) => f.endsWith('.md'));
let totalZh = 0;
for (const f of mdFiles) {
  const c = fs.readFileSync(f, 'utf8');
  totalZh += (c.match(/[\u4e00-\u9fa5]/g) || []).length;
}

let githubSync = null;
try {
  const localHead = execSync('git rev-parse HEAD').toString().trim();
  const remoteHead = execSync('git ls-remote origin refs/heads/main', {
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never' },
  })
    .toString()
    .split(/\s+/)[0];
  githubSync = {
    synced: localHead === remoteHead,
    localHead: localHead.slice(0, 7),
    remoteHead: remoteHead.slice(0, 7),
  };
} catch (e) {
  githubSync = { error: String(e) };
}

let liveHttp = null;
if (checkLive) {
  const pathsToCheck = [
    ...sitemapUrls.map((u) => u.replace('https://tiziwiki.top', '')),
    '/sitemap-index.xml',
    '/robots.txt',
    '/rss.xml',
  ];
  const errors = [];
  for (const u of pathsToCheck) {
    try {
      const res = await fetch(`http://127.0.0.1:4321${u}`);
      if (res.status !== 200) errors.push({ url: u, status: res.status });
    } catch (err) {
      errors.push({ url: u, error: String(err) });
    }
  }
  liveHttp = { checked: pathsToCheck.length, errors };
}

console.log(
  JSON.stringify(
    {
      githubSync,
      htmlPages: htmlFiles.length,
      articleCount: mdFiles.length,
      totalChineseCharsInArticles: totalZh,
      sitemapUrlCount: sitemapUrls.length,
      totalInternalLinks,
      totalExternalLinks,
      brokenInternalCount: brokenInternal.length,
      brokenInternal: brokenInternal.slice(0, 20),
      brokenAnchorsCount: brokenAnchors.length,
      brokenAnchors: brokenAnchors.slice(0, 20),
      missingAssetsCount: missingAssets.length,
      missingAssets: missingAssets.slice(0, 10),
      dupTitles,
      dupDescs,
      multiH1,
      missingCanonical,
      badNoindex,
      forbiddenHits,
      liveHttp,
    },
    null,
    2
  )
);
