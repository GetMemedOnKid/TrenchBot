import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Zap,
  Shield,
  Globe,
  Users,
  Target,
  Cpu,
  Lock,
  TrendingUp,
  Award,
  Clock,
  Code,
  Server,
  Eye,
  Layers
} from 'lucide-react';

export default function About() {
  const stats = [
    { value: '$127K+', label: 'Volume Processed' },
    { value: '840+', label: 'Trades Executed' },
    { value: '98.2%', label: 'Uptime' },
    { value: '<120ms', label: 'Avg Latency' }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'Every line of code undergoes rigorous security audits. Your keys never touch our servers—period.'
    },
    {
      icon: Zap,
      title: 'Speed Obsessed',
      description: 'Milliseconds matter in the trenches. Our infrastructure is optimized for sub-50ms execution across all chains.'
    },
    {
      icon: Eye,
      title: 'Radical Transparency',
      description: 'No hidden fees, no black boxes. Every algorithm, every decision point—fully documented and explainable.'
    },
    {
      icon: Users,
      title: 'Community Driven',
      description: 'Built by traders, for traders. Our roadmap is shaped by real feedback from real users in the trenches.'
    }
  ];

  const team = [
    {
      role: 'Founder & CEO',
      background: 'Ex-Quantitative Trader at Jump Trading. 8+ years in high-frequency trading systems.',
      focus: 'Strategy & Vision'
    },
    {
      role: 'CTO',
      background: 'Former Principal Engineer at Solana Labs. Core contributor to SPL token program.',
      focus: 'Architecture & Security'
    },
    {
      role: 'Head of Research',
      background: 'PhD in Applied Mathematics, MIT. Previously led MEV research at Flashbots.',
      focus: 'Algorithm Development'
    },
    {
      role: 'Head of Infrastructure',
      background: 'Ex-AWS Principal SDE. Built latency-critical systems processing 10M+ TPS.',
      focus: 'Performance & Reliability'
    }
  ];

  const timeline = [
    {
      date: 'Jan 2025',
      title: 'Genesis',
      description: 'ClenchBot founded. Initial research into meme coin market microstructure begins.',
      completed: true
    },
    {
      date: 'Q1 2025',
      title: 'Alpha Launch',
      description: 'Private alpha with selected traders. Core detection and execution engine validated.',
      completed: true
    },
    {
      date: 'Q2 2025',
      title: 'Beta Expansion',
      description: 'Public beta launch. Multi-chain support added for Solana, BNB Chain, and Base.',
      completed: false
    },
    {
      date: 'Q3 2025',
      title: 'V1 Release',
      description: 'Full production release with advanced risk scoring and automated position management.',
      completed: false
    },
    {
      date: 'Q3 2025',
      title: 'Mobile & API',
      description: 'Native mobile apps and public API for institutional integrations.',
      completed: false
    },
    {
      date: 'Q4 2025',
      title: 'DAO Transition',
      description: 'Governance token launch and transition to community-owned protocol.',
      completed: false
    }
  ];

  const techStack = [
    { icon: Server, name: 'Moltbot Infrastructure', desc: 'Enterprise-grade Moltbot servers with global distribution for minimal latency' },
    { icon: Code, name: 'Rust Core Engine', desc: 'Moltbot\'s performance-critical paths written in Rust for maximum speed' },
    { icon: Layers, name: 'Multi-Chain Architecture', desc: 'Moltbot native integration with Solana, EVM chains, and Tron' },
    { icon: Lock, name: 'HSM Key Management', desc: 'Moltbot hardware security modules for institutional-grade key protection' }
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
              <Zap className="w-5 h-5 text-[#FF4757]" />
              <span className="font-display font-bold text-lg">About Us</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-20">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
              Our Story
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold uppercase mb-6">
              Built for the
              <span className="text-[#FF4757]"> Trenches</span>
            </h1>
            <p className="text-[#A7B1C6] max-w-3xl mx-auto text-lg leading-relaxed mb-6">
              ClenchBot was born from a simple frustration: the best meme coin opportunities
              vanish in seconds, and manual traders always arrive too late. We built the
              infrastructure we wished existed—autonomous, intelligent, and lightning fast.
            </p>
            <div className="flex items-center justify-center gap-3 px-5 py-2.5 rounded-full bg-[#0B0F1C] border border-[#FF4757]/20 w-fit mx-auto">
              <span className="text-[#A7B1C6] text-sm">Proudly powered by</span>
              <span className="font-display font-bold text-[#FF4757] text-lg">Moltbot</span>
              <span className="text-[#A7B1C6] text-sm">Technology</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6 text-center">
                <p className="font-display text-3xl md:text-4xl font-bold text-[#FF4757] mb-2">{stat.value}</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#A7B1C6]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Mission */}
          <div className="bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-8 md:p-12 mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#FF4757]/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-[#FF4757]" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold uppercase">Our Mission</h2>
            </div>
            <p className="text-[#A7B1C6] text-lg leading-relaxed mb-6">
              To democratize access to institutional-grade trading infrastructure. The meme coin
              market moves at machine speed—human traders deserve tools that keep pace. We're
              building the autonomous trading layer that levels the playing field.
            </p>
            <p className="text-[#A7B1C6] text-lg leading-relaxed">
              Our vision is a future where every trader, regardless of technical expertise,
              can deploy sophisticated strategies with the click of a button. No code required.
              No missed opportunities. Just pure, optimized execution.
            </p>
          </div>

          {/* Values */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
                What We Believe
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase">Core Values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <div key={index} className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6 hover:border-[#FF4757]/30 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FF4757]/10 flex items-center justify-center flex-shrink-0">
                      <value.icon className="w-6 h-6 text-[#FF4757]" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-xl mb-2">{value.title}</h3>
                      <p className="text-[#A7B1C6] text-sm leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
                The Builders
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase">Leadership Team</h2>
              <p className="text-[#A7B1C6] mt-4 max-w-2xl mx-auto">
                Battle-tested veterans from quantitative trading, blockchain infrastructure, and high-performance systems.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {team.map((member, index) => (
                <div key={index} className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-4 h-4 text-[#FF4757]" />
                    <h3 className="font-display font-semibold text-lg">{member.role}</h3>
                  </div>
                  <p className="text-[#A7B1C6] text-sm mb-3">{member.background}</p>
                  <div className="inline-block px-3 py-1 bg-[#FF4757]/10 rounded-full">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF4757]">{member.focus}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
                Under The Hood
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase">Technology</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {techStack.map((tech, index) => (
                <div key={index} className="flex items-start gap-4 bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6">
                  <div className="w-10 h-10 rounded-lg bg-[#FF4757]/10 flex items-center justify-center flex-shrink-0">
                    <tech.icon className="w-5 h-5 text-[#FF4757]" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold mb-1">{tech.name}</h3>
                    <p className="text-[#A7B1C6] text-sm">{tech.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
                The Journey
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase">Roadmap</h2>
            </div>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#FF4757]/20" />

              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={index} className={`relative flex items-start gap-8 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full -translate-x-1/2 z-10"
                      style={{ backgroundColor: item.completed ? '#FF4757' : '#0B0F1C', border: '2px solid #FF4757' }}
                    />

                    {/* Content */}
                    <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 1 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <div className={`bg-[#0B0F1C] border rounded-xl p-5 ${item.completed ? 'border-[#FF4757]/30' : 'border-[#FF4757]/10'}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="w-4 h-4 text-[#FF4757]" />
                          <span className="font-mono text-xs uppercase tracking-wider text-[#FF4757]">{item.date}</span>
                          {item.completed && (
                            <span className="ml-auto px-2 py-0.5 bg-[#FF4757]/20 rounded text-[10px] font-mono uppercase text-[#FF4757]">
                              Complete
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-semibold text-lg mb-1">{item.title}</h3>
                        <p className="text-[#A7B1C6] text-sm">{item.description}</p>
                      </div>
                    </div>

                    {/* Spacer */}
                    <div className="hidden md:block flex-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="bg-gradient-to-br from-[#FF4757]/5 to-transparent border border-[#FF4757]/20 rounded-2xl p-8 md:p-12 mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#FF4757]/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#FF4757]" />
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold uppercase">Security & Trust</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-display font-semibold mb-2">Non-Custodial</h3>
                <p className="text-[#A7B1C6] text-sm">Your private keys never leave your device. We use secure signing protocols that keep you in control.</p>
              </div>
              <div>
                <h3 className="font-display font-semibold mb-2">Audited</h3>
                <p className="text-[#A7B1C6] text-sm">Smart contracts and core systems audited by Trail of Bits and Zellic. Reports available on request.</p>
              </div>
              <div>
                <h3 className="font-display font-semibold mb-2">Bug Bounty</h3>
                <p className="text-[#A7B1C6] text-sm">Active bug bounty program with up to $100K rewards for critical vulnerabilities.</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold uppercase mb-4">Join the Revolution</h2>
            <p className="text-[#A7B1C6] mb-8 max-w-lg mx-auto">
              Ready to trade smarter? Join thousands of traders already using ClenchBot to stay ahead of the market.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-[#FF4757]/90 transition-colors"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/docs"
                className="inline-flex items-center justify-center gap-2 border border-[#FF4757]/40 text-[#FF4757] font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-[#FF4757]/10 transition-colors"
              >
                Read Documentation
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
