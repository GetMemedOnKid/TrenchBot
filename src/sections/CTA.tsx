import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const robotRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const robot = robotRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;

    if (!section || !robot || !title || !subtitle || !cta) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo([robot, title],
              { y: 50, scale: 0.95, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'power2.out' }
            );
            gsap.fromTo([subtitle, cta],
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out', delay: 0.15 }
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
      className="relative isolate w-full h-screen overflow-hidden snap-start snap-always"
    >
      {/* Background glow */}
      <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[700px] max-h-[700px]">
        <div className="w-full h-full rounded-full bg-claw/8 blur-[100px]" />
      </div>

      {/* Robot image */}
      <img
        ref={robotRef}
        src="/images/closing_robot.png"
        alt="ClenchBot"
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[54vw] h-auto max-w-[750px] z-10 object-contain"
      />

      {/* Title */}
      <h2
        ref={titleRef}
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(36px,5vw,80px)] font-bold uppercase tracking-tight text-text-primary z-20 text-glow whitespace-nowrap"
      >
        Ready to Clench?
      </h2>

      {/* Subtitle */}
      <p
        ref={subtitleRef}
        className="absolute left-1/2 top-[70%] -translate-x-1/2 w-[min(52vw,720px)] text-center text-text-secondary text-[clamp(14px,1.2vw,18px)] leading-relaxed z-20"
      >
        Deploy ClenchBot in minutes. Grab opportunities with iron claws, analyze bundles, and execute with crushing confidence—while you sleep.
      </p>

      {/* CTA buttons */}
      <div
        ref={ctaRef}
        className="absolute left-1/2 top-[82%] -translate-x-1/2 flex items-center gap-4 z-40"
      >
        <Link
          to="/signup"
          className="inline-flex items-center justify-center bg-claw text-dark hover:bg-claw-light font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-glow-strong"
        >
          Launch App
          <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
        <a
          href="https://discord.gg/clenchbot"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center border border-claw/40 text-claw hover:bg-claw/10 font-display font-semibold text-sm uppercase tracking-wider px-8 py-4 rounded-xl transition-all duration-300"
        >
          <MessageCircle className="mr-2 w-4 h-4" />
          Join Discord
        </a>
      </div>
    </section>
  );
}
