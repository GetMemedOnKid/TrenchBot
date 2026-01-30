import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Lock, Eye, Server, AlertTriangle } from 'lucide-react';

export default function Security() {
  const securityPractices = [
    {
      icon: Lock,
      title: 'Encryption',
      description: 'All data transmitted between your browser and our servers is encrypted using TLS. Sensitive data at rest is encrypted using industry-standard algorithms.'
    },
    {
      icon: Eye,
      title: 'No Private Key Access',
      description: 'ClenchBot never has access to your private keys. Wallet connections use standard signing protocols that do not expose your keys to our systems.'
    },
    {
      icon: Server,
      title: 'Infrastructure Security',
      description: 'Our infrastructure is hosted with reputable cloud providers that maintain SOC 2 compliance. We implement network segmentation and access controls.'
    },
    {
      icon: Shield,
      title: 'Access Controls',
      description: 'We employ role-based access controls internally. Team members only have access to systems necessary for their responsibilities.'
    }
  ];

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
              <span className="font-display font-bold text-lg">Security</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
              Security
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-bold uppercase mb-4">
              Security at ClenchBot
            </h1>
            <p className="text-[#A7B1C6] max-w-xl mx-auto">
              We take the security of your data and assets seriously. Here's how we work to protect you.
            </p>
          </div>

          {/* Security Practices Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {securityPractices.map((practice, index) => (
              <div
                key={index}
                className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FF4757]/10 flex items-center justify-center mb-4">
                  <practice.icon className="w-6 h-6 text-[#FF4757]" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{practice.title}</h3>
                <p className="text-[#A7B1C6] text-sm leading-relaxed">{practice.description}</p>
              </div>
            ))}
          </div>

          {/* Detailed Sections */}
          <div className="space-y-8">
            <section className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">Our Approach</h2>
              <p className="text-[#A7B1C6] leading-relaxed mb-4">
                Security is not a feature we bolt on—it's integrated into how we build and operate. We follow security best practices in our development process, including code reviews and dependency monitoring.
              </p>
              <p className="text-[#A7B1C6] leading-relaxed">
                We recognize that no system is perfectly secure. We maintain incident response procedures and are committed to transparency with our users if a security event occurs.
              </p>
            </section>

            <section className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">What We Don't Do</h2>
              <ul className="space-y-3 text-[#A7B1C6]">
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>We never ask for your seed phrase or private keys</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>We never initiate transactions without your explicit approval</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>We never store passwords in plain text</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>We never sell your personal data to third parties</span>
                </li>
              </ul>
            </section>

            <section className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-4">Your Responsibilities</h2>
              <p className="text-[#A7B1C6] leading-relaxed mb-4">
                Security is a shared responsibility. We recommend:
              </p>
              <ul className="space-y-3 text-[#A7B1C6]">
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>Use a strong, unique password for your ClenchBot account</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>Enable two-factor authentication when available</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>Keep your wallet software and browser up to date</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>Be cautious of phishing attempts—we will never ask for sensitive info via email or DM</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-[#FF4757] mt-1">•</span>
                  <span>Only connect wallets with funds you're prepared to use for trading</span>
                </li>
              </ul>
            </section>

            {/* Vulnerability Reporting */}
            <section className="bg-gradient-to-br from-[#FF4757]/10 to-[#0B0F1C] border border-[#FF4757]/30 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-[#FF4757]" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#F2F5FF] mb-2">Report a Vulnerability</h2>
                  <p className="text-[#A7B1C6] leading-relaxed mb-4">
                    If you discover a security vulnerability, please report it responsibly. We appreciate the security research community and will work with you to address valid concerns.
                  </p>
                  <p className="text-[#A7B1C6] text-sm mb-2">
                    Contact us at:
                  </p>
                  <a
                    href="mailto:security@clenchbot.io"
                    className="text-[#FF4757] hover:underline"
                  >
                    security@clenchbot.io
                  </a>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
