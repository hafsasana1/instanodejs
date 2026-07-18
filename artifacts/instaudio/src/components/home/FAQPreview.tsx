import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MessageCircleQuestion } from "lucide-react";
import { useTranslation } from "react-i18next";

const FAQ_KEYS = ["q1","q2","q3","q4","q5","q6","q7","q8","q9","q10"] as const;

export function FAQPreview() {
  const { t } = useTranslation();

  const FAQS = FAQ_KEYS.map((k) => ({
    question: t(`home.faqPreview.${k}`),
    answer:   t(`home.faqPreview.a${k.slice(1)}`),
  }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section className="py-14 bg-white relative overflow-hidden">
      {/* FAQ structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-[#833AB4]/4 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-xs font-semibold text-[#E1306C] uppercase tracking-widest mb-3">
            {t("home.faqPreview.eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t("home.faqPreview.h2")}
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            {t("home.faqPreview.subtitle")}
          </p>
        </div>

        {/* FAQ accordion card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-slate-100 group"
              >
                <AccordionTrigger className="px-8 py-5 text-left hover:no-underline hover:bg-slate-50/70 transition-colors duration-150 group-data-[state=open]:bg-[#833AB4]/3">
                  <div className="flex items-center gap-4 flex-1 min-w-0 pr-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-[#833AB4]/10 group-data-[state=open]:bg-[#833AB4]/15 group-data-[state=open]:text-[#833AB4] flex items-center justify-center text-xs font-black text-slate-400 transition-colors duration-200">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-semibold text-slate-900 group-hover:text-slate-800 group-data-[state=open]:text-[#833AB4] transition-colors duration-200 text-left">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-8 pb-6">
                  <div className="ml-12 text-slate-600 text-base leading-relaxed border-l-2 border-[#833AB4]/20 pl-5">
                    {faq.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA */}
          <div className="px-8 py-6 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#E1306C]/10 flex items-center justify-center">
                <MessageCircleQuestion className="w-4 h-4 text-[#E1306C]" />
              </div>
              <p className="text-sm text-slate-600">
                {t("home.faqPreview.stillQuestion")}
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="bg-white font-semibold border-slate-200 hover:bg-slate-50 hover:border-slate-300 shrink-0"
            >
              <Link href="/faq">{t("home.faqPreview.viewAll")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
