import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { NotCreatingWordmark } from './BrandSvgs';
import { VectorGridCanvas } from './VectorGridCanvas';

interface PreloaderProps {
  isHome: boolean;
  onComplete: () => void;
}

/**
 * Exact recreation of monument.tv's initial Preloader (`preloader.js` + `main.js finishIntro`):
 * 1. `#760000` canvas with `#F54228` rising 5-vertex jagged curtain + live VectorGridCanvas
 * 2. Loading label + percentage milestones (0 -> 25 -> 50 -> 100%)
 * 3. Center CreateBoxMark squishes closed along its horizontal midline (8-point clip)
 * 4. Seamless handoff into Hero wedge opening on `/` (or horizontal slant wipe on inner pages)
 */
export function Preloader({ isHome, onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDone(true);
      onComplete();
      return;
    }

    const root = rootRef.current;
    const bg = bgRef.current;
    const logoWrap = logoWrapRef.current;
    const text = textRef.current;
    if (!root || !bg || !logoWrap || !text) return;

    const polyState = {
      x1: 23,
      y1: 0,
      y2: 0,
      y3: 0,
      x3: 75,
      y4: 0,
      y5: 0,
    };

    const applyBgPoly = () => {
      bg.style.clipPath = `polygon(0% ${(1 - polyState.y1) * 100}%, ${polyState.x1}% ${(1 - polyState.y2) * 100}%, 60% ${(1 - polyState.y3) * 100}%, ${polyState.x3}% ${(1 - polyState.y4) * 100}%, 100% ${(1 - polyState.y5) * 100}%, 100% 100%, 0% 100%)`;
    };
    applyBgPoly();

    const counter = { val: 0 };
    const tl = gsap.timeline();

    // Fade in loading copy & logo
    tl.fromTo(
      [text, logoWrap],
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'quad.out' },
      0.1,
    );

    // 25% milestone
    tl.to(
      polyState,
      {
        x1: 23,
        y1: 0.16,
        y2: 0.24,
        x3: 75,
        y3: 0.25,
        y4: 0.21,
        y5: 0.23,
        duration: 0.38,
        ease: 'quad.out',
        onUpdate: applyBgPoly,
      },
      0.22,
    );
    tl.to(
      counter,
      {
        val: 25,
        duration: 0.38,
        ease: 'quad.out',
        onUpdate: () => setPercent(Math.round(counter.val)),
      },
      0.22,
    );

    // 50% milestone
    tl.to(
      polyState,
      {
        x1: 20,
        y1: 0.45,
        y2: 0.6,
        x3: 72,
        y3: 0.5,
        y4: 0.58,
        y5: 0.51,
        duration: 0.42,
        ease: 'quad.inOut',
        onUpdate: applyBgPoly,
      },
      0.6,
    );
    tl.to(
      counter,
      {
        val: 50,
        duration: 0.42,
        ease: 'quad.inOut',
        onUpdate: () => setPercent(Math.round(counter.val)),
      },
      0.6,
    );

    // 100% milestone
    tl.to(
      polyState,
      {
        x1: 25,
        y1: 1,
        y2: 1,
        y3: 1,
        y4: 1,
        y5: 1,
        duration: 0.45,
        ease: 'quart.inOut',
        onUpdate: applyBgPoly,
      },
      1.02,
    );
    tl.to(
      counter,
      {
        val: 100,
        duration: 0.45,
        ease: 'quart.inOut',
        onUpdate: () => setPercent(Math.round(counter.val)),
      },
      1.02,
    );

    // Exit phase — text fades out
    tl.to(text, { opacity: 0, duration: 0.22, ease: 'quad.inOut' }, 1.48);

    // Center logo squishes closed vertically into horizontal midline
    const logoClip = {
      y1: 0,
      y2: 0,
      y3: 0,
      y4: 0,
      y5: 100,
      y6: 100,
      y7: 100,
      y8: 100,
    };
    const applyLogoClip = () => {
      logoWrap.style.clipPath = `polygon(0% ${logoClip.y1}%, 33% ${logoClip.y2}%, 66% ${logoClip.y3}%, 100% ${logoClip.y4}%, 100% ${logoClip.y5}%, 66% ${logoClip.y6}%, 33% ${logoClip.y7}%, 0% ${logoClip.y8}%)`;
    };
    applyLogoClip();

    tl.to(
      logoClip,
      {
        y1: 50,
        y3: 50,
        y5: 50,
        y7: 50,
        duration: 0.36,
        ease: 'quart.inOut',
        onUpdate: applyLogoClip,
      },
      1.54,
    );
    tl.to(
      logoClip,
      {
        y2: 50,
        y4: 50,
        y6: 50,
        y8: 50,
        duration: 0.36,
        ease: 'quad.inOut',
        onUpdate: applyLogoClip,
      },
      1.56,
    );

    if (isHome) {
      // Hand off straight into Hero's vermilion wedge reveal
      tl.add(() => {
        onComplete();
      }, 1.78);
      tl.to(
        root,
        {
          opacity: 0,
          duration: 0.28,
          ease: 'quad.out',
          onComplete: () => setDone(true),
        },
        1.82,
      );
    } else {
      // Horizontal slanted wipe off right on inner pages
      const wipe = { x1: -20, x2: 0 };
      tl.add(() => {
        root.style.backgroundColor = 'transparent';
        onComplete();
      }, 1.76);
      tl.to(
        wipe,
        {
          x1: 100,
          x2: 105,
          duration: 0.85,
          ease: 'quart.inOut',
          onUpdate: () => {
            bg.style.clipPath = `polygon(${wipe.x1}% 0%, 100% 0%, 100% 100%, ${wipe.x2}% 100%)`;
          },
          onComplete: () => setDone(true),
        },
        1.78,
      );
    }

    return () => {
      tl.kill();
    };
  }, [isHome, onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--crimson-deep)' }}
    >
      {/* Rising jagged fiery vermilion curtain with live spring-physics VectorGridCanvas */}
      <div
        ref={bgRef}
        className="absolute inset-0 overflow-hidden"
        style={{ backgroundColor: 'var(--vermilion)' }}
      >
        <VectorGridCanvas
          color="rgba(206, 31, 26, 0.7)"
          alwaysActive
          className="absolute inset-0 h-full w-full"
        />
      </div>

      {/* Centered NOTCREATING wordmark in cream #eee3d1 that squishes along midline */}
      <div
        ref={logoWrapRef}
        className="relative z-10 w-[160px] sm:w-[200px] md:w-[230px] opacity-0"
      >
        <NotCreatingWordmark color="#eee3d1" className="w-full h-auto" />
      </div>

      {/* Loading label & live percentage centered vertically on the mid-horizon */}
      <div
        ref={textRef}
        className="absolute inset-x-6 md:inset-x-10 top-1/2 -translate-y-1/2 z-10 flex items-center justify-between font-sans text-xs md:text-sm font-medium text-[#eee3d1] opacity-0"
      >
        <span>Loading</span>
        <span className="tabular-nums">{percent}%</span>
      </div>
    </div>
  );
}
