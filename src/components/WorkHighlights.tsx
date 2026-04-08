import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';


const WorkHighlights: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const images = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=600',
  ];

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    tl.to(scrollRef.current, {
      xPercent: -50,
      ease: 'none',
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full bg-black py-40 overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full mb-12 px-8">
        <h3 className="font-display text-xs md:text-sm tracking-[0.8em] text-white/30 uppercase text-center">
          Continuous Innovation // Quick Cuts
        </h3>
      </div>

      <div className="flex gap-4 md:gap-8 px-4">
        <div ref={scrollRef} className="flex gap-4 md:gap-8 min-w-max">
          {[...images, ...images].map((img, index) => (
            <div 
              key={index}
              className="w-48 h-48 md:w-80 md:h-80 overflow-hidden border border-white/10 group"
            >
              <img 
                src={img} 
                alt="Highlight"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-125 hover:rotate-3 grayscale hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 flex justify-center">
        <div className="flex items-center gap-8">
          <div className="h-[1px] w-32 bg-gradient-to-r from-transparent to-neon-purple" />
          <span className="font-display text-[10px] tracking-widest text-[#bc13fe] uppercase">
            60FPS PERFORMANCE
          </span>
          <div className="h-[1px] w-32 bg-gradient-to-l from-transparent to-neon-blue" />
        </div>
      </div>
    </section>
  );
};

export default WorkHighlights;
