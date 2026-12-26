import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HamburgerToothpick1, HamburgerToothpick2, NotCreatingWordmark } from './BrandSvgs';
import { useLenis } from '../hooks/useLenis';
import type { PageRoute } from '../data/monumentData';

interface LeftRailProps {
  menuOpen: boolean;
  ready: boolean;
  onToggleMenu: () => void;
  onNavigate: (route: PageRoute) => void;
}

/**
 * Exact recreation of monument.tv's `.navbar__togglebar`:
 * - Desktop (`>=1025px`): Floating inset vertical left bar (`#ce1f1a`, `66px` wide, `15px` inset),
 *   hand-cut `#nav-toggle-mask` clip-path, descending dark scroll-progress fill, real Monument wordmark,
 *   exact toothpick `=` -> `×` morph, vertical `SCROLL FOR MORE` / `BACK TO TOP` cue.
 * - Mobile/Tablet (`<1025px`): Floating inset horizontal top bar (`#ce1f1a`), hand-cut
 *   `#nav-toggle-mask-m` clip-path, wordmark left, toothpick `=` -> `×` right.
 */
export function LeftRail({ menuOpen, ready, onToggleMenu, onNavigate }: LeftRailProps) {
  const desktopRailRef = useRef<HTMLElement | null>(null);
  const mobileBarRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const mobileProgressRef = useRef<HTMLDivElement | null>(null);
  const bar1Ref = useRef<HTMLSpanElement | null>(null);
  const bar2Ref = useRef<HTMLSpanElement | null>(null);
  const x1Ref = useRef<HTMLSpanElement | null>(null);
  const x2Ref = useRef<HTMLSpanElement | null>(null);
  const toggleTlRef = useRef<gsap.core.Timeline | null>(null);
  const [isNearBottom, setIsNearBottom] = useState(false);
  const { scrollTo } = useLenis();

  // Entrance reveal after preloader
  useEffect(() => {
    const desk = desktopRailRef.current;
    const mob = mobileBarRef.current;
    if (!ready) {
      if (desk) gsap.set(desk, { xPercent: -140 });
      if (mob) gsap.set(mob, { yPercent: -140 });
      return;
    }
    if (desk) {
      gsap.to(desk, { xPercent: 0, duration: 0.72, delay: 0.25, ease: 'quart.out' });
    }
    if (mob) {
      gsap.to(mob, { yPercent: 0, duration: 0.72, delay: 0.25, ease: 'quart.out' });
    }
  }, [ready]);

  // Continuous linear scroll progress fill (0 -> 1)
  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      if (progressRef.current) {
        progressRef.current.style.transform = `translate3d(0, ${-100 + ratio * 100}%, 0)`;
      }
      if (mobileProgressRef.current) {
        mobileProgressRef.current.style.transform = `translate3d(${-100 + ratio * 100}%, 0, 0)`;
      }
      setIsNearBottom(ratio > 0.88);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  // Exact `=` <-> `×` clip-path morph timeline (desktop toggle)
  useEffect(() => {
    const b1 = bar1Ref.current;
    const b2 = bar2Ref.current;
    const x1 = x1Ref.current;
    const x2 = x2Ref.current;
    if (!b1 || !b2 || !x1 || !x2) return;

    const tl = gsap.timeline({ paused: true });
    tl.fromTo(
      b1,
      { clipPath: 'inset(0% 0% 0% 0%)' },
      { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.26, ease: 'quad.inOut' },
      0,
    );
    tl.fromTo(
      b2,
      { clipPath: 'inset(0% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.26, ease: 'quad.inOut' },
      0,
    );
    tl.fromTo(
      x2,
      { clipPath: 'inset(0% 0% 0% 100%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.28, ease: 'quad.inOut' },
      0.1,
    );
    tl.fromTo(
      x1,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.28, ease: 'quad.inOut' },
      0.22,
    );

    toggleTlRef.current = tl;
    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    const tl = toggleTlRef.current;
    if (!tl) return;
    if (menuOpen) tl.play();
    else tl.reverse();
  }, [menuOpen]);

  const handleBottomClick = () => {
    if (menuOpen) {
      onToggleMenu();
      return;
    }
    if (isNearBottom) {
      scrollTo(0, { duration: 1.1 });
    } else {
      scrollTo(window.scrollY + window.innerHeight * 0.9, { duration: 0.9 });
    }
  };

  return (
    <>
      {/* Desktop (>=1025px) Floating Vertical Inset Left Rail */}
      <aside
        ref={desktopRailRef}
        aria-label="Primary studio rail"
        className="nav-toggle-clip-desktop fixed left-[15px] top-[15px] bottom-[15px] z-[72] hidden lg:flex w-[66px] flex-col items-center justify-between select-none overflow-hidden"
        style={{ backgroundColor: 'var(--thunderbird)' }}
      >
        {/* Descending darker crimson scroll-progress overlay */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[#020202]/24 transition-opacity duration-250 ${
            menuOpen ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            transform: 'translate3d(0, -100%, 0)',
            willChange: 'transform',
          }}
        />

        {/* Top MONUMENT wordmark */}
        <button
          type="button"
          onClick={() => {
            if (menuOpen) onToggleMenu();
            onNavigate('/');
          }}
          className="relative z-10 mt-5 w-[44px] cursor-pointer transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eee3d1]"
          aria-label="CREATE Studios Home"
          title="CREATE Studios"
        >
          <NotCreatingWordmark color="#eee3d1" className="w-full h-auto" />
        </button>

        {/* Center clip-path morphing toothpick `=` <-> `×` toggle */}
        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="group/toggle relative z-10 flex h-12 w-full cursor-pointer items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eee3d1]"
        >
          <div
            className={`relative h-6 w-9 flex items-center justify-center transition-transform duration-250 ease-[cubic-bezier(0.5,1,0.89,1)] ${
              menuOpen ? 'group-hover/toggle:scale-[1.08]' : ''
            }`}
          >
            <span
              ref={bar1Ref}
              className={`absolute w-full transition-transform duration-250 ease-[cubic-bezier(0.5,1,0.89,1)] -translate-y-[6px] ${
                !menuOpen ? 'group-hover/toggle:-translate-y-[8px]' : ''
              }`}
            >
              <HamburgerToothpick1 color="#eee3d1" className="w-full h-auto" />
            </span>
            <span
              ref={bar2Ref}
              className={`absolute w-full transition-transform duration-250 ease-[cubic-bezier(0.5,1,0.89,1)] translate-y-[6px] ${
                !menuOpen ? 'group-hover/toggle:translate-y-[8px]' : ''
              }`}
            >
              <HamburgerToothpick2 color="#eee3d1" className="w-full h-auto" />
            </span>

            {/* Close diagonals (`×`) clipped in on open */}
            <span
              ref={x1Ref}
              className="absolute w-full rotate-45"
              style={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            >
              <HamburgerToothpick1 color="#eee3d1" className="w-full h-auto" />
            </span>
            <span
              ref={x2Ref}
              className="absolute w-full -rotate-45"
              style={{ clipPath: 'inset(0% 0% 0% 100%)' }}
            >
              <HamburgerToothpick2 color="#eee3d1" className="w-full h-auto" />
            </span>
          </div>
        </button>

        {/* Bottom vertical scroll cue — static SCROLL FOR MORE matching monument.tv */}
        <button
          type="button"
          onClick={handleBottomClick}
          className="relative z-10 mb-5 cursor-pointer py-2 text-[#eee3d1] transition-opacity duration-200 hover:opacity-75 focus:outline-none"
          aria-label={isNearBottom ? 'Back to top' : 'Scroll for more'}
        >
          <span className="vertical-rl-flip font-display text-[12px] tracking-[0.06em] whitespace-nowrap">
            SCROLL FOR MORE
          </span>
        </button>
      </aside>

      {/* Mobile / Tablet (<1025px) Floating Horizontal Top Bar */}
      <header
        ref={mobileBarRef}
        aria-label="Mobile navigation bar"
        className="nav-toggle-clip-mobile fixed left-[12px] right-[12px] top-[12px] z-[72] flex lg:hidden h-[50px] items-center justify-between px-4 select-none overflow-hidden"
        style={{ backgroundColor: 'var(--thunderbird)' }}
      >
        <div
          ref={mobileProgressRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[#020202]/24 transition-opacity duration-250 ${
            menuOpen ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ transform: 'translate3d(-100%, 0, 0)', willChange: 'transform' }}
        />

        <button
          type="button"
          onClick={() => {
            if (menuOpen) onToggleMenu();
            onNavigate('/');
          }}
          className="relative z-10 w-[40px] cursor-pointer focus:outline-none"
          aria-label="CREATE Studios Home"
        >
          <NotCreatingWordmark color="#eee3d1" className="w-full h-auto" />
        </button>

        <button
          type="button"
          onClick={onToggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="relative z-10 flex h-10 w-10 cursor-pointer items-center justify-center focus:outline-none"
        >
          <div className="relative h-5 w-7 flex items-center justify-center">
            <span
              className={`absolute w-full transition-all duration-250 ${
                menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-[5px]'
              }`}
            >
              <HamburgerToothpick1 color="#eee3d1" className="w-full h-auto" />
            </span>
            <span
              className={`absolute w-full transition-all duration-250 ${
                menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-[5px]'
              }`}
            >
              <HamburgerToothpick2 color="#eee3d1" className="w-full h-auto" />
            </span>
          </div>
        </button>
      </header>
    </>
  );
}
