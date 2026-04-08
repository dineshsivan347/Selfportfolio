import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Certifications: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const certs = [
    { 
      name: 'Sparkout Solutions', 
      title: 'Web Development Specialization',
      year: '2024', 
      code: 'SPEC_01',
      description: 'Hands-on training in HTML, CSS, JavaScript, and backend integration.'
    },
    { 
      name: 'NEXOVATE24', 
      title: '2nd Prize Winner',
      year: '2024', 
      code: 'AWARD_01',
      description: 'Kongu Engineering College - Awarded for innovation and problem-solving in a technical competition.'
    },
  ];

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play reverse play reverse',
      },
    });

    tl.fromTo(itemsRef.current,
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center bg-black/80 backdrop-blur-md py-24 md:py-40 overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
        <h2 className="text-[30vw] font-black tracking-tightest text-white uppercase select-none">
          VALID
        </h2>
      </div>

      <div className="relative z-10 max-w-6xl w-full px-8 flex flex-col items-center">
        <h3 className="font-mono text-sm md:text-xl font-bold tracking-[0.6em] mb-16 text-center text-white/20 uppercase">
          [ AUTH // ACHIEVEMENTS ]
        </h3>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
          {certs.map((cert, index) => (
            <div 
              key={index}
              ref={(el) => { if (el) itemsRef.current[index] = el; }}
              className="group relative flex flex-col justify-between h-auto p-8 md:p-10 industrial-border bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#EFFF00] group-hover:w-full transition-all duration-700" />
              
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[10px] tracking-[0.4em] text-[#EFFF00] uppercase block">
                    {cert.code}
                  </span>
                  <p className="font-mono text-xs tracking-widest text-[#EFFF00]/60 uppercase">
                    {cert.year}
                  </p>
                </div>
                
                <h4 className="text-2xl font-black text-white uppercase tracking-tight leading-none mb-2">
                  {cert.name}
                </h4>
                <p className="text-lg font-bold text-white/80 uppercase tracking-tighter mb-4">
                  {cert.title}
                </p>
                <div className="w-12 h-[1px] bg-white/20 mb-6 group-hover:w-24 group-hover:bg-[#EFFF00] transition-all duration-500" />
                <p className="text-sm text-white/50 leading-relaxed font-light tracking-wide max-w-md">
                  {cert.description}
                </p>
              </div>

              <div className="flex justify-between items-end mt-8">
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#EFFF00] transition-colors">
                  <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#EFFF00] transition-colors animate-pulse" />
                </div>
                <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.3em]">Verified_Security_Access</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
