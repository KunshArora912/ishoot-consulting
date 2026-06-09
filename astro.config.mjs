import { defineConfig } from 'astro/config';
import { writeFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

// Base path is configurable so the SAME code deploys to a project subpath
// (GitHub Pages: /ishoot-consulting/) or to the real domain root (/).
const BASE = process.env.PAGES_BASE || '/';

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

// When deploying under a subpath, rewrite hardcoded root-absolute internal
// links/assets (href="/x", src="/images/x") to include the base. Astro already
// prefixes its own emitted assets, so we skip anything already under the base.
function basePathRewrite() {
  return {
    name: 'base-path-rewrite',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        if (BASE === '/' ) return;
        const prefix = '/' + BASE.replace(/^\/|\/$/g, '');
        const root = fileURLToPath(dir);
        const walk = (d) => {
          for (const entry of readdirSync(d)) {
            const p = join(d, entry);
            if (statSync(p).isDirectory()) walk(p);
            else if (p.endsWith('.html')) {
              let html = readFileSync(p, 'utf8');
              // Prefix internal absolute href/src that aren't already based,
              // protocol-relative, or anchors/mailto/tel.
              html = html.replace(
                /(href|src)="\/(?!\/|ishoot-consulting\/)/g,
                (_m, attr) => `${attr}="${prefix}/`
              );
              writeFileSync(p, html);
            }
          }
        };
        walk(root);
        logger.info(`base-path rewrite applied (${prefix})`);
      },
    },
  };
}

export default defineConfig({
  site: 'https://www.ishootconsulting.com',
  base: BASE,
  integrations: [sitemap(), basePathRewrite()],
  build: {
    inlineStylesheets: 'auto',
  },
});
