import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SUPPORTED_LANGS, getLangFromPath, type Lang } from "@/lib/language";

interface LayoutProps {
  children: ReactNode;
  title: string;
  description: string;
  appendBrandSuffix?: boolean;
  canonicalPath?: string;
}

const SITE_URL = "https://getreelaudio.com";

const TRANSLATED_PATHS = [
  "/",
  "/how-it-works",
  "/faq",
  "/instagram-reels-audio-download",
  "/instagram-stories-audio-download",
  "/instagram-highlights-download",
];

export function Layout({ children, title, description, appendBrandSuffix = true, canonicalPath }: LayoutProps) {
  const [location] = useLocation();

  useEffect(() => {
    const SITE_NAME = 'GetReelAudio';
    const alreadyBranded = title.toLowerCase().replace(/\s+/g, '').includes('getreelaudio');
    const fullTitle = (!appendBrandSuffix || alreadyBranded) ? title : `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // Determine canonical path (strip lang prefix)
    const currentWindowPath = window.location.pathname;
    const currentLang = getLangFromPath(currentWindowPath) as Lang;
    const basePath = canonicalPath ?? location;
    const canonicalUrl = `${SITE_URL}${basePath}`;
    const langCanonicalUrl = currentLang === 'en'
      ? canonicalUrl
      : `${SITE_URL}/${currentLang}${basePath === '/' ? '' : basePath}`;

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', langCanonicalUrl);

    // Hreflang tags — only for translated pages
    const isTranslatedPage = TRANSLATED_PATHS.includes(basePath);
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

    if (isTranslatedPage) {
      // x-default pointing to English canonical (same URL as canonical)
      const xDefault = document.createElement('link');
      xDefault.setAttribute('rel', 'alternate');
      xDefault.setAttribute('hreflang', 'x-default');
      xDefault.setAttribute('href', canonicalUrl);
      document.head.appendChild(xDefault);

      // Each supported language
      SUPPORTED_LANGS.forEach((lang) => {
        const href = lang === 'en'
          ? canonicalUrl
          : `${SITE_URL}/${lang}${basePath === '/' ? '' : basePath}`;
        const link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', lang);
        link.setAttribute('href', href);
        document.head.appendChild(link);
      });
    }

    // og:url / og:title / twitter:title / og:description / twitter:description
    const setOrCreate = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        const [attrName, attrVal] = selector.includes('[property=')
          ? ['property', selector.match(/\[property="(.+?)"\]/)?.[1] ?? '']
          : ['name', selector.match(/\[name="(.+?)"\]/)?.[1] ?? ''];
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    const alreadyBranded2 = title.toLowerCase().replace(/\s+/g, '').includes('getreelaudio');
    const fullTitle2 = (!appendBrandSuffix || alreadyBranded2) ? title : `${title} | ${SITE_NAME}`;

    setOrCreate('meta[property="og:url"]', 'content', langCanonicalUrl);
    setOrCreate('meta[property="og:title"]', 'content', fullTitle2);
    setOrCreate('meta[name="twitter:title"]', 'content', fullTitle2);
    setOrCreate('meta[property="og:description"]', 'content', description);
    setOrCreate('meta[name="twitter:description"]', 'content', description);

    // Set lang on <html>
    const lang = getLangFromPath(window.location.pathname);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    window.scrollTo(0, 0);
  }, [title, description, location]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
