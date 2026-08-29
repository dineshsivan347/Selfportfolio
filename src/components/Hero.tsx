import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import CoffeeAnimation from './CoffeeAnimation';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(photoRef.current, { y: 100, opacity: 0, scale: 0.8, rotateX: -15 }, { y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 1.5, ease: 'power4.out', delay: 0.2 });
    gsap.from(text1Ref.current, { y: 50, opacity: 0, scale: 0.98, duration: 1.2, ease: 'power4.out', delay: 0.4 });

    const scrollTl = gsap.timeline({ scrollTrigger: { trigger: containerRef.current, start: 'top top', end: '+=250%', pin: true, scrub: 1.5 } });
    scrollTl.to(text1Ref.current, { opacity: 0, scale: 1.15, duration: 1, ease: 'power2.in' }).fromTo(text2Ref.current, { y: 100, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: 'power4.out' }, '-=0.5');
    return () => {
      scrollTl.kill();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-transparent">
      <div className="relative z-10 flex w-full flex-col items-center px-6 text-center">
        <div ref={photoRef} className="relative z-20 mb-8 w-full max-w-[430px] perspective-[1000px] md:mb-10">
          <CoffeeAnimation />
        </div>
        <div className="relative flex h-[24vh] w-full items-center justify-center md:h-[30vh]">
          <h1 ref={text1Ref} className="absolute inset-0 flex items-center justify-center text-center text-[17vw] font-black uppercase leading-[0.85] tracking-tightest text-white drop-shadow-[0_0_30px_rgba(239,255,0,0.3)] md:text-[12vw]">
            DINESH <br /> <span className="text-[#EFFF00]">S.</span>
          </h1>
          <h1 ref={text2Ref} className="text-[17vw] font-black uppercase leading-[0.85] tracking-tightest text-white opacity-0 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] md:text-[12vw]">
            FULL <br /> THROTTLE
          </h1>
        </div>
      </div>
      <div className="mobile-hidden absolute bottom-12 left-1/2 flex -translate-x-1/2 flex-col items-center gap-4 opacity-50 md:bottom-16">
        <div className="h-12 w-px bg-gradient-to-b from-[#EFFF00] to-transparent md:h-16" />
        <p className="text-center font-mono text-[9px] uppercase tracking-[0.5em] text-white/50 md:text-[10px]">Full Throttle Engineering <br /><span className="text-[8px] opacity-60">Speed to explore</span></p>
      </div>
    </section>
  );
};

export default Hero;
