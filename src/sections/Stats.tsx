import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Scan, Shield, AlertTriangle, CheckCircle, Cpu } from 'lucide-react';

interface DetectionData {
  token: string;
  chain: string;
  status: 'safe' | 'risky' | 'analyzing';
  bundleConcentration: number;
  detectionTime: string;
  rugRisk: string;
}

const initialDetections: DetectionData[] = [
  { token: '$CLENCHBOT', chain: 'SOL', status: 'safe', bundleConcentration: 4, detectionTime: '31ms', rugRisk: 'Low' },
  { token: '$LOBSTER', chain: 'BASE', status: 'safe', bundleConcentration: 11, detectionTime: '67ms', rugRisk: 'Low' },
  { token: '$KRAKEN', chain: 'SOL', status: 'risky', bundleConcentration: 72, detectionTime: '44ms', rugRisk: 'High' },
  { token: '$CORAL', chain: 'BNB', status: 'analyzing', bundleConcentration: 19, detectionTime: '--', rugRisk: 'Med' },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const topImageRef = useRef<HTMLDivElement>(null);
  const bottomImageRef = useRef<HTMLDivElement>(null);
  const [detections, setDetections] = useState(initialDetections);

  // Simulate live detection updates
  useEffect(() => {
    const tokens = ['$SHRIMP', '$CRAB', '$SHELL', '$REEF', '$TIDE', '$ORCA', '$PEARL', '$ANCHOR', '$SQUID', '$WHALE', '$CORAL', '$KELP', '$BARNACLE', '$NAUTILUS'];
    const chains = ['SOL', 'BASE', 'BNB', 'SOL', 'SOL'];

    const interval = setInterval(() => {
      setDetections(prev => {
        const newDetections = [...prev];
        // Update analyzing items to complete
        const analyzingIndex = newDetections.findIndex(d => d.status === 'analyzing');
        if (analyzingIndex !== -1) {
          const isRisky = Math.random() > 0.6;
          newDetections[analyzingIndex] = {
            ...newDetections[analyzingIndex],
            status: isRisky ? 'risky' : 'safe',
            detectionTime: `${Math.floor(Math.random() * 80 + 40)}ms`,
          };
        }
        // Occasionally add new detection (keep $CLENCHBOT at top)
        if (Math.random() > 0.7) {
          const newToken: DetectionData = {
            token: tokens[Math.floor(Math.random() * tokens.length)],
            chain: chains[Math.floor(Math.random() * chains.length)],
            status: 'analyzing',
            bundleConcentration: Math.floor(Math.random() * 70 + 5),
            detectionTime: '--',
            rugRisk: Math.random() > 0.5 ? 'Low' : Math.random() > 0.5 ? 'Med' : 'High',
          };
          // Insert after $CLENCHBOT (index 1) to keep it at top
          newDetections.splice(1, 0, newToken);
          if (newDetections.length > 4) newDetections.pop();
        }
        // Ensure $CLENCHBOT stays at top and always safe
        const clenchIndex = newDetections.findIndex(d => d.token === '$CLENCHBOT');
        if (clenchIndex > 0) {
          const clench = newDetections.splice(clenchIndex, 1)[0];
          clench.status = 'safe';
          newDetections.unshift(clench);
        }
        return newDetections;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const dashboard = dashboardRef.current;
    const text = textRef.current;
    const topImage = topImageRef.current;
    const bottomImage = bottomImageRef.current;

    if (!section || !dashboard || !text || !topImage || !bottomImage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(dashboard,
              { x: -100, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
            );
            gsap.fromTo(text,
              { x: 100, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.1 }
            );
            gsap.fromTo(topImage,
              { y: -30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.15 }
            );
            gsap.fromTo(bottomImage,
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.2 }
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative isolate w-full h-screen overflow-hidden snap-start snap-always"
    >
      {/* Left dashboard panel */}
      <div
        ref={dashboardRef}
        className="absolute left-[6vw] top-[16vh] w-[44vw] h-[68vh] card-surface rounded-2xl p-6 glow-card"
      >
        {/* Dashboard header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Scan className="w-4 h-4 text-claw" />
              <h3 className="font-display font-semibold text-lg text-text-primary">
                Live Detection Feed
              </h3>
            </div>
            <p className="text-text-secondary text-xs mt-1">
              Real-time token analysis powered by Moltbot
            </p>
          </div>
          {/* Pulse dot */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-claw animate-pulse-dot" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-claw">Scanning</span>
          </div>
        </div>

        {/* Detection table */}
        <div className="space-y-3">
          {detections.map((detection, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-4 rounded-xl bg-dark-secondary/50 border transition-colors ${
                detection.status === 'risky'
                  ? 'border-danger/30 bg-danger/5'
                  : detection.status === 'analyzing'
                  ? 'border-warning/30 bg-warning/5'
                  : 'border-claw/10 hover:border-claw/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  detection.status === 'risky'
                    ? 'bg-danger/20'
                    : detection.status === 'analyzing'
                    ? 'bg-warning/20'
                    : 'bg-success/20'
                }`}>
                  {detection.status === 'risky' ? (
                    <AlertTriangle className="w-5 h-5 text-danger" />
                  ) : detection.status === 'analyzing' ? (
                    <Cpu className="w-5 h-5 text-warning animate-pulse" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-success" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-mono font-medium text-text-primary text-sm">{detection.token}</p>
                    <span className="px-1.5 py-0.5 rounded bg-claw/10 text-claw text-[10px] font-mono">
                      {detection.chain}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-text-secondary">
                    Bundle: {detection.bundleConcentration}% • Risk: {detection.rugRisk}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-mono text-xs uppercase tracking-wider ${
                  detection.status === 'risky'
                    ? 'text-danger'
                    : detection.status === 'analyzing'
                    ? 'text-warning'
                    : 'text-success'
                }`}>
                  {detection.status === 'analyzing' ? 'Analyzing...' : detection.status}
                </p>
                <p className="font-mono text-[10px] text-text-secondary">
                  {detection.detectionTime}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="gradient-fade-line mb-3" />
          <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary text-center">
            Moltbot Engine • Avg Detection: 95ms • 1.2K+ tokens/day
          </p>
        </div>
      </div>

      {/* Right text block */}
      <div
        ref={textRef}
        className="absolute left-[56vw] top-[32vh] w-[38vw]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-claw mb-4 block">
          Stats
        </span>
        <h2 className="font-display text-[clamp(28px,3.2vw,52px)] font-bold uppercase leading-tight text-text-primary mb-6">
          Instant Bundle Analysis
        </h2>
        <p className="text-text-secondary text-[clamp(14px,1.1vw,17px)] leading-relaxed">
          See flows, wallets, and concentration before the market does. ClenchBot's claws surface risk signals so you can grip opportunities in seconds.
        </p>
      </div>

      {/* Right top small image - positioned above text */}
      <div
        ref={topImageRef}
        className="absolute left-[56vw] top-[14vh] w-[18vw] h-[14vh] rounded-xl overflow-hidden"
      >
        <img
          src="/images/stats_keyboard.png"
          alt="Keyboard"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right bottom small image */}
      <div
        ref={bottomImageRef}
        className="absolute left-[56vw] top-[68vh] w-[18vw] h-[18vh] rounded-xl overflow-hidden"
      >
        <img
          src="/images/stats_wires.png"
          alt="Wires"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Connecting line */}
      <div className="absolute left-[50vw] top-[40vh] w-[6vw] h-px bg-gradient-to-r from-claw/10 to-transparent" />
    </section>
  );
}
