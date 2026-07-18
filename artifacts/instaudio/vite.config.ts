import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';
import { devMetaInjectPlugin } from './viteMetaPlugin';

const rawPort = process.env.PORT;
// PORT is only required when serving (dev/preview), not during build
const port = rawPort ? Number(rawPort) : undefined;

if (port !== undefined && (Number.isNaN(port) || port <= 0)) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

// BASE_PATH controls asset URL prefix; default to '/' for production builds
const basePath = process.env.BASE_PATH ?? '/';

export default defineConfig(async ({ isSsrBuild }) => ({
  base: basePath,
  plugins: [
    // Dev-only: generate sitemap.xml on-the-fly (mirrors prerender.js generateSitemap).
    // In production the prerender build writes dist/public/sitemap.xml directly.
    {
      name: 'dev-sitemap',
      apply: 'serve',
      configureServer(server) {
        const SITE_URL = 'https://getreelaudio.com';
        const LANGS = ['en','es','pt','fr','de','it','tr','ar','hi','id','hu','ru'];
        const TODAY = new Date().toISOString().split('T')[0];

        function hreflangBlock(basePath: string) {
          const lines = [
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${basePath}"/>`,
            `    <xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${basePath}"/>`,
          ];
          for (const lang of LANGS) {
            if (lang === 'en') continue;
            lines.push(`    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}/${lang}${basePath === '/' ? '' : basePath}"/>`);
          }
          return lines.join('\n');
        }

        const translatablePages = [
          { path: '/',                                 ep: '1.0', lp: '0.9', cf: 'weekly'  },
          { path: '/instagram-reels-audio-download',   ep: '0.9', lp: '0.8', cf: 'monthly' },
          { path: '/instagram-stories-audio-download', ep: '0.9', lp: '0.8', cf: 'monthly' },
          { path: '/instagram-highlights-download',    ep: '0.8', lp: '0.7', cf: 'monthly' },
          { path: '/how-it-works',                     ep: '0.8', lp: '0.7', cf: 'monthly' },
          { path: '/faq',                              ep: '0.8', lp: '0.7', cf: 'monthly' },
        ];
        const englishOnly = [
          { path: '/blog',    p: '0.9', cf: 'weekly'  },
          { path: '/about',   p: '0.5', cf: 'yearly'  },
          { path: '/contact', p: '0.4', cf: 'yearly'  },
          { path: '/privacy', p: '0.3', cf: 'yearly'  },
          { path: '/terms',   p: '0.3', cf: 'yearly'  },
          { path: '/dmca',    p: '0.3', cf: 'yearly'  },
        ];
        const blogPosts = [
          { path: '/blog/instagram-audio-download-hub',                    p: '0.9', lm: '2026-07-09' },
          { path: '/blog/how-to-download-audio-from-instagram-reels',      p: '0.8', lm: '2026-06-02' },
          { path: '/blog/find-song-in-instagram-reel',                     p: '0.7', lm: '2026-06-10' },
          { path: '/blog/mp3-vs-m4a-instagram-audio',                      p: '0.7', lm: '2026-06-17' },
          { path: '/blog/is-it-legal-to-download-instagram-audio',         p: '0.7', lm: '2026-06-24' },
          { path: '/blog/instagram-reels-vs-stories-vs-posts-audio',       p: '0.7', lm: '2026-07-01' },
          { path: '/blog/creative-ways-to-use-instagram-audio',            p: '0.7', lm: '2026-07-06' },
          { path: '/blog/download-instagram-audio-iphone',                 p: '0.8', lm: '2026-07-08' },
          { path: '/blog/download-instagram-audio-android',                p: '0.8', lm: '2026-07-08' },
          { path: '/blog/why-instagram-audio-sounds-muffled',              p: '0.7', lm: '2026-07-08' },
          { path: '/blog/save-trending-sound-instagram-before-it-disappears', p: '0.7', lm: '2026-07-08' },
          { path: '/blog/best-audio-editing-apps-instagram-creators',      p: '0.7', lm: '2026-07-08' },
          { path: '/blog/how-to-use-instagram-audio-in-videos',            p: '0.7', lm: '2026-07-08' },
          { path: '/blog/mp3-vs-wav-vs-flac-audio-format',                 p: '0.7', lm: '2026-07-08' },
          { path: '/blog/royalty-free-alternatives-trending-reels-audio',  p: '0.7', lm: '2026-07-08' },
          { path: '/blog/save-instagram-audio-for-podcast-editing',        p: '0.7', lm: '2026-07-08' },
        ];

        server.middlewares.use((req, res, next) => {
          const url = req.url?.split('?')[0];

          if (url === '/sitemap.xml') {
            const entries: string[] = [];
            for (const page of translatablePages) {
              for (const lang of LANGS) {
                const lp = lang === 'en' ? page.path : `/${lang}${page.path === '/' ? '' : page.path}`;
                const priority = lang === 'en' ? page.ep : page.lp;
                entries.push(
                  `  <url>\n    <loc>${SITE_URL}${lp}</loc>\n    <changefreq>${page.cf}</changefreq>\n    <priority>${priority}</priority>\n    <lastmod>${TODAY}</lastmod>\n${hreflangBlock(page.path)}\n  </url>`
                );
              }
            }
            for (const page of englishOnly) {
              entries.push(
                `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n    <changefreq>${page.cf}</changefreq>\n    <priority>${page.p}</priority>\n  </url>`
              );
            }
            for (const post of blogPosts) {
              entries.push(
                `  <url>\n    <loc>${SITE_URL}${post.path}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${post.p}</priority>\n    <lastmod>${post.lm}</lastmod>\n  </url>`
              );
            }
            const xml = [
              '<?xml version="1.0" encoding="UTF-8"?>',
              '<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>',
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
              '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
              '',
              entries.join('\n\n'),
              '',
              '</urlset>',
            ].join('\n');
            res.setHeader('Content-Type', 'application/xml; charset=utf-8');
            res.end(xml);
            return;
          }

          if (url?.endsWith('.xml')) res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          else if (url?.endsWith('.xsl')) res.setHeader('Content-Type', 'text/xsl; charset=utf-8');
          next();
        });
      },
    },
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    devMetaInjectPlugin(),
    ...(process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: isSsrBuild
    ? {
        // Server-only bundle used by scripts/prerender.js to render real
        // HTML markup for each route at build time. Never served directly.
        outDir: path.resolve(import.meta.dirname, 'dist/server'),
        emptyOutDir: true,
        ssr: path.resolve(import.meta.dirname, 'src/entry-server.tsx'),
        rollupOptions: {
          input: path.resolve(import.meta.dirname, 'src/entry-server.tsx'),
        },
      }
    : {
        outDir: path.resolve(import.meta.dirname, 'dist/public'),
        emptyOutDir: true,
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (!id.includes('node_modules')) return;
              if (id.includes('react-dom') || id.includes('/react/') || id.includes('/react/')) return 'vendor-react';
              if (id.includes('i18next') || id.includes('react-i18next')) return 'vendor-i18n';
              if (id.includes('@tanstack')) return 'vendor-query';
              if (id.includes('@radix-ui') || id.includes('lucide-react') || id.includes('class-variance') || id.includes('clsx') || id.includes('tailwind-merge')) return 'vendor-ui';
              if (id.includes('wouter')) return 'vendor-router';
            },
          },
        },
      },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
    headers: {
      // Vite-hashed assets (/assets/*.js, /assets/*.css) are immutable —
      // content hash changes on every rebuild so 1-year cache is safe.
      // We can't pattern-match per-path in Vite server headers, so the
      // middleware below handles /assets/* specifically; this default
      // covers everything else with a short revalidation window.
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
    headers: {
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  },
}));
