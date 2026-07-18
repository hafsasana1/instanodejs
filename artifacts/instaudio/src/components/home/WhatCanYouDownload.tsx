import {
  Film,
  BookImage,
  Video,
  ImageIcon,
  Music2,
  Mic2,
  Radio,
  Waves,
  TrendingUp,
  AudioLines,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const ITEM_ICONS = [
  { icon: Film,       key: "i1", gradient: "from-[#833AB4] to-[#C13584]" },
  { icon: BookImage,  key: "i2", gradient: "from-[#C13584] to-[#E1306C]" },
  { icon: Video,      key: "i3", gradient: "from-[#E1306C] to-[#F56040]" },
  { icon: ImageIcon,  key: "i4", gradient: "from-[#F56040] to-[#F77737]" },
  { icon: Music2,     key: "i5", gradient: "from-[#F77737] to-[#FCAF45]" },
  { icon: Mic2,       key: "i6", gradient: "from-[#833AB4] to-[#E1306C]" },
  { icon: Radio,      key: "i7", gradient: "from-[#C13584] to-[#F56040]" },
  { icon: Waves,      key: "i8", gradient: "from-[#E1306C] to-[#F77737]" },
  { icon: TrendingUp, key: "i9", gradient: "from-[#F56040] to-[#FCAF45]" },
  { icon: AudioLines, key: "i10", gradient: "from-[#833AB4] to-[#F77737]" },
];

export function WhatCanYouDownload() {
  const { t } = useTranslation();

  const items = ITEM_ICONS.map(({ icon, key, gradient }) => ({
    icon,
    gradient,
    title: t(`home.whatCanDownload.${key}Title`),
    desc:  t(`home.whatCanDownload.${key}Desc`),
  }));

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Subtle background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -right-[5%] w-[40%] h-[50%] rounded-full bg-[#833AB4]/5 blur-[80px]" />
        <div className="absolute -bottom-[10%] -left-[5%] w-[40%] h-[50%] rounded-full bg-[#F77737]/5 blur-[80px]" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#E1306C] uppercase tracking-widest mb-3">
            {t("home.whatCanDownload.eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t("home.whatCanDownload.h2")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("home.whatCanDownload.subtitle")}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {items.map(({ icon: Icon, title, desc, gradient }) => (
            <div
              key={title}
              className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 p-5 flex flex-col gap-3"
            >
              {/* Icon */}
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              {/* Title */}
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{title}</h3>
              {/* Description */}
              <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
