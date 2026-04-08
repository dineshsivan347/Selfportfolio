import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

import { 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  Zap, 
  Terminal, 
  Palette, 
  Database 
} from 'lucide-react';

const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const skills = [
    { name: 'Python', icon: <Cpu className="w-8 h-8 md:w-12 md:h-12" />, color: '#EFFF00' },
    { name: 'React.js', icon: <Code2 className="w-8 h-8 md:w-12 md:h-12" />, color: '#f0f0f0' },
    { name: 'SQL (MySQL)', icon: <Database className="w-8 h-8 md:w-12 md:h-12" />, color: '#1a1a1a' },
    { name: 'HTML/CSS', icon: <Layers className="w-8 h-8 md:w-12 md:h-12" />, color: '#EFFF00' },
    { name: 'Figma', icon: <Palette className="w-8 h-8 md:w-12 md:h-12" />, color: '#f0f0f0' },
    { name: 'GitHub', icon: <Globe className="w-8 h-8 md:w-12 md:h-12" />, color: '#1a1a1a' },
    { name: 'PHP Backend', icon: <Terminal className="w-8 h-8 md:w-12 md:h-12" />, color: '#EFFF00' },
    { name: 'Team Lead', icon: <Zap className="w-8 h-8 md:w-12 md:h-12" />, color: '#f0f0f0' },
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
      { opacity: 0, y: 50, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.6, 
        stagger: 0.05, 
        ease: 'power4.out' 
      }
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-transparent py-24 md:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-5 pointer-events-none">
        <h2 className="text-[40vw] font-black tracking-tightest text-white uppercase select-none">
          ENGINE
        </h2>
      </div>

      <div className="relative z-10 w-full max-w-6xl px-8">
        <h3 className="font-mono text-sm md:text-xl md:text-2xl font-bold tracking-[0.6em] mb-12 md:mb-20 text-center text-white/20 uppercase">
          [ TECH-SPECS // MOD-LIST ]
        </h3>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-4 lg:gap-8">
          {skills.map((skill, index) => (
            <div 
              key={index}
              ref={(el) => { if (el) itemsRef.current[index] = el; }}
              className="group relative h-40 md:h-64 flex flex-col items-center justify-center industrial-border bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 overflow-hidden"
            >
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-3xl pointer-events-none"
                style={{ backgroundColor: skill.color === '#1a1a1a' ? '#EFFF00' : skill.color }}
              />
              
              <div className="absolute top-4 left-4 font-mono text-[8px] tracking-widest text-white/20">
                MOD-0{index + 1}
              </div>

              <div 
                className="mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(239,255,0,0.4)]"
                style={{ color: skill.color === '#1a1a1a' ? '#f0f0f0' : skill.color }}
              >
                {skill.icon}
              </div>
              
              <span className="font-mono text-[8px] md:text-[10px] tracking-[0.4em] text-white/40 uppercase group-hover:text-white transition-colors">
                {skill.name}
              </span>
              
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#EFFF00] group-hover:w-full transition-all duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
