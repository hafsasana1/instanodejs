import { Video, Scissors, Mic, GraduationCap, BarChart2, Megaphone, Music } from "lucide-react";
import { useTranslation } from "react-i18next";

const USE_CONFIG = [
  { icon: Video,       hex: "#833AB4", gradient: "from-[#833AB4] to-[#C13584]", key: "u1" },
  { icon: Scissors,    hex: "#C13584", gradient: "from-[#C13584] to-[#E1306C]", key: "u2" },
  { icon: Mic,         hex: "#E1306C", gradient: "from-[#E1306C] to-[#F56040]", key: "u3" },
  { icon: GraduationCap, hex: "#F56040", gradient: "from-[#F56040] to-[#F77737]", key: "u4" },
  { icon: BarChart2,   hex: "#F77737", gradient: "from-[#F77737] to-[#FCAF45]", key: "u5" },
  { icon: Megaphone,   hex: "#833AB4", gradient: "from-[#833AB4] to-[#E1306C]", key: "u6" },
  { icon: Music,       hex: "#C13584", gradient: "from-[#C13584] to-[#F77737]", key: "u7" },
];

export function CommonUses() {
  const { t } = useTranslation();

  const USES = USE_CONFIG.map(({ icon, hex, gradient, key }) => ({
    icon,
    hex,
    gradient,
    title:    t(`home.uses.${key}Title`),
    subtitle: t(`home.uses.${key}Sub`),
    body:     t(`home.uses.${key}Body`),
  }));

  return (
    <section className="py-14 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#833AB4]/4 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-gradient-to-bl from-[#F77737]/4 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-[#E1306C] uppercase tracking-widest mb-3">
            {t("home.uses.eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t("home.uses.h2")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("home.uses.subtitle")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {USES.map(({ icon: Icon, hex, gradient, title, subtitle, body }) => (
            <article
              key={title}
              className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col relative"
            >
              <div className={`h-[3px] bg-gradient-to-r ${gradient} shrink-0`} />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(circle at 20% 20%, ${hex}06, transparent 60%)` }}
              />
              <div className="px-6 pt-6 pb-4 relative z-10">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 leading-tight">{title}</h3>
                    <p className="text-xs mt-0.5 font-medium" style={{ color: hex }}>
                      {subtitle}
                    </p>
                  </div>
                </div>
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
