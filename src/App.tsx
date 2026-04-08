import React, { useEffect, useRef, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Components
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import WhoAmI from './components/WhoAmI';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import CTA from './components/CTA';
import CinematicScene from './components/CinematicScene';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    lenis.on('scroll', ScrollTrigger.update);

    // Fail-safe: Force loading false after 3.5 seconds
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => {
      clearTimeout(timeout);
      gsap.ticker.remove(update);
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const [isMuted, setIsMuted] = useState(true);

  return (
    <div ref={scrollRef} className="relative bg-black min-h-screen selection:bg-[#EFFF00]/30 selection:text-white overflow-hidden text-white">
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <CustomCursor />
          
          <main className="relative z-10">
            <Hero />
            <WhoAmI />
            <Skills />
            <Projects />
            <Education />
            <Certifications />
            <CTA />
          </main>

          <CinematicScene />
          
          <div className="fixed bottom-8 left-8 z-50 mix-blend-difference flex flex-col gap-4">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-white/30 text-[10px] font-mono tracking-[0.2em] transition-all"
            >
              {isMuted ? 'AUDIO OFF' : 'AUDIO ON'}
            </button>
            <p className="font-mono text-[10px] tracking-[0.3em] text-white/50 lowercase">
              © 2026 // DINESH S.
            </p>
          </div>
        </>
      )}


    </div>
  );
};

export default App;
