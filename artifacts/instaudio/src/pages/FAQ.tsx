import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircleQuestion } from "lucide-react";

export default function FAQ() {
  const { t } = useTranslation();

  const faqCategories = [
    {
      title: t("faq.cat1Title"),
      questions: [
        { q: t("faq.cat1q1Q"), a: t("faq.cat1q1A") },
        { q: t("faq.cat1q2Q"), a: t("faq.cat1q2A") },
        { q: t("faq.cat1q3Q"), a: t("faq.cat1q3A") },
        { q: t("faq.cat1q4Q"), a: t("faq.cat1q4A") },
        { q: t("faq.cat1q5Q"), a: t("faq.cat1q5A") },
        { q: t("faq.cat1q6Q"), a: t("faq.cat1q6A") },
      ],
    },
    {
      title: t("faq.cat2Title"),
      questions: [
        { q: t("faq.cat2q1Q"), a: t("faq.cat2q1A") },
        { q: t("faq.cat2q2Q"), a: t("faq.cat2q2A") },
        { q: t("faq.cat2q3Q"), a: t("faq.cat2q3A") },
        { q: t("faq.cat2q4Q"), a: t("faq.cat2q4A") },
        { q: t("faq.cat2q5Q"), a: t("faq.cat2q5A") },
      ],
    },
    {
      title: t("faq.cat3Title"),
      questions: [
        { q: t("faq.cat3q1Q"), a: t("faq.cat3q1A") },
        { q: t("faq.cat3q2Q"), a: t("faq.cat3q2A") },
        { q: t("faq.cat3q3Q"), a: t("faq.cat3q3A") },
        { q: t("faq.cat3q4Q"), a: t("faq.cat3q4A") },
        { q: t("faq.cat3q5Q"), a: t("faq.cat3q5A") },
      ],
    },
    {
      title: t("faq.cat4Title"),
      questions: [
        { q: t("faq.cat4q1Q"), a: t("faq.cat4q1A") },
        { q: t("faq.cat4q2Q"), a: t("faq.cat4q2A") },
        { q: t("faq.cat4q3Q"), a: t("faq.cat4q3A") },
        { q: t("faq.cat4q4Q"), a: t("faq.cat4q4A") },
      ],
    },
  ];

  const allFaqs = faqCategories.flatMap((c) => c.questions);

  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": allFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": { "@type": "Answer", "text": faq.a },
      })),
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "faqpage-schema";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.getElementById("faqpage-schema")?.remove(); };
  }, [t]);

  return (
    <Layout
      title={t("faq.metaTitle")}
      description={t("faq.metaDesc")}
      canonicalPath="/faq"
    >
      <div className="bg-slate-900 text-white pt-20 pb-28 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-[20%] left-[20%] w-[30%] h-[50%] rounded-full bg-[#E1306C] blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
            <MessageCircleQuestion className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            {t("faq.h1")}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            {t("faq.subtitle")}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl -mt-12 relative z-20 pb-24">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-12">
          {faqCategories.map((category, catIdx) => (
            <div key={catIdx} className={catIdx !== 0 ? "mt-12" : ""}>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-2 h-6 bg-ig-gradient rounded-full"></div>
                {category.title}
              </h2>

              <Accordion type="multiple" className="w-full" defaultValue={catIdx === 0 ? ["item-0"] : []}>
                {category.questions.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border-slate-100 last:border-0">
                    <AccordionTrigger className="text-left text-lg font-semibold text-slate-800 hover:text-[#E1306C] hover:no-underline py-5 group">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6 pr-8">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center">
          <p className="text-slate-700 font-semibold mb-2">{t("faq.stillQuestion")}</p>
          <p className="text-slate-500 text-sm mb-6">
            {t("faq.stillBody").split(t("faq.guides"))[0]}
            <Link href="/blog" className="text-[#E1306C] hover:underline">{t("faq.guides")}</Link>
            {" "}{t("faq.stillBody").split(t("faq.guides"))[1]?.split(t("faq.contact"))[0]}
            <Link href="/contact" className="text-[#E1306C] hover:underline">{t("faq.contact")}</Link>
            {" "}{t("faq.stillBody").split(t("faq.contact"))[1]}
          </p>
          <Button asChild size="lg" className="h-12 px-8 bg-slate-900 hover:bg-slate-800 text-white rounded-xl">
            <Link href="/">{t("faq.tryDownloader")}</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
}
