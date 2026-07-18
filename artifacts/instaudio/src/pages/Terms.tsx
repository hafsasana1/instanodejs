import { Layout } from "@/components/layout/Layout";

export default function Terms() {
  const lastUpdated = "July 8, 2026";

  return (
    <Layout
      title="Terms of Service – GetReelAudio"
      description="Review the terms and conditions for using this site, including acceptable use and service limitations."
    >
      <div className="container mx-auto px-4 max-w-3xl py-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-slate-500 mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <p className="text-slate-700 leading-relaxed">
              These Terms of Service ("Terms") govern your use of Get Reel Audio, operated by Get Reel
              Audio ("we", "us", "our"), available at <strong>getreelaudio.com</strong> (the
              "Service"). By accessing or using the Service, you agree to be bound by these Terms. If
              you do not agree, do not use the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">1. Description of Service</h2>
            <p className="text-slate-700 leading-relaxed">
              Get Reel Audio is a free tool that lets users submit a public Instagram Reel, Post, or
              Story URL and extract the associated audio track as a downloadable file (e.g. MP3 or
              M4A) for personal, non-commercial use.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">2. Acceptable Use &amp; Your Responsibilities</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              Get Reel Audio does not host, own, or claim any rights to the content available on
              Instagram. You are solely responsible for ensuring that your use of the Service
              complies with applicable copyright law and Instagram's own Terms of Use. By using the
              Service, you represent and agree that you will only:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Download audio from content you personally own or created;</li>
              <li>Download audio from content you have explicit permission or a license to use; or</li>
              <li>
                Download audio for purposes permitted under applicable law, such as fair use/fair
                dealing (e.g. personal backup, commentary, criticism, or research), and only from
                publicly accessible posts.
              </li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-3">
              You agree not to use downloaded audio for any commercial purpose, redistribution, or
              republishing without the rights holder's permission, and not to use the Service to
              infringe any third party's copyright or other intellectual property rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">3. Prohibited Uses</h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Using the Service to violate any law or third-party right, including copyright.</li>
              <li>Attempting to overload, disrupt, reverse-engineer, or scrape the Service.</li>
              <li>Using automated tools (bots, scripts) to make bulk requests without our written permission.</li>
              <li>Uploading or submitting links to private accounts you do not have authorization to access.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">4. Intellectual Property &amp; DMCA</h2>
            <p className="text-slate-700 leading-relaxed">
              All content processed through the Service remains the property of its original
              creator or rights holder. We respond to valid copyright takedown notices in
              accordance with the Digital Millennium Copyright Act (DMCA). See our{" "}
              <a href="/dmca" className="text-blue-600 hover:underline">
                DMCA &amp; Copyright Policy
              </a>{" "}
              for details on how to submit a notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">5. No Affiliation</h2>
            <p className="text-slate-700 leading-relaxed">
              Get Reel Audio is an independent tool and is not affiliated with, endorsed by, or
              sponsored by Instagram or Meta Platforms, Inc. "Instagram" is a trademark of Meta
              Platforms, Inc.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">6. Disclaimer of Warranties</h2>
            <p className="text-slate-700 leading-relaxed">
              The Service is provided "as is" and "as available" without warranties of any kind,
              express or implied. We do not guarantee that the Service will be uninterrupted,
              error-free, or that extraction will succeed for every submitted link.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">7. Limitation of Liability</h2>
            <p className="text-slate-700 leading-relaxed">
              To the fullest extent permitted by law, Get Reel Audio shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages, or any loss of
              data, arising from your use of, or inability to use, the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">8. Termination</h2>
            <p className="text-slate-700 leading-relaxed">
              We reserve the right to suspend or restrict access to the Service, at our discretion,
              for any user we believe is violating these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">9. Governing Law</h2>
            <p className="text-slate-700 leading-relaxed">
              These Terms are governed by the laws of the United States, without regard to conflict
              of law principles.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">10. Changes to These Terms</h2>
            <p className="text-slate-700 leading-relaxed">
              We may revise these Terms from time to time. Continued use of the Service after
              changes are posted constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">11. Contact</h2>
            <p className="text-slate-700 leading-relaxed">
              Questions about these Terms can be sent to{" "}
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
