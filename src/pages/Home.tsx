import Navigation from '@/components/Navigation';
import Hero from '@/sections/Hero';
import Features from '@/sections/Features';
import Stats from '@/sections/Stats';
import HowItWorks from '@/sections/HowItWorks';
import Pricing from '@/sections/Pricing';
import CTA from '@/sections/CTA';
import Footer from '@/sections/Footer';

export default function Home() {
  return (
    <div className="relative bg-dark grid-bg">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main content - scroll snap container */}
      <main className="h-screen overflow-y-auto snap-y snap-mandatory">
        <Hero />
        <Features />
        <Stats />
        <HowItWorks />
        <Pricing />
        <CTA />
        <Footer />
      </main>
    </div>
  );
}
