import { Layout } from "@/components/layout/Layout";

export default function Privacy() {
  const lastUpdated = "July 8, 2026";

  return (
    <Layout
      title="Privacy Policy – GetReelAudio"
      description="Read our Privacy Policy to understand how we protect your data and ensure a safe user experience."
    >
      <div className="container mx-auto px-4 max-w-3xl py-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <p className="text-slate-700 leading-relaxed">
              Get Reel Audio ("we", "us", or "our") is operated by Get Reel Audio. This Privacy Policy
              explains how we collect, use, and protect information when you visit{" "}
              <strong>getreelaudio.com</strong> (the "Service"). By using the Service, you agree to
              the practices described in this policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">1. Information We Collect</h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>
                <strong>Instagram URLs you submit.</strong> When you paste a link into our downloader,
                we process it temporarily to extract the audio. We do not associate submitted URLs
                with your identity.
              </li>
              <li>
                <strong>Processed audio files.</strong> Extracted audio is held in server memory/temporary
                storage only long enough for you to download it, and is automatically deleted within
                5 minutes. We do not permanently store, archive, or back up any audio file you download.
              </li>
              <li>
                <strong>Usage and log data.</strong> Like most websites, our server automatically logs
                technical information such as IP address, browser type, device type, referring page,
                and timestamps, for security and diagnostic purposes.
              </li>
              <li>
                <strong>Cookies and similar technologies.</strong> We and our advertising partners (see
                Section 4) may use cookies, local storage, and similar technologies to operate the
                Service, remember preferences, and serve relevant advertising.
              </li>
              <li>
                <strong>Information you provide directly.</strong> If you email us for support, we
                receive your email address and the contents of your message.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">2. How We Use Information</h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>To provide, operate, and maintain the audio extraction Service.</li>
              <li>To monitor and improve performance, reliability, and security.</li>
              <li>To detect, prevent, and address abuse, fraud, or violations of our Terms of Service.</li>
              <li>To respond to support requests and DMCA/copyright notices.</li>
              <li>To display advertising, including personalized advertising where permitted (see Section 4).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">3. Data Retention</h2>
            <p className="text-slate-700 leading-relaxed">
              We do not maintain a database of the audio files users download. Processed audio is
              stored temporarily and automatically deleted within 5 minutes, or immediately on
              server restart. Technical server logs are retained for a limited period for security
              and abuse-prevention purposes and are then purged or anonymized.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              4. Advertising, Cookies &amp; Third Parties
            </h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              We may display advertisements served by third-party advertising companies, including
              Google. These companies may use cookies, web beacons, and similar technologies to
              collect information about your visits to this and other websites in order to provide
              advertisements about goods and services of interest to you.
            </p>
            <p className="text-slate-700 leading-relaxed mb-3">
              Google's use of advertising cookies enables it and its partners to serve ads based on
              your visits to this site and/or other sites on the Internet. You may opt out of
              personalized advertising by visiting{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Google Ads Settings
              </a>
              , or the{" "}
              <a
                href="https://optout.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Digital Advertising Alliance opt-out page
              </a>
              .
            </p>
            <p className="text-slate-700 leading-relaxed">
              We may also use privacy-respecting analytics tools to understand aggregate usage
              patterns (such as which pages are visited and how often). Any such analytics data is
              used in aggregate and is not used to personally identify you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">5. Children's Privacy</h2>
            <p className="text-slate-700 leading-relaxed">
              The Service is not directed at children under 13, and we do not knowingly collect
              personal information from children under 13. If you believe a child has provided us
              with personal information, please contact us so we can delete it.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">6. Your Rights</h2>
            <p className="text-slate-700 leading-relaxed">
              Depending on your location, you may have the right to request access to, correction of,
              or deletion of personal information we hold about you, or to object to certain
              processing. To exercise these rights, contact us at{" "}
              <a href="mailto:support@getreelaudio.com" className="text-blue-600 hover:underline">
                support@getreelaudio.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">7. Changes to This Policy</h2>
            <p className="text-slate-700 leading-relaxed">
              We may update this Privacy Policy from time to time. Changes take effect when posted
              on this page, and the "Last updated" date above will be revised accordingly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">8. Contact Us</h2>
            <p className="text-slate-700 leading-relaxed">
              Questions about this Privacy Policy can be sent to{" "}
              <a href="mailto:support@getreelaudio.com" className="text-blue-600 hover:underline">
                support@getreelaudio.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
