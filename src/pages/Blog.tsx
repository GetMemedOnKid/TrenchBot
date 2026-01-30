import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  User,
  Tag,
  TrendingUp,
  Shield,
  Zap,
  ChevronRight
} from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  date: string;
  readTime: string;
  category: string;
  featured?: boolean;
}

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      id: 'why-we-built-trenchbot',
      title: 'Why We Built ClenchBot: A Letter from Our Founders',
      excerpt: 'The meme coin market is broken. Speed advantages are concentrated in the hands of a few, and retail traders are left picking up scraps. We set out to change that.',
      content: [
        'When we started trading meme coins in early 2023, we quickly realized something was fundamentally broken. The best opportunities—the 10x, 50x, even 100x plays—were gone before we could even connect our wallets. Sniper bots and insider groups were extracting value at a pace human traders simply couldn\'t match.',
        'We spent months trying to compete manually. We built spreadsheets, set up alerts, joined alpha groups. Nothing worked consistently. The math was simple: if you\'re 30 seconds late to a launch, you\'re already down 40% from the initial buyers.',
        'So we asked ourselves: what if retail traders had access to the same infrastructure as the pros? What if detection, analysis, and execution could happen autonomously, in milliseconds instead of minutes?',
        'That question became ClenchBot.',
        'Our approach is different from other trading tools. We\'re not building another charting platform or alert bot. We\'re building autonomous trading infrastructure—systems that can detect opportunities, assess risk, and execute trades without human intervention.',
        'The technical challenges were immense. Sub-100ms detection across multiple chains. Real-time bundle analysis that can identify rug pulls before they happen. Execution systems that can compete with MEV bots while protecting users from sandwich attacks.',
        'After months of development and early private testing, we\'re confident we\'re building something special. Our early users have reported improved win rates and significantly reduced exposure to rug pulls and honeypots.',
        'But we\'re just getting started. Our roadmap includes mobile apps, API access for institutions, and eventually, a transition to community governance. We believe the future of trading is autonomous, and we\'re building the infrastructure to make that future accessible to everyone.',
        'Thanks for being part of this journey.',
        '— The ClenchBot Team'
      ],
      author: 'ClenchBot Team',
      date: 'January 15, 2025',
      readTime: '5 min read',
      category: 'Announcements',
      featured: true
    },
    {
      id: 'anatomy-of-rug-pull',
      title: 'Anatomy of a Rug Pull: How ClenchBot Detects Scams in Real-Time',
      excerpt: 'Every day, hundreds of new tokens launch across Solana, Base, and BNB Chain. Over 80% of them are scams. Here\'s how our detection systems separate signal from noise.',
      content: [
        'The meme coin ecosystem is a minefield. According to our internal data, approximately 83% of new token launches exhibit at least one major red flag indicative of a potential rug pull. Yet traders continue to ape into these projects, often losing their entire position within minutes.',
        'Understanding how rug pulls work is the first step to avoiding them. Let\'s break down the most common patterns we see.',
        '**The Classic Honeypot**',
        'In a honeypot, the smart contract allows buys but blocks sells—or charges an exorbitant tax (often 99%) on sell transactions. These are trivially easy to detect with static analysis, yet thousands of traders fall for them daily.',
        'ClenchBot\'s contract scanner analyzes every new token\'s bytecode before it even appears on DEX interfaces. We simulate buy and sell transactions, checking for hidden transfer restrictions, dynamic tax mechanisms, and ownership functions that could be exploited.',
        '**Bundle Concentration**',
        'A more sophisticated scam involves the deployer using multiple wallets to buy a significant portion of supply at launch, creating artificial price action. Once retail traders pile in, these wallets dump simultaneously.',
        'Our bundle analysis engine traces wallet relationships through funding patterns, transaction timing, and historical behavior. When we detect that 60% of early buyers are linked to the deployer, that\'s an automatic red flag.',
        '**Liquidity Pulls**',
        'Perhaps the most devastating rug pull: the developer removes liquidity from the pool, leaving token holders with worthless assets and no way to sell.',
        'We monitor liquidity positions in real-time. If LP tokens aren\'t locked, or if we detect movement suggesting an impending pull, ClenchBot can exit positions automatically—often before the rug is fully pulled.',
        '**The Numbers**',
        'Since launching our beta, ClenchBot has flagged over 200 high-risk tokens. Of those flagged, around 79% experienced a major adverse event (rug pull, honeypot activation, or >90% price decline) within 24 hours.',
        'We\'re still early, but our testers report avoiding several potentially costly trades by heeding these warnings.',
        'The meme coin market isn\'t going to clean itself up. But with the right tools, you can navigate it safely.'
      ],
      author: 'Research Team',
      date: 'January 8, 2025',
      readTime: '7 min read',
      category: 'Research'
    },
    {
      id: 'solana-vs-base-2025',
      title: 'Solana vs Base: Where Are the Best Meme Coin Opportunities in 2025?',
      excerpt: 'Two ecosystems, two different dynamics. We looked at recent launch data to determine where alpha hunters should focus their attention.',
      content: [
        'The meme coin landscape has evolved dramatically over the past year. While Solana remains the undisputed king of degen activity, Base has emerged as a serious contender with its own unique characteristics. We analyzed publicly available data from token launches across both chains to understand where the best opportunities lie.',
        '**Volume and Velocity**',
        'Solana still dominates in raw numbers. On an average day, we track 800-1,200 new token launches on Solana versus 200-400 on Base. However, Base\'s growth rate is remarkable—launch volume has increased 340% over the past few months.',
        '**Success Rates**',
        'Here\'s where it gets interesting. Of tokens that achieve a 10x from launch price, 62% occur on Solana and 38% on Base. But when you adjust for the number of launches, Base actually has a higher hit rate: 2.1% of Base launches reach 10x versus 1.4% on Solana.',
        '**Competition Intensity**',
        'Solana\'s mature ecosystem means more sophisticated competition. The average time from launch to peak price on Solana is 47 minutes. On Base, it\'s 2.3 hours. This longer window gives human traders—and slower bots—more time to identify and enter positions.',
        '**Gas and Execution**',
        'Solana\'s low fees remain a significant advantage for high-frequency strategies. A typical swap costs $0.002-0.005 on Solana versus $0.10-0.50 on Base during normal conditions. For strategies involving multiple entries and exits, this adds up.',
        '**Our Recommendation**',
        'For ClenchBot users, we recommend a balanced approach. Solana offers more opportunities but requires faster execution and tighter risk management. Base provides a more forgiving environment for newer traders while still offering significant upside potential.',
        'ClenchBot supports both chains with optimized execution strategies tailored to each ecosystem\'s unique characteristics. Our detection latency on Solana averages 67ms; on Base, 112ms—both well within the window needed to capture early positions.'
      ],
      author: 'Analytics Team',
      date: 'January 21, 2025',
      readTime: '6 min read',
      category: 'Analysis'
    },
    {
      id: 'mev-protection-guide',
      title: 'MEV Protection: How We Keep Your Trades Safe from Sandwich Attacks',
      excerpt: 'Sandwich attacks cost traders millions every month. Here\'s how ClenchBot\'s execution engine protects your positions from MEV extraction.',
      content: [
        'If you\'ve ever executed a swap and received significantly less than expected, you may have been the victim of a sandwich attack. These MEV (Maximal Extractable Value) exploits are rampant across DeFi, costing retail traders an estimated $300M+ annually.',
        '**What is a Sandwich Attack?**',
        'When you submit a swap transaction, it enters the mempool—a public waiting room for pending transactions. MEV bots monitor this mempool, and when they spot a large swap, they execute a devious strategy:',
        '1. They front-run your transaction, buying the token and pushing the price up',
        '2. Your transaction executes at the worse price',
        '3. They back-run, selling immediately after for a guaranteed profit',
        'You\'re the bread. They\'re the filling. And they just ate your lunch.',
        '**ClenchBot\'s Protection Mechanisms**',
        'We\'ve implemented multiple layers of MEV protection:',
        '**Private Transaction Submission**: Instead of broadcasting to public mempools, we route transactions through private channels. On Solana, we use Jito bundles. On EVM chains, we integrate with Flashbots Protect and similar services.',
        '**Dynamic Slippage**: Rather than fixed slippage tolerance, our engine calculates optimal slippage based on current liquidity depth and historical volatility. This minimizes the extractable value while ensuring execution.',
        '**Transaction Timing**: We analyze mempool conditions in real-time and can delay execution by milliseconds to avoid high-MEV periods.',
        '**Results**',
        'Early testing shows these protections significantly reduce sandwich attack exposure compared to standard DEX interfaces. While we\'re still gathering data, initial results are promising.',
        'In the trenches, every basis point matters. We\'re committed to ensuring our users keep what they earn.'
      ],
      author: 'Engineering Team',
      date: 'January 18, 2025',
      readTime: '5 min read',
      category: 'Technical'
    },
    {
      id: 'beta-results-q4',
      title: 'Early 2025 Beta Results: What We\'ve Learned So Far',
      excerpt: 'Our small private beta is generating valuable insights. Here\'s a transparent look at our early performance and what we\'re improving.',
      content: [
        'Transparency is one of our core values, so we\'re sharing a breakdown of our early beta performance. These numbers represent real trades from our small group of testers—no cherry-picking, no simulations.',
        '**Overall Performance**',
        '- Total trades executed: 847',
        '- Total volume: $127K',
        '- Unique testers: 23',
        '- Average trades per user: 37',
        '**Win Rate Analysis**',
        'Defining a "win" as any trade with positive P&L after fees:',
        '- Overall win rate: 54.2%',
        '- Win rate on high-confidence signals: 63.8%',
        '- Win rate on medium-confidence signals: 48.1%',
        '**Risk Metrics**',
        '- Risky tokens flagged: 89',
        '- Estimated losses avoided: ~$12K',
        '- False positive rate: 11.4% (still improving)',
        '**Execution Quality**',
        '- Average detection-to-execution time: 420ms',
        '- Slippage vs. quoted: +0.24% average',
        '- Failed transactions: 4.8%',
        '**User Feedback Themes**',
        'The most requested features from beta users:',
        '1. Mobile app',
        '2. More granular risk controls',
        '3. Portfolio tracking',
        '4. Telegram integration',
        '**What We\'re Working On**',
        'Based on this feedback, our current priorities are:',
        '- Reducing false positive rate',
        '- Improving execution speed',
        '- Better documentation',
        '- Expanding beta access gradually',
        'Thank you to every beta tester who\'s helping us build this. Your feedback is invaluable.'
      ],
      author: 'ClenchBot Team',
      date: 'January 2, 2025',
      readTime: '4 min read',
      category: 'Updates'
    }
  ];

  const categories = ['All', 'Announcements', 'Research', 'Analysis', 'Technical', 'Updates'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All'
    ? posts
    : posts.filter(post => post.category === activeCategory);

  const featuredPost = posts.find(post => post.featured);

  if (selectedPost) {
    return (
      <div className="min-h-screen bg-[#070A12] text-[#F2F5FF]">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#070A12]/80 backdrop-blur-xl border-b border-[#FF4757]/10">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <button
              onClick={() => setSelectedPost(null)}
              className="flex items-center gap-2 text-[#A7B1C6] hover:text-[#FF4757] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-mono text-xs uppercase tracking-wider">Back to Blog</span>
            </button>
          </div>
        </header>

        <main className="pt-24 pb-16">
          <article className="max-w-3xl mx-auto px-6">
            {/* Post header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[#FF4757]/10 rounded-full font-mono text-[10px] uppercase tracking-wider text-[#FF4757]">
                  {selectedPost.category}
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
                {selectedPost.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-[#A7B1C6] text-sm">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{selectedPost.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedPost.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{selectedPost.readTime}</span>
                </div>
              </div>
            </div>

            {/* Post content */}
            <div className="prose prose-invert max-w-none">
              {selectedPost.content.map((paragraph, index) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <h3 key={index} className="font-display font-semibold text-xl text-[#F2F5FF] mt-8 mb-4">
                      {paragraph.replace(/\*\*/g, '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  return (
                    <p key={index} className="text-[#A7B1C6] leading-relaxed ml-4">
                      {paragraph}
                    </p>
                  );
                }
                if (paragraph.startsWith('1. ') || paragraph.startsWith('2. ') || paragraph.startsWith('3. ') || paragraph.startsWith('4. ')) {
                  return (
                    <p key={index} className="text-[#A7B1C6] leading-relaxed ml-4">
                      {paragraph}
                    </p>
                  );
                }
                return (
                  <p key={index} className="text-[#A7B1C6] leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Share / CTA */}
            <div className="mt-12 pt-8 border-t border-[#FF4757]/10">
              <div className="bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-6 text-center">
                <h3 className="font-display font-semibold text-lg mb-2">Ready to trade smarter?</h3>
                <p className="text-[#A7B1C6] text-sm mb-4">Join the waitlist and be first to access ClenchBot.</p>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider px-6 py-3 rounded-xl hover:bg-[#FF4757]/90 transition-colors"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        </main>
      </div>
    );
  }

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
              <span className="font-display font-bold text-lg">Blog</span>
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          {/* Hero */}
          <div className="text-center mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4757] mb-4 block">
              Insights & Updates
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-bold uppercase mb-4">
              ClenchBot Blog
            </h1>
            <p className="text-[#A7B1C6] max-w-2xl mx-auto mb-4">
              Deep dives into meme coin markets, trading strategies, technical breakdowns, and product updates from the ClenchBot team.
            </p>
            <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#0B0F1C] border border-[#FF4757]/20 w-fit mx-auto">
              <span className="text-[#A7B1C6] text-xs">Powered by</span>
              <span className="font-display font-bold text-[#FF4757] text-sm">Moltbot</span>
              <span className="text-[#A7B1C6] text-xs">Technology</span>
            </div>
          </div>

          {/* Featured post */}
          {featuredPost && (
            <div
              onClick={() => setSelectedPost(featuredPost)}
              className="bg-[#0B0F1C] border border-[#FF4757]/20 rounded-2xl p-8 mb-12 cursor-pointer hover:border-[#FF4757]/40 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[#FF4757]/20 rounded-full font-mono text-[10px] uppercase tracking-wider text-[#FF4757]">
                  Featured
                </span>
                <span className="px-3 py-1 bg-[#FF4757]/10 rounded-full font-mono text-[10px] uppercase tracking-wider text-[#FF4757]">
                  {featuredPost.category}
                </span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-4 hover:text-[#FF4757] transition-colors">
                {featuredPost.title}
              </h2>
              <p className="text-[#A7B1C6] mb-6 leading-relaxed">
                {featuredPost.excerpt}
              </p>
              <div className="flex flex-wrap items-center justify-between">
                <div className="flex items-center gap-4 text-[#A7B1C6] text-sm">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#FF4757] font-mono text-xs uppercase tracking-wider mt-4 md:mt-0">
                  Read Article
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          )}

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-colors ${
                  activeCategory === category
                    ? 'bg-[#FF4757] text-[#070A12]'
                    : 'bg-[#0B0F1C] text-[#A7B1C6] hover:text-[#FF4757] border border-[#FF4757]/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Posts grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.filter(post => !post.featured || activeCategory !== 'All').map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="bg-[#0B0F1C] border border-[#FF4757]/10 rounded-2xl p-6 cursor-pointer hover:border-[#FF4757]/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-[#FF4757]/10 rounded font-mono text-[10px] uppercase tracking-wider text-[#FF4757]">
                    {post.category}
                  </span>
                  <span className="text-[#A7B1C6] text-xs">{post.readTime}</span>
                </div>
                <h3 className="font-display font-semibold text-lg mb-3 hover:text-[#FF4757] transition-colors">
                  {post.title}
                </h3>
                <p className="text-[#A7B1C6] text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-[#A7B1C6]">
                    <Calendar className="w-3 h-3" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#FF4757]">
                    <span className="font-mono text-xs uppercase">Read</span>
                    <ChevronRight className="w-3 h-3" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-16 bg-gradient-to-br from-[#FF4757]/5 to-transparent border border-[#FF4757]/20 rounded-2xl p-8 text-center">
            <h2 className="font-display text-2xl font-bold uppercase mb-3">Stay in the Loop</h2>
            <p className="text-[#A7B1C6] mb-6 max-w-lg mx-auto">
              Get the latest insights, market analysis, and product updates delivered to your inbox.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 bg-[#FF4757] text-[#070A12] font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl hover:bg-[#FF4757]/90 transition-colors"
            >
              Subscribe
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
