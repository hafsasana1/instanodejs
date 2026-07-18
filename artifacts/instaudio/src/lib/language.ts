export const SUPPORTED_LANGS = ['en', 'es', 'pt', 'fr', 'de', 'it', 'tr', 'ar', 'hi', 'id', 'hu', 'ru'] as const;
export type Lang = typeof SUPPORTED_LANGS[number];

export const RTL_LANGS: Lang[] = ['ar'];

export const LANG_NAMES: Record<Lang, string> = {
  en: 'English',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  tr: 'Türkçe',
  ar: 'العربية',
  hi: 'हिन्दी',
  id: 'Indonesia',
  hu: 'Magyar',
  ru: 'Русский',
};

export function getLangFromPath(pathname: string): Lang {
  const seg = pathname.split('/').filter(Boolean)[0];
  return (SUPPORTED_LANGS as readonly string[]).includes(seg) ? (seg as Lang) : 'en';
}

export function stripLangFromPath(pathname: string, lang: Lang): string {
  if (lang === 'en') return pathname;
  const prefix = `/${lang}`;
  return pathname.startsWith(prefix) ? pathname.slice(prefix.length) || '/' : pathname;
}

export function addLangToPath(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  return `/${lang}${path === '/' ? '' : path}`;
}

export function getBrowserLang(): Lang {
  const langs = navigator.languages ?? [navigator.language];
  for (const l of langs) {
    const code = l.split('-')[0].toLowerCase();
    if ((SUPPORTED_LANGS as readonly string[]).includes(code)) return code as Lang;
  }
  return 'en';
}

export const LS_LANG_KEY = 'gra-lang';
