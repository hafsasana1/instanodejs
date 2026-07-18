import { Layout } from "@/components/layout/Layout";
import { Music2, ShieldCheck, Zap, Heart } from "lucide-react";

export default function About() {
  return (
    <Layout
      title="About GetReelAudio"
      description="Learn about our mission to provide a fast, secure, and free Instagram audio downloading experience."
    >
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">About Get Reel Audio</h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Get Reel Audio is built and maintained by Get Reel Audio, a small independent team focused
            on simple, fast, and privacy-conscious web tools.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl py-20">
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Story</h2>
          <p className="text-slate-700 leading-relaxed mb-4">
            Get Reel Audio started from a simple, everyday frustration: hearing a great sound or
            voiceover in an Instagram Reel and having no easy way to save it without installing a
            sketchy app or digging through screen-recording workarounds. We built Get Reel Audio to
            solve that problem with a clean, ad-supported, browser-based tool that works in
            seconds on any device.
          </p>
          <p className="text-slate-700 leading-relaxed">
            We are a small, independently operated project — not affiliated with, endorsed by, or
            sponsored by Instagram or Meta Platforms, Inc.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Speed &amp; Simplicity</h3>
                <p className="text-sm text-slate-600">
                  No sign-ups, no app installs — paste a link and get your audio in seconds.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#833AB4]/10 text-[#833AB4] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Privacy by Design</h3>
                <p className="text-sm text-slate-600">
                  We don't require an account, and processed audio auto-deletes within minutes.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#F77737]/10 text-[#F77737] flex items-center justify-center shrink-0">
                <Music2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Responsible Use</h3>
                <p className="text-sm text-slate-600">
                  Built for personal use cases like saving your own content, backups, and fair use —
                  see our <a href="/dmca" className="text-blue-600 hover:underline">copyright policy</a>.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Free, Supported by Ads</h3>
                <p className="text-sm text-slate-600">
                  Get Reel Audio is free to use. Lightweight advertising helps us cover server costs.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Get in Touch</h2>
          <p className="text-slate-700 leading-relaxed">
            Have feedback, found a bug, or have a copyright concern? We'd love to hear from you at{" "}
            <a href="mailto:support@getreelaudio.com" className="text-blue-600 hover:underline">
              support@getreelaudio.com
            </a>
            , or visit our{" "}
            <a href="/contact" className="text-blue-600 hover:underline">
              Contact page
            </a>
            .
          </p>
        </section>
      </div>
    </Layout>
  );
}
