import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#070A12] text-[#F2F5FF]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#070A12]/80 backdrop-blur-xl border-b border-[#FF4757]/10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-[#A7B1C6] hover:text-[#FF4757] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-mono text-xs uppercase tracking-wider">Back</span>
            </Link>
            <div className="w-px h-6 bg-[#FF4757]/20" />
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#FF4757]" />
              <span className="font-display font-bold text-lg">Privacy Policy</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <article className="max-w-3xl mx-auto px-6">
          <div className="mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
              Legal
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold uppercase mb-4">
              Privacy Policy
            </h1>
            <p className="text-[#A7B1C6] text-sm">
              Last updated: January 2025
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">1. Introduction</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                ClenchBot ("we," "our," or "us") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you use our services.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">2. Information We Collect</h2>
              <p className="text-[#A7B1C6] leading-relaxed mb-4">
                We collect information that you provide directly to us, including:
              </p>
              <ul className="list-disc list-inside text-[#A7B1C6] space-y-2 ml-4">
                <li>Email address when you sign up for our waitlist or create an account</li>
                <li>Wallet addresses you choose to connect to our service</li>
                <li>Configuration preferences and settings you select</li>
                <li>Communications you send to us (support requests, feedback)</li>
              </ul>
              <p className="text-[#A7B1C6] leading-relaxed mt-4">
                We automatically collect certain technical information when you use our services, including IP address, browser type, device information, and usage patterns.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">3. How We Use Your Information</h2>
              <p className="text-[#A7B1C6] leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-[#A7B1C6] space-y-2 ml-4">
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related notifications</li>
                <li>Send you updates about our services and new features</li>
                <li>Respond to your comments, questions, and support requests</li>
                <li>Monitor and analyze usage patterns to improve user experience</li>
                <li>Detect, prevent, and address technical issues or fraud</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">4. Data Sharing</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                We do not sell your personal information. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-[#A7B1C6] space-y-2 ml-4 mt-4">
                <li>With service providers who assist in operating our platform</li>
                <li>To comply with legal obligations or respond to lawful requests</li>
                <li>To protect our rights, privacy, safety, or property</li>
                <li>In connection with a merger, acquisition, or sale of assets (with notice)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">5. Data Security</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                We implement reasonable security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is completely secure. We cannot guarantee absolute security but are committed to protecting your data using industry-standard practices.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">6. Your Rights</h2>
              <p className="text-[#A7B1C6] leading-relaxed mb-4">
                Depending on your location, you may have certain rights regarding your personal data:
              </p>
              <ul className="list-disc list-inside text-[#A7B1C6] space-y-2 ml-4">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Object to or restrict certain processing</li>
                <li>Data portability where applicable</li>
              </ul>
              <p className="text-[#A7B1C6] leading-relaxed mt-4">
                To exercise these rights, contact us at privacy@clenchbot.io.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">7. Cookies</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                We use cookies and similar technologies to enhance your experience, analyze usage, and assist in our marketing efforts. You can control cookie preferences through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">8. Changes to This Policy</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">9. Contact Us</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                If you have questions about this privacy policy or our practices, please contact us at:
              </p>
              <p className="text-[#FF4757] mt-2">privacy@clenchbot.io</p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
