import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';


const WhoAmI: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      },
    });

    tl.fromTo(contentRef.current, 
      { y: 100, opacity: 0 },
      { y: -100, opacity: 1, duration: 1 }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-transparent py-24 md:py-40"
    >
    
      <div ref={contentRef} className="relative z-10 max-w-5xl px-8 text-center uppercase tracking-tight">
        <h2 className="text-[18vw] md:text-[12vw] font-black leading-none mb-12 tracking-tightest">
          I AM <br /> <span className="text-gradient">DINESH S.</span>
        </h2>
        
        <p className="font-mono text-sm md:text-xl font-light text-[#e0e0e0]/80 leading-relaxed uppercase tracking-[0.4em] mb-8">
          Bachelor of Technology in IT <br />
          <span className="text-[#EFFF00] text-xs md:text-lg">K.S.R. College of Engineering, Namakkal</span>
        </p>

        <p className="font-mono text-[9px] md:text-sm font-light text-[#e0e0e0]/50 leading-relaxed max-w-2xl mx-auto normal-case tracking-[0.2em]">
          Driven by precision and a relentless spirit for engineering the impossible. Crafting high-performance digital experiences where code meets the open road.
        </p>
        
        <div className="mt-12 flex justify-center gap-4 opacity-50">
          <div className="h-0.5 w-12 bg-[#EFFF00]" />
          <div className="h-0.5 w-16 bg-[#1a1a1a] border border-white/20" />
          <div className="h-0.5 w-12 bg-white" />
        </div>
      </div>
    </section>
  );
};

export default WhoAmI;
