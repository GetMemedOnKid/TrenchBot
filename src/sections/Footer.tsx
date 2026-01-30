import { useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Twitter, MessageCircle, Github } from 'lucide-react';

gsap.registerPlugin(ScrollToPlugin);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(footer.querySelectorAll('.footer-content'),
              { y: 24, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  // Smooth scroll to section
  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const productLinks = [
    { label: 'Features', href: '#features', scroll: true },
    { label: 'Stats', href: '#stats', scroll: true },
    { label: 'Pricing', href: '#pricing', scroll: true },
    { label: 'Docs', href: '/docs', isRoute: true },
  ];

  const companyLinks = [
    { label: 'About', href: '/about', isRoute: true },
    { label: 'Blog', href: '/blog', isRoute: true },
    { label: 'Careers', href: '/careers', isRoute: true },
    { label: 'Contact', href: 'mailto:contact@clenchbot.io', internal: false },
  ];

  const legalLinks = [
    { label: 'Privacy', href: '/privacy', isRoute: true },
    { label: 'Terms', href: '/terms', isRoute: true },
    { label: 'Security', href: '/security', isRoute: true },
  ];

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com/clenchbot', label: 'Twitter' },
    { icon: MessageCircle, href: 'https://discord.gg/clenchbot', label: 'Discord' },
    { icon: Github, href: 'https://github.com/clenchbot', label: 'GitHub' },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative isolate w-full min-h-[50vh] py-[6vh] px-6 lg:px-[6vw] border-t border-claw/10 snap-start snap-always"
    >
      <div className="footer-content grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Logo and tagline */}
        <div className="md:col-span-1">
          <a href="#" className="inline-block mb-2">
            <span className="font-display font-bold text-2xl text-text-primary">
              ClenchBot
            </span>
          </a>
          <p className="text-text-secondary text-sm leading-relaxed mb-3">
            Grip the market with iron claws.
          </p>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-claw/10 border border-claw/20 w-fit">
            <span className="text-text-secondary text-[10px] uppercase tracking-wider">Powered by</span>
            <span className="font-display font-bold text-claw text-xs">Moltbot</span>
          </div>
        </div>

        {/* Product links */}
        <div className="footer-content">
          <h4 className="font-mono text-xs uppercase tracking-wider text-claw mb-4">
            Product
          </h4>
          <ul className="space-y-3">
            {productLinks.map((link, index) => (
              <li key={index}>
                {link.isRoute ? (
                  <Link
                    to={link.href}
                    className="text-text-secondary text-sm hover:text-claw transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    onClick={(e) => link.scroll && scrollToSection(e, link.href)}
                    className="text-text-secondary text-sm hover:text-claw transition-colors"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Company links */}
        <div className="footer-content">
          <h4 className="font-mono text-xs uppercase tracking-wider text-claw mb-4">
            Company
          </h4>
          <ul className="space-y-3">
            {companyLinks.map((link, index) => (
              <li key={index}>
                {link.isRoute ? (
                  <Link
                    to={link.href}
                    className="text-text-secondary text-sm hover:text-claw transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary text-sm hover:text-claw transition-colors"
                  >
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Legal links */}
        <div className="footer-content">
          <h4 className="font-mono text-xs uppercase tracking-wider text-claw mb-4">
            Legal
          </h4>
          <ul className="space-y-3">
            {legalLinks.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.href}
                  className="text-text-secondary text-sm hover:text-claw transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-content flex flex-col md:flex-row items-center justify-between pt-8 border-t border-claw/10">
        <p className="text-text-secondary text-xs mb-4 md:mb-0">
          © 2026 ClenchBot. All rights reserved.
        </p>

        {/* Social links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-10 h-10 rounded-lg bg-dark-secondary border border-claw/10 flex items-center justify-center text-text-secondary hover:text-claw hover:border-claw/30 transition-all"
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
