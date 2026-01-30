import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ArrowLeft,
  Lock,
  BookOpen,
  Zap,
  Shield,
  Settings,
  Terminal,
  ChevronRight,
  Check,
  Eye,
  EyeOff,
  Cpu,
  Link as LinkIcon
} from 'lucide-react';

export default function Docs() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isWaitlisted, setIsWaitlisted] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // For demo purposes - in production this would be a real API call
    if (email && password.length >= 6) {
      // Show waitlist message - currently at capacity
      setIsWaitlisted(true);
    } else {
      setError('Please enter a valid email and password (min 6 characters)');
    }

    setIsLoading(false);
  };

  const previewSections = [
    {
      icon: Zap,
      title: 'Quick Start',
      description: 'Get ClenchBot running in under 5 minutes',
      preview: true,
    },
    {
      icon: Settings,
      title: 'Configuration',
      description: 'Customize filters, thresholds, and execution rules',
      preview: false,
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Set up auto-rug detection and position limits',
      preview: false,
    },
    {
      icon: Terminal,
      title: 'API Reference',
      description: 'Full API documentation for advanced integrations',
      preview: false,
    },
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
              <BookOpen className="w-5 h-5 text-[#FF4757]" />
              <span className="font-display font-bold text-lg">Documentation</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[#A7B1C6]">
            <Lock className="w-4 h-4" />
            <span className="font-mono text-xs uppercase tracking-wider">Sign up to unlock</span>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
              Documentation
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold uppercase mb-4">
              Learn ClenchBot
            </h1>
            <p className="text-[#A7B1C6] max-w-xl mx-auto mb-4">
              Everything you need to deploy, configure, and master autonomous trading with ClenchBot.
            </p>
            <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#0B0F1C] border border-[#FF4757]/20 w-fit mx-auto">
              <span className="text-[#A7B1C6] text-xs">Built on</span>
              <span className="font-display font-bold text-[#FF4757] text-sm">Moltbot</span>
              <span className="text-[#A7B1C6] text-xs">Infrastructure</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left: Documentation Preview */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Start Preview - Fully visible */}
              <div className="bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF4757]/10 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-[#FF4757]" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-xl">Quick Start Guide</h2>
                    <p className="text-[#A7B1C6] text-sm">Get up and running in minutes</p>
                  </div>
                  <span className="ml-auto px-3 py-1 rounded-full bg-[#FF4757]/10 text-[#FF4757] font-mono text-xs uppercase">
                    Preview
                  </span>
                </div>

                <div className="space-y-4 text-[#A7B1C6]">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#FF4757] text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h3 className="text-[#F2F5FF] font-medium mb-1">Install ClenchBot CLI</h3>
                      <div className="bg-[#070A12] rounded-lg p-3 font-mono text-sm">
                        <code className="text-[#FF4757]">npm install -g @clenchbot/cli</code>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#FF4757] text-xs font-bold">2</span>
                    </div>
                    <div>
                      <h3 className="text-[#F2F5FF] font-medium mb-1">Authenticate with your API key</h3>
                      <div className="bg-[#070A12] rounded-lg p-3 font-mono text-sm">
                        <code className="text-[#FF4757]">clenchbot auth --key </code>
                        <code className="text-[#FF5A7B] bg-[#FF5A7B]/10 px-2 py-0.5 rounded">YOUR_API_KEY</code>
                      </div>
                      <div className="mt-2 flex items-center gap-2 text-xs">
                        <Lock className="w-3 h-3 text-[#FFD166]" />
                        <span className="text-[#FFD166]">Sign up to get your API key</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#FF4757] text-xs font-bold">3</span>
                    </div>
                    <div>
                      <h3 className="text-[#F2F5FF] font-medium mb-1">Initialize your config</h3>
                      <div className="bg-[#070A12] rounded-lg p-3 font-mono text-sm">
                        <code className="text-[#FF4757]">clenchbot init</code>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-[#FF4757] text-xs font-bold">4</span>
                    </div>
                    <div>
                      <h3 className="text-[#F2F5FF] font-medium mb-1">Start monitoring</h3>
                      <div className="bg-[#070A12] rounded-lg p-3 font-mono text-sm">
                        <code className="text-[#FF4757]">clenchbot start</code>
                      </div>
                      <p className="text-sm mt-2 text-[#A7B1C6]">Requires valid API key to connect to ClenchBot servers</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Moltbot Agent Integration Section */}
              <div className="bg-gradient-to-br from-[#FF4757]/10 to-[#0B0F1C] border border-[#FF4757]/30 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF4757]/20 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-[#FF4757]" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold text-xl">Moltbot Agent Integration</h2>
                    <p className="text-[#A7B1C6] text-sm">Connect your agent for enhanced capabilities</p>
                  </div>
                  <span className="ml-auto px-3 py-1 rounded-full bg-[#FF4757]/20 text-[#FF4757] font-mono text-xs uppercase">
                    Pro Feature
                  </span>
                </div>

                <div className="space-y-4 text-[#A7B1C6]">
                  <p className="text-sm leading-relaxed">
                    Supercharge your ClenchBot instance by connecting your personal Moltbot agent. This unlocks advanced AI-powered decision making, custom strategy execution, and priority access to our trading infrastructure.
                  </p>

                  <div className="bg-[#070A12] rounded-lg p-4 border border-[#FF4757]/10">
                    <h3 className="text-[#F2F5FF] font-medium mb-3 flex items-center gap-2">
                      <LinkIcon className="w-4 h-4 text-[#FF4757]" />
                      Linking Your Agent
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[#FF4757] text-[10px] font-bold">1</span>
                        </div>
                        <div className="font-mono text-sm">
                          <code className="text-[#FF4757]">clenchbot agent link --id </code>
                          <code className="text-[#FF5A7B] bg-[#FF5A7B]/10 px-2 py-0.5 rounded">YOUR_MOLTBOT_ID</code>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[#FF4757] text-[10px] font-bold">2</span>
                        </div>
                        <div className="font-mono text-sm">
                          <code className="text-[#FF4757]">clenchbot agent verify</code>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-[#FF4757]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-[#FF4757] text-[10px] font-bold">3</span>
                        </div>
                        <div className="font-mono text-sm">
                          <code className="text-[#FF4757]">clenchbot start --agent-mode</code>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#070A12] rounded-lg p-3 border border-[#FF4757]/10">
                      <p className="font-display font-bold text-[#FF4757] text-lg">Enhanced</p>
                      <p className="text-[10px] font-mono uppercase text-[#A7B1C6]">Processing</p>
                    </div>
                    <div className="bg-[#070A12] rounded-lg p-3 border border-[#FF4757]/10">
                      <p className="font-display font-bold text-[#FF4757] text-lg">Custom</p>
                      <p className="text-[10px] font-mono uppercase text-[#A7B1C6]">Strategies</p>
                    </div>
                    <div className="bg-[#070A12] rounded-lg p-3 border border-[#FF4757]/10">
                      <p className="font-display font-bold text-[#FF4757] text-lg">Priority</p>
                      <p className="text-[10px] font-mono uppercase text-[#A7B1C6]">Signals</p>
                    </div>
                    <div className="bg-[#070A12] rounded-lg p-3 border border-[#FF4757]/10">
                      <p className="font-display font-bold text-[#FF4757] text-lg">Direct</p>
                      <p className="text-[10px] font-mono uppercase text-[#A7B1C6]">Agent Sync</p>
                    </div>
                  </div>

                  <p className="text-xs text-[#A7B1C6]">
                    Don't have a Moltbot agent? <a href="https://moltbot.io" target="_blank" rel="noopener noreferrer" className="text-[#FF4757] hover:underline">Get one at moltbot.io</a>
                  </p>
                </div>
              </div>

              {/* Locked Sections */}
              <div className="relative">
                {/* Blurred content */}
                <div className="space-y-4 filter blur-sm pointer-events-none select-none">
                  {previewSections.slice(1).map((section, index) => (
                    <div
                      key={index}
                      className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FF4757]/10 flex items-center justify-center">
                          <section.icon className="w-5 h-5 text-[#FF4757]" />
                        </div>
                        <div>
                          <h2 className="font-display font-semibold text-lg">{section.title}</h2>
                          <p className="text-[#A7B1C6] text-sm">{section.description}</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-[#A7B1C6] ml-auto" />
                      </div>
                    </div>
                  ))}

                  {/* Fake additional content */}
                  <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6">
                    <h3 className="font-display font-semibold mb-3">Advanced Strategies</h3>
                    <p className="text-[#A7B1C6] text-sm mb-4">
                      Learn how to create custom trading strategies with our powerful rule engine...
                    </p>
                    <div className="h-32 bg-[#070A12] rounded-lg" />
                  </div>
                </div>

                {/* Lock overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-[#070A12] via-[#070A12]/80 to-transparent">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-[#FF4757]/10 flex items-center justify-center mx-auto mb-4">
                      <Lock className="w-8 h-8 text-[#FF4757]" />
                    </div>
                    <h3 className="font-display font-semibold text-xl mb-2">
                      Sign up to unlock full docs
                    </h3>
                    <p className="text-[#A7B1C6] text-sm">
                      Create a free account to access all documentation
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Sign Up Form */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-6">
                {isWaitlisted ? (
                  <>
                    {/* Waitlist confirmation */}
                    <div className="text-center py-4">
                      <div className="w-16 h-16 rounded-full bg-[#FFD166]/10 flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-8 h-8 text-[#FFD166]" />
                      </div>
                      <h2 className="font-display font-semibold text-xl mb-2">
                        You're on the Waitlist!
                      </h2>
                      <p className="text-[#A7B1C6] text-sm mb-4">
                        We're currently at capacity for new users. We're working hard to expand and will notify you at <span className="text-[#FF4757]">{email}</span> as soon as a spot opens up.
                      </p>
                      <div className="bg-[#070A12] rounded-lg p-4 mb-4">
                        <p className="text-[#FFD166] text-xs font-mono uppercase tracking-wider mb-2">
                          Estimated Wait Time
                        </p>
                        <p className="text-[#F2F5FF] text-lg font-display font-semibold">
                          1-2 Weeks
                        </p>
                      </div>
                      <p className="text-[#A7B1C6] text-xs">
                        Join our Discord for updates and early access opportunities.
                      </p>
                      <a
                        href="https://discord.gg/clenchbot"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-lg bg-[#FF4757]/10 text-[#FF4757] text-sm font-mono uppercase tracking-wider hover:bg-[#FF4757]/20 transition-colors"
                      >
                        Join Discord
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="font-display font-semibold text-xl mb-2">
                      Unlock Full Access
                    </h2>
                    <p className="text-[#A7B1C6] text-sm mb-6">
                      Create a free account to access complete documentation, tutorials, and API reference.
                    </p>

                    <form onSubmit={handleSignUp} className="space-y-4">
                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-[#A7B1C6] mb-2">
                          Email
                        </label>
                        <Input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="bg-[#070A12] border-[#FF4757]/20 focus:border-[#FF4757] text-[#F2F5FF] placeholder:text-[#A7B1C6]/50"
                          required
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-xs uppercase tracking-wider text-[#A7B1C6] mb-2">
                          Password
                        </label>
                        <div className="relative">
                          <Input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 6 characters"
                            className="bg-[#070A12] border-[#FF4757]/20 focus:border-[#FF4757] text-[#F2F5FF] placeholder:text-[#A7B1C6]/50 pr-10"
                            required
                            minLength={6}
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A7B1C6] hover:text-[#FF4757] transition-colors"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {error && (
                        <p className="text-red-400 text-sm">{error}</p>
                      )}

                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full bg-[#FF4757] text-[#070A12] hover:bg-[#FF4757]/90 font-display font-semibold uppercase tracking-wider py-5"
                      >
                        {isLoading ? 'Creating account...' : 'Sign Up Free'}
                      </Button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-[#FF4757]/10">
                      <p className="text-[#A7B1C6] text-xs text-center mb-4">
                        What you'll get:
                      </p>
                      <ul className="space-y-2">
                        {[
                          'Your personal API key',
                          'Full documentation access',
                          'API reference & examples',
                          'Community Discord access',
                        ].map((item, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-[#FF4757]" />
                            <span className="text-[#A7B1C6]">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-[#A7B1C6] text-xs text-center mt-6">
                      Already have an account?{' '}
                      <button className="text-[#FF4757] hover:underline">
                        Sign in
                      </button>
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
