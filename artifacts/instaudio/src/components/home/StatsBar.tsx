import {
  Film,
  BookImage,
  ImageIcon,
  Video,
  LayoutGrid,
  Music2,
  Music,
  Mic2,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const SUPPORTED_ICONS = [
  { icon: Film,       key: "reels"      },
  { icon: BookImage,  key: "stories"    },
  { icon: ImageIcon,  key: "posts"      },
  { icon: Video,      key: "videos"     },
  { icon: LayoutGrid, key: "carousel"   },
  { icon: Music2,     key: "audio"      },
  { icon: Music,      key: "music"      },
  { icon: Mic2,       key: "voiceovers" },
];

export function StatsBar() {
  const { t } = useTranslation();

  const supported = SUPPORTED_ICONS.map(({ icon, key }) => ({
    icon,
    label: t(`home.statsBar.${key}`),
  }));

  return (
    <section className="border-y border-slate-100 bg-slate-50/50 py-10 relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
          {t("home.statsBar.supports")}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          {supported.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-white rounded-xl border border-slate-100 shadow-sm px-4 py-3"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#833AB4]/10 to-[#E1306C]/10 shrink-0">
                <Icon className="w-4 h-4 text-[#E1306C]" />
              </span>
              <span className="text-sm font-medium text-slate-700 leading-tight">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
