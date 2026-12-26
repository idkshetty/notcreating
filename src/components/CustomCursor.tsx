import { useEffect, useRef, useState } from 'react';

type CursorMode = 'play' | 'pause' | 'close' | 'view' | 'open' | 'drag' | null;

/**
 * Exact recreation of monument.tv's desktop spring-lerped custom cursor (`.cursor--main`):
 * - Listens to `[data-cursor]` hover attributes
 * - Pops an organic faceted `#f8a351` circle badge with overshoot spring easing
 * - Displays `PLAY`, `PAUSE`, `CLOSE`, `VIEW`, `OPEN`, or `DRAG`
 */
export function CustomCursor() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<CursorMode>(null);
  const [pressing, setPressing] = useState(false);
  const [idleHidden, setIdleHidden] = useState(true);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine) and (min-width: 1025px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const el = wrapRef.current;
    if (!el) return;

    let tx = -200;
    let ty = -200;
    let cx = -200;
    let cy = -200;
    let rafId = 0;
    let idleTimer: number | undefined;

    const tick = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      setIdleHidden(false);

      if (idleTimer) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setIdleHidden(true), 1500);

      const target = e.target as HTMLElement | null;
      const hit = target?.closest<HTMLElement>('[data-cursor]');
      const attr = hit?.getAttribute('data-cursor') as CursorMode | '' | undefined;
      setMode(attr ? attr : null);
    };

    const onDown = () => setPressing(true);
    const onUp = () => setPressing(false);
    const onLeave = () => {
      setIdleHidden(true);
      setMode(null);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      if (idleTimer) window.clearTimeout(idleTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const visible = Boolean(mode) && !idleHidden;
  const label =
    mode === 'play'
      ? 'PLAY'
      : mode === 'pause'
        ? 'PAUSE'
        : mode === 'close'
          ? 'CLOSE'
          : mode === 'view'
            ? 'VIEW'
            : mode === 'open'
              ? 'OPEN'
              : mode === 'drag'
                ? 'DRAG'
                : '';

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden lg:flex items-center justify-center"
      style={{ willChange: 'transform' }}
    >
      <div
        className="organic-circle-clip flex h-[86px] w-[86px] items-center justify-center bg-[#f8a351] text-[#020202] shadow-lg"
        style={{
          transform: `scale(${visible ? (pressing ? 0.87 : 1) : 0})`,
          transition: visible
            ? 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)'
            : 'transform 0.25s cubic-bezier(0.11, 0, 0.5, 0)',
        }}
      >
        <span className="font-display text-sm tracking-[0.12em]">{label}</span>
      </div>
    </div>
  );
}
