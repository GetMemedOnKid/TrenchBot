import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const robotRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const robot = robotRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;

    if (!robot || !title || !subtitle || !cta) return;

    // Initial entrance animation
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.fromTo(robot,
      { scale: 0.92, y: 24, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: 0.9 }
    )
      .fromTo(title,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
      )
      .fromTo(subtitle,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      )
      .fromTo(cta,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.3'
      );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate w-full h-screen overflow-hidden snap-start snap-always"
    >
      {/* Background glow behind robot */}
      <div className="absolute left-1/2 top-[22%] -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[500px] max-h-[500px]">
        <div className="w-full h-full rounded-full bg-claw/10 blur-[120px]" />
      </div>

      {/* Robot image - above text */}
      <img
        ref={robotRef}
        src="/images/hero_robot.png"
        alt="ClenchBot"
        className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[60vw] h-auto max-w-[850px] z-10 object-contain opacity-0"
      />

      {/* Title below robot */}
      <h1
        ref={titleRef}
        className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(44px,8vw,120px)] font-bold uppercase tracking-tight text-claw z-20 text-glow whitespace-nowrap opacity-0"
      >
        ClenchBot
      </h1>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="absolute left-1/2 top-[67%] -translate-x-1/2 w-[min(52vw,720px)] text-center text-text-secondary text-[clamp(14px,1.2vw,18px)] leading-relaxed z-20 opacity-0"
      >
        Get a grip on meme coin trading. Real-time launch monitoring, instant bundle analysis, and auto-rug detection—executed with iron claws in milliseconds.
      </p>

      {/* CTA buttons */}
      <div
        ref={ctaRef}
        className="absolute left-1/2 top-[79%] -translate-x-1/2 flex items-center gap-4 z-40 opacity-0"
      >
        <Link
          to="/signup"
          className="inline-flex items-center justify-center bg-claw text-dark hover:bg-claw-light font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-glow-strong"
        >
          Launch App
          <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
        <Link
          to="/docs"
          className="inline-flex items-center justify-center border border-claw/40 text-claw hover:bg-claw/10 font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all duration-300"
        >
          <BookOpen className="mr-2 w-4 h-4" />
          Install
        </Link>
      </div>

      {/* Scan line overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
        <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-claw/20 to-transparent animate-scan" />
      </div>

      {/* Powered by Moltbot badge */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-dark-secondary/80 border border-claw/20 backdrop-blur-sm">
          <span className="text-text-secondary text-xs">Powered by</span>
          <span className="font-display font-bold text-claw text-sm">Moltbot</span>
        </div>
      </div>
    </section>
  );
}
