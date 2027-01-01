import { useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { IntroCurtain } from '@/components/motion/IntroCurtain';
import { Hero } from '@/sections/Hero';
import { TechMarquee } from '@/sections/TechMarquee';
import { About } from '@/sections/About';
import { Projects } from '@/sections/Projects';
import { Experience } from '@/sections/Experience';
import { Skills } from '@/sections/Skills';
import { Education } from '@/sections/Education';
import { Contact } from '@/sections/Contact';
import { personalInfo } from '@/data';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useIsMobile } from '@/hooks/useMediaCapabilities';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  // Smooth scrolling via Lenis on desktop when reduced motion is off.
  useEffect(() => {
    if (prefersReducedMotion || isMobile) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [prefersReducedMotion, isMobile]);

  return (
    <>
      <IntroCurtain wordmark={personalInfo.wordmark} />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
