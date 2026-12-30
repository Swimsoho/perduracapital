import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {createElement} from 'react';
import {renderToString} from 'react-dom/server';
import {createServer, defineConfig} from 'vite';
import {ARTICLES, ARTICLES_PUBLISHED, AUTHOR} from './src/data/articles';
import {COMPANY} from './src/components/AboutView';
import {DISCIPLINES_UPDATED, EQUITY, REAL_ESTATE} from './src/data/disciplines';
import {LENDING} from './src/data/lending';
import {PLATFORM_CATALOG, PLATFORM_FAQ} from './src/data/platforms';
import {ROUTES, SITE_URL, articlePath, articleTitle} from './src/data/routes';

const LOGO = '/assets/aistudio/perdura_logo_twotone_on_cloud_white_bc935ce7.png';
const OG_IMAGE = '/og.jpg';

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
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const distDir = path.resolve(currentDir, 'dist');
          const shell = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
          const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
          // Every page is rendered to HTML here with the real React app, so its full
          // text is in the file before JavaScript runs (search and AI crawlers).
          const vite = await createServer({server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
          const {default: App} = await vite.ssrLoadModule('/src/App.tsx');
          const render = (pathname: string) => {
            (globalThis as any).location = {pathname, hash: ''};
            return renderToString(createElement(App));
          };
          const ld = (data: object) =>
            `<script type="application/ld+json">${JSON.stringify({'@context': 'https://schema.org', ...data}).replace(/</g, '\\u003c')}</script>`;
          const org = {'@type': 'Organization', name: 'Perdura Capital', url: SITE_URL, logo: SITE_URL + LOGO};
          const person = {
            '@type': 'Person',
            name: AUTHOR.name,
            jobTitle: AUTHOR.title,
            url: SITE_URL + ROUTES.about.path,
            worksFor: org,
          };
          const fullOrg = {
            ...org,
            description: ROUTES.home.description,
            foundingDate: COMPANY.founded,
            founder: {...person, worksFor: undefined},
            address: {'@type': 'PostalAddress', addressLocality: COMPANY.city, addressRegion: 'NY', addressCountry: 'US'},
            areaServed: 'US',
          };
          const faq = (items: {q: string; a: string}[]) =>
            ld({
              '@type': 'FAQPage',
              mainEntity: items.map((f) => ({'@type': 'Question', name: f.q, acceptedAnswer: {'@type': 'Answer', text: f.a}})),
            });
          const crumbs = (items: [string, string][]) =>
            ld({
              '@type': 'BreadcrumbList',
              itemListElement: items.map(([name, p], i) => ({'@type': 'ListItem', position: i + 1, name, item: SITE_URL + p})),
            });
          const service = (r: {path: string; description: string}, name: string) =>
            ld({'@type': 'Service', name, description: r.description, url: SITE_URL + r.path, provider: org, areaServed: 'US'});
          const page = (r: {path: string; title: string; description: string}) =>
            ld({'@type': 'WebPage', name: r.title, description: r.description, url: SITE_URL + r.path, dateModified: DISCIPLINES_UPDATED, author: person, publisher: org});
          const heads: Record<string, string> = {
            [ROUTES.home.path]:
              ld(fullOrg) +
              ld({'@type': 'WebSite', name: 'Perdura Capital', url: SITE_URL}),
            [ROUTES.about.path]: ld({'@type': 'AboutPage', name: ROUTES.about.title, url: SITE_URL + ROUTES.about.path, mainEntity: fullOrg}),
            [ROUTES.capital.path]: service(ROUTES.capital, 'Permanent capital: equity, real estate and lending'),
            [ROUTES.equity.path]: service(ROUTES.equity, 'Long-term equity partnerships for business owners') + page(ROUTES.equity) + faq(EQUITY.faq),
            [ROUTES.realEstate.path]:
              service(ROUTES.realEstate, 'Real estate: off-market deals, lending, co-GP partnerships and development') + page(ROUTES.realEstate) + faq(REAL_ESTATE.faq),
            [ROUTES.lending.path]:
              service(ROUTES.lending, 'Business financing: SBA loans, lines of credit, bank negotiation and loan default workouts') + page(ROUTES.lending) + faq(LENDING.faq),
            [ROUTES.ai.path]: service(ROUTES.ai, 'AI Advisory'),
            [ROUTES.cfo.path]: service(ROUTES.cfo, 'Fractional CFO Services'),
            [ROUTES.projects.path]:
              ld({
                '@type': 'CollectionPage',
                name: ROUTES.projects.title,
                description: ROUTES.projects.description,
                url: SITE_URL + ROUTES.projects.path,
                publisher: org,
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
              }) +
              faq(PLATFORM_FAQ),
          };
          const routes: {path: string; title: string; description: string; head?: string; type?: string}[] = [
            ...Object.values(ROUTES).map((r) => ({
              ...r,
              head: (heads[r.path] ?? '') + (r.path === '/' ? '' : crumbs([
                ['Home', '/'],
                ...(r.path.startsWith(ROUTES.capital.path + '/') ? [['Capital', ROUTES.capital.path] as [string, string]] : []),
                [r.title.split(/ — |: | \| /)[0], r.path],
              ])),
            })),
            ...ARTICLES.map((a) => ({
              path: articlePath(a),
              title: articleTitle(a),
              description: a.description,
              type: 'article',
              head:
                ld({
                  '@type': 'Article',
                  headline: a.title,
                  description: a.description,
                  datePublished: a.published ?? ARTICLES_PUBLISHED,
                  image: SITE_URL + OG_IMAGE,
                  mainEntityOfPage: SITE_URL + articlePath(a),
                  author: person,
                  publisher: org,
                }) +
                (a.faq ? faq(a.faq) : '') +
                crumbs([['Home', '/'], ['Resources', ROUTES.resources.path], [a.title, articlePath(a)]]),
            })),
          ];
          for (const route of routes) {
            const swaps: [RegExp, string][] = [
              [/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`],
              [/(<meta name="description" content=")[^"]*/, `$1${esc(route.description)}`],
              [/(<meta property="og:title" content=")[^"]*/, `$1${esc(route.title)}`],
              [/(<meta property="og:description" content=")[^"]*/, `$1${esc(route.description)}`],
              [/(<meta property="og:type" content=")[^"]*/, `$1${route.type ?? 'website'}`],
              [/(<link rel="canonical" href=")[^"]*/, `$1${SITE_URL}${route.path}`],
              [/(<meta property="og:url" content=")[^"]*/, `$1${SITE_URL}${route.path}`],
              [/<div id="root"><\/div>/, `<div id="root">${render(route.path).replace(/\$/g, '$$$$')}</div>`],
              [/<\/head>/, `${(route.head ?? '').replace(/\$/g, '$$$$')}</head>`],
            ];
            let html = shell;
            for (const [pattern, replacement] of swaps) {
              if (!pattern.test(html)) {
                throw new Error(`per-route-html: ${pattern} not found in index.html`);
              }
              html = html.replace(pattern, replacement);
            }
            fs.mkdirSync(path.join(distDir, route.path), {recursive: true});
            fs.writeFileSync(path.join(distDir, route.path, 'index.html'), html);
          }
          await vite.close();
          const today = new Date().toISOString().slice(0, 10);
          const urls = routes.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
          fs.writeFileSync(
            path.join(distDir, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
          );
          // Named AI search crawlers are listed so the intent is explicit, not just implied by "*".
          fs.writeFileSync(
            path.join(distDir, 'robots.txt'),
            `User-agent: *\nAllow: /\nDisallow: /api/\n\n` +
              ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended']
                .map((bot) => `User-agent: ${bot}\nAllow: /\n\n`)
                .join('') +
              `Sitemap: ${SITE_URL}/sitemap.xml\n`,
          );
          fs.writeFileSync(
            path.join(distDir, 'llms.txt'),
            `# Perdura Capital\n> ${ROUTES.home.description}\n\n## Pages\n` +
              Object.values(ROUTES).map((r) => `- [${r.title}](${SITE_URL}${r.path}): ${r.description}\n`).join('') +
              `\n## Guides\n` +
              ARTICLES.map((a) => `- [${a.title}](${SITE_URL}${articlePath(a)}): ${a.description}\n`).join(''),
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
