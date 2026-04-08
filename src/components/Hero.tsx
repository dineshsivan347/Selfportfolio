import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';


const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const text1Ref = useRef<HTMLHeadingElement>(null);
  const text2Ref = useRef<HTMLHeadingElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Intro Animation (Automatic)
    gsap.fromTo(photoRef.current, 
      { y: 100, opacity: 0, scale: 0.8, rotateX: -15 },
      { y: 0, opacity: 1, scale: 1, rotateX: 0, duration: 1.5, ease: 'power4.out', delay: 0.2 }
    );

    // Starting from 0 opacity and sliding in - using 'from' is safer than 'fromTo'
    gsap.from(text1Ref.current, {
      y: 50,
      opacity: 0,
      scale: 0.98,
      duration: 1.2,
      ease: 'power4.out',
      delay: 0.4
    });

    // 2. Scroll-driven Animation
    const scrollTl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=250%',
        pin: true,
        scrub: 1.5,
      },
    });

    scrollTl.to(text1Ref.current, {
      opacity: 0,
      scale: 1.15,
      duration: 1,
      ease: 'power2.in',
    })
    .fromTo(text2Ref.current,
      { y: 100, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: 'power4.out' },
      '-=0.5'
    );

    return () => {
      scrollTl.kill();
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-transparent"
    >
      <div className="relative z-10 text-center px-6 w-full flex flex-col items-center">
        <div ref={photoRef} className="relative mb-12 perspective-[1000px] z-20">
          <div className="group animate-glow">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#EFFF00] to-white rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src="/profile.jpg" 
              alt="Dinesh S." 
              className="relative w-40 h-40 md:w-64 md:h-64 rounded-2xl object-cover grayscale hover:grayscale-0 transition-transform duration-700 hover:scale-[1.05] border border-white/10 shadow-2xl"
            />
          </div>
        </div>

        <div className="relative w-full h-[30vh] md:h-[40vh] flex items-center justify-center">
          {/* Default opacity-100 for text1 to ensure visibility even if scripts delay */}
          <h1 
            ref={text1Ref}
            className="text-[18vw] md:text-[12vw] leading-[0.85] font-black tracking-tightest text-white drop-shadow-[0_0_30px_rgba(239,255,0,0.3)] absolute inset-0 flex items-center justify-center uppercase text-center opacity-100"
          >
            DINESH <br /> <span className="text-[#EFFF00]">S.</span>
          </h1>
          
          <h1 
            ref={text2Ref}
            className="text-[18vw] md:text-[12vw] leading-[0.85] font-black tracking-tightest text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] opacity-0 uppercase text-center"
          >
            FULL <br /> THROTTLE
          </h1>
        </div>
      </div>

      <div className="absolute bottom-12 md:bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50 mobile-hidden animate-pulse">
        <div className="w-[1px] h-12 md:h-16 bg-gradient-to-b from-[#EFFF00] to-transparent" />
        <p className="font-mono text-[9px] md:text-[10px] tracking-[0.5em] uppercase text-white/50 text-center">
          Full Throttle Engineering <br />
          <span className="text-[8px] opacity-60">Speed to explore</span>
        </p>
      </div>
    </section>
  );
};

export default Hero;
