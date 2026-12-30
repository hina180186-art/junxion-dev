import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const workTsPath = path.join(ROOT, 'src', 'data', 'work.ts');
const guidesTsPath = path.join(ROOT, 'src', 'data', 'guides.ts');
const sitemapPath = path.join(ROOT, 'public', 'sitemap.xml');
const siteTsPath = path.join(ROOT, 'src', 'config', 'site.ts');

const workSource = fs.readFileSync(workTsPath, 'utf8');
const guidesSource = fs.readFileSync(guidesTsPath, 'utf8');
const siteSource = fs.readFileSync(siteTsPath, 'utf8');

const siteUrlMatch = siteSource.match(/siteUrl:\s*['"]([^'"]+)['"]/);
const baseUrl = (siteUrlMatch?.[1] ?? 'https://junxion.dev').replace(/\/+$/, '');

const stripped = workSource
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\/\/.*$/gm, '');

const flagMatch = stripped.match(/export\s+const\s+HIDE_WORK_UNTIL_FIRST_PROJECT\s*=\s*(true|false)/);
const hideUntilFirst = flagMatch ? flagMatch[1] === 'true' : true;

const workArrayMatch = stripped.match(/export\s+const\s+WORK_PROJECTS[^=]*=\s*(\[[\s\S]*?\]);/);
const workArrayBody = workArrayMatch?.[1] ?? '';
const liveMatches = workArrayBody.match(/status\s*:\s*['"]live['"]/g);
const liveCount = liveMatches ? liveMatches.length : 0;

const includeWork = !hideUntilFirst || liveCount > 0;

const guideSlugMatches = [...guidesSource.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
const lastmod = '2026-12-30';

const routes = [
  '/',
  ...(includeWork ? ['/portfolio'] : []),
  '/services',
  '/services/custom-websites',
  '/services/wordpress-websites',
  '/services/shopify-stores',
  '/services/seo-google-growth',
  '/services/ai-ugc-ads',
  '/services/branding-logo',
  '/studio',
  '/contact',
  '/guides',
  ...guideSlugMatches.map((slug) => `/guides/${slug}`),
  '/privacy',
  '/terms',
];

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
  ),
  '</urlset>',
  '',
];

fs.writeFileSync(sitemapPath, xmlLines.join('\n'), 'utf8');
console.log(
  `[sync-sitemap] wrote ${routes.length} URLs (guides=${guideSlugMatches.length}, includeWork=${includeWork}) -> public/sitemap.xml`
);
