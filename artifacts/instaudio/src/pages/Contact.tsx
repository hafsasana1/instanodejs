import { Layout } from "@/components/layout/Layout";
import { Mail, MessageCircleQuestion, ShieldAlert } from "lucide-react";
import { Link } from "wouter";

export default function Contact() {
  return (
    <Layout
      title="Contact GetReelAudio"
      description="Need help? Get in touch for support, feedback, partnerships, or general questions."
    >
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Contact Us</h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Questions, feedback, or a copyright concern? We're a small team and read every message.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <a
            href="mailto:support@getreelaudio.com"
            className="p-6 rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">General Support</h3>
            <p className="text-sm text-slate-500 mb-2">Bugs, feedback, or questions about the tool.</p>
            <span className="text-sm text-blue-600 font-medium">support@getreelaudio.com</span>
          </a>

          <Link
            href="/faq"
            className="p-6 rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-[#833AB4]/10 text-[#833AB4] flex items-center justify-center mx-auto mb-4">
              <MessageCircleQuestion className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Frequently Asked Questions</h3>
            <p className="text-sm text-slate-500">Check our FAQ — most questions are answered there.</p>
          </Link>

          <Link
            href="/dmca"
            className="p-6 rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F77737]/10 text-[#F77737] flex items-center justify-center mx-auto mb-4">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Copyright / DMCA</h3>
            <p className="text-sm text-slate-500">Submit a takedown notice or copyright concern.</p>
          </Link>
        </div>

        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-8 text-center">
          <p className="text-slate-700">
            We typically respond to emails within <strong>1–2 business days</strong>. For copyright
            notices, please include the details listed on our{" "}
            <Link href="/dmca" className="text-blue-600 hover:underline">
              DMCA &amp; Copyright Policy
            </Link>{" "}
            page so we can process your request quickly.
          </p>
        </div>
      </div>
    </Layout>
  );
}
