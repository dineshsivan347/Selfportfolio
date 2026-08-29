import { useEffect, useRef, useState } from 'react';

type CoffeeAnimationProps = {
  className?: string;
};

export default function CoffeeAnimation({ className = '' }: CoffeeAnimationProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const animate = () => {
      const distance = targetRef.current - frameRef.current;
      frameRef.current += distance * 0.12;
      if (Math.abs(distance) > 0.01 && video.duration) {
        video.currentTime = (frameRef.current / 100) * video.duration;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrub = (clientX: number, left: number, width: number) => {
    if (reducedMotion) return;
    targetRef.current = Math.max(0, Math.min(100, ((clientX - left) / width) * 100));
  };

  return (
    <div
      className={`relative aspect-square w-full max-w-[430px] touch-none select-none ${className}`}
      onPointerMove={(event) => scrub(event.clientX, event.currentTarget.getBoundingClientRect().left, event.currentTarget.clientWidth)}
      onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
      aria-label="Interactive coffee animation. Move across the character to scrub the motion."
      role="img"
    >
      <div className="absolute inset-0 rounded-full border border-[#EFFF00]/20 bg-[#10110d] shadow-[0_0_90px_rgba(239,255,0,0.10)]" />
      <video
        ref={videoRef}
        className={`relative h-full w-full object-contain transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
        src="/animation/coffee-source.mp4"
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={() => {
          setReady(true);
          if (videoRef.current) videoRef.current.currentTime = 0;
        }}
        aria-hidden="true"
      />
      {!ready && <div className="absolute inset-0 grid place-items-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Loading motion</div>}
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.35em] text-white/45">Move to animate</span>
    </div>
  );
}
