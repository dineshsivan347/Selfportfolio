import React, { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';

interface LoaderProps {
  onComplete: () => void;
}

const SYSTEM_LOGS = [
  "INITIALIZING_CORE_ENGINE...",
  "SYNCING_HUD_GRAPHICS...",
  "CALIBRATING_SENSORS...",
  "ALLOCATING_MEMORY...",
  "SYSTEM_READY."
];

const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1.2,
          ease: 'power4.inOut',
          onComplete,
        });
      },
    });

    // Progress percentage animation
    const progressVal = { val: 0 };
    gsap.to(progressVal, {
      val: 100,
      duration: 2,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.floor(progressVal.val))
    });

    // Log ticker animation
    SYSTEM_LOGS.forEach((log, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, `> ${log}`]);
      }, i * 400);
    });

    tl.to(".loader-bar", {
      scaleX: 1,
      duration: 2,
      ease: "power2.inOut"
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
    >
      <div className="relative w-full max-w-md px-8 text-center sm:text-left">
        <div className="flex justify-between items-end mb-4">
          <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter text-white">
            DINESH S.
          </h2>
          <span className="font-mono text-xl text-[#EFFF00] mb-2">{progress}%</span>
        </div>
        
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mb-8">
          <div className="loader-bar h-full w-full bg-[#EFFF00] origin-left scale-x-0" />
        </div>

        <div className="h-24 font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#EFFF00]/40 uppercase space-y-1">
          {logs.slice(-4).map((log, i) => (
            <div key={i} className={i === logs.length - 1 ? "text-[#EFFF00] animate-pulse" : ""}>
              {log}
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-12 left-12 mobile-hidden">
        <div className="flex items-center gap-4">
          <div className="h-0.5 w-12 bg-[#EFFF00]/20" />
          <p className="font-mono text-[8px] tracking-[0.5em] text-[#EFFF00]/30 uppercase">
            MNF_SPEC // REL_2026.04
          </p>
        </div>
      </div>
    </div>
  );
};

export default Loader;
