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

const EXPANDED_LINES_MOBILE: Record<DrawerIndex, [string, string, string]> = {
  0: ["LET'S", 'CREATE', 'TOGETHER'],
  1: ['PERCEPTION', 'IS', 'EVERYTHING'],
  2: ['WANT TO', 'BUILD WITH', 'CREATE?'],
  3: ['FILMMAKERS', '& CONTENT', 'CREATORS'],
  4: ['DESIGN,', 'WEB &', 'AUTOMATION'],
};

/**
 * Universal 3-band NotCreating Contact Strip:
 * - Desktop (`>=1025px`): Venetian-blind stacked deck rise, zero-jump arrow swap on hover,
 *   `68vh / 16vh` click expansion with 2-line headline + black CTA flush at `75px` right margin.
 * - Mobile (`<1025px`): Exact `68% / 16% / 16%` Venetian-blind deck with glued `74px` cream top
 *   header strip (zero overlap inversion or blank screen gap), unclipped vertically-centered
 *   collapsed labels with right arrows, and expanded 3-line display headline beside left arrow
 *   with black CTA underneath.
 */
export function ContactStrip({
  onOpenDrawer,
  resetSignal = 0,
  disableSelfScroll = false,
}: ContactStripProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1025,
  );
  const [openIdx, setOpenIdx] = useState<DrawerIndex | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const leftArrowsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const rightArrowsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const titleWrapRef = useRef<(HTMLDivElement | null)[]>([]);
  const hoverTlsRef = useRef<(gsap.core.Timeline | null)[]>([]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      setOpenIdx(null);
      setHoveredIdx(null);
    };
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setOpenIdx(null);
  }, [resetSignal, isMobile]);

  // Self-driven Venetian-blind ScrollTrigger for all inner pages (exact mobile & desktop math)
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

      mm.add('(max-width: 1024px)', () => {
        const bands = inner.querySelectorAll<HTMLElement>('[data-contact-band]');
        const header = inner.querySelector<HTMLElement>('[data-contact-header]');
        const stripH = () => Math.max(200, window.innerHeight - 74);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: outer,
            start: 'top 90%',
            end: () => `+=${window.innerHeight * 0.6}`,
            scrub: 0.45,
          },
        });
        if (header) {
          tl.fromTo(
            header,
            { y: stripH },
            { y: 0, duration: 1, ease: 'quad.inOut' },
            0,
          );
        }
        if (bands[0]) {
          tl.fromTo(
            bands[0],
            { y: stripH },
            { y: 0, duration: 1, ease: 'quad.inOut' },
            0,
          );
        }
        if (bands[1]) {
          tl.fromTo(
            bands[1],
            { y: () => stripH() * 0.6667 },
            { y: 0, duration: 1, ease: 'quad.inOut' },
            0,
          );
        }
        if (bands[2]) {
          tl.fromTo(
            bands[2],
            { y: () => stripH() * 0.3333 },
            { y: 0, duration: 1, ease: 'quad.inOut' },
            0,
          );
        }
      });
    }, outer);

    return () => ctx.revert();
  }, [disableSelfScroll]);

  // Build arrow swap & title shift timelines for current viewport mode
  useEffect(() => {
    hoverTlsRef.current.forEach((tl) => tl?.kill());
    hoverTlsRef.current = [];

    CONTACT_STRIP_ITEMS.forEach((item, idx) => {
      const left = leftArrowsRef.current[idx];
      const right = rightArrowsRef.current[idx];
      const title = titleWrapRef.current[idx];
      if (!left || !right || !title) return;

      gsap.set(left, { x: isMobile ? -90 : -260 });
      gsap.set(right, { x: 0 });
      gsap.set(title, { x: 0 });

      const tl = gsap.timeline({ paused: true });
      if (isMobile) {
        tl.to(right, { x: 110, duration: 0.3, ease: 'quad.inOut' }, 0);
        tl.to(left, { x: 0, duration: 0.38, ease: 'quad.out' }, 0);
        tl.to(title, { x: 68, duration: 0.38, ease: 'quad.inOut' }, 0);
      } else {
        tl.to(right, { x: 240, duration: 0.3, ease: 'quad.inOut' }, 0);
        tl.to(left, { x: 0, duration: 0.35, ease: 'quad.out' }, 0);
        tl.to(
          title,
          { x: () => Math.min(215, window.innerWidth * 0.149), duration: 0.35, ease: 'quad.inOut' },
          0,
        );
      }

      if (openIdx === item.drawerIndex || (!isMobile && hoveredIdx === idx)) {
        tl.progress(1);
      }
      hoverTlsRef.current[idx] = tl;
    });

    return () => {
      hoverTlsRef.current.forEach((tl) => tl?.kill());
      hoverTlsRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  useEffect(() => {
    CONTACT_STRIP_ITEMS.forEach((item, idx) => {
      const tl = hoverTlsRef.current[idx];
      if (!tl) return;
      const shouldActivate = isMobile
        ? openIdx === item.drawerIndex
        : openIdx === item.drawerIndex || hoveredIdx === idx;
      if (shouldActivate) {
        tl.play();
      } else {
        tl.reverse();
      }
    });
  }, [openIdx, hoveredIdx, isMobile]);

  const bandsEl = (
    <div
      ref={innerRef}
      className="relative flex h-screen w-full flex-col overflow-hidden bg-transparent pt-[74px] lg:bg-[#020202] lg:pt-0"
    >
      <div
        data-contact-header
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[74px] bg-[#eee3d1] lg:hidden will-change-transform"
      />
      <div className="relative z-[1] flex flex-1 min-h-0 flex-col overflow-hidden">
        {CONTACT_STRIP_ITEMS.map((item, idx) => {
          const isOpen = openIdx === item.drawerIndex;
          const anyOpen = openIdx !== null;
          const [line1, line2] = EXPANDED_LINES[item.drawerIndex];
          const [mLine1, mLine2, mLine3] = EXPANDED_LINES_MOBILE[item.drawerIndex];

          return (
            <div
              key={item.drawerIndex}
              data-contact-band
              onMouseEnter={() => {
                if (!isMobile) setHoveredIdx(idx);
              }}
              onMouseLeave={() => {
                if (!isMobile) setHoveredIdx((prev) => (prev === idx ? null : prev));
              }}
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
                height: isMobile
                  ? isOpen
                    ? '68%'
                    : anyOpen
                      ? '16%'
                      : '33.333%'
                  : isOpen
                    ? '68vh'
                    : anyOpen
                      ? '16vh'
                      : '33.333vh',
                transition: 'height 0.5s cubic-bezier(0.76, 0, 0.24, 1)',
              }}
              className="nav-safe-pl relative flex w-full cursor-pointer flex-col justify-center pr-0 lg:pr-[75px] overflow-hidden focus:outline-none"
            >
              {/* Left incoming arrow */}
              <span
                ref={(el) => {
                  leftArrowsRef.current[idx] = el;
                }}
                aria-hidden="true"
                className={`flex items-center justify-center absolute pointer-events-none shrink-0 ${
                  isMobile
                    ? 'left-4 top-[36px]'
                    : `left-[102px] ${isOpen ? 'top-[10vh]' : 'top-1/2 -translate-y-1/2'}`
                }`}
                style={{ transition: 'top 0.45s cubic-bezier(0.76, 0, 0.24, 1)' }}
              >
                <BrutalistArrow
                  color={item.fg}
                  className={
                    isMobile
                      ? 'w-12 h-12'
                      : 'w-[clamp(56px,9.7vw,140px)] h-[clamp(54px,9.4vw,136px)]'
                  }
                />
              </span>

              {/* Clipped vertically sliding title container */}
              <div
                ref={(el) => {
                  titleWrapRef.current[idx] = el;
                }}
                className="relative flex w-full h-full items-center overflow-hidden"
              >
                {/* Collapsed label */}
                <div
                  className={`font-display leading-[0.85] tracking-[-0.02em] whitespace-nowrap will-change-transform ${
                    isMobile ? '' : 'pb-[0.06em]'
                  } ${
                    isOpen
                      ? 'pointer-events-none -translate-y-[150%] opacity-0'
                      : 'translate-y-0 opacity-100'
                  }`}
                  style={{
                    fontSize: isMobile
                      ? anyOpen && !isOpen
                        ? 'clamp(2.4rem, 11.8vw, 3.8rem)'
                        : 'clamp(3.2rem, 15.5vw, 5.2rem)'
                      : anyOpen && !isOpen
                        ? 'clamp(2.4rem, 6.2vw, 5.2rem)'
                        : 'clamp(3.6rem, 12vw, 11.25rem)',
                    transition:
                      'transform 0.5s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.35s ease, font-size 0.45s cubic-bezier(0.76, 0, 0.24, 1)',
                  }}
                >
                  {item.collapsedLabel}
                </div>

                {/* Expanded panel */}
                <div
                  className={`absolute inset-0 flex flex-col justify-between will-change-transform ${
                    isMobile ? 'pt-9 pb-8 pr-[84px] max-h-[380px]' : 'py-[8vh] pr-[215px]'
                  } ${
                    isOpen
                      ? 'translate-y-0 opacity-100 pointer-events-auto'
                      : 'translate-y-[110%] opacity-0 pointer-events-none'
                  }`}
                  style={{
                    transition:
                      'transform 0.38s cubic-bezier(0.76, 0, 0.24, 1), opacity 0.28s ease',
                  }}
                >
                  {isMobile ? (
                    <div
                      className="font-display leading-[0.86] tracking-[-0.02em]"
                      style={{ fontSize: 'clamp(2.6rem, 11.8vw, 3.8rem)' }}
                    >
                      <span className="block">{mLine1}</span>
                      <span className="block">{mLine2}</span>
                      <span className="block">{mLine3}</span>
                    </div>
                  ) : (
                    <div
                      className="font-display leading-[0.85] tracking-[-0.02em]"
                      style={{ fontSize: 'clamp(3.2rem, 10.6vw, 9.8rem)' }}
                    >
                      <span className="block">{line1}</span>
                      <span className="block">{line2}</span>
                    </div>
                  )}

                  <div className={`flex ${isMobile ? 'justify-start mt-6' : 'justify-end'}`}>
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
                className={`inline-flex items-center justify-center absolute top-1/2 -translate-y-1/2 pointer-events-none shrink-0 ${
                  isMobile
                    ? 'right-4 opacity-100'
                    : `right-[75px] ${anyOpen && !isOpen ? 'opacity-70' : 'opacity-100'}`
                }`}
              >
                <BrutalistArrow
                  color={item.fg}
                  className={
                    isMobile
                      ? anyOpen && !isOpen
                        ? 'w-11 h-11'
                        : 'w-14 h-14'
                      : anyOpen && !isOpen
                        ? 'w-12 h-12 md:w-16 md:h-16'
                        : 'w-[clamp(56px,9.7vw,140px)] h-[clamp(54px,9.4vw,136px)]'
                  }
                />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (disableSelfScroll) {
    return bandsEl;
  }

  return (
    <div ref={outerRef} className="relative z-[20] w-full bg-transparent lg:bg-[#020202] h-[155vh] lg:h-[180vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">{bandsEl}</div>
    </div>
  );
}
