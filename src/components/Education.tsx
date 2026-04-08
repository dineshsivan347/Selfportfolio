import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Education: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play reverse play reverse',
      },
    });

    tl.fromTo(contentRef.current,
      { opacity: 0, y: 100, rotateX: -10 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1, ease: 'power4.out' }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center bg-black/60 backdrop-blur-sm py-24 md:py-40 perspective-[1000px]">
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-5 pointer-events-none">
        <h2 className="text-[25vw] font-black tracking-tightest text-white uppercase select-none">
          ACADEMY
        </h2>
      </div>

      <div ref={contentRef} className="relative z-10 max-w-5xl w-full px-8 flex flex-col items-center">
        <h3 className="font-mono text-sm md:text-xl font-bold tracking-[0.6em] mb-16 text-center text-white/20 uppercase">
          [ KNOWLEDGE // BASE ]
        </h3>

        <div className="w-full space-y-6">
          <div className="group relative w-full flex flex-col md:flex-row justify-between items-start md:items-center p-8 md:p-10 industrial-border bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#EFFF00]/0 via-[#EFFF00]/5 to-[#EFFF00]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="relative z-10 mb-4 md:mb-0">
              <span className="font-mono text-[10px] tracking-[0.4em] text-[#EFFF00] uppercase mb-2 block">DEGREE_01</span>
              <h4 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter">Bachelor of Technology</h4>
              <p className="font-mono text-xs md:text-sm text-white/50 tracking-widest mt-2 uppercase">Information Technology</p>
            </div>
            
            <div className="relative z-10 text-left md:text-right">
              <p className="font-mono text-[#EFFF00] text-sm tracking-widest uppercase">2023 – Present</p>
              <p className="font-mono text-xs text-white/40 tracking-widest mt-1 uppercase">K.S.R. College of Engineering</p>
              <p className="font-mono text-[9px] text-white/30 tracking-widest mt-1 uppercase">Namakkal, India</p>
            </div>
          </div>

          <div className="group relative w-full flex flex-col md:flex-row justify-between items-start md:items-center p-8 md:p-10 industrial-border bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#EFFF00]/0 via-[#EFFF00]/5 to-[#EFFF00]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="relative z-10 mb-4 md:mb-0">
              <span className="font-mono text-[10px] tracking-[0.4em] text-white/40 uppercase mb-2 block">CERT_02</span>
              <h4 className="text-xl md:text-3xl font-black text-white uppercase tracking-tighter">Higher Secondary</h4>
              <p className="font-mono text-xs md:text-sm text-white/50 tracking-widest mt-2 uppercase">CBSE – 78%</p>
            </div>
            
            <div className="relative z-10 text-left md:text-right">
              <p className="font-mono text-white/80 text-sm tracking-widest uppercase">2023</p>
              <p className="font-mono text-xs text-white/40 tracking-widest mt-1 uppercase">Maharishi Vidya Mandir</p>
              <p className="font-mono text-[9px] text-white/30 tracking-widest mt-1 uppercase">Erode, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
