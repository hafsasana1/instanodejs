import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { DownloadTool } from "@/components/home/DownloadTool";
import { CheckCircle2, BookMarked, Infinity, Music2, Layers } from "lucide-react";
import { PageBreadcrumb } from "@/components/shared/PageBreadcrumb";
import { RelatedPosts } from "@/components/shared/RelatedPosts";
import { Button } from "@/components/ui/button";

const SITE_URL = "https://getreelaudio.com";

export default function InstagramHighlightsDownload() {
  const { t } = useTranslation();

  const faqs = [
    { q: t("highlights.faq1Q"), a: t("highlights.faq1A") },
    { q: t("highlights.faq2Q"), a: t("highlights.faq2A") },
    { q: t("highlights.faq3Q"), a: t("highlights.faq3A") },
    { q: t("highlights.faq4Q"), a: t("highlights.faq4A") },
  ];

  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Instagram Highlights Audio Downloader",
      "url": `${SITE_URL}/instagram-highlights-download`,
      "description": "Extract and download audio from Instagram Highlights. Highlights are saved Stories that never expire — take your time and save the MP3. Free, no app needed.",
      "applicationCategory": "MultimediaApplication",
      "operatingSystem": "Any",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
      "publisher": { "@type": "Organization", "name": "Get Reel Audio", "url": SITE_URL },
    };
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a },
      })),
    };
    const s1 = document.createElement("script");
    s1.type = "application/ld+json"; s1.id = "highlights-app-schema";
    s1.textContent = JSON.stringify(schema);
    document.head.appendChild(s1);
    const s2 = document.createElement("script");
    s2.type = "application/ld+json"; s2.id = "highlights-faq-schema";
    s2.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(s2);
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Tools", "item": `${SITE_URL}/` },
        { "@type": "ListItem", "position": 3, "name": "Instagram Highlights Audio Downloader", "item": `${SITE_URL}/instagram-highlights-download` },
      ],
    };
    const s3 = document.createElement("script");
    s3.type = "application/ld+json"; s3.id = "highlights-breadcrumb-schema";
    s3.textContent = JSON.stringify(breadcrumbSchema);
    document.head.appendChild(s3);
    return () => {
      document.getElementById("highlights-app-schema")?.remove();
      document.getElementById("highlights-faq-schema")?.remove();
      document.getElementById("highlights-breadcrumb-schema")?.remove();
    };
  }, [t]);

  return (
    <Layout
      title={t("highlights.metaTitle")}
      description={t("highlights.metaDesc")}
      canonicalPath="/instagram-highlights-download"
    >
      {/* Hero */}
      <section className="relative pt-8 pb-6 md:pt-12 md:pb-8 overflow-hidden flex flex-col items-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[70%] rounded-full bg-[#F77737]/10 blur-[100px]" />
          <div className="absolute top-[10%] -right-[10%] w-[60%] h-[60%] rounded-full bg-[#833AB4]/10 blur-[120px]" />
        </div>
        <div className="container px-4 relative z-10 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border shadow-sm mb-4">
            <BookMarked className="w-3.5 h-3.5 text-[#F77737]" />
            <span className="text-xs font-medium text-slate-600">{t("highlights.badge")}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-3 text-balance">
            {t("highlights.h1")}{" "}
            <span className="text-ig-gradient">{t("highlights.h1Gradient")}</span>
          </h1>
          <p className="text-base md:text-lg text-slate-600 mb-5 max-w-2xl mx-auto">
            {t("highlights.subtitle")}
          </p>
          <DownloadTool />
          <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1.5">
            {(["trust1", "trust2", "trust3", "trust4", "trust5"] as const).map((key) => (
              <span key={key} className="flex items-center gap-1.5 text-xs text-slate-500">
                <span className="flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-100 text-emerald-600 text-[9px] font-bold shrink-0">✓</span>
                {t(`highlights.${key}`)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights vs Stories */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5 text-center">{t("highlights.diffTitle")}</h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-8 text-center max-w-2xl mx-auto">{t("highlights.diffBody")}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Infinity className="w-6 h-6 text-emerald-600" />
                <h3 className="font-bold text-emerald-900">{t("highlights.highlightsLabel")}</h3>
              </div>
              <ul className="space-y-2 text-sm text-emerald-800">
                {(["highlightsBullet1", "highlightsBullet2", "highlightsBullet3", "highlightsBullet4"] as const).map((key) => (
                  <li key={key} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    {t(`highlights.${key}`)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <BookMarked className="w-6 h-6 text-amber-600" />
                <h3 className="font-bold text-amber-900">{t("highlights.storiesLabel")}</h3>
              </div>
              <ul className="space-y-2 text-sm text-amber-800">
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />{t("highlights.storiesBullet1")}</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />{t("highlights.storiesBullet2")}</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />{t("highlights.storiesBullet3")}</li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  {t("highlights.storiesBullet4")}{" "}
                  <Link href="/instagram-stories-audio-download" className="underline ml-1">{t("stories.h1")}</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">{t("highlights.whyTitle")}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Layers, titleKey: "use1Title", bodyKey: "use1Body" },
              { icon: Music2, titleKey: "use2Title", bodyKey: "use2Body" },
              { icon: BookMarked, titleKey: "use3Title", bodyKey: "use3Body" },
              { icon: Infinity, titleKey: "use4Title", bodyKey: "use4Body" },
            ].map(({ icon: Icon, titleKey, bodyKey }) => (
              <div key={titleKey} className="bg-slate-50 rounded-2xl border border-slate-100 p-6">
                <div className="w-11 h-11 rounded-xl bg-[#F77737]/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#F77737]" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{t(`highlights.${titleKey}`)}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{t(`highlights.${bodyKey}`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-10 text-center">{t("highlights.howTitle")}</h2>
          <div className="space-y-6">
            {([
              { n: 1, titleKey: "step1Title", bodyKey: "step1Body" },
              { n: 2, titleKey: "step2Title", bodyKey: "step2Body" },
              { n: 3, titleKey: "step3Title", bodyKey: "step3Body" },
            ] as const).map(({ n, titleKey, bodyKey }) => (
              <div key={n} className="flex items-start gap-5 p-6 bg-white rounded-2xl border border-slate-100">
                <div className="w-10 h-10 rounded-xl bg-ig-gradient flex items-center justify-center text-white font-black text-lg shrink-0">{n}</div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{t(`highlights.${titleKey}`)}</h3>
                  <p className="text-slate-600 text-sm">{t(`highlights.${bodyKey}`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">{t("highlights.faqTitle")}</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl border border-slate-100 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F77737] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900 mb-2">{faq.q}</p>
                    <p className="text-slate-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-xl font-bold text-slate-900 mb-4">{t("common.otherDownloaders")}</h2>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <Link href="/instagram-reels-audio-download" className="px-4 py-2 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:border-[#E1306C] hover:text-[#E1306C] transition-colors">{t("highlights.reelsLink")}</Link>
            <Link href="/instagram-stories-audio-download" className="px-4 py-2 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:border-[#E1306C] hover:text-[#E1306C] transition-colors">{t("highlights.storiesLink")}</Link>
            <Link href="/faq" className="px-4 py-2 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:border-[#E1306C] hover:text-[#E1306C] transition-colors">{t("highlights.faqLink")}</Link>
          </div>
          <Button asChild size="lg" className="h-12 px-8 bg-ig-gradient hover:opacity-90 text-white rounded-xl font-bold">
            <Link href="/">{t("highlights.tryMain")}</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
