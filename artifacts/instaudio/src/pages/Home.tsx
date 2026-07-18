import { useTranslation } from "react-i18next";
import { Layout } from "@/components/layout/Layout";
import { DownloadTool } from "@/components/home/DownloadTool";
import { HowItWorksPreview } from "@/components/home/HowItWorksPreview";
import { Features } from "@/components/home/Features";
import { SupportedContent } from "@/components/home/SupportedContent";
import { CommonUses } from "@/components/home/CommonUses";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQPreview } from "@/components/home/FAQPreview";
import { AboutSection } from "@/components/home/AboutSection";

export default function Home() {
  const { t } = useTranslation();

  return (
    <Layout
      title={t("home.metaTitle")}
      description={t("home.metaDesc")}
      canonicalPath="/"
    >
      <section className="relative pt-8 pb-6 md:pt-12 md:pb-8 overflow-hidden flex flex-col items-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex justify-center">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[70%] rounded-full bg-[#833AB4]/10 blur-[100px]" />
          <div className="absolute top-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-[#E1306C]/10 blur-[120px]" />
          <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-[#F77737]/10 blur-[100px]" />
        </div>

        <div className="container px-4 relative z-10 max-w-4xl text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-3 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100 text-balance">
            {t("home.h1")}{" "}
            <span className="text-ig-gradient">
              {t("home.h1Gradient")}
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-600 mb-5 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
            {t("home.subtitle")}
          </p>

          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <DownloadTool />
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            {(["badge1", "badge2", "badge3", "badge4", "badge5"] as const).map((key) => (
              <span key={key} className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-100 text-emerald-600 text-[9px] font-bold shrink-0">✓</span>
                {t(`home.${key}`)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <HowItWorksPreview />
      <Features />
      <SupportedContent />
      <CommonUses />
      <Testimonials />
      <FAQPreview />
      <AboutSection />

      <section className="py-12 bg-gradient-to-r from-slate-50 to-white border-t border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-bold text-slate-900 mb-2">{t("home.deviceGuides")}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/blog/download-instagram-audio-iphone" className="text-[#E1306C] hover:underline">{t("home.iphone")}</a></li>
                <li><a href="/blog/download-instagram-audio-android" className="text-[#E1306C] hover:underline">{t("home.android")}</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">{t("home.formatHelp")}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/blog/mp3-vs-m4a-instagram-audio" className="text-[#E1306C] hover:underline">{t("home.mp3VsM4a")}</a></li>
                <li><a href="/blog/is-it-legal-to-download-instagram-audio" className="text-[#E1306C] hover:underline">{t("home.legal")}</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-2">{t("home.haveQuestions")}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/faq" className="text-[#E1306C] hover:underline">{t("home.checkFaq")}</a></li>
                <li><a href="/blog" className="text-[#E1306C] hover:underline">{t("home.browseGuides")}</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
