import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';

// Core pages maintained by hand; everything else is discovered from public/
// at build time so new legal pages and knowledge-base articles are never
// accidentally left out of the sitemap again.
const CORE = [
  '/',
  '/products/',
  '/support/',
  '/about/',
  '/en/',
  '/en/products/',
  '/en/support/',
  '/en/about/',
  '/blog/',
];

const SKIP_HTML = new Set(['index.html']);

function discoverStaticPaths(): string[] {
  const pub = path.join(process.cwd(), 'public');
  const out: string[] = [];

  // Standalone .html pages in public/ (privacy policies, terms, support pages).
  // Search-engine verification files are not content and stay out.
  for (const f of fs.readdirSync(pub)) {
    if (!f.endsWith('.html') || SKIP_HTML.has(f)) continue;
    if (f.startsWith('google') || f.startsWith('baidu_verify')) continue;
    out.push(`/${f}`);
  }

  // Knowledge-base articles: public/pages/<id>/index.html
  const pagesDir = path.join(pub, 'pages');
  if (fs.existsSync(pagesDir)) {
    for (const d of fs.readdirSync(pagesDir)) {
      if (fs.existsSync(path.join(pagesDir, d, 'index.html'))) {
        out.push(`/pages/${d}/`);
      }
    }
  }

  return out.sort((a, b) => a.localeCompare(b));
}

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://www.ldtiger.com').replace(/\/$/, '');

  // No <lastmod> on purpose: a static build cannot know a page's true edit
  // date (fresh checkouts stamp every file with the build date), and wrong
  // lastmod values are ignored by search engines anyway.
  const urls = [...CORE, ...discoverStaticPaths()]
    .map((p) => `  <url>\n    <loc>${base}${p}</loc>\n  </url>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
