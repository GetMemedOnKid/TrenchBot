import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Zap,
  Scan,
  Filter,
  Shield,
  Target,
  Clock,
  CheckCircle,
  AlertTriangle,
  TrendingUp,
  Cpu,
  Database,
  Radio,
  Lock,
  Link as LinkIcon
} from 'lucide-react';

export default function Flow() {
  const phases = [
    {
      phase: '01',
      title: 'Launch Detection',
      subtitle: 'Real-time Monitoring',
      icon: Radio,
      color: '#FF4757',
      description: 'ClenchBot continuously monitors multiple data sources across supported chains to detect new token launches the moment they occur.',
      details: [
        {
          title: 'Multi-Chain Scanning',
          description: 'Simultaneous monitoring of Solana, BNB Chain, Base, and Tron networks for new token deployments and liquidity additions.'
        },
        {
          title: 'Mempool Analysis',
          description: 'Deep mempool inspection to identify pending transactions before they\'re confirmed, giving you a crucial time advantage.'
        },
        {
          title: 'DEX Integration',
          description: 'Direct integration with Raydium, PumpFun, PancakeSwap, and other major DEXs for instant launch detection.'
        },
        {
          title: 'Sub-Second Latency',
          description: 'Optimized infrastructure ensures detection latency under 100ms from on-chain event to alert delivery.'
        }
      ]
    },
    {
      phase: '02',
      title: 'Bundle Analysis',
      subtitle: 'Deep Inspection',
      icon: Scan,
      color: '#00D4FF',
      description: 'Every detected launch undergoes comprehensive bundle analysis to identify wallet patterns, concentration risks, and potential red flags.',
      details: [
        {
          title: 'Wallet Clustering',
          description: 'Advanced algorithms identify related wallets through transaction patterns, funding sources, and behavioral analysis.'
        },
        {
          title: 'Holder Distribution',
          description: 'Real-time calculation of token distribution across holders, identifying concerning concentration levels.'
        },
        {
          title: 'Dev Wallet Tracking',
          description: 'Automatic identification and monitoring of developer wallets, including historical behavior analysis.'
        },
        {
          title: 'Sniper Detection',
          description: 'Identification of known sniper bots and MEV extractors in the early buyer set.'
        }
      ]
    },
    {
      phase: '03',
      title: 'Risk Assessment',
      subtitle: 'Smart Filtering',
      icon: Shield,
      color: '#FFD166',
      description: 'Proprietary risk scoring algorithms evaluate each token across multiple dimensions to filter out high-risk opportunities.',
      details: [
        {
          title: 'Rug Pull Detection',
          description: 'Pattern matching against known rug pull signatures including honeypot contracts, hidden mints, and ownership exploits.'
        },
        {
          title: 'Liquidity Analysis',
          description: 'Evaluation of liquidity depth, lock status, and historical liquidity movements to assess exit risk.'
        },
        {
          title: 'Contract Verification',
          description: 'Automated smart contract analysis to identify malicious functions, hidden fees, and ownership vulnerabilities.'
        },
        {
          title: 'Social Validation',
          description: 'Cross-referencing with social platforms to verify project legitimacy and community presence.'
        }
      ]
    },
    {
      phase: '04',
      title: 'Signal Generation',
      subtitle: 'Decision Engine',
      icon: Target,
      color: '#FF6B6B',
      description: 'Tokens that pass all filters are processed through the decision engine to generate actionable trading signals.',
      details: [
        {
          title: 'Confidence Scoring',
          description: 'Multi-factor confidence score combining technical analysis, risk metrics, and market conditions.'
        },
        {
          title: 'Entry Optimization',
          description: 'Calculation of optimal entry points based on order book depth, price action, and momentum indicators.'
        },
        {
          title: 'Position Sizing',
          description: 'Dynamic position size recommendations based on risk tolerance settings and opportunity quality.'
        },
        {
          title: 'Timing Analysis',
          description: 'Market timing signals factoring in overall market conditions and historical performance patterns.'
        }
      ]
    },
    {
      phase: '05',
      title: 'Execution',
      subtitle: 'Automated Trading',
      icon: Zap,
      color: '#FF4757',
      description: 'For users with auto-execution enabled, ClenchBot executes trades instantly with optimized parameters.',
      details: [
        {
          title: 'MEV Protection',
          description: 'Private transaction submission through protected RPC endpoints to prevent front-running and sandwich attacks.'
        },
        {
          title: 'Slippage Optimization',
          description: 'Dynamic slippage calculation based on current liquidity conditions and transaction urgency.'
        },
        {
          title: 'Gas Optimization',
          description: 'Intelligent gas pricing to balance execution speed with cost efficiency across different network conditions.'
        },
        {
          title: 'Multi-Wallet Support',
          description: 'Execute across multiple wallets simultaneously with coordinated entry strategies.'
        }
      ]
    },
    {
      phase: '06',
      title: 'Position Management',
      subtitle: 'Ongoing Monitoring',
      icon: TrendingUp,
      color: '#00D4FF',
      description: 'Active positions are continuously monitored with automated exit strategies and risk management protocols.',
      details: [
        {
          title: 'Take Profit Automation',
          description: 'Configurable take-profit levels with partial exit strategies to lock in gains while maintaining upside exposure.'
        },
        {
          title: 'Stop Loss Protection',
          description: 'Trailing stop losses and hard stops to protect capital against sudden adverse price movements.'
        },
        {
          title: 'Rug Detection Alerts',
          description: 'Continuous monitoring for rug pull indicators with automatic position exit on high-confidence signals.'
        },
        {
          title: 'Performance Analytics',
          description: 'Real-time P&L tracking, win rate analysis, and performance attribution across strategies.'
        }
      ]
    }
  ];

  const stats = [
    { label: 'Avg Detection Time', value: '<150ms' },
    { label: 'Tokens Analyzed Daily', value: '1,200+' },
    { label: 'Filter Accuracy', value: '84%' },
    { label: 'Execution Success', value: '94%' }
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
              <Cpu className="w-5 h-5 text-[#FF4757]" />
              <span className="font-display font-bold text-lg">System Flow</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
              Technical Overview
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold uppercase mb-4">
              How ClenchBot Works
            </h1>
            <p className="text-[#A7B1C6] max-w-2xl mx-auto mb-4">
              From launch detection to position management, every step is optimized for speed, accuracy, and risk management. Here's the complete flow.
            </p>
            <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#0B0F1C] border border-[#FF4757]/20 w-fit mx-auto mb-8">
              <span className="text-[#A7B1C6] text-xs">Powered by</span>
              <span className="font-display font-bold text-[#FF4757] text-sm">Moltbot</span>
              <span className="text-[#A7B1C6] text-xs">Engine</span>
            </div>

            {/* Stats bar */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="font-display text-2xl font-bold text-[#FF4757]">{stat.value}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#A7B1C6]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Flow diagram */}
          <div className="relative mb-16">
            {/* Connection line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF4757]/20 via-[#FF4757]/10 to-transparent hidden md:block" />

            {/* Phases */}
            <div className="space-y-12">
              {phases.map((phase, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 1 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Phase number indicator */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#0B0F1C] border-2 items-center justify-center z-10" style={{ borderColor: phase.color }}>
                    <span className="font-display font-bold text-xl" style={{ color: phase.color }}>{phase.phase}</span>
                  </div>

                  {/* Content card */}
                  <div className={`flex-1 ${index % 2 === 1 ? 'md:pr-16' : 'md:pl-16'}`}>
                    <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6 md:p-8 hover:border-[#FF4757]/30 transition-colors">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-6">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${phase.color}15` }}
                        >
                          <phase.icon className="w-6 h-6" style={{ color: phase.color }} />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-mono text-xs uppercase tracking-wider md:hidden" style={{ color: phase.color }}>
                              Phase {phase.phase}
                            </span>
                          </div>
                          <h2 className="font-display font-bold text-xl md:text-2xl text-[#F2F5FF]">
                            {phase.title}
                          </h2>
                          <p className="font-mono text-xs uppercase tracking-wider text-[#A7B1C6]">
                            {phase.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-[#A7B1C6] text-sm mb-6 leading-relaxed">
                        {phase.description}
                      </p>

                      {/* Details grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {phase.details.map((detail, dIndex) => (
                          <div key={dIndex} className="bg-[#070A12] rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <CheckCircle className="w-4 h-4" style={{ color: phase.color }} />
                              <h3 className="font-medium text-sm text-[#F2F5FF]">{detail.title}</h3>
                            </div>
                            <p className="text-[#A7B1C6] text-xs leading-relaxed">
                              {detail.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Spacer for alternating layout */}
                  <div className="hidden md:block flex-1" />
                </div>
              ))}
            </div>
          </div>

          {/* Architecture section */}
          <div className="bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-8 mb-12">
            <div className="text-center mb-8">
              <h2 className="font-display text-2xl font-bold uppercase mb-2">System Architecture</h2>
              <p className="text-[#A7B1C6] text-sm">Built for reliability and performance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Database,
                  title: 'Distributed Infrastructure',
                  description: 'Cloud infrastructure with redundancy and automatic failover to maintain reliable uptime.'
                },
                {
                  icon: Lock,
                  title: 'Security First',
                  description: 'End-to-end encryption, secure key management, and regular third-party security audits protect your assets.'
                },
                {
                  icon: Clock,
                  title: 'Real-Time Processing',
                  description: 'Event-driven architecture processes thousands of events per second with sub-millisecond internal latency.'
                }
              ].map((item, index) => (
                <div key={index} className="text-center p-6">
                  <div className="w-14 h-14 rounded-xl bg-[#FF4757]/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-7 h-7 text-[#FF4757]" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-[#A7B1C6] text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Moltbot Agent Enhancement */}
          <div className="bg-gradient-to-br from-[#FF4757]/10 via-[#0B0F1C] to-[#0B0F1C] border border-[#FF4757]/30 rounded-2xl p-8 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-2xl bg-[#FF4757]/20 flex items-center justify-center border border-[#FF4757]/30">
                  <LinkIcon className="w-10 h-10 text-[#FF4757]" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF4757]">Enhance Your Flow</span>
                  <span className="px-2 py-0.5 bg-[#FF4757]/20 rounded text-[10px] font-mono uppercase text-[#FF4757]">Pro</span>
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold mb-3">Connect Your Moltbot Agent</h3>
                <p className="text-[#A7B1C6] text-sm leading-relaxed">
                  Amplify every stage of the ClenchBot flow by linking your personal Moltbot agent. Get enhanced AI analysis at each phase, custom decision logic, and priority processing across all 6 stages. Your agent works in parallel with our infrastructure, providing a second layer of intelligence that adapts to your trading style.
                </p>
              </div>
              <div className="flex-shrink-0">
                <Link
                  to="/docs"
                  className="inline-flex items-center gap-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider px-6 py-4 rounded-xl hover:bg-[#FF4757]/90 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold uppercase mb-4">Ready to Get Started?</h2>
            <p className="text-[#A7B1C6] text-sm mb-6 max-w-lg mx-auto">
              Join the waitlist to be among the first to access ClenchBot when we expand capacity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-[#FF4757]/90 transition-colors"
              >
                Join Waitlist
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
