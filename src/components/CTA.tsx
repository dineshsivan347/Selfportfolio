import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

import { Mail } from 'lucide-react';
// Note: Lucide might not have all social icons in base, using placeholder or simple SVG for others
const Github = ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>;
const Instagram = ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const Linkedin = ({ className }: { className?: string }) => <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;

const CTA: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(textRef.current, 
      { opacity: 0, y: 100, rotate: -5 },
      { opacity: 1, y: 0, rotate: 0, duration: 1, ease: 'back.out(1.7)' }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <footer 
      ref={containerRef} 
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden py-40"
    >
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-radial-gradient from-[#EFFF00]/20 via-transparent to-transparent blur-[200px]" />
      </div>

      <div className="relative z-10 text-center px-8">
        <h3 className="font-mono text-sm md:text-xl tracking-[0.8em] text-white/20 mb-8 uppercase">
          Ready to ignite?
        </h3>
        
        <h2 
          ref={textRef}
          className="text-[16vw] md:text-[10vw] font-black tracking-tightest leading-[0.85] mb-20 drop-shadow-[0_0_50px_rgba(239,255,0,0.3)]"
        >
          LET'S RIDE <br /> <span className="text-gradient">INTO THE FUTURE</span>
        </h2>

        <div className="flex flex-col items-center gap-12 mt-12">
          <button 
            onClick={() => window.location.href = 'mailto:ceitdinesh27@gmail.com'}
            className="group relative px-10 py-5 md:px-12 md:py-6 bg-transparent overflow-hidden industrial-border"
          >
            <div className="absolute inset-0 bg-[#EFFF00]/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            
            <span className="relative z-10 font-mono text-base md:text-2xl font-bold tracking-[0.4em] text-[#e0e0e0] flex items-center gap-4 group-hover:gap-6 transition-all">
              CONTACT // SPEED
              <Mail className="w-5 h-5 md:w-6 md:h-6 text-[#EFFF00]" />
            </span>
          </button>

          <div className="flex gap-6 md:gap-8 mt-12">
            <a href="https://github.com/dineshsivan347" target="_blank" rel="noreferrer" className="p-3 md:p-4 border border-white/5 hover:border-[#EFFF00]/40 hover:bg-white/5 transition-all duration-300 group">
              <Github className="w-5 h-5 md:w-6 md:h-6 text-[#e0e0e0]/30 group-hover:text-[#EFFF00] group-hover:scale-110 transition-all font-light" />
            </a>
            <a href="https://www.linkedin.com/in/dinesh-s-58a892331/" target="_blank" rel="noreferrer" className="p-3 md:p-4 border border-white/5 hover:border-[#EFFF00]/40 hover:bg-white/5 transition-all duration-300 group">
              <Linkedin className="w-5 h-5 md:w-6 md:h-6 text-[#e0e0e0]/30 group-hover:text-[#EFFF00] group-hover:scale-110 transition-all font-light" />
            </a>
            <a href="https://www.instagram.com/iamdineshsivan/" target="_blank" rel="noreferrer" className="p-3 md:p-4 border border-white/5 hover:border-[#EFFF00]/40 hover:bg-white/5 transition-all duration-300 group">
              <Instagram className="w-5 h-5 md:w-6 md:h-6 text-[#e0e0e0]/30 group-hover:text-[#EFFF00] group-hover:scale-110 transition-all font-light" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 w-full px-12 flex flex-col md:flex-row justify-between items-center gap-4 opacity-30 mobile-hidden">
        <p className="font-mono text-[8px] tracking-[0.5em] text-white/50 uppercase">
          EST. 2026 // FULL THROTTLE
        </p>
        <p className="font-mono text-[8px] tracking-[0.5em] text-white/50 uppercase">
          BUILT BY DINESH // MNF-SPEC
        </p>
      </div>
    </footer>
  );
};

export default CTA;
