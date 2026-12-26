import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
ScrollTrigger.config({ ignoreMobileResize: true });

interface LenisContextValue {
  scrollTo: (target: number | string | HTMLElement, options?: { duration?: number; immediate?: boolean; offset?: number }) => void;
  stop: () => void;
  start: () => void;
  getScrollProgress: () => number;
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: (target, opts) => {
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: opts?.immediate ? 'auto' : 'smooth' });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: opts?.immediate ? 'auto' : 'smooth' });
    } else if (target) {
      target.scrollIntoView({ behavior: opts?.immediate ? 'auto' : 'smooth' });
    }
  },
  stop: () => {},
  start: () => {},
  getScrollProgress: () => {
    const doc = document.documentElement;
    return Math.min(1, Math.max(0, window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight)));
  },
});

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef(0);
  const [, setReady] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    if (prefersReduced || !isDesktop) {
      const onNativeScroll = () => {
        const doc = document.documentElement;
        progressRef.current = Math.min(
          1,
          Math.max(0, window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight)),
        );
        if (!prefersReduced) ScrollTrigger.update();
      };
      let orientTimer = 0;
      const onOrientationChange = () => {
        window.clearTimeout(orientTimer);
        orientTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      window.addEventListener('orientationchange', onOrientationChange, { passive: true });
      return () => {
        window.removeEventListener('scroll', onNativeScroll);
        window.removeEventListener('orientationchange', onOrientationChange);
        window.clearTimeout(orientTimer);
      };
    }

    const lenis = new Lenis({
      smoothWheel: true,
      syncTouch: false,
      lerp: 0.085,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    const handleScroll = (instance: Lenis) => {
      progressRef.current = instance.progress ?? 0;
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);
    setReady(true);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const value: LenisContextValue = {
    scrollTo: (target, options) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          duration: options?.immediate ? 0 : (options?.duration ?? 1.1),
          immediate: options?.immediate ?? false,
          offset: options?.offset ?? 0,
        });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
      } else if (target) {
        target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
      }
    },
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
    getScrollProgress: () => progressRef.current,
  };

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}

export function useLenis() {
  return useContext(LenisContext);
}
