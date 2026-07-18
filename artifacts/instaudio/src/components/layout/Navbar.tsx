import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Clapperboard, BookMarked, HelpCircle, BookOpen, Sparkles, Download, Menu, X, Globe, ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import logo from "@/assets/brand/logo.png";
import {
  SUPPORTED_LANGS,
  LANG_NAMES,
  addLangToPath,
  stripLangFromPath,
  getLangFromPath,
  LS_LANG_KEY,
  type Lang,
} from "@/lib/language";

export function Navbar() {
  const [location] = useLocation();
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const currentLang = getLangFromPath(window.location.pathname) as Lang;

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const switchLanguage = (lang: Lang) => {
    localStorage.setItem(LS_LANG_KEY, lang);
    setLangOpen(false);
    setMobileOpen(false);
    const currentPath = window.location.pathname;
    const strippedPath = stripLangFromPath(currentPath, currentLang);
    const newPath = addLangToPath(strippedPath, lang);
    window.location.href = newPath;
  };

  const isActiveLink = (href: string) => location === href || location.startsWith(href);

  // englishOnly: true → rendered as plain <a href> to avoid wouter's base-path
  // prefixing these pages with the current locale (e.g. /pt/blog).
  const navItems = [
    {
      href: "/instagram-reels-audio-download",
      label: t("nav.reels"),
      icon: <Clapperboard className="w-4 h-4" />,
      color: "#E1306C",
      active: isActiveLink("/instagram-reels-audio-download"),
      englishOnly: false,
    },
    {
      href: "/instagram-stories-audio-download",
      label: t("nav.stories"),
      icon: <BookMarked className="w-4 h-4" />,
      color: "#833AB4",
      active: isActiveLink("/instagram-stories-audio-download"),
      englishOnly: false,
    },
    {
      href: "/instagram-highlights-download",
      label: t("nav.highlights"),
      icon: <Sparkles className="w-4 h-4" />,
      color: "#F77737",
      active: isActiveLink("/instagram-highlights-download"),
      englishOnly: false,
    },
    {
      href: "/blog/instagram-audio-download-hub",
      label: t("nav.guide"),
      icon: <Download className="w-4 h-4" />,
      color: "#0EA5E9",
      active: location === "/blog/instagram-audio-download-hub",
      englishOnly: true,
    },
    {
      href: "/faq",
      label: t("nav.faq"),
      icon: <HelpCircle className="w-4 h-4" />,
      color: "#10B981",
      active: location === "/faq",
      englishOnly: false,
    },
    {
      href: "/blog",
      label: t("nav.blog"),
      icon: <BookOpen className="w-4 h-4" />,
      color: "#8B5CF6",
      active: location.startsWith("/blog") && location !== "/blog/instagram-audio-download-hub",
      englishOnly: true,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-7xl">
        <a
          href={currentLang === "en" ? "/" : `/${currentLang}/`}
          className="flex items-center gap-3 transition-opacity hover:opacity-80 shrink-0"
        >
          <img
            src={logo}
            alt="GetReelAudio logo"
            width="40"
            height="40"
            className="w-10 h-10 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          />
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-slate-900">GetReelAudio</span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const cls = `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              item.active
                ? "bg-gradient-to-r from-[#833AB4]/10 via-[#E1306C]/10 to-[#F77737]/10 text-[#E1306C] shadow-sm border border-[#E1306C]/20"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
            }`;
            const inner = (
              <>
                <span style={{ color: item.color }} className="transition-colors opacity-100">
                  {item.icon}
                </span>
                <span className={item.active ? "text-slate-900" : ""}>{item.label}</span>
                {item.active && (
                  <span className="ml-1 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                )}
              </>
            );
            return item.englishOnly ? (
              <a key={item.href} href={item.href} className={cls}>{inner}</a>
            ) : (
              <Link key={item.href} href={item.href} className={cls}>{inner}</Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher */}
          <div ref={langRef} className="relative hidden lg:block">
            <button
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100/50 transition-all duration-200"
              aria-label={t("nav.switchLang")}
            >
              <Globe className="w-4 h-4" />
              <span className="uppercase text-xs font-semibold">{currentLang}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? "rotate-180" : ""}`} />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1 max-h-80 overflow-y-auto">
                {SUPPORTED_LANGS.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => switchLanguage(lang)}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between hover:bg-slate-50 transition-colors ${
                      lang === currentLang ? "text-[#E1306C] font-semibold bg-[#E1306C]/5" : "text-slate-700"
                    }`}
                  >
                    <span>{LANG_NAMES[lang]}</span>
                    <span className="text-xs text-slate-400 uppercase">{lang}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 active:bg-slate-200 transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <div className="lg:hidden flex items-center justify-center h-1 bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] opacity-10"></div>

      <div
        id="mobile-nav-menu"
        className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out bg-white border-b border-slate-200/50 ${
          mobileOpen ? "max-h-[calc(100dvh-4rem)] overflow-y-auto" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => {
            const cls = `flex items-center gap-3 px-4 py-3 rounded-lg text-base font-medium transition-colors ${
              item.active
                ? "bg-gradient-to-r from-[#833AB4]/10 via-[#E1306C]/10 to-[#F77737]/10 text-[#E1306C] border border-[#E1306C]/20"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
            }`;
            const inner = (
              <>
                <span style={{ color: item.color }}>{item.icon}</span>
                <span className={item.active ? "text-slate-900" : ""}>{item.label}</span>
                {item.active && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                )}
              </>
            );
            return item.englishOnly ? (
              <a key={item.href} href={item.href} className={cls} onClick={() => setMobileOpen(false)}>{inner}</a>
            ) : (
              <Link key={item.href} href={item.href} className={cls} onClick={() => setMobileOpen(false)}>{inner}</Link>
            );
          })}

          {/* Mobile language switcher */}
          <div className="mt-2 pt-2 border-t border-slate-100">
            <p className="px-4 py-1 text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3 h-3" /> {t("nav.switchLang")}
            </p>
            <div className="grid grid-cols-2 gap-1 mt-1">
              {SUPPORTED_LANGS.map((lang) => (
                <button
                  key={lang}
                  onClick={() => switchLanguage(lang)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
                    lang === currentLang
                      ? "bg-[#E1306C]/10 text-[#E1306C] font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {LANG_NAMES[lang]}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
