import {
  Copy,
  ClipboardPaste,
  Cog,
  Headphones,
  Download,
  MoreHorizontal,
  Link2,
  Music2,
  Share2,
  PlayCircle,
  CheckCircle2,
  FileAudio,
  ChevronDown,
} from "lucide-react";
import { useTranslation } from "react-i18next";

// ── Step visual mockup panels (decorative, aria-hidden) ───────────────────────

function VisualCopyURL() {
  const { t } = useTranslation();
  return (
    <div className="w-full max-w-[300px] mx-auto drop-shadow-2xl" aria-hidden="true">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-100 px-3 py-2 flex items-center gap-2 border-b border-slate-200">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white rounded-md px-2.5 py-1 text-[11px] text-slate-400 truncate ml-1">
            instagram.com/reels/…
          </div>
        </div>
        <div className="bg-slate-950 px-4 pt-3 pb-4">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-full bg-ig-gradient shrink-0" />
            <div className="flex-1">
              <div className="h-2 w-20 bg-white/70 rounded-full mb-1.5" />
              <div className="h-1.5 w-14 bg-white/30 rounded-full" />
            </div>
            <MoreHorizontal className="w-5 h-5 text-white/60" />
          </div>
          <div className="relative bg-slate-800 rounded-xl h-28 flex items-center justify-center overflow-visible">
            <Music2 className="w-10 h-10 text-white/15" />
            <div className="absolute top-2 right-2 bg-white rounded-xl shadow-2xl overflow-hidden w-36 text-[11px]">
              <div className="flex items-center gap-2 px-3 py-2 text-slate-500 border-b border-slate-100">
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>{t("home.hiw.mockup.shareTo")}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2.5 bg-[#833AB4]/8 border-l-[3px] border-[#833AB4]">
                <Link2 className="w-3.5 h-3.5 text-[#833AB4] shrink-0" />
                <span className="font-bold text-[#833AB4]">{t("home.hiw.mockup.copyLink")}</span>
                <CheckCircle2 className="w-3 h-3 text-[#833AB4] ml-auto" />
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 py-2.5 bg-[#833AB4]/6 border-t border-[#833AB4]/10">
          <p className="text-[11px] text-[#833AB4] font-semibold text-center tracking-wide">
            {t("home.hiw.mockup.tapInstruction")}
          </p>
        </div>
      </div>
    </div>
  );
}

function VisualPaste() {
  const { t } = useTranslation();
  return (
    <div className="w-full max-w-[300px] mx-auto drop-shadow-2xl" aria-hidden="true">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-100 px-3 py-2 flex items-center gap-2 border-b border-slate-200">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          </div>
          <div className="flex-1 bg-white rounded-md px-2.5 py-1 text-[11px] text-slate-400 ml-1">
            instaudio.app
          </div>
        </div>
        <div className="p-4 space-y-3">
          <p className="text-xs font-bold text-slate-700">{t("home.hiw.mockup.pasteLabel")}</p>
          <div className="flex items-center gap-2 border-2 border-[#C13584]/40 rounded-xl px-3 py-2.5 bg-[#C13584]/5 ring-2 ring-[#C13584]/10">
            <Link2 className="w-3.5 h-3.5 text-[#C13584] shrink-0" />
            <span className="text-[11px] text-slate-600 truncate">instagram.com/reel/DYe56F…</span>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-2">
              {t("home.hiw.mockup.outputFormat")}
            </p>
            <div className="flex gap-1.5">
              {(["MP3", "M4A", "WAV", "FLAC"] as const).map((f, i) => (
                <span
                  key={f}
                  className={`flex-1 text-center text-[11px] font-bold py-1.5 rounded-lg border ${
                    i === 0
                      ? "bg-[#C13584] text-white border-[#C13584]"
                      : "bg-white text-slate-400 border-slate-200"
                  }`}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="w-full bg-ig-gradient text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-2">
            <Download className="w-3.5 h-3.5" />
            {t("home.hiw.mockup.downloadAudio")}
          </div>
        </div>
      </div>
    </div>
  );
}

function VisualProcess() {
  const { t } = useTranslation();
  const steps = [
    { labelKey: "home.hiw.mockup.urlValidated",      done: true,  active: false },
    { labelKey: "home.hiw.mockup.audioLocated",      done: true,  active: false },
    { labelKey: "home.hiw.mockup.convertingMp3",     done: false, active: true  },
    { labelKey: "home.hiw.mockup.preparingDownload", done: false, active: false },
  ];
  return (
    <div className="w-full max-w-[300px] mx-auto drop-shadow-2xl" aria-hidden="true">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2.5 bg-gradient-to-r from-[#E1306C]/8 to-[#833AB4]/8">
          <div className="w-7 h-7 rounded-lg bg-[#E1306C]/15 flex items-center justify-center">
            <Cog className="w-4 h-4 text-[#E1306C]" />
          </div>
          <span className="text-sm font-bold text-slate-800">{t("home.hiw.mockup.processing")}</span>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <div className="flex justify-between text-[11px] mb-1.5">
              <span className="text-slate-500">{t("home.hiw.mockup.extractingTrack")}</span>
              <span className="font-bold text-[#E1306C]">72%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737]"
                style={{ width: "72%" }}
              />
            </div>
          </div>
          <div className="space-y-2.5">
            {steps.map(({ labelKey, done, active }) => (
              <div key={labelKey} className="flex items-center gap-2.5">
                <div
                  className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center ${
                    done
                      ? "bg-emerald-500"
                      : active
                      ? "border-2 border-[#E1306C] bg-[#E1306C]/10"
                      : "bg-slate-100"
                  }`}
                >
                  {done && <CheckCircle2 className="w-3 h-3 text-white" />}
                  {active && <div className="w-1.5 h-1.5 rounded-full bg-[#E1306C]" />}
                </div>
                <span
                  className={`text-xs ${
                    done
                      ? "text-slate-700 font-medium"
                      : active
                      ? "text-[#E1306C] font-semibold"
                      : "text-slate-300"
                  }`}
                >
                  {t(labelKey)}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slate-400 text-center font-medium">
            {t("home.hiw.mockup.completesIn")}
          </p>
        </div>
      </div>
    </div>
  );
}

function VisualPreview() {
  const { t } = useTranslation();
  const bars = [30, 55, 40, 75, 50, 85, 35, 90, 60, 45, 70, 40, 80, 35, 60];
  return (
    <div className="w-full max-w-[300px] mx-auto drop-shadow-2xl" aria-hidden="true">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-950 p-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-ig-gradient flex items-center justify-center shrink-0 shadow-lg">
              <Music2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white text-sm font-bold leading-tight">{t("home.hiw.mockup.reelAudio")}</p>
              <p className="text-white/40 text-[11px] mt-0.5">3:42 · MP3 · 128 kbps</p>
            </div>
          </div>
          <div className="flex items-end gap-[2.5px] h-10">
            {bars.map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-full ${
                  i < 8
                    ? "bg-gradient-to-t from-[#833AB4] to-[#F77737]"
                    : "bg-white/15"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="space-y-1.5">
            <div className="h-1 bg-white/10 rounded-full relative">
              <div className="absolute left-0 top-0 h-full w-1/2 bg-white/80 rounded-full">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg ring-2 ring-white/30" />
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-white/40">
              <span>1:51</span>
              <span>3:42</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <div className="w-0 h-0 border-t-[5px] border-t-transparent border-r-[7px] border-r-white/50 border-b-[5px] border-b-transparent ml-0.5 rotate-180" />
            </div>
            <div className="w-12 h-12 rounded-full bg-ig-gradient flex items-center justify-center shadow-lg shadow-[#E1306C]/30">
              <PlayCircle className="w-7 h-7 text-white" />
            </div>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
              <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[7px] border-l-white/50 border-b-[5px] border-b-transparent mr-0.5" />
            </div>
          </div>
        </div>
        <div className="px-4 py-2.5 bg-[#F56040]/6 border-t border-[#F56040]/10">
          <p className="text-[11px] text-[#F56040] font-semibold text-center tracking-wide">
            {t("home.hiw.mockup.previewNote")}
          </p>
        </div>
      </div>
    </div>
  );
}

function VisualDownload() {
  const { t } = useTranslation();
  const badges = [
    t("home.hiw.mockup.noWatermark"),
    t("home.hiw.mockup.noSignUp"),
    t("home.hiw.mockup.free"),
  ];
  return (
    <div className="w-full max-w-[300px] mx-auto drop-shadow-2xl" aria-hidden="true">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="bg-emerald-50 px-4 py-3 border-b border-emerald-100 flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          <span className="text-sm font-bold text-emerald-700">{t("home.hiw.mockup.audioReady")}</span>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl p-3">
            <div className="w-11 h-11 rounded-xl bg-[#F77737]/10 flex items-center justify-center shrink-0">
              <FileAudio className="w-6 h-6 text-[#F77737]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">
                reel_audio_extract.mp3
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">4.1 MB · 128 kbps · 3:42</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            {(["MP3", "M4A", "WAV", "FLAC", "OGG", "AAC"] as const).map((f, i) => (
              <span
                key={f}
                className={`flex-1 text-center text-[10px] font-bold py-1 rounded-md ${
                  i === 0
                    ? "bg-[#F77737] text-white"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {f}
              </span>
            ))}
          </div>
          <div className="w-full bg-ig-gradient text-white text-sm font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-md shadow-[#E1306C]/20">
            <Download className="w-4 h-4" />
            {t("home.hiw.mockup.saveToDevice")}
          </div>
          <div className="flex justify-center gap-3">
            {badges.map((badge) => (
              <div key={badge} className="flex items-center gap-1 text-[10px] text-slate-400">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Step icon/color config (static) ──────────────────────────────────────────

const STEP_CONFIG = [
  { icon: Copy,          hex: "#833AB4", number: "01", Visual: VisualCopyURL  },
  { icon: ClipboardPaste,hex: "#C13584", number: "02", Visual: VisualPaste    },
  { icon: Cog,           hex: "#E1306C", number: "03", Visual: VisualProcess  },
  { icon: Headphones,    hex: "#F56040", number: "04", Visual: VisualPreview  },
  { icon: Download,      hex: "#F77737", number: "05", Visual: VisualDownload },
];

// ── Component ─────────────────────────────────────────────────────────────────

export function HowItWorksPreview() {
  const { t } = useTranslation();

  const STEPS = STEP_CONFIG.map((s, i) => ({
    ...s,
    title:       t(`home.hiw.s${i + 1}Title`),
    description: t(`home.hiw.s${i + 1}Desc`),
    tip:         t(`home.hiw.s${i + 1}Tip`),
  }));

  return (
    <section className="py-14 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-[#833AB4]/6 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">

        {/* Section header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-4 py-2 rounded-full shadow-sm mb-5">
            <span className="w-5 h-5 rounded-full bg-ig-gradient flex items-center justify-center text-[9px] text-white font-black leading-none">
              5
            </span>
            {t("home.hiw.badge")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t("home.hiw.h2")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("home.hiw.subtitle")}
          </p>
        </div>

        {/* Alternating step layout */}
        <div className="space-y-6 md:space-y-8">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isEven = idx % 2 === 1;
            return (
              <div key={idx}>
                <div
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-12 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content card */}
                  <div className="flex-1 w-full">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 p-7 md:p-8 relative overflow-hidden group">
                      <span className="absolute -bottom-3 -right-3 text-[88px] font-black text-slate-50/70 leading-none select-none pointer-events-none group-hover:text-slate-100/80 transition-colors duration-300">
                        {step.number}
                      </span>

                      <div className="flex items-center gap-3 mb-5">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                          style={{ background: `${step.hex}18` }}
                        >
                          <Icon className="w-7 h-7" style={{ color: step.hex }} />
                        </div>
                        <span
                          className="text-[11px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
                          style={{ color: step.hex, background: `${step.hex}14` }}
                        >
                          {t("home.hiw.step")} {step.number}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 relative z-10">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed relative z-10 mb-5">
                        {step.description}
                      </p>

                      <div
                        className="flex items-start gap-3 rounded-xl px-4 py-3 relative z-10"
                        style={{
                          background: `${step.hex}0c`,
                          borderLeft: `3px solid ${step.hex}50`,
                        }}
                      >
                        <span className="text-base leading-none mt-px shrink-0">💡</span>
                        <p className="text-sm text-slate-600 leading-relaxed">{step.tip}</p>
                      </div>
                    </div>
                  </div>

                  {/* Centre spine (desktop only) */}
                  <div className="hidden md:flex flex-col items-center shrink-0 gap-1">
                    <div
                      className="w-px h-8 rounded-full"
                      style={{ background: `linear-gradient(to bottom, transparent, ${step.hex}40)` }}
                    />
                    <div
                      className="w-12 h-12 rounded-full border-2 flex items-center justify-center text-sm font-black shadow-sm bg-white"
                      style={{ borderColor: `${step.hex}50`, color: step.hex }}
                    >
                      {step.number}
                    </div>
                    <div
                      className="w-px h-8 rounded-full"
                      style={{ background: `linear-gradient(to bottom, ${step.hex}40, transparent)` }}
                    />
                  </div>

                  {/* Visual mockup */}
                  <div className="flex-1 w-full flex items-center justify-center">
                    <step.Visual />
                  </div>
                </div>

                {/* Arrow connector (mobile) */}
                {idx < STEPS.length - 1 && (
                  <div className="flex justify-center mt-6 md:hidden">
                    <div className="flex flex-col items-center gap-0.5">
                      <ChevronDown className="w-5 h-5 text-slate-300" />
                      <ChevronDown className="w-5 h-5 text-slate-200 -mt-3" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA to FAQ */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">{t("home.hiw.ctaText")}</p>
          <a href="/faq" className="inline-flex items-center gap-2 text-[#E1306C] font-semibold hover:underline">
            {t("home.hiw.ctaLink")}
          </a>
        </div>
      </div>
    </section>
  );
}
