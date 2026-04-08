import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

import { ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: 'Guesthouse Portal',
      category: 'Institution Booking System',
      color: '#00f3ff',
      img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
      description: 'Built a web-based system for institutional guest room booking and food ordering. Implemented backend logic using PHP and MySQL.',
    },
    {
      title: 'Image to Sketch',
      category: 'Computer Vision Tool',
      color: '#bc13fe',
      img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1200',
      description: 'Python-based tool that converts real images into sketch-style illustrations using OpenCV and NumPy.',
    },
    {
      title: 'Personal Portfolio',
      category: 'Modern Web Design',
      color: '#ffffff',
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
      description: 'Next-gen cinematic portfolio built with React, GSAP, and Tailwind CSS.',
    },
  ];

  useEffect(() => {
    const pin = gsap.fromTo(
      sectionRef.current,
      { x: 0 },
      {
        x: '-200vw',
        ease: 'none',
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '2000 top',
          scrub: 0.6,
          pin: true,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      pin.kill();
    };
  }, []);

  return (
    <div ref={triggerRef} className="overflow-hidden bg-transparent">
      <div 
        ref={sectionRef} 
        className="flex w-[300vw] h-screen relative"
      >
        {projects.map((project, index) => (
          <section
            key={index}
            className="w-screen h-screen flex-shrink-0 relative overflow-hidden group"
          >
            <div 
              className="absolute inset-0 z-0 transition-transform duration-1000 group-hover:scale-105"
              style={{
                backgroundImage: `url(${project.img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'grayscale(1) brightness(0.2)',
              }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-br from-[#EFFF00]/10 to-transparent z-10" />

            <div className="relative z-20 h-full w-full flex flex-col justify-end p-4 md:p-24">
              <div className="relative mb-8 md:mb-12 max-w-4xl w-full">
                <div className="bg-[#050505]/95 rounded-sm overflow-hidden border border-white/5 backdrop-blur-xl shadow-2xl transition-all duration-500 group-hover:-translate-y-4 industrial-border">
                  {/* Build Header */}
                  <div className="bg-white/5 px-4 py-3 flex items-center gap-2 border-b border-white/5">
                    <div className="w-2 h-2 rounded-full bg-[#EFFF00] animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-white/40"></div>
                    <div className="w-2 h-2 rounded-full bg-white/10"></div>
                    <div className="ml-4 flex-grow font-mono text-[8px] tracking-[0.5em] opacity-40 uppercase">
                      Build Sheet // MNF-0{index + 1}
                    </div>
                  </div>
                  
                  <div className="p-6 md:p-12">
                    <span 
                      className="font-mono text-[9px] md:text-sm tracking-[0.6em] mb-4 block uppercase opacity-40"
                      style={{ color: '#EFFF00' }}
                    >
                      {project.category}
                    </span>
                    
                    <h2 className="text-2xl md:text-7xl font-black tracking-tighter mb-4 drop-shadow-[0_0_20px_rgba(239,255,0,0.2)] leading-none uppercase">
                      {project.title}
                    </h2>

                    <p className="font-mono text-[9px] md:text-sm text-[#e0e0e0]/60 mb-6 md:mb-8 max-w-lg leading-relaxed normal-case tracking-widest">
                      {project.description}
                    </p>

                    <button className="group/btn flex items-center gap-4 w-fit px-6 py-3 md:px-8 md:py-4 bg-[#EFFF00]/10 border border-[#EFFF00]/20 hover:bg-[#EFFF00]/20 hover:border-[#EFFF00]/40 transition-all duration-300">
                      <span className="font-mono text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#EFFF00]">
                        REV SPECS
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#EFFF00] transition-transform duration-500 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-12 left-12 font-mono text-[8vw] md:text-[4vw] font-black opacity-5 mix-blend-overlay">
              0{index + 1}
            </div>
            
            <div className="absolute right-12 bottom-12 flex items-center gap-4 opacity-20 mobile-hidden">
              <div className="h-[1px] w-12 bg-[#EFFF00]" />
              <p className="font-mono text-[10px] tracking-widest uppercase text-[#EFFF00]">
                SCROLL TO SHIFT
              </p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Projects;
