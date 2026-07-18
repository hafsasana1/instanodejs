import {
  Infinity,
  Zap,
  ShieldCheck,
  Smartphone,
  Monitor,
  FileAudio,
  Globe,
  Lock,
  LogIn,
  Gift,
  Download,
  Star,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const FEATURE_CONFIG = [
  { icon: Infinity,   color: "#833AB4", bg: "from-[#833AB4]/15 to-[#833AB4]/5", key: "f1"  },
  { icon: Zap,        color: "#F59E0B", bg: "from-amber-400/15 to-amber-400/5",  key: "f2"  },
  { icon: Star,       color: "#EAB308", bg: "from-yellow-400/15 to-yellow-400/5",key: "f3"  },
  { icon: FileAudio,  color: "#3B82F6", bg: "from-blue-500/15 to-blue-500/5",    key: "f4"  },
  { icon: Download,   color: "#10B981", bg: "from-emerald-500/15 to-emerald-500/5", key: "f5"},
  { icon: Globe,      color: "#0EA5E9", bg: "from-sky-500/15 to-sky-500/5",      key: "f6"  },
  { icon: Smartphone, color: "#EC4899", bg: "from-pink-500/15 to-pink-500/5",    key: "f7"  },
  { icon: Monitor,    color: "#6366F1", bg: "from-indigo-500/15 to-indigo-500/5",key: "f8"  },
  { icon: ShieldCheck,color: "#14B8A6", bg: "from-teal-500/15 to-teal-500/5",   key: "f9"  },
  { icon: Lock,       color: "#64748B", bg: "from-slate-500/15 to-slate-500/5",  key: "f10" },
  { icon: LogIn,      color: "#E1306C", bg: "from-[#E1306C]/15 to-[#E1306C]/5", key: "f11" },
  { icon: Gift,       color: "#F77737", bg: "from-[#F77737]/15 to-[#F77737]/5", key: "f12" },
];

export function Features() {
  const { t } = useTranslation();

  const FEATURES = FEATURE_CONFIG.map(({ icon, color, bg, key }) => ({
    icon,
    color,
    bg,
    title:       t(`home.features.${key}Title`),
    description: t(`home.features.${key}Desc`),
  }));

  return (
    <section className="py-14 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#F77737]/4 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-[#833AB4]/4 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold text-[#E1306C] uppercase tracking-widest mb-3">
            {t("home.features.eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t("home.features.h2a")}{" "}
            <span className="text-ig-gradient">{t("home.features.h2b")}</span>
          </h2>
          <p className="text-lg text-slate-600">
            {t("home.features.subtitle")}
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, color, bg, title, description }) => (
            <div
              key={title}
              className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-7 overflow-hidden cursor-default"
            >
              <div
                className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${color}, ${color}40)` }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(circle at 30% 30%, ${color}06, transparent 65%)` }}
              />
              <div
                className={`relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-br ${bg} flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300`}
              >
                <Icon className="w-7 h-7" style={{ color }} aria-label={title} />
              </div>
              <h3 className="relative z-10 text-lg font-bold text-slate-900 mb-2">{title}</h3>
              <p className="relative z-10 text-slate-500 leading-relaxed text-sm">{description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">{t("home.features.ctaText")}</p>
          <a href="/blog" className="inline-flex items-center gap-2 text-[#E1306C] font-semibold hover:underline">
            {t("home.features.ctaLink")}
          </a>
        </div>
      </div>
    </section>
  );
}
