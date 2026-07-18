import { Layout } from "@/components/layout/Layout";

export default function DMCA() {
  const lastUpdated = "July 8, 2026";

  return (
    <Layout
      title="DMCA & Copyright Policy – GetReelAudio"
      description="Learn about our DMCA process and how to submit a copyright infringement notice."
    >
      <div className="container mx-auto px-4 max-w-3xl py-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">DMCA &amp; Copyright Policy</h1>
        <p className="text-sm text-slate-500 mb-10">Last updated: {lastUpdated}</p>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Our Position on Copyright</h2>
            <p className="text-slate-700 leading-relaxed">
              Get Reel Audio is a technical utility that extracts the audio track from a public
              Instagram URL that a user chooses to submit. We do not host, index, browse, or
              distribute Instagram content ourselves — we do not operate a library or catalog of
              audio files. Each request is initiated by the user, processed on-demand, and the
              resulting file is automatically deleted from our systems within 5 minutes (see our{" "}
              <a href="/privacy" className="text-blue-600 hover:underline">
                Privacy Policy
              </a>
              ). We do not retain a permanent copy of any file processed through the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Permitted Use</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              As stated in our{" "}
              <a href="/terms" className="text-blue-600 hover:underline">
                Terms of Service
              </a>
              , the Service is intended only for:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Downloading audio from your own Instagram content;</li>
              <li>Downloading audio you have explicit permission or a license to use; or</li>
              <li>
                Uses permitted under applicable copyright exceptions such as fair use/fair dealing
                (e.g. personal backup, criticism, commentary, or research).
              </li>
            </ul>
            <p className="text-slate-700 leading-relaxed mt-3">
              Using Get Reel Audio to download, redistribute, or commercially exploit copyrighted audio
              you do not have rights to is a violation of our Terms of Service and may violate
              copyright law. Responsibility for how downloaded audio is used rests with the user.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Submitting a Takedown Notice</h2>
            <p className="text-slate-700 leading-relaxed mb-3">
              If you are a copyright owner (or authorized to act on a copyright owner's behalf) and
              believe our Service has been used in a way that infringes your rights, you may send a
              notice to <strong>support@getreelaudio.com</strong> with the subject line "DMCA
              Notice" containing:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
              <li>Your name, address, phone number, and email address;</li>
              <li>A description of the copyrighted work you claim has been infringed;</li>
              <li>The specific Instagram URL or identifying details of the alleged infringing use;</li>
              <li>
                A statement that you have a good-faith belief the use is not authorized by the
                copyright owner, its agent, or the law;
              </li>
              <li>
                A statement, under penalty of perjury, that the information in your notice is
                accurate and that you are the copyright owner or authorized to act on their behalf;
              </li>
              <li>Your physical or electronic signature.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Our Response</h2>
            <p className="text-slate-700 leading-relaxed">
              Upon receiving a valid notice, we will investigate and take appropriate action, which
              may include restricting access to the reported functionality for the source involved,
              and responding to the notice sender. Because Get Reel Audio does not store a persistent
              copy of processed files, most notices will be addressed by reviewing and updating our
              access controls rather than removing hosted files.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Counter-Notice</h2>
            <p className="text-slate-700 leading-relaxed">
              If you believe access was restricted in error, you may submit a counter-notice to{" "}
              <a href="mailto:support@getreelaudio.com" className="text-blue-600 hover:underline">
                support@getreelaudio.com
              </a>{" "}
              identifying the restriction and stating, under penalty of perjury, your good-faith
              belief that it was a mistake.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Contact</h2>
            <p className="text-slate-700 leading-relaxed">
              All copyright-related correspondence should be sent to{" "}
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

