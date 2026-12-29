import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {defineConfig} from 'vite';
import {ARTICLES, ARTICLES_PUBLISHED, articleHtml} from './src/data/articles';
import {AI_PORTFOLIO_CATEGORIES} from './src/data/perduraData';
import {PLATFORM_CATALOG, PLATFORM_FAQ} from './src/data/platforms';
import {ROUTES, SITE_URL, articlePath, articleTitle} from './src/data/routes';

const currentDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(currentDir, 'dist');
          const srcAssets = path.resolve(currentDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Writes one HTML file per page (own title, description, canonical URL)
      // plus sitemap.xml and robots.txt, so every page URL is indexable.
      {
        name: 'per-route-html',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(currentDir, 'dist');
          const shell = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
          const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
          // Article pages also carry their full text and Article structured data,
          // so the content is in the HTML before JavaScript runs.
          const routes: {path: string; title: string; description: string; body?: string; head?: string}[] = [
            ...Object.values(ROUTES).map((r) =>
              r === ROUTES.resources
                ? {
                    ...r,
                    body:
                      `<h1>Resources</h1><ul>` +
                      ARTICLES.map((a) => `<li><a href="${articlePath(a)}">${esc(a.title)}</a></li>`).join('') +
                      `</ul>`,
                  }
                : r === ROUTES.projects
                  ? {
                      ...r,
                      // Same catalog and FAQ the page renders, readable without JavaScript.
                      body:
                        `<h1>75+ Platforms Built to Help Owners Run Their Businesses</h1>` +
                        `<p>${esc(r.description)}</p>` +
                        AI_PORTFOLIO_CATEGORIES.filter((c) => c.id !== 'all')
                          .map(
                            (c) =>
                              `<h2>${esc(c.label)}</h2><ul>` +
                              PLATFORM_CATALOG.filter((p) => p.category === c.id)
                                .map((p) => `<li><strong>${esc(p.title)}</strong> (${esc(p.type)}): ${esc(p.summary)}</li>`)
                                .join('') +
                              `</ul>`,
                          )
                          .join('') +
                        `<h2>Common questions about our platforms</h2>` +
                        PLATFORM_FAQ.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join(''),
                      head: `<script type="application/ld+json">${JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'CollectionPage',
                        name: r.title,
                        description: r.description,
                        url: SITE_URL + r.path,
                        publisher: {'@type': 'Organization', name: 'Perdura Capital', url: SITE_URL},
                        mainEntity: {
                          '@type': 'ItemList',
                          numberOfItems: PLATFORM_CATALOG.length,
                          itemListElement: PLATFORM_CATALOG.map((p, i) => ({
                            '@type': 'ListItem',
                            position: i + 1,
                            name: p.title,
                            description: p.summary,
                          })),
                        },
                      }).replace(/</g, '\\u003c')}</script>`,
                    }
                  : r,
            ),
            ...ARTICLES.map((a) => ({
              path: articlePath(a),
              title: articleTitle(a),
              description: a.description,
              body: articleHtml(a),
              head: `<script type="application/ld+json">${JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'Article',
                headline: a.title,
                description: a.description,
                datePublished: ARTICLES_PUBLISHED,
                mainEntityOfPage: SITE_URL + articlePath(a),
                author: {'@type': 'Organization', name: 'Perdura Capital', url: SITE_URL},
                publisher: {'@type': 'Organization', name: 'Perdura Capital', url: SITE_URL},
              }).replace(/</g, '\\u003c')}</script>`,
            })),
          ];
          for (const route of routes) {
            if (route.path === '/') {
              continue;
            }
            const swaps: [RegExp, string][] = [
              [/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`],
              [/(<meta name="description" content=")[^"]*/, `$1${esc(route.description)}`],
              [/(<meta property="og:title" content=")[^"]*/, `$1${esc(route.title)}`],
              [/(<meta property="og:description" content=")[^"]*/, `$1${esc(route.description)}`],
              [/(<link rel="canonical" href=")[^"]*/, `$1${SITE_URL}${route.path}`],
              [/(<meta property="og:url" content=")[^"]*/, `$1${SITE_URL}${route.path}`],
            ];
            let html = shell;
            if (route.body) {
              swaps.push([/<div id="root"><\/div>/, `<div id="root">${route.body.replace(/\$/g, '$$$$')}</div>`]);
            }
            if (route.head) {
              swaps.push([/<\/head>/, `${route.head.replace(/\$/g, '$$$$')}</head>`]);
            }
            for (const [pattern, replacement] of swaps) {
              if (!pattern.test(html)) {
                throw new Error(`per-route-html: ${pattern} not found in index.html`);
              }
              html = html.replace(pattern, replacement);
            }
            fs.mkdirSync(path.join(distDir, route.path), {recursive: true});
            fs.writeFileSync(path.join(distDir, route.path, 'index.html'), html);
          }
          const urls = routes.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join('\n');
          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          );
          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
          );
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(currentDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
