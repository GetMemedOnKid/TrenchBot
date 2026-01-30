import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { Check, Zap, Crown, Building2, Cpu, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current;

    if (!section || !header || !cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(header,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
            );

            const cardElements = cards.querySelectorAll('.pricing-card');
            gsap.fromTo(cardElements,
              { y: 60, scale: 0.98, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out', delay: 0.2 }
            );

            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for getting started',
      icon: Zap,
      features: [
        '1 monitored feed',
        'Basic filters',
        'Community support',
        'Manual execution',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$49',
      period: '/month',
      description: 'For serious traders',
      icon: Crown,
      features: [
        '5 monitored feeds',
        'Advanced bundle analysis',
        'Auto-rug detection',
        'Priority execution',
        'Moltbot Agent sync',
        'Discord access',
      ],
      cta: 'Upgrade to Pro',
      highlighted: true,
      badge: 'Most Popular',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For teams and funds',
      icon: Building2,
      features: [
        'Unlimited feeds',
        'Custom strategies',
        'Dedicated RPC',
        'Custom Moltbot Agents',
        'SLA + support',
        'White-label options',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative isolate w-full min-h-screen py-[10vh] snap-start snap-always"
    >
      <div className="w-[88vw] max-w-[1200px] mx-auto">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-claw mb-4 block">
            Pricing
          </span>
          <h2 className="font-display text-[clamp(34px,3.6vw,64px)] font-bold uppercase leading-tight text-text-primary mb-4">
            Choose Your Tier
          </h2>
          <p className="text-text-secondary text-[clamp(14px,1.1vw,17px)] max-w-xl mx-auto">
            Start free. Upgrade when you need more bandwidth, deeper filters, and faster execution.
          </p>
        </div>

        {/* Pricing cards */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card relative p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 ${
                plan.highlighted
                  ? 'bg-dark-secondary border-2 border-claw/40 glow-card'
                  : 'bg-dark-secondary/50 border border-claw/10 hover:border-claw/30'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-claw text-dark font-mono text-[10px] uppercase tracking-wider px-4 py-1.5 rounded-full">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan icon */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                plan.highlighted ? 'bg-claw/20' : 'bg-claw/10'
              }`}>
                <plan.icon className={`w-6 h-6 ${plan.highlighted ? 'text-claw' : 'text-claw/80'}`} />
              </div>

              {/* Plan name */}
              <h3 className="font-display font-semibold text-xl text-text-primary mb-2">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-2">
                <span className="font-display text-4xl font-bold text-text-primary">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-text-secondary text-sm">{plan.period}</span>
                )}
              </div>

              {/* Description */}
              <p className="text-text-secondary text-sm mb-6">
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-claw/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-claw" />
                    </div>
                    <span className="text-text-primary text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.name === 'Enterprise' ? (
                <a
                  href="mailto:sales@clenchbot.io?subject=Enterprise%20Inquiry"
                  className={`w-full inline-flex items-center justify-center font-display font-semibold text-sm uppercase tracking-wider py-5 rounded-xl transition-all duration-300 bg-transparent border border-claw/40 text-claw hover:bg-claw/10`}
                >
                  {plan.cta}
                </a>
              ) : (
                <Link
                  to="/signup"
                  className={`w-full inline-flex items-center justify-center font-display font-semibold text-sm uppercase tracking-wider py-5 rounded-xl transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-claw text-dark hover:bg-claw-light hover:shadow-glow'
                      : 'bg-transparent border border-claw/40 text-claw hover:bg-claw/10'
                  }`}
                >
                  {plan.cta}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Moltbot Agent Integration Banner */}
        <div className="mt-16 relative overflow-hidden rounded-2xl bg-gradient-to-br from-claw/10 via-dark-secondary to-dark-secondary border border-claw/30">
          <div className="absolute top-0 right-0 w-64 h-64 bg-claw/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-claw/5 rounded-full blur-3xl" />

          <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            {/* Icon */}
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-claw/20 flex items-center justify-center border border-claw/30">
                <Cpu className="w-10 h-10 text-claw" />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-claw">Power Upgrade</span>
                <span className="px-2 py-0.5 bg-claw/20 rounded text-[10px] font-mono uppercase text-claw">New</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-text-primary mb-3">
                Connect Your Own Moltbot Agent
              </h3>
              <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-2xl">
                Enhance your trading by linking your personal Moltbot agent to ClenchBot. Get access to AI-assisted decision-making, custom strategy configurations, and priority signal processing. Your agent, your edge.
              </p>
            </div>

            {/* CTA */}
            <div className="flex-shrink-0">
              <Link
                to="/docs"
                className="inline-flex items-center gap-2 bg-claw text-dark font-display font-semibold text-sm uppercase tracking-wider px-6 py-4 rounded-xl hover:bg-claw-light transition-all duration-300 hover:shadow-glow"
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Feature highlights */}
          <div className="border-t border-claw/20 px-8 md:px-12 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="font-display font-bold text-lg text-claw">Enhanced</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">Processing</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-claw">Custom</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">Strategies</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-claw">Priority</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">Signals</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-claw">Direct</p>
                <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">Agent Sync</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
