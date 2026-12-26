import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrutalistArrow } from './BrandSvgs';
import { RectButton } from './RectButton';
import { CONTACT_STRIP_ITEMS, type DrawerIndex } from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface ContactStripProps {
  onOpenDrawer: (idx: DrawerIndex) => void;
  resetSignal?: number;
  /** Pass true when parent (HomePage) drives the Venetian-blind ScrollTrigger externally */
  disableSelfScroll?: boolean;
}

const EXPANDED_LINES: Record<DrawerIndex, [string, string]> = {
  0: ["LET'S CREATE", 'TOGETHER'],
  1: ['PERCEPTION IS', 'EVERYTHING'],
  2: ['WANT TO BUILD', 'WITH CREATE?'],
  3: ['FILMMAKERS &', 'CREATORS'],
  4: ['DESIGN, WEB &', 'AUTOMATION'],
};

/**
 * Universal 3-band NotCreating Contact Strip:
 * - Venetian-blind stacked deck rise (self-driven via ScrollTrigger on inner pages;
 *   externally driven on HomePage via `disableSelfScroll`).
 * - Hover (zero height jump): right arrow slides off right, identical left arrow enters left,
 *   title shifts right (`215px` at 1440px).
 * - Click: active band smoothly expands to `68vh`, siblings compress to `16vh`, revealing the
 *   2-line headline + black `.rect-bt` CTA flush at the `75px` right margin.
 */
export function ContactStrip({
  onOpenDrawer,
  resetSignal = 0,
  disableSelfScroll = false,
}: ContactStripProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [openIdx, setOpenIdx] = useState<DrawerIndex | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const leftArrowsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const rightArrowsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const titleWrapRef = useRef<(HTMLDivElement | null)[]>([]);
  const hoverTlsRef = useRef<(gsap.core.Timeline | null)[]>([]);

  useEffect(() => {
    setOpenIdx(null);
  }, [resetSignal]);

  // Self-driven Venetian-blind ScrollTrigger for all inner pages
  useEffect(() => {
    if (disableSelfScroll) return;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        const bands = inner.querySelectorAll<HTMLElement>('[data-contact-band]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outer,
            start: 'top 90%',
            end: () => `+=${window.innerHeight * 0.85}`,
            scrub: 0.45,
          },
        });
        if (bands[0]) {
          tl.fromTo(
            bands[0],
            { y: () => window.innerHeight },
            { y: 0, duration: 1, ease: 'quad.inOut' },
            0,
          );
        }
        if (bands[1]) {
          tl.fromTo(
            bands[1],
            { y: () => window.innerHeight * 0.6667 },
            { y: 0, duration: 1, ease: 'quad.inOut' },
            0,
          );
        }
        if (bands[2]) {
          tl.fromTo(
            bands[2],
            { y: () => window.innerHeight * 0.3333 },
            { y: 0, duration: 1, ease: 'quad.inOut' },
            0,
          );
        }
      });
    }, outer);

    return () => ctx.revert();
  }, [disableSelfScroll]);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1025px)', () => {
      CONTACT_STRIP_ITEMS.forEach((_, idx) => {
        const left = leftArrowsRef.current[idx];
        const right = rightArrowsRef.current[idx];
        const title = titleWrapRef.current[idx];
        if (!left || !right || !title) return;

        gsap.set(left, { x: -260 });
        gsap.set(right, { x: 0 });
        gsap.set(title, { x: 0 });

        const tl = gsap.timeline({ paused: true });
        tl.to(right, { x: 240, duration: 0.3, ease: 'quad.inOut' }, 0);
        tl.to(left, { x: 0, duration: 0.35, ease: 'quad.out' }, 0);
        tl.to(
          title,
          { x: () => Math.min(215, window.innerWidth * 0.149), duration: 0.35, ease: 'quad.inOut' },
          0,
        );
        hoverTlsRef.current[idx] = tl;
      });
    });

    return () => {
      hoverTlsRef.current.forEach((tl) => tl?.kill());
      hoverTlsRef.current = [];
      mm.revert();
    };
  }, []);

  useEffect(() => {
    CONTACT_STRIP_ITEMS.forEach((item, idx) => {
      const tl = hoverTlsRef.current[idx];
      if (!tl) return;
      if (openIdx === item.drawerIndex || hoveredIdx === idx) {
        tl.play();
      } else {
        tl.reverse();
      }
    });
  }, [openIdx, hoveredIdx]);

  const bandsEl = (
    <div ref={innerRef} className="relative flex min-h-screen lg:h-screen w-full flex-col overflow-hidden">
      {CONTACT_STRIP_ITEMS.map((item, idx) => {
        const isOpen = openIdx === item.drawerIndex;
        const anyOpen = openIdx !== null;
        const [line1, line2] = EXPANDED_LINES[item.drawerIndex];

        return (
          <div
            key={item.drawerIndex}
            data-contact-band
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx((prev) => (prev === idx ? null : prev))}
            onClick={() => setOpenIdx(isOpen ? null : item.drawerIndex)}
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setOpenIdx(isOpen ? null : item.drawerIndex);
              }
            }}
            data-cursor="open"
            style={{
              backgroundColor: item.bg,
              color: item.fg,
              zIndex: idx + 1,
              height: isOpen ? '68vh' : anyOpen ? '16vh' : '33.333vh',
              transition: 'height 0.5s cubic-bezier(0.76, 0, 0.24, 1)',
            }}
            className="nav-safe-pl relative flex w-full cursor-pointer flex-col justify-center pr-6 md:pr-14 lg:pr-[75px] overflow-hidden focus:outline-none"
          >
            {/* Left incoming arrow */}
            <span
              ref={(el) => {
                leftArrowsRef.current[idx] = el;
              }}
              aria-hidden="true"
              className={`hidden lg:flex items-center justify-center absolute left-[102px] pointer-events-none shrink-0 ${
                isOpen ? 'top-[10vh]' : 'top-1/2 -translate-y-1/2'
              }`}
              style={{ transition: 'top 0.45s cubic-bezier(0.76, 0, 0.24, 1)' }}
            >
              <BrutalistArrow
                color={item.fg}
                className="w-[clamp(56px,9.7vw,140px)] h-[clamp(54px,9.4vw,136px)]"
              />
            </span>

            {/* Clipped vertically sliding title container */}
            <div
              ref={(el) => {
                titleWrapRef.current[idx] = el;
              }}
              className="relative flex w-full h-full items-center overflow-hidden"
            >
              <div
                className={`font-display leading-[0.85] tracking-[-0.02em] pb-[0.06em] whitespace-nowrap will-change-transform ${
                  isOpen
                    ? 'pointer-events-none -translate-y-[150%] opacity-0'
                    : 'translate-y-0 opacity-100'
                }`}
                style={{
                  fontSize:
                    anyOpen && !isOpen
                      ? 'clamp(2.4rem, 6.2vw, 5.2rem)'
                      : 'clamp(3.6rem, 12vw, 11.25rem)',
                  transition:
                    'transform 0.5s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.35s ease, font-size 0.45s cubic-bezier(0.76, 0, 0.24, 1)',
                }}
              >
                {item.collapsedLabel}
              </div>

              <div
                className={`absolute inset-0 flex flex-col justify-between py-[8vh] pr-4 lg:pr-[215px] will-change-transform ${
                  isOpen
                    ? 'translate-y-0 opacity-100 pointer-events-auto'
                    : 'translate-y-[110%] opacity-0 pointer-events-none'
                }`}
                style={{
                  transition:
                    'transform 0.38s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.28s ease',
                }}
              >
                <div
                  className="font-display leading-[0.85] tracking-[-0.02em]"
                  style={{ fontSize: 'clamp(3.2rem, 10.6vw, 9.8rem)' }}
                >
                  <span className="block">{line1}</span>
                  <span className="block">{line2}</span>
                </div>

                <div className="flex justify-start lg:justify-end">
                  <RectButton
                    variant="black"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenDrawer(item.drawerIndex);
                    }}
                  >
                    {item.ctaLabel}
                  </RectButton>
                </div>
              </div>
            </div>

            {/* Right outgoing arrow */}
            <span
              ref={(el) => {
                rightArrowsRef.current[idx] = el;
              }}
              aria-hidden="true"
              className={`inline-flex items-center justify-center absolute right-6 md:right-14 lg:right-[75px] top-1/2 -translate-y-1/2 pointer-events-none shrink-0 ${
                anyOpen && !isOpen ? 'opacity-70' : 'opacity-100'
              }`}
            >
              <BrutalistArrow
                color={item.fg}
                className={
                  anyOpen && !isOpen
                    ? 'w-12 h-12 md:w-16 md:h-16'
                    : 'w-[clamp(56px,9.7vw,140px)] h-[clamp(54px,9.4vw,136px)]'
                }
              />
            </span>
          </div>
        );
      })}
    </div>
  );

  if (disableSelfScroll) {
    return bandsEl;
  }

  return (
    <div ref={outerRef} className="relative z-[20] w-full bg-[#020202] lg:h-[180vh]">
      <div className="lg:sticky lg:top-0 min-h-screen lg:h-screen w-full overflow-hidden">
        {bandsEl}
      </div>
    </div>
  );
}
