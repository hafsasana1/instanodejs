/**
 * Vite dev-server plugin: injects per-route meta tags into the HTML before it's
 * served, so `view-source` reflects the correct title/description/OG tags for
 * every page — not just the homepage defaults baked into index.html.
 *
 * Production builds are handled by scripts/prerender.js (same data, same effect).
 * This plugin only runs in `serve` mode (vite dev).
 */

import type { Plugin } from 'vite';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

interface RouteMeta {
  title: string;
  description: string;
  ogType: string;
  ogImage: string;
}

const SITE_URL = 'https://getreelaudio.com';

// ── Locale support ───────────────────────────────────────────────────────────

const SUPPORTED_LANGS = ['en', 'es', 'pt', 'fr', 'de', 'it', 'tr', 'ar', 'hi', 'id', 'hu', 'ru'] as const;
type Lang = typeof SUPPORTED_LANGS[number];
const RTL_LANGS = new Set<Lang>(['ar']);

// Maps base route → locale JSON section containing metaTitle/metaDesc
const ROUTE_LOCALE_SECTION: Record<string, string> = {
  '/': 'home',
  '/instagram-reels-audio-download': 'reels',
  '/instagram-stories-audio-download': 'stories',
  '/instagram-highlights-download': 'highlights',
  '/how-it-works': 'howItWorks',
  '/faq': 'faq',
};

// Load locale files once at plugin startup (Node.js context, not browser)
const _pluginDir = dirname(fileURLToPath(import.meta.url));
type LocaleSection = { metaTitle?: string; metaDesc?: string; [k: string]: unknown };
type LocaleFile = Record<string, LocaleSection | unknown>;
const LOCALES: Record<Lang, LocaleFile> = Object.fromEntries(
  SUPPORTED_LANGS.map(lang => [
    lang,
    JSON.parse(readFileSync(resolve(_pluginDir, `src/locales/${lang}.json`), 'utf-8')),
  ])
) as Record<Lang, LocaleFile>;

function getLangFromPath(pathname: string): Lang {
  const seg = pathname.split('/').filter(Boolean)[0] ?? '';
  return (SUPPORTED_LANGS as readonly string[]).includes(seg) ? (seg as Lang) : 'en';
}

function stripLangFromPath(pathname: string, lang: Lang): string {
  if (lang === 'en') return pathname;
  const prefix = `/${lang}`;
  return pathname.startsWith(prefix) ? pathname.slice(prefix.length) || '/' : pathname;
}

/** Return translated title+description for lang+basePath, or null if unavailable. */
function getTranslatedMeta(lang: Lang, basePath: string): { title: string; description: string } | null {
  if (lang === 'en') return null;
  const sectionKey = ROUTE_LOCALE_SECTION[basePath];
  if (!sectionKey) return null;
  const section = LOCALES[lang]?.[sectionKey] as LocaleSection | undefined;
  if (!section?.metaTitle || !section?.metaDesc) return null;
  return { title: section.metaTitle, description: section.metaDesc };
}

// ── Route meta map ───────────────────────────────────────────────────────────

const ROUTE_META: Record<string, RouteMeta> = {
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
    description: "Learn about our mission to provide a fast, secure, and free Instagram audio downloading experience.",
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
    description: "Learn about our DMCA process and how to submit a copyright infringement notice.",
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
    description: "Can't identify a Reel's song? 5 practical methods to find artist & track name using Instagram tools, Shazam, SoundHound & more.",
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
    description: "Reels vs Stories vs Posts: how audio availability, quality, and download methods differ across Instagram's content formats.",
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
    title: "Download Instagram Audio on iPhone: Use Your Files App",
    description: "Extract Instagram audio directly to iPhone's Files app. No app needed, ready for music apps or editing. MP3 or M4A.",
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
    description: "Instagram compresses audio to 128 kbps AAC before download. Here's why it sounds thin, what EQ can fix, and what's lost forever.",
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/why-instagram-audio-sounds-muffled.webp',
  },
  '/blog/save-trending-sound-instagram-before-it-disappears': {
    title: 'Archive Trending Instagram Audio Before Licensing Expires',
    description: "Trending Instagram sounds vanish when licenses expire or creators remove them. Here's why & how to save before they're gone.",
    ogType: 'article',
    ogImage: 'https://getreelaudio.com/save-trending-sound-instagram.webp',
  },
  '/blog/best-audio-editing-apps-instagram-creators': {
    title: 'Best Free Audio Editing Apps for Instagram Creators',
    description: "GarageBand, Audacity, CapCut, Resolve: honest comparison of free tools for editing Instagram audio. (Creators' guide).",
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

function getMetaForPath(basePath: string): RouteMeta {
  // Strip trailing slash (except root)
  const normalized = basePath !== '/' ? basePath.replace(/\/$/, '') : basePath;
  return ROUTE_META[normalized] ?? ROUTE_META['/'];
}

function escapeAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Replace a meta tag's content attribute in the HTML string */
function replaceMeta(html: string, selector: string, value: string): string {
  // Handles both name= and property= attributes, attribute order may vary
  const escaped = escapeAttr(value);
  return html.replace(
    new RegExp(`(<meta\\s[^>]*${selector}[^>]*content=")[^"]*(")`),
    `$1${escaped}$2`,
  ).replace(
    new RegExp(`(<meta\\s[^>]*content="[^"]*"[^>]*${selector}[^>]*>)`),
    (match) => match.replace(/content="[^"]*"/, `content="${escaped}"`),
  );
}

export function devMetaInjectPlugin(): Plugin {
  return {
    name: 'dev-meta-inject',
    apply: 'serve', // dev server only; production handled by scripts/prerender.js
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const rawUrl = ctx.originalUrl ?? '/';
        const pathname = rawUrl.split('?')[0].split('#')[0];

        // Detect locale prefix (e.g. /es/faq → lang='es', basePath='/faq')
        const lang = getLangFromPath(pathname);
        const basePath = stripLangFromPath(pathname, lang);

        const meta = getMetaForPath(basePath);
        const translated = getTranslatedMeta(lang, basePath);

        const effectiveTitle       = translated?.title       ?? meta.title;
        const effectiveDescription = translated?.description ?? meta.description;

        const canonicalUrl = `${SITE_URL}${pathname === '/' ? '' : pathname}`;

        // Some route titles already include the brand name inline (e.g. "... – GetReelAudio")
        // rather than needing the "| GetReelAudio" suffix — don't double up in that case.
        // Individual blog post pages (everything under /blog/ except the pillar hub page)
        // never get a brand suffix — their titles are pure, keyword-focused titles.
        // Mirrors the same logic in src/components/layout/Layout.tsx and scripts/prerender.js.
        const alreadyBranded = effectiveTitle.toLowerCase().replace(/\s+/g, '').includes('getreelaudio');
        const isBlogPost     = basePath.startsWith('/blog/') && basePath !== '/blog/instagram-audio-download-hub';
        const fullTitle      = (isBlogPost || alreadyBranded) ? effectiveTitle : `${effectiveTitle} | GetReelAudio`;

        // ── <html lang> and dir ──────────────────────────────────────────
        html = html.replace(/<html([^>]*)>/, (_match, attrs: string) => {
          const withLang = /\blang=/.test(attrs)
            ? attrs.replace(/\blang="[^"]*"/, `lang="${lang}"`)
            : `${attrs} lang="${lang}"`;
          const dir = RTL_LANGS.has(lang) ? 'rtl' : 'ltr';
          const withDir = /\bdir=/.test(withLang)
            ? withLang.replace(/\bdir="[^"]*"/, `dir="${dir}"`)
            : `${withLang} dir="${dir}"`;
          return `<html${withDir}>`;
        });

        // ── <title> ──────────────────────────────────────────────────────
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(fullTitle)}</title>`);

        // ── meta description ─────────────────────────────────────────────
        html = replaceMeta(html, 'name="description"', effectiveDescription);

        // ── og: tags ─────────────────────────────────────────────────────
        html = replaceMeta(html, 'property="og:title"',       fullTitle);
        html = replaceMeta(html, 'property="og:description"', effectiveDescription);
        html = replaceMeta(html, 'property="og:type"',        meta.ogType);
        html = replaceMeta(html, 'property="og:url"',         canonicalUrl);
        html = replaceMeta(html, 'property="og:image"',       meta.ogImage);

        // ── twitter: tags ────────────────────────────────────────────────
        html = replaceMeta(html, 'name="twitter:title"',       fullTitle);
        html = replaceMeta(html, 'name="twitter:description"', effectiveDescription);
        html = replaceMeta(html, 'name="twitter:image"',       meta.ogImage);

        // ── canonical link ───────────────────────────────────────────────
        html = html.replace(
          /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
          `$1${canonicalUrl}$2`,
        );

        // ── og:locale ────────────────────────────────────────────────────
        const OG_LOCALE_MAP: Record<Lang, string> = {
          en: 'en_US', es: 'es_ES', pt: 'pt_BR', fr: 'fr_FR', de: 'de_DE',
          it: 'it_IT', tr: 'tr_TR', ar: 'ar_SA', hi: 'hi_IN', id: 'id_ID',
          hu: 'hu_HU', ru: 'ru_RU',
        };
        // Remove any existing og:locale first, then inject the correct one
        html = html.replace(/<meta\s+property="og:locale"[^>]*>\n?/g, '');
        html = html.replace(
          /(<meta\s+[^>]*property="og:type"[^>]*>)/,
          `$1\n    <meta property="og:locale" content="${OG_LOCALE_MAP[lang]}" />`,
        );

        return html;
      },
    },
  };
}
