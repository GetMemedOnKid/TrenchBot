import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Shield,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Activity,
  Cpu,
  Radio,
  Target,
  Eye,
  Lock,
  Wallet,
  BarChart3,
  PieChart,
  RefreshCw,
  Bell,
  Settings,
  ChevronRight,
  Flame,
  Snowflake,
  CircleDot
} from 'lucide-react';

interface TokenSignal {
  id: string;
  token: string;
  chain: 'SOL' | 'BASE' | 'BNB';
  action: 'BUY' | 'WATCH' | 'AVOID';
  confidence: number;
  price: string;
  marketCap: string;
  holders: number;
  bundleRisk: 'Low' | 'Medium' | 'High';
  rugScore: number;
  timeAgo: string;
  priceChange: number;
}

interface RecentTrade {
  id: string;
  token: string;
  chain: 'SOL' | 'BASE' | 'BNB';
  type: 'BUY' | 'SELL';
  amount: string;
  price: string;
  pnl?: string;
  pnlPercent?: number;
  time: string;
  status: 'completed' | 'pending' | 'failed';
}

interface WalletHolding {
  token: string;
  chain: 'SOL' | 'BASE' | 'BNB';
  balance: string;
  value: string;
  avgEntry: string;
  currentPrice: string;
  pnl: string;
  pnlPercent: number;
}

export default function Demo() {
  const [activeTab, setActiveTab] = useState<'signals' | 'portfolio' | 'trades'>('signals');
  const [signals, setSignals] = useState<TokenSignal[]>([]);
  const [isScanning, setIsScanning] = useState(true);
  const [scanCount, setScanCount] = useState(1247);
  const [alertCount, setAlertCount] = useState(3);

  // Generate initial signals
  useEffect(() => {
    const initialSignals: TokenSignal[] = [
      {
        id: '1',
        token: '$CLAWD',
        chain: 'SOL',
        action: 'BUY',
        confidence: 94,
        price: '$0.00847',
        marketCap: '$2.4M',
        holders: 4127,
        bundleRisk: 'Low',
        rugScore: 8,
        timeAgo: '2m ago',
        priceChange: 127.4
      },
      {
        id: '2',
        token: '$MOLT',
        chain: 'SOL',
        action: 'BUY',
        confidence: 89,
        price: '$0.00234',
        marketCap: '$890K',
        holders: 2341,
        bundleRisk: 'Low',
        rugScore: 12,
        timeAgo: '5m ago',
        priceChange: 84.7
      },
      {
        id: '3',
        token: '$LOBSTR',
        chain: 'SOL',
        action: 'AVOID',
        confidence: 91,
        price: '$0.00067',
        marketCap: '$156K',
        holders: 89,
        bundleRisk: 'High',
        rugScore: 78,
        timeAgo: '8m ago',
        priceChange: -34.2
      },
      {
        id: '4',
        token: '$CLAW',
        chain: 'SOL',
        action: 'WATCH',
        confidence: 72,
        price: '$0.00123',
        marketCap: '$340K',
        holders: 1214,
        bundleRisk: 'Medium',
        rugScore: 34,
        timeAgo: '12m ago',
        priceChange: 18.1
      },
      {
        id: '5',
        token: '$MOLTAI',
        chain: 'SOL',
        action: 'BUY',
        confidence: 82,
        price: '$0.00089',
        marketCap: '$178K',
        holders: 856,
        bundleRisk: 'Low',
        rugScore: 15,
        timeAgo: '15m ago',
        priceChange: 56.8
      },
    ];
    setSignals(initialSignals);
  }, []);

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setScanCount(prev => prev + Math.floor(Math.random() * 3) + 1);

      // Occasionally add new signal
      if (Math.random() > 0.7) {
        const tokens = ['$CLAWD2', '$MOLTBOT', '$CLAWDAI', '$LOBSTRAI', '$CLAWDX', '$MOLTX', '$SHELLAI', '$CLAWDOG'];
        const chains: ('SOL' | 'BASE' | 'BNB')[] = ['SOL', 'SOL', 'SOL'];
        const actions: ('BUY' | 'WATCH' | 'AVOID')[] = ['BUY', 'WATCH', 'AVOID'];

        const newSignal: TokenSignal = {
          id: Date.now().toString(),
          token: tokens[Math.floor(Math.random() * tokens.length)],
          chain: chains[Math.floor(Math.random() * chains.length)],
          action: actions[Math.floor(Math.random() * actions.length)],
          confidence: Math.floor(Math.random() * 30) + 65,
          price: `$${(Math.random() * 0.01).toFixed(5)}`,
          marketCap: `$${Math.floor(Math.random() * 150) + 20}K`,
          holders: Math.floor(Math.random() * 400) + 50,
          bundleRisk: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)] as 'Low' | 'Medium' | 'High',
          rugScore: Math.floor(Math.random() * 80) + 5,
          timeAgo: 'Just now',
          priceChange: (Math.random() - 0.3) * 50
        };

        setSignals(prev => [newSignal, ...prev.slice(0, 9)]);
        if (newSignal.action === 'BUY') {
          setAlertCount(prev => prev + 1);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const recentTrades: RecentTrade[] = [
    { id: '1', token: '$CLAWD', chain: 'SOL', type: 'BUY', amount: '2.5 SOL', price: '$0.00412', time: '10:42 AM', status: 'completed' },
    { id: '2', token: '$MOLT', chain: 'SOL', type: 'BUY', amount: '1.2 SOL', price: '$0.00187', time: '10:38 AM', status: 'completed' },
    { id: '3', token: '$CLAWD', chain: 'SOL', type: 'SELL', amount: '50%', price: '$0.00847', pnl: '+$312.40', pnlPercent: 105.6, time: '10:21 AM', status: 'completed' },
    { id: '4', token: '$MOLTAI', chain: 'SOL', type: 'BUY', amount: '0.8 SOL', price: '$0.00045', time: '10:15 AM', status: 'completed' },
    { id: '5', token: '$CLAW', chain: 'SOL', type: 'SELL', amount: '100%', price: '$0.00156', pnl: '+$47.90', pnlPercent: 26.8, time: '09:58 AM', status: 'completed' },
    { id: '6', token: '$LOBSTR', chain: 'SOL', type: 'BUY', amount: '0.5 SOL', price: '$0.00078', time: '09:45 AM', status: 'pending' },
  ];

  const holdings: WalletHolding[] = [
    { token: '$CLAWD', chain: 'SOL', balance: '247,500', value: '$2,096.32', avgEntry: '$0.00412', currentPrice: '$0.00847', pnl: '+$1,076.32', pnlPercent: 105.6 },
    { token: '$MOLT', chain: 'SOL', balance: '189,200', value: '$442.93', avgEntry: '$0.00187', currentPrice: '$0.00234', pnl: '+$88.92', pnlPercent: 25.1 },
    { token: '$MOLTAI', chain: 'SOL', balance: '534,100', value: '$475.35', avgEntry: '$0.00045', currentPrice: '$0.00089', pnl: '+$235.04', pnlPercent: 97.8 },
    { token: '$CLAW', chain: 'SOL', balance: '156,000', value: '$191.88', avgEntry: '$0.00098', currentPrice: '$0.00123', pnl: '+$39.00', pnlPercent: 25.5 },
  ];

  const totalValue = holdings.reduce((sum, h) => sum + parseFloat(h.value.replace('$', '').replace(',', '')), 0);
  const totalPnl = holdings.reduce((sum, h) => sum + parseFloat(h.pnl.replace('$', '').replace('+', '').replace(',', '')), 0);
  const totalPnlPercent = (totalPnl / (totalValue - totalPnl)) * 100;

  const getActionColor = (action: string) => {
    switch (action) {
      case 'BUY': return 'text-green-400 bg-green-400/10 border-green-400/30';
      case 'AVOID': return 'text-red-400 bg-red-400/10 border-red-400/30';
      case 'WATCH': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      default: return 'text-gray-400';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-400';
      case 'Medium': return 'text-yellow-400';
      case 'High': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getChainColor = (chain: string) => {
    switch (chain) {
      case 'SOL': return 'bg-purple-500/20 text-purple-400';
      case 'BASE': return 'bg-blue-500/20 text-blue-400';
      case 'BNB': return 'bg-yellow-500/20 text-yellow-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-[#070A12] text-[#F2F5FF]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#070A12]/95 backdrop-blur-xl border-b border-[#FF4757]/20">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-[#A7B1C6] hover:text-[#FF4757] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-mono text-xs uppercase tracking-wider hidden sm:inline">Back</span>
            </Link>
            <div className="w-px h-6 bg-[#FF4757]/20" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF4757]/20 flex items-center justify-center">
                <Zap className="w-4 h-4 text-[#FF4757]" />
              </div>
              <div>
                <span className="font-display font-bold text-lg">ClenchBot</span>
                <span className="hidden sm:inline text-[#A7B1C6] text-xs ml-2">Live Dashboard</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Status indicators */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B0F1C] border border-[#FF4757]/10">
                <Radio className={`w-3 h-3 ${isScanning ? 'text-green-400 animate-pulse' : 'text-gray-500'}`} />
                <span className="font-mono text-[10px] uppercase text-[#A7B1C6]">
                  {isScanning ? 'Scanning' : 'Paused'}
                </span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0B0F1C] border border-[#FF4757]/10">
                <Activity className="w-3 h-3 text-[#FF4757]" />
                <span className="font-mono text-[10px] text-[#A7B1C6]">
                  <span className="text-[#FF4757] font-semibold">{scanCount.toLocaleString()}</span> scanned
                </span>
              </div>
            </div>

            {/* Notifications */}
            <button className="relative w-9 h-9 rounded-lg bg-[#0B0F1C] border border-[#FF4757]/10 flex items-center justify-center hover:border-[#FF4757]/30 transition-colors">
              <Bell className="w-4 h-4 text-[#A7B1C6]" />
              {alertCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF4757] text-[10px] font-bold flex items-center justify-center">
                  {alertCount}
                </span>
              )}
            </button>

            {/* Settings */}
            <button className="w-9 h-9 rounded-lg bg-[#0B0F1C] border border-[#FF4757]/10 flex items-center justify-center hover:border-[#FF4757]/30 transition-colors">
              <Settings className="w-4 h-4 text-[#A7B1C6]" />
            </button>

            {/* Wallet */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FF4757]/10 border border-[#FF4757]/30">
              <Wallet className="w-4 h-4 text-[#FF4757]" />
              <span className="font-mono text-xs text-[#FF4757]">0x7f...3a9d</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-20 pb-8 px-4">
        <div className="max-w-[1600px] mx-auto">
          {/* Top Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#A7B1C6] text-xs uppercase tracking-wider">Portfolio Value</span>
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
              <p className="font-display text-2xl font-bold">${totalValue.toFixed(2)}</p>
              <p className="text-green-400 text-sm font-mono">+${totalPnl.toFixed(2)} ({totalPnlPercent.toFixed(1)}%)</p>
            </div>

            <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#A7B1C6] text-xs uppercase tracking-wider">Today's P&L</span>
                <BarChart3 className="w-4 h-4 text-[#FF4757]" />
              </div>
              <p className="font-display text-2xl font-bold text-green-400">+$47.82</p>
              <p className="text-[#A7B1C6] text-sm font-mono">5 trades executed</p>
            </div>

            <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#A7B1C6] text-xs uppercase tracking-wider">Win Rate</span>
                <Target className="w-4 h-4 text-green-400" />
              </div>
              <p className="font-display text-2xl font-bold">68%</p>
              <p className="text-[#A7B1C6] text-sm font-mono">17/25 trades</p>
            </div>

            <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#A7B1C6] text-xs uppercase tracking-wider">Rugs Avoided</span>
                <Shield className="w-4 h-4 text-[#FF4757]" />
              </div>
              <p className="font-display text-2xl font-bold">12</p>
              <p className="text-[#A7B1C6] text-sm font-mono">~$340 saved</p>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Signals Feed */}
            <div className="lg:col-span-2 space-y-4">
              {/* Tab Navigation */}
              <div className="flex items-center gap-2 bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-1">
                {[
                  { id: 'signals', label: 'Live Signals', icon: Radio },
                  { id: 'portfolio', label: 'Portfolio', icon: PieChart },
                  { id: 'trades', label: 'Recent Trades', icon: Activity },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as typeof activeTab)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-mono text-xs uppercase tracking-wider transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#FF4757] text-[#070A12]'
                        : 'text-[#A7B1C6] hover:text-[#FF4757]'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Signals Tab */}
              {activeTab === 'signals' && (
                <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl overflow-hidden">
                  <div className="p-4 border-b border-[#FF4757]/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <CircleDot className="w-4 h-4 text-green-400 animate-pulse" />
                        <span className="font-display font-semibold">Live Token Signals</span>
                      </div>
                      <span className="px-2 py-0.5 bg-[#FF4757]/10 rounded text-[10px] font-mono text-[#FF4757]">
                        BETA
                      </span>
                    </div>
                    <button className="flex items-center gap-2 text-[#A7B1C6] hover:text-[#FF4757] transition-colors">
                      <RefreshCw className="w-4 h-4" />
                      <span className="font-mono text-xs hidden sm:inline">Refresh</span>
                    </button>
                  </div>

                  <div className="divide-y divide-[#FF4757]/5">
                    {signals.map((signal, index) => (
                      <div
                        key={signal.id}
                        className={`p-4 hover:bg-[#FF4757]/5 transition-colors ${index === 0 ? 'bg-[#FF4757]/5' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            {/* Action Badge */}
                            <div className={`px-2.5 py-1 rounded-lg border text-xs font-mono uppercase ${getActionColor(signal.action)}`}>
                              {signal.action}
                            </div>

                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-display font-semibold text-lg">{signal.token}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${getChainColor(signal.chain)}`}>
                                  {signal.chain}
                                </span>
                                {index === 0 && (
                                  <span className="px-1.5 py-0.5 bg-[#FF4757]/20 rounded text-[10px] font-mono text-[#FF4757] animate-pulse">
                                    NEW
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A7B1C6]">
                                <span>{signal.price}</span>
                                <span>MC: {signal.marketCap}</span>
                                <span>{signal.holders} holders</span>
                                <span className="flex items-center gap-1">
                                  <Shield className="w-3 h-3" />
                                  <span className={getRiskColor(signal.bundleRisk)}>{signal.bundleRisk} Risk</span>
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="text-right flex-shrink-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs text-[#A7B1C6]">Confidence</span>
                              <span className={`font-mono font-bold ${signal.confidence >= 80 ? 'text-green-400' : signal.confidence >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                                {signal.confidence}%
                              </span>
                            </div>
                            <div className={`flex items-center justify-end gap-1 text-sm ${signal.priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {signal.priceChange >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                              <span className="font-mono">{signal.priceChange >= 0 ? '+' : ''}{signal.priceChange.toFixed(1)}%</span>
                            </div>
                            <span className="text-[10px] text-[#A7B1C6]">{signal.timeAgo}</span>
                          </div>
                        </div>

                        {/* Rug Score Bar */}
                        <div className="mt-3 flex items-center gap-3">
                          <span className="text-[10px] text-[#A7B1C6] uppercase tracking-wider w-16">Rug Score</span>
                          <div className="flex-1 h-1.5 bg-[#1a1f2e] rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                signal.rugScore < 30 ? 'bg-green-400' : signal.rugScore < 60 ? 'bg-yellow-400' : 'bg-red-400'
                              }`}
                              style={{ width: `${signal.rugScore}%` }}
                            />
                          </div>
                          <span className={`font-mono text-xs ${signal.rugScore < 30 ? 'text-green-400' : signal.rugScore < 60 ? 'text-yellow-400' : 'text-red-400'}`}>
                            {signal.rugScore}/100
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Portfolio Tab */}
              {activeTab === 'portfolio' && (
                <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl overflow-hidden">
                  <div className="p-4 border-b border-[#FF4757]/10">
                    <span className="font-display font-semibold">Active Holdings</span>
                  </div>

                  <div className="divide-y divide-[#FF4757]/5">
                    {holdings.map((holding) => (
                      <div key={holding.token} className="p-4 hover:bg-[#FF4757]/5 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#FF4757]/10 flex items-center justify-center">
                              <span className="font-mono text-xs text-[#FF4757]">{holding.token.slice(1, 4)}</span>
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-display font-semibold">{holding.token}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${getChainColor(holding.chain)}`}>
                                  {holding.chain}
                                </span>
                              </div>
                              <span className="text-xs text-[#A7B1C6]">{holding.balance} tokens</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="font-mono font-semibold">{holding.value}</p>
                            <p className={`text-sm font-mono ${holding.pnlPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                              {holding.pnl} ({holding.pnlPercent >= 0 ? '+' : ''}{holding.pnlPercent}%)
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <span className="text-[#A7B1C6]">Avg Entry:</span>
                            <span className="ml-2 font-mono">{holding.avgEntry}</span>
                          </div>
                          <div>
                            <span className="text-[#A7B1C6]">Current:</span>
                            <span className="ml-2 font-mono">{holding.currentPrice}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Trades Tab */}
              {activeTab === 'trades' && (
                <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl overflow-hidden">
                  <div className="p-4 border-b border-[#FF4757]/10">
                    <span className="font-display font-semibold">Recent Trades</span>
                  </div>

                  <div className="divide-y divide-[#FF4757]/5">
                    {recentTrades.map((trade) => (
                      <div key={trade.id} className="p-4 hover:bg-[#FF4757]/5 transition-colors">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${trade.type === 'BUY' ? 'bg-green-400/10' : 'bg-red-400/10'}`}>
                              {trade.type === 'BUY' ? (
                                <ArrowDownRight className="w-5 h-5 text-green-400" />
                              ) : (
                                <ArrowUpRight className="w-5 h-5 text-red-400" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-display font-semibold">{trade.token}</span>
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${getChainColor(trade.chain)}`}>
                                  {trade.chain}
                                </span>
                                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono uppercase ${trade.type === 'BUY' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}`}>
                                  {trade.type}
                                </span>
                              </div>
                              <span className="text-xs text-[#A7B1C6]">{trade.amount} @ {trade.price}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            {trade.pnl ? (
                              <>
                                <p className={`font-mono font-semibold ${trade.pnlPercent && trade.pnlPercent >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                  {trade.pnl}
                                </p>
                                <p className="text-xs text-[#A7B1C6]">{trade.pnlPercent}%</p>
                              </>
                            ) : (
                              <p className={`text-xs font-mono uppercase ${trade.status === 'completed' ? 'text-green-400' : trade.status === 'pending' ? 'text-yellow-400' : 'text-red-400'}`}>
                                {trade.status}
                              </p>
                            )}
                            <p className="text-[10px] text-[#A7B1C6]">{trade.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-4">
              {/* Moltbot Agent Status */}
              <div className="bg-gradient-to-br from-[#FF4757]/10 to-[#0B0F1C] border border-[#FF4757]/30 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF4757]/20 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-[#FF4757]" />
                  </div>
                  <div>
                    <p className="font-display font-semibold">Moltbot Agent</p>
                    <p className="text-xs text-green-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Connected
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A7B1C6]">Agent ID</span>
                    <span className="font-mono text-xs">mlt_7x9f...2k4m</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A7B1C6]">Mode</span>
                    <span className="text-[#FF4757] font-mono text-xs">AUTONOMOUS</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A7B1C6]">Signals Today</span>
                    <span className="font-mono text-xs">47</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A7B1C6]">Accuracy</span>
                    <span className="font-mono text-xs text-green-400">71.2%</span>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-4">
                <h3 className="font-display font-semibold mb-4">Session Stats</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7B1C6] text-sm flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Tokens Analyzed
                    </span>
                    <span className="font-mono">{scanCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7B1C6] text-sm flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Rugs Detected
                    </span>
                    <span className="font-mono text-red-400">23</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7B1C6] text-sm flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Safe Tokens
                    </span>
                    <span className="font-mono text-green-400">156</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#A7B1C6] text-sm flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Avg Response
                    </span>
                    <span className="font-mono">89ms</span>
                  </div>
                </div>
              </div>

              {/* Risk Settings */}
              <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-4">
                <h3 className="font-display font-semibold mb-4">Risk Settings</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#A7B1C6] text-sm">Max Position Size</span>
                      <span className="font-mono text-xs">0.5 SOL</span>
                    </div>
                    <div className="h-2 bg-[#1a1f2e] rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-[#FF4757] rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#A7B1C6] text-sm">Min Confidence</span>
                      <span className="font-mono text-xs">70%</span>
                    </div>
                    <div className="h-2 bg-[#1a1f2e] rounded-full overflow-hidden">
                      <div className="h-full w-[70%] bg-green-400 rounded-full" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#A7B1C6] text-sm">Max Rug Score</span>
                      <span className="font-mono text-xs">35</span>
                    </div>
                    <div className="h-2 bg-[#1a1f2e] rounded-full overflow-hidden">
                      <div className="h-full w-[35%] bg-yellow-400 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Hot Tokens */}
              <div className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold flex items-center gap-2">
                    <Flame className="w-4 h-4 text-orange-400" />
                    Trending
                  </h3>
                  <span className="text-[10px] text-[#A7B1C6] uppercase">Last hour</span>
                </div>
                <div className="space-y-2">
                  {[
                    { token: '$CLAWD', change: '+247%', vol: '$1.2M' },
                    { token: '$MOLT', change: '+184%', vol: '$420K' },
                    { token: '$MOLTAI', change: '+98%', vol: '$89K' },
                  ].map((t) => (
                    <div key={t.token} className="flex items-center justify-between py-2">
                      <span className="font-mono text-sm">{t.token}</span>
                      <div className="text-right">
                        <span className="text-green-400 font-mono text-sm">{t.change}</span>
                        <p className="text-[10px] text-[#A7B1C6]">Vol: {t.vol}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-8 text-center">
            <p className="text-[#A7B1C6] text-sm mb-4">
              This is a demo preview. Join the waitlist to get access to the full ClenchBot experience.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-[#FF4757]/90 transition-colors"
            >
              Join Waitlist
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
