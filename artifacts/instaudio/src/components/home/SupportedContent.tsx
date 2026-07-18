import {
  Film,
  BookImage,
  Video,
  ImageIcon,
  LayoutGrid,
  Bookmark,
  Mic2,
  Music2,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const CARD_CONFIG = [
  { icon: Film,       hex: "#833AB4", gradient: "from-[#833AB4] to-[#C13584]", key: "c1" },
  { icon: BookImage,  hex: "#C13584", gradient: "from-[#C13584] to-[#E1306C]", key: "c2" },
  { icon: Video,      hex: "#E1306C", gradient: "from-[#E1306C] to-[#F56040]", key: "c3" },
  { icon: ImageIcon,  hex: "#F56040", gradient: "from-[#F56040] to-[#F77737]", key: "c4" },
  { icon: LayoutGrid, hex: "#F77737", gradient: "from-[#F77737] to-[#FCAF45]", key: "c5" },
  { icon: Bookmark,   hex: "#833AB4", gradient: "from-[#833AB4] to-[#E1306C]", key: "c6" },
  { icon: Mic2,       hex: "#E1306C", gradient: "from-[#E1306C] to-[#F77737]", key: "c7" },
  { icon: Music2,     hex: "#833AB4", gradient: "from-[#833AB4] to-[#F77737]", key: "c8" },
];

export function SupportedContent() {
  const { t } = useTranslation();

  const CARDS = CARD_CONFIG.map(({ icon, hex, gradient, key }) => ({
    icon,
    hex,
    gradient,
    title: t(`home.content.${key}Title`),
    body:  t(`home.content.${key}Body`),
  }));

  return (
    <section className="py-14 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-[#833AB4]/4 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-[#F77737]/4 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-[#E1306C] uppercase tracking-widest mb-3">
            {t("home.content.eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t("home.content.h2")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("home.content.subtitle")}
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CARDS.map(({ icon: Icon, hex, gradient, title, body }) => (
            <article
              key={title}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col relative"
            >
              <div className={`h-[3px] bg-gradient-to-r ${gradient} shrink-0`} />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(circle at 20% 20%, ${hex}06, transparent 60%)` }}
              />
              <div className="px-6 pt-6 pb-4 flex items-center gap-4 relative z-10">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-base font-bold text-slate-900 leading-tight">{title}</h3>
              </div>
              <div className="mx-6 border-t border-slate-100 relative z-10" />
              <div className="p-6 pt-4 flex-1 relative z-10">
                {body.split("\n\n").map((para, i) => (
                  <p
                    key={i}
                    className={`text-sm text-slate-600 leading-relaxed ${i > 0 ? "mt-3" : ""}`}
                  >
                    {para.trim()}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
