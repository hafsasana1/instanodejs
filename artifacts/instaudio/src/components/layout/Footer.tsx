import { Link } from "wouter";
import { Mail } from "lucide-react";
import logo from "@/assets/brand/logo.png";
import { useTranslation } from "react-i18next";

// Paths that must always point to their English URL regardless of current locale.
// These pages have no translated variants — using a plain <a> bypasses wouter's
// base-path prefixing so the URL is never rewritten to /pt/contact etc.
const ENGLISH_ONLY = (href: string) =>
  href.startsWith('/blog') || ['/about', '/contact', '/privacy', '/terms', '/dmca'].includes(href);

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const navColumns = [
    {
      heading: t("footer.col1"),
      links: [
        { href: "/instagram-reels-audio-download",   label: t("footer.reelsDown")      },
        { href: "/instagram-stories-audio-download", label: t("footer.storiesDown")    },
        { href: "/instagram-highlights-download",    label: t("footer.highlightsDown") },
        { href: "/how-it-works",                     label: t("footer.howItWorks")      },
        { href: "/faq",                              label: t("footer.faqSupport")      },
        { href: "/blog",                             label: t("footer.blog")            },
      ],
    },
    {
      heading: t("footer.col2"),
      links: [
        { href: "/blog/how-to-download-audio-from-instagram-reels",      label: t("footer.guideReels")    },
        { href: "/blog/download-instagram-audio-iphone",                 label: t("footer.guideIphone")   },
        { href: "/blog/download-instagram-audio-android",                label: t("footer.guideAndroid")  },
        { href: "/blog/save-trending-sound-instagram-before-it-disappears", label: t("footer.guideTrending") },
        { href: "/blog/is-it-legal-to-download-instagram-audio",         label: t("footer.guideLegal")    },
      ],
    },
    {
      heading: t("footer.col3"),
      links: [
        { href: "/blog/mp3-vs-wav-vs-flac-audio-format",                  label: t("footer.guideFormats")  },
        { href: "/blog/why-instagram-audio-sounds-muffled",               label: t("footer.guideMuffled")  },
        { href: "/blog/best-audio-editing-apps-instagram-creators",       label: t("footer.guideEditing")  },
        { href: "/blog/save-instagram-audio-for-podcast-editing",         label: t("footer.guidePodcast")  },
        { href: "/blog/royalty-free-alternatives-trending-reels-audio",   label: t("footer.guideRoyalty")  },
      ],
    },
    {
      heading: t("footer.col4"),
      links: [
        { href: "/privacy", label: t("footer.privacy") },
        { href: "/terms",   label: t("footer.terms")   },
        { href: "/dmca",    label: t("footer.dmca")    },
        { href: "/about",   label: t("footer.about")   },
        { href: "/contact", label: t("footer.contact") },
      ],
    },
  ];

  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="container mx-auto px-4 max-w-6xl pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-6 gap-y-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 w-fit">
              <img src={logo} alt="GetReelAudio logo" width="28" height="28" className="w-7 h-7 rounded-lg shrink-0" />
              <span className="font-bold text-lg tracking-tight text-white">GetReelAudio</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm mb-6 text-slate-400">
              {t("footer.desc")}
            </p>
            <address className="not-italic">
              <a
                href="mailto:support@getreelaudio.com"
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors font-medium"
              >
                <Mail className="w-4 h-4" />
                support@getreelaudio.com
              </a>
            </address>
          </div>

          {/* Navigation columns */}
          <nav aria-label="Footer" className="col-span-2 md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-6">
            {navColumns.map((column) => (
              <div key={column.heading}>
                <h3 className="font-semibold text-white mb-4 text-sm tracking-wide">
                  {column.heading}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {ENGLISH_ONLY(link.href) ? (
                        <a
                          href={link.href}
                          className="text-sm text-slate-400 hover:text-white transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-slate-400 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 bg-slate-950">
        <div className="container mx-auto px-4 max-w-6xl py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 order-2 md:order-1">
            {t("footer.copyright", { year })}
          </p>
          <p className="text-xs text-slate-500 text-center order-1 md:order-2">
            {t("footer.disclaimer")}
          </p>
        </div>
      </div>
    </footer>
  );
}
