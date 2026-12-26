import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  cx: number;
  cy: number;
  cvx: number;
  cvy: number;
}

interface VectorGridCanvasProps {
  color?: string;
  breaks?: number;
  xGap?: number;
  breakScale?: number;
  lineWidth?: number;
  className?: string;
  /** Keep ticking even if parent is fixed/clipped during transitions */
  alwaysActive?: boolean;
}

/**
 * Exact recreation of monument.tv's `[data-component="vector-grid"]` spring-physics canvas:
 * Generates vertical zigzag chevron polylines with continuous ambient sine wave drift
 * and mouse-velocity-driven directional spring ripples.
 */
export function VectorGridCanvas({
  color = 'rgba(206, 31, 26, 0.70)',
  breaks = 3,
  xGap = 25,
  breakScale = 10,
  lineWidth = 1,
  className = '',
  alwaysActive = false,
}: VectorGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let lines: Point[][] = [];
    let rafId = 0;
    let isVisible = alwaysActive;
    let startTime = performance.now();

    const mouse = {
      x: -9999,
      y: -9999,
      sx: -9999,
      sy: -9999,
      lx: -9999,
      ly: -9999,
      vs: 0,
      a: 0,
      inside: false,
    };

    const buildLines = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isDesktop = window.innerWidth >= 1024;
      const gap = isDesktop ? xGap : xGap * 0.72;
      const yStep = 22;
      const generated: Point[][] = [];

      let lineX = -200;
      let lineIdx = 0;

      while (lineX < width + 200) {
        const pts: Point[] = [];
        let slope = 0.25;
        let stepIdx = 0;
        let curX = lineX;
        let breakThreshold =
          height / breaks + Math.sin(lineIdx / breakScale) * (isDesktop ? 160 : 80);

        for (let y = -20; y <= height + 24; y += yStep) {
          if (y >= breakThreshold) {
            slope *= 0.25 * Math.cos((lineIdx + stepIdx) / 10) - 1;
            breakThreshold += height / breaks;
          }
          curX += slope * yStep;
          pts.push({
            x: curX,
            y,
            cx: 0,
            cy: 0,
            cvx: 0,
            cvy: 0,
          });
          stepIdx++;
        }

        generated.push(pts);
        lineX += 0.5 * gap + Math.abs(Math.sin(lineIdx / 10) * gap * 1.35) + gap * 0.65;
        lineIdx++;
      }

      lines = generated;
    };

    const drawFrame = (now: number) => {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();

      // Update smoothed cursor physics
      if (mouse.inside) {
        mouse.sx += 0.1 * (mouse.x - mouse.sx);
        mouse.sy += 0.1 * (mouse.y - mouse.sy);
        const dx = mouse.sx - mouse.lx;
        const dy = mouse.sy - mouse.ly;
        const v = Math.hypot(dx, dy);
        mouse.vs += 0.1 * (v - mouse.vs);
        if (mouse.vs > 150) mouse.vs = 150;
        if (v > 0.1) mouse.a = Math.atan2(dy, dx);
        mouse.lx = mouse.sx;
        mouse.ly = mouse.sy;
      } else {
        mouse.vs *= 0.9;
      }

      const radius = Math.max(
        Math.hypot(window.innerWidth, window.innerHeight) * (window.innerWidth >= 1024 ? 0.14 : 0.2),
        mouse.vs,
      );

      for (let li = 0; li < lines.length; li++) {
        const pts = lines[li];
        if (!pts.length) continue;

        for (let pi = 0; pi < pts.length; pi++) {
          const p = pts[pi];
          const isAnchor = pi === 0 || pi === pts.length - 1;

          // Continuous ambient wave drift
          const waveX = prefersReduced ? 0 : 28 * Math.cos(0.002 * (p.x + 0.0125 * elapsed));
          const waveY = prefersReduced ? 0 : 14 * Math.sin(0.0015 * (p.y + 0.005 * elapsed));

          if (!isAnchor && !prefersReduced) {
            if (mouse.inside && mouse.vs > 0.3) {
              const dist = Math.hypot(p.x + waveX - mouse.sx, p.y + waveY - mouse.sy);
              if (dist < radius) {
                const falloff = 1 - dist / radius;
                p.cvx += Math.cos(mouse.a) * falloff * radius * mouse.vs * 0.0016;
                p.cvy += Math.sin(mouse.a) * falloff * radius * mouse.vs * 0.0016;
              }
            }

            // Spring restore + damping
            p.cvx = (p.cvx + 0.015 * (0 - p.cx)) * 0.85;
            p.cvy = (p.cvy + 0.015 * (0 - p.cy)) * 0.85;
            p.cx = Math.max(-100, Math.min(100, p.cx + 2 * p.cvx));
            p.cy = Math.max(-100, Math.min(100, p.cy + 2 * p.cvy));
          }

          const rx = p.x + waveX + p.cx;
          const ry = p.y + waveY + p.cy;

          if (pi === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
      }

      ctx.stroke();
    };

    const tick = (now: number) => {
      if (isVisible) {
        drawFrame(now);
      }
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (!mouse.inside) {
        mouse.sx = mouse.lx = x;
        mouse.sy = mouse.ly = y;
      }
      mouse.x = x;
      mouse.y = y;
      mouse.inside =
        clientX >= rect.left - 80 &&
        clientX <= rect.right + 80 &&
        clientY >= rect.top - 80 &&
        clientY <= rect.bottom + 80;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) updatePointer(t.clientX, t.clientY);
    };

    const onTouchEnd = () => {
      mouse.inside = false;
    };

    const onResize = () => {
      buildLines();
      drawFrame(performance.now());
    };

    buildLines();
    drawFrame(performance.now());

    const io = new IntersectionObserver(
      (entries) => {
        if (!alwaysActive) {
          isVisible = entries[0]?.isIntersecting ?? false;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [color, breaks, xGap, breakScale, lineWidth, alwaysActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none block ${className}`}
    />
  );
}
