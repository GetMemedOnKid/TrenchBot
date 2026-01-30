import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, Scan, Filter, Zap } from 'lucide-react';

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const smallImageRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const smallImage = smallImageRef.current;
    const step = stepRef.current;

    if (!section || !image || !text || !smallImage || !step) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(image,
              { x: -100, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }
            );
            gsap.fromTo(text,
              { x: 100, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.1 }
            );
            gsap.fromTo(smallImage,
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.2 }
            );
            gsap.fromTo(step,
              { scale: 0.9, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.25 }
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

  const steps = [
    { icon: Scan, label: 'Scan', desc: 'Monitor launches' },
    { icon: Filter, label: 'Filter', desc: 'Remove noise' },
    { icon: Zap, label: 'Execute', desc: 'Auto-entry' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full h-screen overflow-hidden snap-start snap-always"
    >
      {/* Left large image */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[44vw] h-[72vh] rounded-2xl overflow-hidden"
      >
        <img
          src="/images/howitworks_portrait.png"
          alt="How it works"
          className="w-full h-full object-cover"
        />
        {/* Target bracket overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M10,10 L30,10 M10,10 L10,30" stroke="#FF4757" strokeWidth="0.5" fill="none" />
          <path d="M90,10 L70,10 M90,10 L90,30" stroke="#FF4757" strokeWidth="0.5" fill="none" />
          <path d="M10,90 L30,90 M10,90 L10,70" stroke="#FF4757" strokeWidth="0.5" fill="none" />
          <path d="M90,90 L70,90 M90,90 L90,70" stroke="#FF4757" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      {/* Right text block */}
      <div
        ref={textRef}
        className="absolute left-[56vw] top-[18vh] w-[36vw]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-claw mb-4 block">
          How It Works
        </span>
        <h2 className="font-display text-[clamp(28px,3.2vw,52px)] font-bold uppercase leading-tight text-text-primary mb-6">
          Scan. Filter. Execute.
        </h2>
        <p className="text-text-secondary text-[clamp(14px,1.1vw,17px)] leading-relaxed mb-8">
          ClenchBot continuously scans new launches, filters noise and risk, then executes entries based on your rules—no manual signing required.
        </p>

        {/* Step flow */}
        <div className="flex items-center gap-4 mb-8">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-claw/10 border border-claw/30 flex items-center justify-center mb-2">
                  <step.icon className="w-5 h-5 text-claw" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <ArrowRight className="w-4 h-4 text-claw/40 mx-3 mt-[-16px]" />
              )}
            </div>
          ))}
        </div>

        {/* View full flow link */}
        <Link
          to="/flow"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-claw hover:text-claw-light transition-colors"
        >
          View full flow
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Step indicator */}
      <div
        ref={stepRef}
        className="absolute left-[88vw] top-[18vh]"
      >
        <span className="font-display text-[clamp(60px,6vw,100px)] font-bold text-transparent stroke-claw" style={{ WebkitTextStroke: '1px rgba(255, 71, 87, 0.3)' }}>
          01
        </span>
      </div>

      {/* Right bottom small image */}
      <div
        ref={smallImageRef}
        className="absolute left-[56vw] top-[62vh] w-[20vw] h-[22vh] rounded-xl overflow-hidden"
      >
        <img
          src="/images/howitworks_lens.png"
          alt="Lens detail"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
