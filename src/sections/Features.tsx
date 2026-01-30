import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Zap, Shield, Filter } from 'lucide-react';

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const smallImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    const smallImage = smallImageRef.current;

    if (!section || !image || !text || !smallImage) return;

    // Intersection observer for entrance animation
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
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: Zap, text: 'Sub-200ms detection' },
    { icon: Shield, text: 'Auto-throttle on congestion' },
    { icon: Filter, text: 'Spam-filtered feeds' },
  ];

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative isolate w-full h-screen overflow-hidden snap-start snap-always"
    >
      {/* Left photo card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[14vh] w-[46vw] h-[72vh] rounded-2xl overflow-hidden"
      >
        <img
          src="/images/feature_portrait.png"
          alt="Feature"
          className="w-full h-full object-cover"
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,71,87,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,71,87,0.03)_1px,transparent_1px)] bg-[size:20px_20px] opacity-40" />
        {/* Vertical accent line */}
        <div className="absolute right-0 top-[10%] bottom-[10%] w-px bg-gradient-to-b from-transparent via-claw/20 to-transparent" />
      </div>

      {/* Right text block */}
      <div
        ref={textRef}
        className="absolute left-[58vw] top-[22vh] w-[34vw]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-claw mb-4 block">
          Features
        </span>
        <h2 className="font-display text-[clamp(28px,3.2vw,52px)] font-bold uppercase leading-tight text-text-primary mb-6">
          Real-Time Launch Monitoring
        </h2>
        <p className="text-text-secondary text-[clamp(14px,1.1vw,17px)] leading-relaxed mb-8">
          ClenchBot grips the mempool and token launches the moment they happen. No delays. No missed entries. Just signal, sizing, and crushing execution.
        </p>

        {/* Feature list */}
        <div className="space-y-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-claw/10 flex items-center justify-center">
                <feature.icon className="w-4 h-4 text-claw" />
              </div>
              <span className="text-text-primary text-sm">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right bottom small image */}
      <div
        ref={smallImageRef}
        className="absolute left-[58vw] top-[62vh] w-[18vw] h-[22vh] rounded-xl overflow-hidden"
      >
        <img
          src="/images/tech_closeup.png"
          alt="Tech detail"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
