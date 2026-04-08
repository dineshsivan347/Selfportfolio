import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

import { Bike, Compass, MapPin, Wind } from 'lucide-react';

const Adventure: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountain1Ref = useRef<HTMLDivElement>(null);
  const mountain2Ref = useRef<HTMLDivElement>(null);
  const bikeRef = useRef<HTMLDivElement>(null);
  const roadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    });

    // Parallax Mountain Layers
    tl.to(mountain1Ref.current, { y: -100, ease: 'none' }, 0);
    tl.to(mountain2Ref.current, { y: -200, ease: 'none' }, 0);
    
    // Bike Motion
    tl.fromTo(bikeRef.current, 
      { x: '-110vw', rotate: -5 },
      { x: '110vw', rotate: 5, duration: 2, ease: 'power1.inOut' },
      0
    );

    // Road dashed line animation
    gsap.to('.road-dash', {
      x: -100,
      repeat: -1,
      duration: 1,
      ease: 'linear'
    });

    return () => {
      tl.kill();
    };
  }, []);

  const stats = [
    { icon: <Bike className="w-8 h-8 text-[#ff4500]" />, label: '1000+ KM', detail: 'Revved' },
    { icon: <MapPin className="w-8 h-8 text-[#ff4500]" />, label: '5+ CITIES', detail: 'Conquered' },
    { icon: <Compass className="w-8 h-8 text-[#ff4500]" />, label: 'ENDLESS', detail: 'Throttle' },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0a0a0a] py-24"
    >
      {/* Parallax Background */}
      <div 
        ref={mountain2Ref}
        className="absolute bottom-1/4 left-0 w-full h-[60vh] opacity-10 blur-[5px] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to top, transparent, #333)',
          clipPath: 'polygon(0% 100%, 15% 45%, 30% 75%, 50% 30%, 70% 80%, 85% 40%, 100% 100%)'
        }}
      />
      <div 
        ref={mountain1Ref}
        className="absolute bottom-1/3 left-0 w-full h-[40vh] opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(to top, transparent, #ff450022)',
          clipPath: 'polygon(0% 100%, 10% 60%, 25% 85%, 45% 50%, 65% 90%, 80% 55%, 100% 100%)'
        }}
      />

      {/* The Road */}
      <div ref={roadRef} className="absolute bottom-40 w-full h-1 bg-white/5 overflow-hidden">
        <div className="road-dash flex w-[200%] h-full">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="h-full w-12 bg-[#ff4500]/40 mx-10 shrink-0" />
          ))}
        </div>
      </div>

      {/* The Biker (Animated silhouette) */}
      <div ref={bikeRef} className="absolute bottom-44 z-20 pointer-events-none opacity-60">
        <Bike className="w-16 h-16 text-[#e0e0e0] drop-shadow-[0_0_15px_rgba(255,69,0,0.5)]" />
      </div>

      <div className="relative z-30 max-w-6xl px-8 flex flex-col items-center">
        <div className="flex items-center gap-4 mb-12 opacity-50">
          <Wind className="w-6 h-6 animate-pulse text-[#ff4500]" />
          <p className="font-mono text-xs tracking-[0.8em] uppercase">Open Road Protocol</p>
          <Wind className="w-6 h-6 animate-pulse text-[#ff4500]" />
        </div>

        <h2 className="text-[12vw] md:text-[8vw] font-black leading-[0.8] mb-12 tracking-tightest text-center uppercase">
          CODE BEYOND <br /> <span className="text-[#ff4500]">LIMITS</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12 w-full">
          {stats.map((stat, i) => (
            <div 
              key={i}
              className="flex flex-col items-center p-8 bg-white/5 border border-white/5 backdrop-blur-md rounded-sm hover:border-[#ff4500]/30 transition-all duration-500 group industrial-border"
            >
              <div className="mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                {stat.icon}
              </div>
              <p className="font-mono text-2xl font-bold tracking-widest text-[#e0e0e0] mb-2">{stat.label}</p>
              <p className="font-mono text-[9px] tracking-[0.4em] text-[#ff4500]/60 uppercase">{stat.detail}</p>
            </div>
          ))}
        </div>

        <p className="font-mono text-xs md:text-sm font-light text-center text-[#e0e0e0]/40 max-w-2xl mt-16 leading-relaxed tracking-widest">
          Exploring the world on two wheels. Every ride is a high-performance function. Driven by precision, speed, and the open road.
        </p>
      </div>
    </section>
  );
};

export default Adventure;
