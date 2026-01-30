import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import {
  ArrowLeft,
  Mail,
  Send,
  CheckCircle,
  Zap,
  Shield,
  Clock
} from 'lucide-react';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [showTelegramComingSoon, setShowTelegramComingSoon] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRegistered(true);
    setIsLoading(false);
  };

  const handleTelegramConnect = () => {
    setShowTelegramComingSoon(true);
  };

  return (
    <div className="min-h-screen bg-[#070A12] text-[#F2F5FF] flex flex-col">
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
              <span className="font-display font-bold text-lg">ClenchBot</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center pt-20 pb-12 px-6">
        <div className="w-full max-w-md">
          {!isRegistered ? (
            <>
              {/* Sign up form */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-full bg-[#FF4757]/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-[#FF4757]" />
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold uppercase mb-3">
                  Get Early Access
                </h1>
                <p className="text-[#A7B1C6] text-sm mb-3">
                  Join the waitlist for ClenchBot and be first in line when we expand capacity.
                </p>
                <div className="flex items-center justify-center gap-2 text-xs">
                  <span className="text-[#A7B1C6]">Powered by</span>
                  <span className="font-display font-bold text-[#FF4757]">Moltbot</span>
                </div>
              </div>

              <div className="bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-6 mb-6">
                {/* Email option */}
                <form onSubmit={handleEmailSubmit} className="mb-6">
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#A7B1C6] mb-2">
                    Email Address
                  </label>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7B1C6]" />
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="bg-[#070A12] border-[#FF4757]/20 focus:border-[#FF4757] text-[#F2F5FF] placeholder:text-[#A7B1C6]/50 pl-10"
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading || !email}
                      className="px-6 py-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider rounded-md hover:bg-[#FF4757]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? '...' : 'Join'}
                    </button>
                  </div>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 h-px bg-[#FF4757]/10" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#A7B1C6]">Or</span>
                  <div className="flex-1 h-px bg-[#FF4757]/10" />
                </div>

                {/* Telegram option */}
                {showTelegramComingSoon ? (
                  <div className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#0088cc]/5 border border-[#0088cc]/20 rounded-xl">
                    <Send className="w-5 h-5 text-[#0088cc]/50" />
                    <span className="text-[#0088cc] font-display font-semibold text-sm uppercase tracking-wider">
                      Coming Soon
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={handleTelegramConnect}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#0088cc]/10 border border-[#0088cc]/30 text-[#0088cc] font-display font-semibold text-sm uppercase tracking-wider rounded-xl hover:bg-[#0088cc]/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                    Connect Telegram
                  </button>
                )}
              </div>

              {/* Benefits */}
              <div className="space-y-3">
                {[
                  { icon: Zap, text: 'Priority access when spots open' },
                  { icon: Shield, text: 'Exclusive early-bird pricing' },
                  { icon: Clock, text: 'First to know about updates' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-[#A7B1C6]">
                    <div className="w-8 h-8 rounded-lg bg-[#FF4757]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-[#FF4757]" />
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Success state */}
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-[#FF4757]/10 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-[#FF4757]" />
                </div>
                <h1 className="font-display text-3xl md:text-4xl font-bold uppercase mb-3">
                  You're on the List!
                </h1>
                <p className="text-[#A7B1C6] text-sm mb-8 max-w-sm mx-auto">
                  Your interest has been registered. We're currently at capacity, but we're working hard to expand and will notify you as soon as a spot opens up.
                </p>

                <div className="bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <Mail className="w-5 h-5 text-[#FF4757]" />
                    <span className="text-[#F2F5FF] font-medium">{email}</span>
                  </div>

                  <div className="bg-[#070A12] rounded-lg p-4 mb-4">
                    <p className="text-[#FFD166] text-xs font-mono uppercase tracking-wider mb-2">
                      Estimated Wait Time
                    </p>
                    <p className="text-[#F2F5FF] text-2xl font-display font-bold">
                      1-2 Weeks
                    </p>
                  </div>

                  <p className="text-[#A7B1C6] text-xs">
                    We're onboarding users in batches to ensure the best experience for everyone.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/"
                    className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-[#FF4757]/40 text-[#FF4757] font-display font-semibold text-sm uppercase tracking-wider rounded-xl hover:bg-[#FF4757]/10 transition-colors"
                  >
                    Back to Home
                  </Link>
                  <a
                    href="https://discord.gg/clenchbot"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider rounded-xl hover:bg-[#FF4757]/90 transition-colors"
                  >
                    Join Discord
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 px-6 border-t border-[#FF4757]/10">
        <p className="text-center text-[#A7B1C6] text-xs">
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </p>
      </footer>
    </div>
  );
}
