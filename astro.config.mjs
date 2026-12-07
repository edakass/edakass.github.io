import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = 'https://edakass.github.io';
export default defineConfig({
  site,
  base: "/",
  integrations: [{
    name: 'site-sitemap',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        async function pages(directory) {
          const entries = await readdir(directory, { withFileTypes: true });
          return (await Promise.all(entries.map(async entry => {
            const path = join(directory, entry.name);
            if (entry.isDirectory()) return pages(path);
            if (entry.name !== 'index.html') return [];
            const html = await readFile(path, 'utf8');
            if (/<meta[^>]+http-equiv=["']refresh/i.test(html)) return [];
            const route = relative(root, directory).split(sep).join('/');
            return [new URL(route ? `${route}/` : '/', site).href];
          }))).flat();
        }
        const urls = (await pages(root)).sort().map(url => `<url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`).join('');
        await writeFile(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
      }
    }
  }]
});
