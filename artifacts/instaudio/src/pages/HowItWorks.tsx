import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Copy, Wand2, Download, CheckCircle2, Music, Clapperboard, MonitorSmartphone } from "lucide-react";

const SITE_URL = "https://getreelaudio.com";

export default function HowItWorks() {
  const { t } = useTranslation();

  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "How to Download Audio from Instagram Reels, Posts, and Stories",
      "description": "Extract and download MP3 audio from any public Instagram Reel, Post, or Story in 3 steps — no app or account required.",
      "url": `${SITE_URL}/how-it-works`,
      "totalTime": "PT1M",
      "tool": [{ "@type": "HowToTool", "name": "Get Reel Audio", "url": SITE_URL }],
      "step": [
        { "@type": "HowToStep", "position": 1, "name": "Find & Copy the Instagram Link", "text": "Open the Instagram app or website and find the Reel, Post, or Story containing the audio you want. Tap the Share icon (the paper airplane) and select Copy Link from the menu." },
        { "@type": "HowToStep", "position": 2, "name": "Paste the Link into Get Reel Audio", "text": "Go to Get Reel Audio, paste the copied Instagram link into the input field at the top of the page, choose your preferred audio format (MP3, M4A, or WAV), and click the Download button." },
        { "@type": "HowToStep", "position": 3, "name": "Download and Save the Audio File", "text": "Once extraction is complete, click the Download button on the result card. The audio file saves to your device — the Downloads folder on Android, the Files app on iPhone, or your browser's default download location on desktop." },
      ],
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "howto-schema";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.getElementById("howto-schema")?.remove(); };
  }, []);

  const supportedTypes = [
    { icon: <Clapperboard className="w-8 h-8 text-[#E1306C]" />, title: t("howItWorks.type1Title"), description: t("howItWorks.type1Body") },
    { icon: <Music className="w-8 h-8 text-[#833AB4]" />, title: t("howItWorks.type2Title"), description: t("howItWorks.type2Body") },
    { icon: <MonitorSmartphone className="w-8 h-8 text-[#F77737]" />, title: t("howItWorks.type3Title"), description: t("howItWorks.type3Body") },
  ];

  return (
    <Layout
      title={t("howItWorks.metaTitle")}
      description={t("howItWorks.metaDesc")}
      canonicalPath="/how-it-works"
    >
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl py-20 text-center">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-6 text-sm font-semibold text-[#E1306C]">
            {t("howItWorks.stepBadge")}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
            {t("howItWorks.h1")}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            {t("howItWorks.subtitle")}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-20">
        {/* Step 1 */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
          <div className="flex-1 order-2 md:order-1 relative">
            <div className="aspect-[4/3] rounded-2xl bg-slate-100 border border-slate-200 shadow-inner flex items-center justify-center relative overflow-hidden">
              <div className="w-[60%] h-[120%] bg-white rounded-[2rem] border-4 border-slate-800 shadow-2xl relative">
                <div className="absolute top-0 w-full h-12 flex justify-center pt-2">
                  <div className="w-1/3 h-4 bg-slate-800 rounded-b-xl"></div>
                </div>
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 animate-pulse">
                  <Copy className="w-5 h-5 text-slate-600" />
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2">
            <div className="w-16 h-16 rounded-2xl bg-[#833AB4]/10 text-[#833AB4] flex items-center justify-center mb-6 text-2xl font-black">1</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t("howItWorks.step1H2")}</h2>
            <p className="text-lg text-slate-600 mb-6">{t("howItWorks.step1Body")}</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700" dangerouslySetInnerHTML={{ __html: t("howItWorks.step1Check1") }} />
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700" dangerouslySetInnerHTML={{ __html: t("howItWorks.step1Check2") }} />
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700">{t("howItWorks.step1Check3")}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
          <div className="flex-1">
            <div className="w-16 h-16 rounded-2xl bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center mb-6 text-2xl font-black">2</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t("howItWorks.step2H2")}</h2>
            <p className="text-lg text-slate-600 mb-6">{t("howItWorks.step2Body")}</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700">{t("howItWorks.step2Check1")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700" dangerouslySetInnerHTML={{ __html: t("howItWorks.step2Check2") }} />
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700">{t("howItWorks.step2Check3")}</span>
              </li>
            </ul>
          </div>
          <div className="flex-1 relative">
            <div className="aspect-[4/3] rounded-2xl bg-slate-100 border border-slate-200 shadow-inner flex items-center justify-center p-8">
              <div className="w-full bg-white rounded-xl shadow-lg border border-slate-200 p-4">
                <div className="h-12 bg-slate-50 rounded-lg border border-slate-200 mb-4 flex items-center px-4">
                  <div className="w-3/4 h-2 bg-slate-200 rounded-full"></div>
                </div>
                <div className="h-12 bg-ig-gradient rounded-lg flex items-center justify-center">
                  <Wand2 className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
          <div className="flex-1 order-2 md:order-1 relative">
            <div className="aspect-[4/3] rounded-2xl bg-slate-100 border border-slate-200 shadow-inner flex items-center justify-center p-8">
              <div className="w-full bg-white rounded-xl shadow-lg border border-slate-200 p-4 flex gap-4">
                <div className="w-20 h-20 rounded-lg bg-slate-100 flex-shrink-0"></div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div className="w-full h-3 bg-slate-200 rounded-full"></div>
                  <div className="w-1/2 h-3 bg-slate-200 rounded-full"></div>
                  <div className="h-8 bg-slate-900 rounded flex items-center justify-center mt-2">
                    <Download className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex-1 order-1 md:order-2">
            <div className="w-16 h-16 rounded-2xl bg-[#F77737]/10 text-[#F77737] flex items-center justify-center mb-6 text-2xl font-black">3</div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t("howItWorks.step3H2")}</h2>
            <p className="text-lg text-slate-600 mb-6">{t("howItWorks.step3Body")}</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700" dangerouslySetInnerHTML={{ __html: t("howItWorks.step3Check1") }} />
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700">{t("howItWorks.step3Check2")}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                <span className="text-slate-700">{t("howItWorks.step3Check3")}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 py-24 text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("howItWorks.whatTitle")}</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">{t("howItWorks.whatSubtitle")}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportedTypes.map((type, idx) => (
              <div key={idx} className="bg-slate-800 rounded-2xl p-8 border border-slate-700 text-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center mx-auto mb-6 shadow-inner">
                  {type.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{type.title}</h3>
                <p className="text-slate-400">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{t("howItWorks.ctaTitle")}</h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">{t("howItWorks.ctaBody")}</p>
        <Button asChild size="lg" className="h-14 px-10 bg-ig-gradient hover:opacity-90 text-white rounded-xl text-lg font-bold shadow-lg">
          <Link href="/">{t("howItWorks.ctaButton")}</Link>
        </Button>
      </div>
    </Layout>
  );
}
