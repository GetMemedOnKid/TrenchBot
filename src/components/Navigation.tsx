import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { Zap, Menu, X } from 'lucide-react';

gsap.registerPlugin(ScrollToPlugin);

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const scrollContainer = document.querySelector('main');

    const handleScroll = () => {
      if (scrollContainer) {
        setIsScrolled(scrollContainer.scrollTop > 100);
      }
    };

    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  // Smooth scroll to section
  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    const scrollContainer = document.querySelector('main');
    if (target && scrollContainer) {
      // Use native scrollIntoView with smooth behavior
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  }, []);

  const navLinks: Array<{ label: string; href: string; isRoute?: boolean }> = [
    { label: 'Features', href: '#features' },
    { label: 'Stats', href: '#stats' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Demo', href: '/demo', isRoute: true },
    { label: 'Docs', href: '/docs', isRoute: true },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-dark/80 backdrop-blur-xl border-b border-claw/10'
            : 'bg-transparent'
        }`}
      >
        <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <span className="font-display font-bold text-xl text-text-primary">
              ClenchBot
            </span>
            <span className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded bg-claw/10 border border-claw/20">
              <span className="text-text-secondary text-[9px] uppercase tracking-wider">by</span>
              <span className="font-display font-semibold text-claw text-[10px]">Moltbot</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.label}
                  to={link.href}
                  className="font-mono text-xs uppercase tracking-widest text-text-secondary hover:text-claw transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="font-mono text-xs uppercase tracking-widest text-text-secondary hover:text-claw transition-colors duration-300"
                >
                  {link.label}
                </a>
              )
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/signup"
              className="inline-flex items-center border border-claw/40 text-claw hover:bg-claw/10 font-mono text-xs uppercase tracking-wider px-4 py-2 rounded-md"
            >
              <Zap className="mr-2 w-3 h-3" />
              Launch App
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-dark/95 backdrop-blur-xl transition-all duration-500 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-2xl uppercase text-text-primary hover:text-claw transition-colors"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="font-display text-2xl uppercase text-text-primary hover:text-claw transition-colors"
              >
                {link.label}
              </a>
            )
          ))}
          <Link
            to="/signup"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 inline-flex items-center bg-claw text-dark hover:bg-claw-light font-display font-semibold uppercase tracking-wider px-6 py-3 rounded-md"
          >
            <Zap className="mr-2 w-4 h-4" />
            Launch App
          </Link>
        </div>
      </div>

      {/* Persistent bottom status bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
        <div className="flex items-center justify-between px-6 lg:px-12 py-4">
          {/* System status */}
          <div className="flex items-center gap-2 bg-dark-secondary/80 backdrop-blur-sm px-4 py-2 rounded-full border border-claw/20">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
              System Online
            </span>
          </div>

          {/* Execution speed */}
          <div className="hidden md:flex items-center gap-2 bg-dark-secondary/80 backdrop-blur-sm px-4 py-2 rounded-full border border-claw/20">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary">
              Sub-second execution
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
