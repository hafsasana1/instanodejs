import { Link } from "wouter";
import { useTranslation } from "react-i18next";

export function AboutSection() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold text-[#E1306C] uppercase tracking-widest mb-3">
            {t("home.about.eyebrow")}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            {t("home.about.h2")}
          </h2>
        </div>

        <div className="prose prose-slate prose-lg max-w-none text-slate-600 space-y-5">
          <p>{t("home.about.p1")}</p>

          <p>{t("home.about.p2")}</p>

          <p>
            {t("home.about.p3pre")}{" "}
            <strong>{t("home.about.p3reels")}</strong>{" "}
            {t("home.about.p3reelsTail")}{" "}
            <strong>{t("home.about.p3posts")}</strong>{" "}
            {t("home.about.p3postsTail")}{" "}
            <strong>{t("home.about.p3stories")}</strong>{" "}
            {t("home.about.p3storiesTail")}
          </p>

          <p>
            {t("home.about.p4")}{" "}
            <Link href="/blog/mp3-vs-wav-vs-flac-audio-format" className="text-[#E1306C] hover:underline">
              {t("home.about.p4link")}
            </Link>{" "}
            {t("home.about.p4suffix")}
          </p>

          <p>
            {t("home.about.p5")}{" "}
            <Link href="/how-it-works" className="text-[#E1306C] hover:underline">
              {t("home.about.p5link1")}
            </Link>{" "}
            {t("home.about.p5link1suffix")}{" "}
            <Link href="/blog/download-instagram-audio-iphone" className="text-[#E1306C] hover:underline">
              {t("home.about.p5link2")}
            </Link>{" "}
            {t("home.about.p5link2suffix")}{" "}
            <Link href="/blog/download-instagram-audio-android" className="text-[#E1306C] hover:underline">
              {t("home.about.p5link3")}
            </Link>{" "}
            {t("home.about.p5link3suffix")}
          </p>

          <p>
            {t("home.about.p6")}{" "}
            <Link href="/blog/is-it-legal-to-download-instagram-audio" className="text-[#E1306C] hover:underline">
              {t("home.about.p6link1")}
            </Link>{" "}
            {t("home.about.p6link1suffix")}{" "}
            <Link href="/blog/royalty-free-alternatives-trending-reels-audio" className="text-[#E1306C] hover:underline">
              {t("home.about.p6link2")}
            </Link>{" "}
            {t("home.about.p6link2suffix")}
          </p>
        </div>
      </div>
    </section>
  );
}
