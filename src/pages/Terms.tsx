import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

export default function Terms() {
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
              <FileText className="w-5 h-5 text-[#FF4757]" />
              <span className="font-display font-bold text-lg">Terms of Service</span>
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
              Terms of Service
            </h1>
            <p className="text-[#A7B1C6] text-sm">
              Last updated: January 2025
            </p>
          </div>

          <div className="prose prose-invert max-w-none space-y-8">
            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">1. Acceptance of Terms</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                By accessing or using ClenchBot's services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services. We reserve the right to modify these terms at any time, and your continued use constitutes acceptance of any changes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">2. Description of Service</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                ClenchBot provides trading tools and analytics for cryptocurrency markets. Our services include token detection, risk analysis, and trading signals. The service is provided "as is" and we make no guarantees regarding trading outcomes or profitability.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">3. Eligibility</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                You must be at least 18 years old and legally able to enter into contracts to use our services. By using ClenchBot, you represent that you meet these requirements and that the use of cryptocurrency trading services is legal in your jurisdiction.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">4. Account Responsibilities</h2>
              <p className="text-[#A7B1C6] leading-relaxed mb-4">
                You are responsible for:
              </p>
              <ul className="list-disc list-inside text-[#A7B1C6] space-y-2 ml-4">
                <li>Maintaining the security of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Ensuring your wallet connections are secure</li>
                <li>Promptly notifying us of any unauthorized access</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">5. Risk Disclaimer</h2>
              <div className="bg-[#FF4757]/10 border border-[#FF4757]/30 rounded-xl p-4 mb-4">
                <p className="text-[#F2F5FF] font-medium mb-2">Important:</p>
                <p className="text-[#A7B1C6] text-sm leading-relaxed">
                  Cryptocurrency trading involves substantial risk of loss. Past performance does not guarantee future results. You should only trade with funds you can afford to lose.
                </p>
              </div>
              <p className="text-[#A7B1C6] leading-relaxed">
                ClenchBot provides tools and information to assist with trading decisions, but we do not provide financial advice. All trading decisions are made at your own risk. We are not responsible for any losses incurred through the use of our services.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">6. Prohibited Uses</h2>
              <p className="text-[#A7B1C6] leading-relaxed mb-4">
                You agree not to:
              </p>
              <ul className="list-disc list-inside text-[#A7B1C6] space-y-2 ml-4">
                <li>Use our services for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the service or servers</li>
                <li>Reverse engineer or attempt to extract source code</li>
                <li>Use automated systems to access the service in a manner that exceeds reasonable use</li>
                <li>Resell or redistribute our services without authorization</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">7. Intellectual Property</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                All content, features, and functionality of ClenchBot are owned by us or our licensors and are protected by intellectual property laws. You may not copy, modify, distribute, or create derivative works without our express written permission.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">8. Service Availability</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                We strive to maintain service availability but do not guarantee uninterrupted access. We may modify, suspend, or discontinue any aspect of the service at any time. We are not liable for any downtime, interruptions, or service changes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">9. Limitation of Liability</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                To the maximum extent permitted by law, ClenchBot shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or other intangible losses resulting from your use of or inability to use the service.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">10. Indemnification</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                You agree to indemnify and hold harmless ClenchBot and its affiliates from any claims, damages, losses, or expenses arising from your use of the service or violation of these terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">11. Termination</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                We may terminate or suspend your access to our services at any time, without prior notice, for conduct that we believe violates these terms or is harmful to other users, us, or third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">12. Governing Law</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                These terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles. Any disputes shall be resolved through binding arbitration.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">13. Contact</h2>
              <p className="text-[#A7B1C6] leading-relaxed">
                For questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-[#FF4757] mt-2">legal@clenchbot.io</p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
