import { useCallback, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FAQ } from './components/FAQ';
import { FeaturedStory } from './components/FeaturedStory';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { Packages } from './components/Packages';
import { Portfolio } from './components/Portfolio';
import { Testimonials } from './components/Testimonials';
import { WhyFlashlyy } from './components/WhyFlashlyy';
import { useLenis } from './hooks/useLenis';

export function App() {
  const [revealStarted, setRevealStarted] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const { scrollTo } = useLenis(introDone);

  const handleRevealStart = useCallback(() => {
    setRevealStarted(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleNavigate = useCallback(
    (target: string) => {
      scrollTo(target, target === '#home' ? 0 : -64);
    },
    [scrollTo]
  );

  return (
    <div className="min-h-screen bg-[#F5F3EF] text-[#191919]">
      <IntroLoader onRevealStart={handleRevealStart} onComplete={handleIntroComplete} />

      <Navbar onNavigate={handleNavigate} />

      <main>
        <Hero revealStarted={revealStarted} onExploreClick={() => handleNavigate('#portfolio')} />
        <About />
        <Packages />
        <Portfolio />
        <WhyFlashlyy />
        <FeaturedStory />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} onBackToTop={() => handleNavigate('#home')} />

      <FloatingWhatsApp />
    </div>
  );
}

export default App;
