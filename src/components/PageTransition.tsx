import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import gsap from 'gsap';
import { NotCreatingWordmark } from './BrandSvgs';
import { VectorGridCanvas } from './VectorGridCanvas';

export interface PageTransitionHandle {
  runTransition: (onMidpoint: () => void) => void;
}

/**
 * Exact recreation of monument.tv's double-layered jagged diagonal SPA Page Transition:
 * - Phase 1 (Cover): `#020202` black layer leads `#F54228` vermilion VectorGrid layer left->right
 *   with a 4-vertex jagged leading edge while CREATE logo glides in.
 * - Midpoint: Route swaps + scroll resets to 0.
 * - Phase 2 (Reveal): Vermilion VectorGrid layer leads black layer off right with slanted edge
 *   while logo shoots forward.
 */
export const PageTransition = forwardRef<PageTransitionHandle>(function PageTransition(_, ref) {
  const [active, setActive] = useState(false);
  const blackRef = useRef<HTMLDivElement | null>(null);
  const orangeRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const runningRef = useRef(false);

  useImperativeHandle(ref, () => ({
    runTransition: (onMidpoint: () => void) => {
      if (runningRef.current) {
        onMidpoint();
        return;
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        onMidpoint();
        return;
      }

      runningRef.current = true;
      setActive(true);

      // Wait one frame for refs to mount
      requestAnimationFrame(() => {
        const black = blackRef.current;
        const orange = orangeRef.current;
        const logo = logoRef.current;
        if (!black || !orange || !logo) {
          onMidpoint();
          setActive(false);
          runningRef.current = false;
          return;
        }

        const makePoly = (x1: number, x2: number, x3: number, x4: number, l1 = 0, l2 = 0) =>
          `polygon(${l1}% 0%, ${l2}% 100%, ${x4}% 100%, ${x3}% 66%, ${x2}% 33%, ${x1}% 0%)`;

        const bState = { x1: 0, x2: 0, x3: 0, x4: 0, l1: 0, l2: 0 };
        const oState = { x1: 0, x2: 0, x3: 0, x4: 0, l1: 0, l2: 0 };

        black.style.clipPath = makePoly(0, 0, 0, 0);
        orange.style.clipPath = makePoly(0, 0, 0, 0);

        const applyPolys = () => {
          black.style.clipPath = makePoly(
            bState.x1,
            bState.x2,
            bState.x3,
            bState.x4,
            bState.l1 - 14,
            bState.l2,
          );
          orange.style.clipPath = makePoly(
            oState.x1,
            oState.x2,
            oState.x3,
            oState.x4,
            oState.l1 - 14,
            oState.l2,
          );
        };

        const tl = gsap.timeline({
          onUpdate: applyPolys,
          onComplete: () => {
            setActive(false);
            runningRef.current = false;
          },
        });

        // PHASE 1: COVER SCREEN (black leads vermilion by 0.07s)
        tl.to(bState, { x1: 108, duration: 0.56, ease: 'quart.inOut' }, 0);
        tl.to(bState, { x2: 108, duration: 0.5, ease: 'quart.inOut' }, 0.06);
        tl.to(bState, { x3: 108, duration: 0.45, ease: 'quad.inOut' }, 0.11);
        tl.to(bState, { x4: 108, duration: 0.4, ease: 'quad.inOut' }, 0.16);

        tl.to(oState, { x1: 108, duration: 0.56, ease: 'quart.inOut' }, 0.07);
        tl.to(oState, { x2: 108, duration: 0.5, ease: 'quart.inOut' }, 0.13);
        tl.to(oState, { x3: 108, duration: 0.45, ease: 'quad.inOut' }, 0.18);
        tl.to(oState, { x4: 108, duration: 0.4, ease: 'quad.inOut' }, 0.23);

        tl.fromTo(
          logo,
          { x: -96, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.48, ease: 'quad.out' },
          0.12,
        );

        // MIDPOINT: swap route cleanly under cover
        tl.add(() => {
          onMidpoint();
        }, 0.68);

        // PHASE 2: REVEAL NEW PAGE (slanted trailing wipe with bold Void Black bar)
        tl.to(
          logo,
          { x: 180, opacity: 0, duration: 0.5, ease: 'quad.in' },
          0.74,
        );

        tl.to(oState, { l1: 114, l2: 100, duration: 0.72, ease: 'quart.inOut' }, 0.78);
        tl.to(bState, { l1: 114, l2: 100, duration: 0.72, ease: 'quart.inOut' }, 0.87);
      });
    },
  }));

  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-auto fixed inset-0 z-[95] overflow-hidden">
      {/* Black backing wipe */}
      <div ref={blackRef} className="absolute inset-0 bg-[#020202]" />

      {/* Vermilion VectorGrid foreground wipe */}
      <div
        ref={orangeRef}
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: 'var(--vermilion)' }}
      >
        <VectorGridCanvas
          color="rgba(206, 31, 26, 0.7)"
          alwaysActive
          className="absolute inset-0 h-full w-full"
        />
        <div ref={logoRef} className="relative z-10 w-[160px] sm:w-[200px] md:w-[230px]">
          <NotCreatingWordmark color="#eee3d1" className="w-full h-auto" />
        </div>
      </div>
    </div>
  );
});
