import type { APIRoute } from 'astro';

const PAGES = [
  '/',
  '/products/',
  '/support/',
  '/about/',
  '/en/',
  '/en/products/',
  '/en/support/',
  '/en/about/',
  '/finderx-privacy.html',
  '/finderx-support.html',
  '/privacy-policy.html',
  '/screenmirroring_TermsOfService.html',
  '/screenmirroring_privacy-policy.html',
  '/screenmirroring_support.html',
  '/airplayx_support.html',
  '/TermsOfService.html',
  '/tmirror_privacy.html',
  '/tmirror_terms.html',
];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() ?? 'https://www.ldtiger.com').replace(/\/$/, '');
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = PAGES.map(
    (path) => `  <url>\n    <loc>${base}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
