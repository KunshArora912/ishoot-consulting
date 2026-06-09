import { defineConfig } from 'astro/config';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Lightweight, version-proof sitemap generator. Uses the `pages` array Astro
// passes to astro:build:done (stable across versions) instead of @astrojs/sitemap.
function sitemap() {
  return {
    name: 'simple-sitemap',
    hooks: {
      'astro:build:done': ({ pages, dir, logger }) => {
        const origin = 'https://www.ishootconsulting.com';
        const urls = pages
          .map((p) => p.pathname)
          .filter((p) => !p.startsWith('404') && !p.startsWith('disclaimer'))
          .map((p) => {
            const path = p === '' ? '/' : `/${p}`;
            return `  <url><loc>${origin}${path}</loc><changefreq>weekly</changefreq></url>`;
          });
        const xml =
          `<?xml version="1.0" encoding="UTF-8"?>\n` +
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
          urls.join('\n') +
          `\n</urlset>\n`;
        writeFileSync(fileURLToPath(new URL('sitemap.xml', dir)), xml);
        logger.info(`sitemap.xml written with ${urls.length} URLs`);
      },
    },
  };
}

// Update `site` to the final production domain before deploying.
export default defineConfig({
  site: 'https://www.ishootconsulting.com',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
