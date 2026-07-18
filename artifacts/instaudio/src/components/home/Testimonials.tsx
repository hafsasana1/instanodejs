import { Star, Quote } from "lucide-react";
import { useTranslation } from "react-i18next";

const TESTIMONIAL_CONFIG = [
  { authorKey: "t1Author", avatar: "SJ", color: "#833AB4", quoteKey: "t1Quote", roleKey: "t1Role" },
  { authorKey: "t2Author", avatar: "MT", color: "#E1306C", quoteKey: "t2Quote", roleKey: "t2Role" },
  { authorKey: "t3Author", avatar: "ER", color: "#F77737", quoteKey: "t3Quote", roleKey: "t3Role" },
];

export function Testimonials() {
  const { t } = useTranslation();

  const TESTIMONIALS = TESTIMONIAL_CONFIG.map(({ authorKey, avatar, color, quoteKey, roleKey }) => ({
    author: t(`home.testimonials.${authorKey}`),
    avatar,
    color,
    quote: t(`home.testimonials.${quoteKey}`),
    role:  t(`home.testimonials.${roleKey}`),
  }));

  return (
    <section className="py-14 bg-slate-900 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-1/3 -left-[10%] w-[60%] h-[60%] rounded-full bg-[#833AB4]/20 blur-[120px]" />
        <div className="absolute -bottom-1/3 -right-[10%] w-[60%] h-[60%] rounded-full bg-[#E1306C]/20 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] rounded-full bg-[#F77737]/10 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-[#F77737] uppercase tracking-widest mb-3">
            {t("home.testimonials.eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t("home.testimonials.h2")}
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            {t("home.testimonials.subtitle")}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/60 rounded-2xl p-8 flex flex-col hover:border-slate-600 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(circle at 30% 20%, ${item.color}12, transparent 60%)` }}
              />

              {/* Decorative quote mark */}
              <div
                className="absolute -top-3 -right-2 text-[80px] font-serif leading-none select-none pointer-events-none opacity-[0.07] group-hover:opacity-[0.12] transition-opacity duration-300"
                style={{ color: item.color }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5 relative z-10">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative z-10 flex-1 mb-7">
                <Quote className="w-5 h-5 mb-3 opacity-40" style={{ color: item.color }} />
                <p className="text-slate-200 text-base leading-relaxed font-medium">
                  "{item.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="relative z-10 flex items-center gap-4 pt-5 border-t border-slate-700/60">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}, ${item.color}99)`,
                    boxShadow: `0 0 16px ${item.color}30`,
                  }}
                >
                  {item.avatar}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{item.author}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.role}</p>
                </div>
                {/* Verified badge */}
                <div className="ml-auto">
                  <div
                    className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full"
                    style={{ background: `${item.color}20`, color: item.color }}
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {t("home.testimonials.verified")}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
