import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/** Serve index.html for static subdirectories in public/ during `astro dev`. */
function publicSubdirIndexPlugin() {
  return {
    name: 'public-subdir-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url) {
          const [pathname, query] = req.url.split('?');
          if (pathname.startsWith('/pages/') || pathname === '/blog' || pathname === '/blog/') {
            const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
            const candidate = path.join(process.cwd(), 'public', normalized, 'index.html');
            if (fs.existsSync(candidate)) {
              req.url = `${normalized}index.html${query ? `?${query}` : ''}`;
            }
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  site: 'https://www.ldtiger.com',
  vite: {
    plugins: [tailwindcss(), publicSubdirIndexPlugin()],
  },
});
