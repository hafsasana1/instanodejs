#!/usr/bin/env node

/**
 * Pre-rendering script for Get Reel Audio
 * Server-renders every route to real HTML (via src/entry-server.tsx, built
 * separately as dist/server) and writes it as a static file with per-page
 * meta tags and schemas. This is what search engines, AI crawlers, and
 * social-media unfurlers see when they fetch a page's raw HTML — it must
 * match what's visible in the browser.
 * Run after both builds: vite build && vite build --ssr && node scripts/prerender.js
 */

import fs from 'fs';
import path from 'path';
import { load } from 'cheerio';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { render } = await import(
  path.join(__dirname, '../dist/server/entry-server.js')
);

// Route metadata mapping — defines title, description, og:image, og:type for each page
const routeMetadata = {
  '/': {
    title: 'Instagram Audio Downloader – GetReelAudio',
    description: 'Download Instagram audio from Reels, Stories, Posts & Highlights in MP3/M4A. No login, no app, no watermark — free & fast.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/how-it-works': {
    title: 'How to Download Instagram Audio',
    description: 'Learn how to download Instagram audio from Reels, Stories, and Highlights in a few simple steps.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/faq': {
    title: 'Instagram Audio Downloader FAQ',
    description: 'Answers to common questions about downloading Instagram audio — formats, compatibility, privacy, and troubleshooting.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/about': {
    title: 'About GetReelAudio',
    description: 'Learn about our mission to provide a fast, secure, and free Instagram audio downloading experience.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/contact': {
    title: 'Contact GetReelAudio',
    description: 'Need help? Get in touch for support, feedback, partnerships, or general questions.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/privacy': {
    title: 'Privacy Policy – GetReelAudio',
    description: 'Read our Privacy Policy to understand how we protect your data and ensure a safe user experience.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/terms': {
    title: 'Terms of Service – GetReelAudio',
    description: 'Review the terms and conditions for using this site, including acceptable use and service limitations.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/dmca': {
    title: 'DMCA & Copyright Policy – GetReelAudio',
    description: 'Learn about our DMCA process and how to submit a copyright infringement notice.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/blog': {
    title: 'Instagram Audio Tips & Guides',
    description: 'Guides and tutorials on downloading Instagram audio, Reels, Stories, MP3 conversion, and new Instagram features.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/instagram-reels-audio-download': {
    title: 'Instagram Reels to MP3 – GetReelAudio',
    description: 'Download Instagram Reels audio as MP3 or M4A in high quality. Paste the link and save instantly — no login, no watermark, no app needed.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/instagram-stories-audio-download': {
    title: 'Instagram Story Audio Downloader',
    description: 'Extract and download Instagram Story audio in MP3 or M4A. Free, fast, and works online with no login or software installation.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  '/instagram-highlights-download': {
    title: 'Instagram Highlights Audio Downloader',
    description: 'Download audio from Instagram Highlights in MP3 or M4A. Free online tool, no login, no watermark — works on all devices.',
    ogType: 'website',
    ogImage: 'https://getreelaudio.com/og-card.png',
  },
  // Blog posts
  '/blog/instagram-audio-download-hub': {
    title: 'Instagram Audio Tools – GetReelAudio',
    description: 'Explore all Instagram audio tools in one place — Reels, Stories, Highlights & Posts. Download audio online free in MP3 or M4A.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/how-to-download-reels-audio.jpg',
  },
  '/blog/how-to-download-audio-from-instagram-reels': {
    title: 'How to Download Instagram Reels Audio: Step-by-Step Guide',
    description: 'Step-by-step guide: extract audio from Instagram Reels as MP3 or M4A. Covers methods, quality, troubleshooting, iPhone/Android workflows.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/how-to-download-reels-audio.jpg',
  },
  '/blog/find-song-in-instagram-reel': {
    title: 'How to Find a Song in an Instagram Reel: 5 Methods',
    description: 'Can\'t identify a Reel\'s song? 5 practical methods to find artist & track name using Instagram tools, Shazam, SoundHound & more.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/find-song-in-reel.jpg',
  },
  '/blog/mp3-vs-m4a-instagram-audio': {
    title: 'MP3 vs M4A for Instagram Audio: Which Format is Better?',
    description: 'MP3 vs M4A explained: file size, audio quality, device compatibility — choose the right format for your Instagram downloads.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/mp3-vs-m4a.jpg',
  },
  '/blog/is-it-legal-to-download-instagram-audio': {
    title: 'Is It Legal to Download Instagram Audio? (Copyright Guide)',
    description: 'Copyright 101: Is downloading Instagram audio legal? Fair use, personal use, and commercial licensing explained clearly.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/is-it-legal.jpg',
  },
  '/blog/instagram-reels-vs-stories-vs-posts-audio': {
    title: 'Reels vs Stories vs Posts: How Audio Downloads Differ',
    description: 'Reels vs Stories vs Posts: how audio availability, quality, and download methods differ across Instagram\'s content formats.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/reels-vs-stories-vs-posts.jpg',
  },
  '/blog/creative-ways-to-use-instagram-audio': {
    title: '10 Creative Ways to Use Downloaded Instagram Audio',
    description: '10 ways to repurpose Instagram audio: podcast intros, video editing, content creation, remixes, and more (all rights-conscious).',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/creative-uses.jpg',
  },
  '/blog/download-instagram-audio-iphone': {
    title: 'Download Instagram Audio on iPhone: Use Your Files App',
    description: 'Extract Instagram audio directly to iPhone\'s Files app. No app needed, ready for music apps or editing. MP3 or M4A.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/download-instagram-audio-iphone.webp',
  },
  '/blog/download-instagram-audio-android': {
    title: 'Extract Instagram Audio on Android: Chrome Downloads Folder',
    description: 'Download Instagram audio in Chrome — saves straight to your Downloads folder. No app needed, accessible in seconds.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/download-instagram-audio-android.webp',
  },
  '/blog/why-instagram-audio-sounds-muffled': {
    title: 'Why Instagram Audio Sounds Muffled (And How to Improve It)',
    description: 'Instagram compresses audio to 128 kbps AAC before download. Here\'s why it sounds thin, what EQ can fix, and what\'s lost forever.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/why-instagram-audio-sounds-muffled.webp',
  },
  '/blog/save-trending-sound-instagram-before-it-disappears': {
    title: 'Archive Trending Instagram Audio Before Licensing Expires',
    description: 'Trending Instagram sounds vanish when licenses expire or creators remove them. Here\'s why & how to save before they\'re gone.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/save-trending-sound-instagram.webp',
  },
  '/blog/best-audio-editing-apps-instagram-creators': {
    title: 'Best Free Audio Editing Apps for Instagram Creators',
    description: 'GarageBand, Audacity, CapCut, Resolve: honest comparison of free tools for editing Instagram audio. (Creators\' guide).',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/best-audio-editing-apps.webp',
  },
  '/blog/how-to-use-instagram-audio-in-videos': {
    title: 'How to Use Instagram Audio in Video Editing (CapCut, Resolve)',
    description: 'Import Instagram audio into CapCut, Resolve, Premiere Pro. Guides for syncing, LUFS leveling, and lossless exporting.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/instagram-audio-in-videos.webp',
  },
  '/blog/mp3-vs-wav-vs-flac-audio-format': {
    title: 'MP3 vs WAV vs FLAC: Which Format is Best? (Production Guide)',
    description: 'MP3 vs WAV vs FLAC explained: when to use each format for editing, production, archival, and playback. Production guide.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/mp3-wav-flac-audio-format.webp',
  },
  '/blog/royalty-free-alternatives-trending-reels-audio': {
    title: 'Royalty-Free Music for Instagram: Legal Alternatives to Trending Audio',
    description: 'Trending audio gets your content muted? Use royalty-free libraries instead. Best free/paid sources for Instagram-style music legally.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/royalty-free-music-alternatives.webp',
  },
  '/blog/save-instagram-audio-for-podcast-editing': {
    title: 'How to Use Instagram Audio for Podcast Editing: DAW Guide',
    description: 'Podcast editors: extract Instagram Reels audio for your DAW. Format recommendations, audio prep, levels, and export tips.',
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/podcast-audio-editing.webp',
  },
};

const SITE_URL = 'https://getreelaudio.com';
const DIST_DIR = path.join(__dirname, '../dist/public');
const INDEX_HTML = path.join(DIST_DIR, 'index.html');

// ── Locale support ───────────────────────────────────────────────────────────

const _require = createRequire(import.meta.url);
const SUPPORTED_LANGS = ['en', 'es', 'pt', 'fr', 'de', 'it', 'tr', 'ar', 'hi', 'id', 'hu', 'ru'];
const RTL_LANGS = new Set(['ar']);

// Load all locale translation files once at startup
const LOCALES = Object.fromEntries(
  SUPPORTED_LANGS.map(lang => [lang, _require(`../src/locales/${lang}.json`)])
);

// Maps a base route to the locale JSON section that contains metaTitle/metaDesc.
// Only the 6 pages with translated metadata are included here — all other routes
// serve English meta tags regardless of locale prefix.
const ROUTE_LOCALE_SECTION = {
  '/': 'home',
  '/instagram-reels-audio-download': 'reels',
  '/instagram-stories-audio-download': 'stories',
  '/instagram-highlights-download': 'highlights',
  '/how-it-works': 'howItWorks',
  '/faq': 'faq',
};

/**
 * Return translated title + description for a route+lang, or null if unavailable.
 */
function getTranslatedMeta(lang, baseRoute) {
  if (lang === 'en') return null;
  const sectionKey = ROUTE_LOCALE_SECTION[baseRoute];
  if (!sectionKey) return null;
  const section = LOCALES[lang]?.[sectionKey];
  if (!section?.metaTitle || !section?.metaDesc) return null;
  return { title: section.metaTitle, description: section.metaDesc };
}

/**
 * Build the full set of hreflang <link> elements for a base route.
 * Includes x-default + en, plus every locale that has a translated version.
 */
function getHreflangLinks(baseRoute) {
  const links = [
    { hreflang: 'x-default', href: `${SITE_URL}${baseRoute}` },
    { hreflang: 'en',        href: `${SITE_URL}${baseRoute}` },
  ];
  const sectionKey = ROUTE_LOCALE_SECTION[baseRoute];
  if (sectionKey) {
    for (const lang of SUPPORTED_LANGS) {
      if (lang === 'en') continue;
      const section = LOCALES[lang]?.[sectionKey];
      if (section?.metaTitle) {
        const langPath = `/${lang}${baseRoute === '/' ? '' : baseRoute}`;
        links.push({ hreflang: lang, href: `${SITE_URL}${langPath}` });
      }
    }
  }
  return links;
}

// ── Blog post publish dates (mirrors blog-posts.ts) ─────────────────────────
const BLOG_POST_DATES = {
  'instagram-audio-download-hub':                         '2026-07-09',
  'how-to-download-audio-from-instagram-reels':           '2026-06-02',
  'find-song-in-instagram-reel':                          '2026-06-10',
  'mp3-vs-m4a-instagram-audio':                           '2026-06-17',
  'is-it-legal-to-download-instagram-audio':              '2026-06-24',
  'instagram-reels-vs-stories-vs-posts-audio':            '2026-07-01',
  'creative-ways-to-use-instagram-audio':                 '2026-07-06',
  'download-instagram-audio-iphone':                      '2026-07-08',
  'download-instagram-audio-android':                     '2026-07-08',
  'why-instagram-audio-sounds-muffled':                   '2026-07-08',
  'save-trending-sound-instagram-before-it-disappears':   '2026-07-08',
  'best-audio-editing-apps-instagram-creators':           '2026-07-08',
  'how-to-use-instagram-audio-in-videos':                 '2026-07-08',
  'mp3-vs-wav-vs-flac-audio-format':                      '2026-07-08',
  'royalty-free-alternatives-trending-reels-audio':       '2026-07-08',
  'save-instagram-audio-for-podcast-editing':             '2026-07-08',
};

// ── og:locale map ─────────────────────────────────────────────────────────────
const OG_LOCALE_MAP = {
  en: 'en_US', es: 'es_ES', pt: 'pt_BR', fr: 'fr_FR', de: 'de_DE',
  it: 'it_IT', tr: 'tr_TR', ar: 'ar_SA', hi: 'hi_IN', id: 'id_ID',
  hu: 'hu_HU', ru: 'ru_RU',
};

// ── Core render function ─────────────────────────────────────────────────────

/**
 * Render one route (optionally locale-prefixed) and write its HTML file.
 * @param {string} route     - base route, e.g. '/faq'
 * @param {object} metadata  - English title/description/ogType/ogImage
 * @param {string} lang      - locale code, e.g. 'es' (default 'en')
 */
function prerenderRoute(route, metadata, lang = 'en') {
  try {
    // Locale-prefixed URL path (e.g. '/es/faq' or '/' for English)
    const localePath = lang === 'en' ? route : `/${lang}${route === '/' ? '' : route}`;

    // Read the built index.html
    const html = fs.readFileSync(INDEX_HTML, 'utf-8');
    const $ = load(html);

    // Server-render the actual page markup so crawlers see real content.
    // main.tsx hydrates on top of this for interactive users.
    const appHtml = render(localePath);
    $('#root').html(appHtml);

    // Resolve title and description — prefer translated version when available
    const translated = getTranslatedMeta(lang, route);
    const effectiveTitle       = translated ? translated.title       : metadata.title;
    const effectiveDescription = translated ? translated.description : metadata.description;

    // Some titles already embed the brand; blog posts never get a suffix.
    // Mirrors the same logic in src/components/layout/Layout.tsx and viteMetaPlugin.ts.
    const alreadyBranded = effectiveTitle.toLowerCase().replace(/\s+/g, '').includes('getreelaudio');
    const isBlogPost     = route.startsWith('/blog/') && route !== '/blog/instagram-audio-download-hub';
    const fullTitle      = (isBlogPost || alreadyBranded) ? effectiveTitle : `${effectiveTitle} | GetReelAudio`;

    // ── <html lang> and dir ──────────────────────────────────────────────
    $('html').attr('lang', lang);
    if (RTL_LANGS.has(lang)) {
      $('html').attr('dir', 'rtl');
    } else {
      $('html').removeAttr('dir');
    }

    // ── Title and meta description ───────────────────────────────────────
    $('title').text(fullTitle);
    $('meta[name="description"]').attr('content', effectiveDescription);

    // ── Open Graph ───────────────────────────────────────────────────────
    const canonicalUrl = `${SITE_URL}${localePath}`;
    $('meta[property="og:title"]').attr('content', fullTitle);
    $('meta[property="og:description"]').attr('content', effectiveDescription);
    $('meta[property="og:type"]').attr('content', metadata.ogType);
    $('meta[property="og:url"]').attr('content', canonicalUrl);
    $('meta[property="og:image"]').attr('content', metadata.ogImage);
    $('meta[property="og:image:width"]').attr('content', '1200');
    $('meta[property="og:image:height"]').attr('content', '630');

    // ── Twitter card ─────────────────────────────────────────────────────
    $('meta[name="twitter:title"]').attr('content', fullTitle);
    $('meta[name="twitter:description"]').attr('content', effectiveDescription);
    $('meta[name="twitter:card"]').attr('content', 'summary_large_image');
    $('meta[name="twitter:image"]').attr('content', metadata.ogImage);

    // ── Canonical ────────────────────────────────────────────────────────
    $('link[rel="canonical"]').attr('href', canonicalUrl);

    // ── hreflang alternate links ─────────────────────────────────────────
    // Remove any existing alternates, then inject the full set for this route.
    $('link[rel="alternate"][hreflang]').remove();
    getHreflangLinks(route).forEach(({ hreflang, href }) => {
      $('head').append(`<link rel="alternate" hreflang="${hreflang}" href="${href}" />`);
    });

    // ── og:locale ────────────────────────────────────────────────────────
    $('meta[property="og:locale"]').remove();
    $('meta[property="og:type"]').after(
      `<meta property="og:locale" content="${OG_LOCALE_MAP[lang] ?? 'en_US'}" />`
    );

    // ── JSON-LD structured data (injected into <head> for crawlers) ──────
    // Only inject for English routes — localised pages use same schema language.
    if (lang === 'en') {
      if (route.startsWith('/blog/')) {
        // Article + BreadcrumbList for every blog post
        const slug = route.replace('/blog/', '');
        const datePublished = BLOG_POST_DATES[slug] ?? '2026-07-01';
        $('head').append(`<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: metadata.title,
          description: metadata.description,
          datePublished,
          dateModified: datePublished,
          image: metadata.ogImage,
          url: `${SITE_URL}${route}`,
          author: {
            '@type': 'Organization',
            name: 'GetReelAudio',
            url: SITE_URL,
          },
          publisher: {
            '@type': 'Organization',
            name: 'GetReelAudio',
            url: SITE_URL,
            logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo-192.png` },
          },
          mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}${route}` },
        })}</script>`);
        $('head').append(`<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
            { '@type': 'ListItem', position: 3, name: metadata.title, item: `${SITE_URL}${route}` },
          ],
        })}</script>`);
      } else if (route === '/faq') {
        // FAQPage schema — built from English locale so text matches the page
        const faqSection = LOCALES.en.faq;
        const FAQ_CAT_COUNTS = { cat1: 6, cat2: 5, cat3: 5, cat4: 4 };
        const mainEntity = [];
        for (const [catKey, count] of Object.entries(FAQ_CAT_COUNTS)) {
          for (let i = 1; i <= count; i++) {
            const q = faqSection[`${catKey}q${i}Q`];
            const a = faqSection[`${catKey}q${i}A`];
            if (q && a) {
              mainEntity.push({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
              });
            }
          }
        }
        $('head').append(`<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity,
        })}</script>`);
      } else if (route === '/how-it-works') {
        // HowTo schema
        $('head').append(`<script type="application/ld+json">${JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: 'How to Download Audio from Instagram Reels, Posts, and Stories',
          description: 'Extract and download MP3 audio from any public Instagram Reel, Post, or Story in 3 steps — no app or account required.',
          url: `${SITE_URL}/how-it-works`,
          totalTime: 'PT1M',
          tool: [{ '@type': 'HowToTool', name: 'GetReelAudio', url: SITE_URL }],
          step: [
            {
              '@type': 'HowToStep', position: 1,
              name: 'Find & Copy the Instagram Link',
              text: 'Open the Instagram app or website and find the Reel, Post, or Story containing the audio you want. Tap the Share icon and select Copy Link from the menu.',
            },
            {
              '@type': 'HowToStep', position: 2,
              name: 'Paste the Link into GetReelAudio',
              text: 'Go to GetReelAudio, paste the copied Instagram link into the input field at the top of the page, choose your preferred audio format (MP3, M4A, or WAV), and click the Download button.',
            },
            {
              '@type': 'HowToStep', position: 3,
              name: 'Download and Save the Audio File',
              text: 'Once extraction is complete, click the Download button on the result card. The audio file saves to your device — the Downloads folder on Android, the Files app on iPhone, or your default download location on desktop.',
            },
          ],
        })}</script>`);
      }
    }

    // ── Write output file ────────────────────────────────────────────────
    const filePath = path.join(
      DIST_DIR,
      localePath === '/' ? 'index.html' : `${localePath}/index.html`
    );
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, $.html());
    console.log(`✓ Pre-rendered: ${localePath}`);
  } catch (error) {
    console.error(`✗ Failed to prerender ${lang}:${route}:`, error.message);
    throw error;
  }
}

// ── Sitemap generation ───────────────────────────────────────────────────────

/**
 * Generate sitemap.xml and write it to dist/public/sitemap.xml.
 * Reuses SUPPORTED_LANGS and ROUTE_LOCALE_SECTION so the language list
 * never has to be maintained in two separate places.
 */
function generateSitemap() {
  const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

  // Priority/changefreq config for every translatable page.
  // Keys must match the keys of ROUTE_LOCALE_SECTION exactly.
  const TRANSLATABLE_PAGE_CONFIG = {
    '/':                                 { enPriority: '1.0', langPriority: '0.9', changefreq: 'weekly'  },
    '/instagram-reels-audio-download':   { enPriority: '0.9', langPriority: '0.8', changefreq: 'monthly' },
    '/instagram-stories-audio-download': { enPriority: '0.9', langPriority: '0.8', changefreq: 'monthly' },
    '/instagram-highlights-download':    { enPriority: '0.8', langPriority: '0.7', changefreq: 'monthly' },
    '/how-it-works':                     { enPriority: '0.8', langPriority: '0.7', changefreq: 'monthly' },
    '/faq':                              { enPriority: '0.8', langPriority: '0.7', changefreq: 'monthly' },
  };

  // Build the full hreflang block for a translatable base route.
  // Every variant entry (English and localised) gets the same complete block.
  function hreflangBlock(basePath) {
    const enUrl = `${SITE_URL}${basePath}`;
    const lines = [
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`,
    ];
    for (const lang of SUPPORTED_LANGS) {
      if (lang === 'en') continue;
      const langPath = `/${lang}${basePath === '/' ? '' : basePath}`;
      lines.push(`    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${langPath}"/>`);
    }
    return lines.join('\n');
  }

  const entries = [];

  // 1. Translatable pages — one <url> per language variant, each with the
  //    full hreflang block so sitemap and on-page hreflang never diverge.
  for (const [basePath, config] of Object.entries(TRANSLATABLE_PAGE_CONFIG)) {
    for (const lang of SUPPORTED_LANGS) {
      const localePath = lang === 'en' ? basePath : `/${lang}${basePath === '/' ? '' : basePath}`;
      const priority   = lang === 'en' ? config.enPriority : config.langPriority;
      entries.push(
        `  <url>\n    <loc>${SITE_URL}${localePath}</loc>\n    <changefreq>${config.changefreq}</changefreq>\n    <priority>${priority}</priority>\n    <lastmod>${today}</lastmod>\n${hreflangBlock(basePath)}\n  </url>`
      );
    }
  }

  // 2. English-only non-translatable pages — no hreflang
  const englishOnlyPages = [
    { path: '/blog',    priority: '0.9', changefreq: 'weekly' },
    { path: '/about',   priority: '0.5', changefreq: 'yearly' },
    { path: '/contact', priority: '0.4', changefreq: 'yearly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms',   priority: '0.3', changefreq: 'yearly' },
    { path: '/dmca',    priority: '0.3', changefreq: 'yearly' },
  ];
  for (const page of englishOnlyPages) {
    entries.push(
      `  <url>\n    <loc>${SITE_URL}${page.path}</loc>\n    <changefreq>${page.changefreq}</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`
    );
  }

  // 3. Blog posts — derived from routeMetadata so new posts auto-appear.
  //    English only; no hreflang variants (blog is not translated).
  const BLOG_PRIORITY = {
    '/blog/instagram-audio-download-hub':                   '0.9',
    '/blog/download-instagram-audio-iphone':                '0.8',
    '/blog/download-instagram-audio-android':               '0.8',
    '/blog/how-to-download-audio-from-instagram-reels':     '0.8',
  };
  const BLOG_LASTMOD = {
    '/blog/instagram-audio-download-hub':                   '2026-07-09',
    '/blog/download-instagram-audio-iphone':                '2026-07-08',
    '/blog/download-instagram-audio-android':               '2026-07-08',
    '/blog/how-to-download-audio-from-instagram-reels':     '2026-06-02',
    '/blog/why-instagram-audio-sounds-muffled':             '2026-07-08',
    '/blog/save-trending-sound-instagram-before-it-disappears': '2026-07-08',
    '/blog/best-audio-editing-apps-instagram-creators':     '2026-07-08',
    '/blog/how-to-use-instagram-audio-in-videos':           '2026-07-08',
    '/blog/save-instagram-audio-for-podcast-editing':       '2026-07-08',
    '/blog/royalty-free-alternatives-trending-reels-audio': '2026-07-08',
    '/blog/mp3-vs-wav-vs-flac-audio-format':                '2026-07-08',
    '/blog/mp3-vs-m4a-instagram-audio':                     '2026-06-17',
    '/blog/find-song-in-instagram-reel':                    '2026-06-10',
    '/blog/is-it-legal-to-download-instagram-audio':        '2026-06-24',
    '/blog/instagram-reels-vs-stories-vs-posts-audio':      '2026-07-01',
    '/blog/creative-ways-to-use-instagram-audio':           '2026-07-06',
  };

  const blogRoutes = Object.keys(routeMetadata).filter(r => r.startsWith('/blog/'));
  for (const r of blogRoutes) {
    const priority = BLOG_PRIORITY[r] ?? '0.7';
    const lastmod  = BLOG_LASTMOD[r]  ?? today;
    entries.push(
      `  <url>\n    <loc>${SITE_URL}${r}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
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

  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, xml);

  const translatableCount = Object.keys(TRANSLATABLE_PAGE_CONFIG).length * SUPPORTED_LANGS.length;
  const total = translatableCount + englishOnlyPages.length + blogRoutes.length;
  console.log(`\n🗺️  Sitemap generated → ${sitemapPath}`);
  console.log(`   Translatable entries : ${translatableCount} (${Object.keys(TRANSLATABLE_PAGE_CONFIG).length} pages × ${SUPPORTED_LANGS.length} languages)`);
  console.log(`   English-only entries : ${englishOnlyPages.length + blogRoutes.length}`);
  console.log(`   Total <url> entries  : ${total}\n`);
}

// ── Main ─────────────────────────────────────────────────────────────────────

function main() {
  console.log('\n🔄 Starting pre-rendering...\n');

  if (!fs.existsSync(INDEX_HTML)) {
    console.error('✗ Error: dist/public/index.html not found. Run "npm run build" first.');
    process.exit(1);
  }

  console.log(`📦 Source: ${INDEX_HTML}`);
  console.log(`📁 Output directory: ${DIST_DIR}\n`);

  const errors = [];
  let successCount = 0;

  // ── English routes (all pages) ───────────────────────────────────────
  for (const [route, metadata] of Object.entries(routeMetadata)) {
    try {
      prerenderRoute(route, metadata, 'en');
      successCount++;
    } catch {
      errors.push(`en:${route}`);
    }
  }

  // ── Locale routes (only pages that have translated metadata) ─────────
  const localizedRoutes = Object.entries(routeMetadata).filter(([r]) => ROUTE_LOCALE_SECTION[r]);
  const nonEnLangs = SUPPORTED_LANGS.filter(l => l !== 'en');

  for (const lang of nonEnLangs) {
    for (const [route, metadata] of localizedRoutes) {
      try {
        prerenderRoute(route, metadata, lang);
        successCount++;
      } catch {
        errors.push(`${lang}:${route}`);
      }
    }
  }

  const total = Object.keys(routeMetadata).length + localizedRoutes.length * nonEnLangs.length;
  if (errors.length > 0) {
    console.warn(`\n⚠️  ${errors.length} route(s) failed: ${errors.join(', ')}`);
  }
  console.log(`\n✅ Pre-rendering complete! Generated ${successCount}/${total} routes.\n`);

  generateSitemap();
}

main();
