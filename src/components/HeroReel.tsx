import { useEffect, useRef } from 'react';
import { MONUMENT_MEDIA } from '../data/monumentData';

/**
 * Exact Monument.tv Hero center looping sizzle video (`Monument-Sizzle_15s-Loop-2.mp4`).
 * Pure full-bleed cinema with ZERO overlaid chrome on desktop — hovering triggers the
 * floating `#f8a351` `PLAY` custom cursor and clicking launches Vimeo (`1103544820`).
 */
export function HeroReel() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.defaultMuted = true;
    v.muted = true;
    v.play().catch(() => {});
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#120404]">
      <video
        ref={videoRef}
        src={MONUMENT_MEDIA.heroSizzleMp4}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/22 via-transparent to-black/32" />
    </div>
  );
}
