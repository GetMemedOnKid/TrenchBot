import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Target,
  Zap,
  Shield,
  Users,
  Bell
} from 'lucide-react';

export default function Careers() {
  const missionPoints = [
    {
      icon: Target,
      title: 'Level the Playing Field',
      description: 'We believe retail traders deserve the same tools and speed advantages that were once reserved for insiders and institutions.'
    },
    {
      icon: Shield,
      title: 'Protect Our Users',
      description: 'The meme coin space is full of bad actors. We\'re building technology that helps traders identify and avoid scams before they lose money.'
    },
    {
      icon: Zap,
      title: 'Move at the Speed of Crypto',
      description: 'In a market where milliseconds matter, we\'re obsessed with performance, reliability, and giving our users every possible edge.'
    },
    {
      icon: Users,
      title: 'Build for the Community',
      description: 'We\'re traders ourselves. Every feature we ship comes from real experience in the trenches, solving problems we\'ve personally faced.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#070A12] text-[#F2F5FF]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#070A12]/80 backdrop-blur-xl border-b border-[#FF4757]/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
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
              <Briefcase className="w-5 h-5 text-[#FF4757]" />
              <span className="font-display font-bold text-lg">Careers</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
              Careers
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold uppercase mb-6">
              Join Our Mission
            </h1>
            <p className="text-[#A7B1C6] max-w-2xl mx-auto text-lg leading-relaxed mb-6">
              We're building the future of autonomous trading. Our mission is to democratize access to institutional-grade trading infrastructure and protect retail traders from the risks that plague the meme coin ecosystem.
            </p>
            <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#0B0F1C] border border-[#FF4757]/20 w-fit mx-auto">
              <span className="text-[#A7B1C6] text-xs">A</span>
              <span className="font-display font-bold text-[#FF4757] text-sm">Moltbot</span>
              <span className="text-[#A7B1C6] text-xs">Company</span>
            </div>
          </div>

          {/* Coming Soon Banner */}
          <div className="bg-gradient-to-br from-[#FF4757]/10 to-[#FF4757]/5 border border-[#FF4757]/30 rounded-2xl p-8 md:p-12 mb-16 text-center">
            <div className="w-20 h-20 rounded-full bg-[#FF4757]/10 flex items-center justify-center mx-auto mb-6">
              <Bell className="w-10 h-10 text-[#FF4757]" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold uppercase mb-4">
              Openings Coming Soon
            </h2>
            <p className="text-[#A7B1C6] max-w-xl mx-auto mb-8">
              We're growing and will be opening positions soon. Sign up to be notified when we start hiring—early applicants get priority consideration.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-[#FF4757]/90 transition-colors"
            >
              Get Notified
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Our Mission */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
                Why We Exist
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold uppercase">
                Our Mission
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {missionPoints.map((point, index) => (
                <div
                  key={index}
                  className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-6 hover:border-[#FF4757]/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FF4757]/10 flex items-center justify-center mb-4">
                    <point.icon className="w-6 h-6 text-[#FF4757]" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{point.title}</h3>
                  <p className="text-[#A7B1C6] text-sm leading-relaxed">{point.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-8">
            <h2 className="font-display text-xl font-bold uppercase mb-3">
              Interested in Joining?
            </h2>
            <p className="text-[#A7B1C6] mb-6 max-w-md mx-auto text-sm">
              While we finalize our open positions, feel free to reach out. We're always interested in hearing from talented people who share our mission.
            </p>
            <a
              href="mailto:careers@clenchbot.io"
              className="inline-flex items-center gap-2 border border-[#FF4757]/40 text-[#FF4757] font-display font-semibold text-sm uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-[#FF4757]/10 transition-colors"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
