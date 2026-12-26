import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BrutalistArrow,
  CopyrightEmblem,
  EditorialEyeIcon,
  PlayIcon,
} from '../components/BrandSvgs';
import { VectorGridCanvas } from '../components/VectorGridCanvas';
import { HeroReel } from '../components/HeroReel';
import { UtahParallax } from '../components/UtahParallax';
import { RectButton } from '../components/RectButton';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import type { VimeoModalData } from '../components/VimeoModal';
import { useLenis } from '../hooks/useLenis';
import {
  CREATE_CLIENTS,
  FEATURED_TEAM_HOME,
  HOME_STORIES,
  MONUMENT_MEDIA,
  type DrawerIndex,
  type PageRoute,
} from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  ready: boolean;
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
  onOpenVimeo: (video: VimeoModalData) => void;
}

type PortraitPhase = 'hidden' | 'enter' | 'swap' | 'exit';

const MOBILE_TEAM_META = [
  { word: 'directors', bg: '#f8a351', fg: '#020202' },
  { word: 'strategists', bg: '#f85e34', fg: '#020202' },
  { word: 'builders', bg: '#3b758b', fg: '#eee3d1' },
  { word: 'producers', bg: '#eee3d1', fg: '#020202' },
  { word: 'filmmakers', bg: '#ff7852', fg: '#020202' },
  { word: 'designers', bg: '#f3c969', fg: '#020202' },
] as const;

interface TeamPortraitState {
  activeIdx: number | null;
  prevIdx: number | null;
  phase: PortraitPhase;
  seq: number;
}

/**
 * Top-level pure component so React never unmounts/remounts Hero headline DOM nodes
 * during parent state updates, keeping GSAP ScrollTrigger transforms intact.
 */
function HeroHeadline({
  color,
  decorative = false,
}: {
  color: string;
  decorative?: boolean;
}) {
  return (
    <div
      aria-hidden={decorative || undefined}
      className="hero-title-layer pointer-events-none select-none font-display leading-[0.85] tracking-[-0.02em] uppercase will-change-transform"
      style={{ color, fontSize: 'min(12.6vw, 22vh)' }}
    >
      <div className="whitespace-nowrap">
        <span className="splitext-clip">
          <span className="hero-split-part inline-block">READY</span>
        </span>
        <span>&nbsp;</span>
        <span className="splitext-clip">
          <span className="hero-split-part inline-block">FOR</span>
        </span>
      </div>
      <div className="whitespace-nowrap">
        <span className="splitext-clip">
          <span className="hero-split-part inline-block">CREATE</span>
        </span>
        <span>&nbsp;</span>
        <span className="splitext-clip">
          <span className="hero-split-part inline-block">STUDIOS?</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Top-level pure component for Stage 3 (Imagined in Utah).
 */
function UtahScene({
  onNavigate,
  isBottomHalf = false,
}: {
  onNavigate: (route: PageRoute) => void;
  isBottomHalf?: boolean;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#2a100c]">
      <UtahParallax
        className="absolute inset-0 h-full w-full"
        decorative={isBottomHalf}
      />
      <div className="nav-safe-pl relative z-10 h-full w-full grid grid-cols-1 lg:grid-cols-12 content-between lg:content-normal pt-[74px] pb-6 px-5 lg:p-0">
        <div className="relative lg:col-span-4 flex items-center justify-center p-2 lg:p-6 min-h-0 lg:min-h-screen">
          <div
            aria-hidden="true"
            className="about-vline hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-[#eee3d1]/50 origin-top"
          />
          <div
            className="about-tilt-left lg:vertical-rl-flip font-display leading-[0.85] tracking-[-0.02em] text-[#eee3d1] text-center"
            style={{ fontSize: 'clamp(2.8rem, min(11.5vw, 20vh), 11.25rem)' }}
          >
            <span className="block">IMAGINED</span>
            <span className="block">IN MANIPAL</span>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-end lg:justify-normal">
          <div className="relative lg:h-[51%] flex items-end p-2 md:p-12 lg:p-14 min-h-0">
            <div
              aria-hidden="true"
              className="about-hline hidden lg:block absolute left-0 right-0 bottom-0 h-px bg-[#eee3d1]/50 origin-right"
            />
            <h2 className="about-tilt-right font-editorial text-[clamp(1.65rem,3.3vw,3.1rem)] leading-[1.02] text-[#eee3d1] max-w-xl">
              Rooted in Manipal &amp; Udupi, we build brands that command attention and value.
            </h2>
          </div>

          <div className="lg:h-[49%] grid grid-cols-1 md:grid-cols-2 items-end p-2 md:p-12 lg:p-14 gap-5 lg:gap-10 min-h-0">
            <div className="about-rise-el flex items-end order-2 md:order-1">
              <RectButton variant="cream" onClick={() => onNavigate('/about')}>
                ABOUT CREATE
              </RectButton>
            </div>
            <div className="about-rise-el flex flex-col items-start md:pr-10 order-1 md:order-2">
              <CopyrightEmblem
                color="#eee3d1"
                className="w-16 h-20 md:w-[126px] md:h-[154px] mb-3 lg:mb-5"
              />
              <p className="font-sans text-[0.88rem] md:text-[1.02rem] leading-[1.3] text-[#eee3d1]">
                A weak brand makes a great business look ordinary. Strong brands command attention.
                Strong brands command value. We don’t chase trends. We clear the whole maze.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Shared 6-row Team roster rendered twice (dimmed base layer + bright 44px fixed center spotlight layer).
 * Column layout matches monument.tv pixel-for-pixel: numbers at left-[112px], names at left-[50%]
 * (razor-aligned with GET TO KNOW THE TEAM button), roles right-aligned at right-[75px].
 */
function TeamRosterRows({
  interactive = false,
  onNavigate,
  onHoverMember,
}: {
  interactive?: boolean;
  onNavigate: (route: PageRoute) => void;
  onHoverMember?: (idx: number) => void;
}) {
  return (
    <div className="team-roster-track flex flex-col justify-center w-full will-change-transform">
      {FEATURED_TEAM_HOME.map((m, idx) => (
        <div
          key={m.num}
          role={interactive ? 'button' : undefined}
          tabIndex={interactive ? 0 : -1}
          onClick={interactive ? () => onNavigate('/team') : undefined}
          onKeyDown={
            interactive
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('/team');
                  }
                }
              : undefined
          }
          onMouseEnter={interactive && onHoverMember ? () => onHoverMember(idx) : undefined}
          className={`relative h-[40px] lg:h-[48px] w-full flex items-center text-[#eee3d1] font-sans text-[14px] sm:text-[16px] lg:text-[22px] xl:text-[25px] leading-[1.0] ${
            interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'
          }`}
        >
          <span className="absolute left-5 lg:left-[112px] tabular-nums">{m.num}</span>
          <span className="absolute left-[46px] lg:left-[50%] whitespace-nowrap">{m.name}</span>
          <span className="absolute right-5 lg:right-[75px] max-w-[44%] truncate lg:max-w-none text-right whitespace-nowrap">
            {m.role}
          </span>
        </div>
      ))}
    </div>
  );
}

export function HomePage({ ready, onNavigate, onOpenDrawer, onOpenVimeo }: HomePageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useLenis();

  // Shared mutable wedge state between mount-only ScrollTriggers and [ready] intro timeline
  const wedgeRef = useRef({
    startP: 1,
    redP: 1,
    orangeP: 0,
    pFade: 1,
    px: 0,
    py: 0,
  });
  const introPlayedRef = useRef(false);

  // Stage 1: Hero
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const leftWedgeRef = useRef<HTMLDivElement | null>(null);
  const rightWedgeRef = useRef<HTMLDivElement | null>(null);
  const heroCopyRef = useRef<HTMLDivElement | null>(null);
  const heroMediaWrapRef = useRef<HTMLDivElement | null>(null);
  const mobileHeroTopRef = useRef<HTMLDivElement | null>(null);
  const mobileHeroBotRef = useRef<HTMLDivElement | null>(null);
  const mobileHeroVideoRef = useRef<HTMLVideoElement | null>(null);

  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1025,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    setIsMobileViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const v = mobileHeroVideoRef.current;
    if (!v || !isMobileViewport) return;
    v.defaultMuted = true;
    v.muted = true;
    v.play().catch(() => {});
  }, [isMobileViewport]);

  // Stage 2: Clients
  const clientsWrapRef = useRef<HTMLDivElement | null>(null);
  const clientsViewRef = useRef<HTMLElement | null>(null);
  const clientsInnerRef = useRef<HTMLDivElement | null>(null);
  const clientsShadeRef = useRef<HTMLDivElement | null>(null);
  const clientsRightRef = useRef<HTMLDivElement | null>(null);
  const marqueeContainerRef = useRef<HTMLDivElement | null>(null);
  const marqueeDesktopRef = useRef<HTMLDivElement | null>(null);

  // Stage 3: Imagined in Utah
  const aboutWrapRef = useRef<HTMLDivElement | null>(null);
  const aboutViewRef = useRef<HTMLElement | null>(null);
  const aboutRiseRef = useRef<HTMLDivElement | null>(null);
  const aboutTopHalfRef = useRef<HTMLDivElement | null>(null);
  const aboutBotHalfRef = useRef<HTMLDivElement | null>(null);
  const aboutShadeRef = useRef<HTMLDivElement | null>(null);

  // Stage 4: Team
  const teamWrapRef = useRef<HTMLDivElement | null>(null);
  const teamViewRef = useRef<HTMLElement | null>(null);
  const teamInnerRef = useRef<HTMLDivElement | null>(null);
  const teamStackRef = useRef<HTMLHeadingElement | null>(null);
  const teamBtnRef = useRef<HTMLDivElement | null>(null);
  const teamPortraitWrapRef = useRef<HTMLDivElement | null>(null);
  const teamShadeRef = useRef<HTMLDivElement | null>(null);
  const [portraitState, setPortraitState] = useState<TeamPortraitState>({
    activeIdx: null,
    prevIdx: null,
    phase: 'hidden',
    seq: 0,
  });
  const [mobileTeamIdx, setMobileTeamIdx] = useState(0);
  const mobileTeamTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileTeamHeaderRef = useRef<HTMLDivElement | null>(null);

  // Stage 5: Stories (`BIG STORIES. BIG BUZZ.`)
  const storiesWrapRef = useRef<HTMLDivElement | null>(null);
  const storiesViewRef = useRef<HTMLElement | null>(null);
  const storiesInnerRef = useRef<HTMLDivElement | null>(null);
  const storiesShadeRef = useRef<HTMLDivElement | null>(null);
  const storiesVLineRef = useRef<HTMLDivElement | null>(null);
  const storiesHLineRef = useRef<HTMLDivElement | null>(null);
  const storiesScrollRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });

  // Stage 6: Contact Strip
  const contactWrapRef = useRef<HTMLDivElement | null>(null);
  const contactViewRef = useRef<HTMLElement | null>(null);
  const contactInnerRef = useRef<HTMLDivElement | null>(null);
  const contactShadeRef = useRef<HTMLDivElement | null>(null);
  const [contactReset, setContactReset] = useState(0);

  // Stage 7: Footer
  const footerWrapRef = useRef<HTMLDivElement | null>(null);
  const footerViewRef = useRef<HTMLDivElement | null>(null);

  const applyHeroWedges = useRef(() => {
    const left = leftWedgeRef.current;
    const right = rightWedgeRef.current;
    if (!left || !right) return;

    const w = wedgeRef.current;
    const s = w.startP;
    const rp = w.redP;
    const op = w.orangeP;
    const pf = w.pFade * (1 - s);

    const lTop = 35 * rp * (1 - s) + 52 * s + pf * -7.5 * w.px;
    const lMidX = 33 * rp * (1 - s) + 52 * s + pf * -7.5 * w.px;
    const lMidY = 30 + pf * 2 * w.py;
    const lBot = 54 * rp * (1 - s) + 52 * s + pf * -6 * w.px;
    left.style.clipPath = `polygon(0% 0%, ${lTop}% 0%, ${lMidX}% ${lMidY}%, ${lBot}% 100%, 0% 100%)`;

    const rTop = (60 + 44 * op) * (1 - s) + 50 * s + pf * 7.5 * w.px;
    const rBot = (80 + 24 * op) * (1 - s) + 50 * s + pf * 6 * w.px;
    right.style.clipPath = `polygon(${rTop}% 0%, 100% 0%, 100% 100%, ${rBot}% 100%)`;
  });

  // 5-vertex jagged polygon portrait entrance, member swap, and upward exit wipe
  useEffect(() => {
    const box = teamPortraitWrapRef.current;
    if (!box) return;

    const closedBottom =
      'polygon(0% 100%, 24% 100%, 52% 100%, 78% 100%, 100% 100%, 100% 100%, 0% 100%)';

    if (portraitState.phase === 'hidden' || portraitState.activeIdx === null) {
      box.style.clipPath = closedBottom;
      return;
    }

    if (portraitState.phase === 'enter') {
      const poly = { y1: 100, y2: 100, y3: 100, y4: 100, y5: 100 };
      const apply = () => {
        if (!teamPortraitWrapRef.current) return;
        teamPortraitWrapRef.current.style.clipPath = `polygon(0% ${poly.y1}%, 24% ${poly.y2}%, 52% ${poly.y3}%, 78% ${poly.y4}%, 100% ${poly.y5}%, 100% 100%, 0% 100%)`;
      };
      apply();

      const tl = gsap.timeline({ onUpdate: apply });
      tl.to(poly, { y1: 0, duration: 0.36, ease: 'quart.out' }, 0);
      tl.to(poly, { y2: 0, duration: 0.31, ease: 'quad.out' }, 0.03);
      tl.to(poly, { y3: 0, duration: 0.28, ease: 'quart.out' }, 0.06);
      tl.to(poly, { y4: 0, duration: 0.26, ease: 'quad.out' }, 0.09);
      tl.to(poly, { y5: 0, duration: 0.25, ease: 'quart.out' }, 0.12);
      return () => {
        tl.kill();
      };
    }

    if (portraitState.phase === 'exit') {
      const poly = { b1: 100, b2: 100, b3: 100, b4: 100, b5: 100 };
      const apply = () => {
        if (!teamPortraitWrapRef.current) return;
        teamPortraitWrapRef.current.style.clipPath = `polygon(0% 0%, 100% 0%, 100% ${poly.b5}%, 78% ${poly.b4}%, 52% ${poly.b3}%, 24% ${poly.b2}%, 0% ${poly.b1}%)`;
      };
      apply();

      const tl = gsap.timeline({ onUpdate: apply });
      tl.to(poly, { b1: 0, duration: 0.3, ease: 'quart.in' }, 0.06);
      tl.to(poly, { b2: 0, duration: 0.28, ease: 'quad.in' }, 0.03);
      tl.to(poly, { b3: 0, duration: 0.26, ease: 'quart.in' }, 0);
      tl.to(poly, { b4: 0, duration: 0.29, ease: 'quad.in' }, 0.04);
      tl.to(poly, { b5: 0, duration: 0.32, ease: 'quart.in' }, 0.08);
      return () => {
        tl.kill();
      };
    }

    // phase === 'swap': keep outer box fully open, wipe incoming portrait UP over outgoing portrait
    box.style.clipPath = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
    const incoming = box.querySelector<HTMLElement>('[data-team-incoming]');
    if (!incoming) return;

    const poly = { y1: 100, y2: 100, y3: 100, y4: 100, y5: 100 };
    const apply = () => {
      incoming.style.clipPath = `polygon(0% ${poly.y1}%, 24% ${poly.y2}%, 52% ${poly.y3}%, 78% ${poly.y4}%, 100% ${poly.y5}%, 100% 100%, 0% 100%)`;
    };
    apply();

    const tl = gsap.timeline({ onUpdate: apply });
    tl.to(poly, { y1: 0, duration: 0.34, ease: 'quart.out' }, 0);
    tl.to(poly, { y2: 0, duration: 0.3, ease: 'quad.out' }, 0.03);
    tl.to(poly, { y3: 0, duration: 0.28, ease: 'quart.out' }, 0.06);
    tl.to(poly, { y4: 0, duration: 0.26, ease: 'quad.out' }, 0.09);
    tl.to(poly, { y5: 0, duration: 0.24, ease: 'quart.out' }, 0.12);

    return () => {
      tl.kill();
    };
  }, [portraitState]);

  const handleHoverMember = (idx: number) => {
    setPortraitState((prev) => {
      if (prev.activeIdx === idx && prev.phase !== 'hidden' && prev.phase !== 'exit') return prev;
      if (prev.activeIdx === null || prev.phase === 'hidden' || prev.phase === 'exit') {
        return { activeIdx: idx, prevIdx: null, phase: 'enter', seq: prev.seq + 1 };
      }
      return { activeIdx: idx, prevIdx: prev.activeIdx, phase: 'swap', seq: prev.seq + 1 };
    });
  };

  // One-shot Preloader -> Hero handoff intro
  useEffect(() => {
    if (!ready || introPlayedRef.current) return;
    introPlayedRef.current = true;
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      wedgeRef.current.startP = 0;
      applyHeroWedges.current();
      return;
    }

    const w = wedgeRef.current;
    w.startP = 1;
    applyHeroWedges.current();

    const introTl = gsap.timeline();
    introTl.to(
      w,
      {
        startP: 0,
        duration: 1.35,
        ease: 'quart.inOut',
        onUpdate: () => applyHeroWedges.current(),
      },
      0,
    );

    const heroParts = root.querySelectorAll('.hero-split-part');
    if (heroParts.length) {
      introTl.fromTo(
        heroParts,
        { yPercent: 105 },
        { yPercent: 0, duration: 0.85, stagger: 0.04, ease: 'quart.out' },
        0.55,
      );
    }

    const heroArrows = root.querySelectorAll('.hero-arrow-layer');
    if (heroArrows.length) {
      introTl.fromTo(
        heroArrows,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'quart.out' },
        0.78,
      );
    }

    if (heroCopyRef.current) {
      introTl.fromTo(
        heroCopyRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.68, ease: 'quart.out' },
        0.84,
      );
    }

    return () => {
      introTl.kill();
    };
  }, [ready]);

  // Mount-only ScrollTrigger Choreography
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const w = wedgeRef.current;

    applyHeroWedges.current();

    let targetPx = 0;
    let targetPy = 0;
    let rafId = 0;
    const onMouseMove = (e: MouseEvent) => {
      targetPx = (e.clientX / window.innerWidth) * 2 - 1;
      targetPy = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const tickParallax = () => {
      if (!prefersReduced && window.innerWidth >= 1025 && w.orangeP < 0.75) {
        w.px += (targetPx - w.px) * 0.05;
        w.py += (targetPy - w.py) * 0.05;
        applyHeroWedges.current();
      }
      rafId = window.requestAnimationFrame(tickParallax);
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    if (!prefersReduced) rafId = window.requestAnimationFrame(tickParallax);

    if (prefersReduced) {
      w.startP = 0;
      applyHeroWedges.current();
      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.cancelAnimationFrame(rafId);
      };
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1025px)', () => {
        // ============================================================
        // STAGE 1: HERO (h=450vh, mb=-275vh -> net 175vh)
        // ============================================================
        if (heroWrapRef.current) {
          const titleEls = root.querySelectorAll<HTMLElement>('.hero-title-layer');
          const arrowEls = root.querySelectorAll<HTMLElement>('.hero-arrow-layer');

          const heroOpen = gsap.timeline({
            onUpdate: () => applyHeroWedges.current(),
            scrollTrigger: {
              trigger: heroWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.25}`,
              scrub: 0.45,
            },
          });

          heroOpen.to(w, { redP: 0, orangeP: 1, pFade: 0, duration: 2, ease: 'quad.out' }, 0);

          if (titleEls.length) {
            heroOpen.to(
              titleEls,
              {
                y: () => -(window.innerHeight * 0.62),
                rotate: -2,
                duration: 1.75,
                ease: 'quad.inOut',
              },
              0,
            );
          }

          if (arrowEls.length) {
            heroOpen.to(
              arrowEls,
              { x: () => window.innerWidth * 0.38, duration: 1.75, ease: 'quad.inOut' },
              0,
            );
          }

          if (heroCopyRef.current) {
            heroOpen.to(heroCopyRef.current, { xPercent: -55, duration: 2, ease: 'quad.inOut' }, 0);
          }

          if (heroMediaWrapRef.current) {
            gsap.to(heroMediaWrapRef.current, {
              xPercent: -10,
              ease: 'quad.in',
              scrollTrigger: {
                trigger: heroWrapRef.current,
                start: () => `top+=${window.innerHeight * 1.75} top`,
                end: () => `+=${window.innerHeight * 1.75}`,
                scrub: 0.45,
              },
            });
          }
        }

        // ============================================================
        // STAGE 2: CLIENTS (starts 175vh, h=650vh, mb=-250vh -> net 400vh)
        // ============================================================
        if (clientsWrapRef.current && clientsInnerRef.current && clientsViewRef.current) {
          const cPoly = { x1: 100, x2: 100 };
          const applyC = () => {
            if (!clientsInnerRef.current) return;
            clientsInnerRef.current.style.clipPath = `polygon(${cPoly.x1}% 0%, 100% 0%, 100% 100%, ${cPoly.x2}% 100%)`;
          };
          applyC();

          const cTimeline = gsap.timeline({
            onUpdate: applyC,
            scrollTrigger: {
              trigger: clientsWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 3.8}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!clientsViewRef.current) return;
                clientsViewRef.current.style.pointerEvents = self.progress > 0.2 ? 'auto' : 'none';
              },
            },
          });

          cTimeline.to(cPoly, { x1: 0, duration: 1.0, ease: 'quad.inOut' }, 0);
          cTimeline.to(cPoly, { x2: 0, duration: 1.2, ease: 'quart.inOut' }, 0);

          const clientLines = clientsInnerRef.current.querySelectorAll<HTMLElement>(
            '.clients-title-line',
          );
          if (clientLines.length) {
            cTimeline.fromTo(
              clientLines,
              { x: () => window.innerWidth * 0.92 },
              { x: 0, duration: 1.15, stagger: 0.08, ease: 'quad.inOut' },
              0.02,
            );
          }

          if (marqueeDesktopRef.current && marqueeContainerRef.current) {
            cTimeline.fromTo(
              marqueeDesktopRef.current,
              { x: () => window.innerWidth * 0.94 },
              {
                x: () => {
                  const trackW = marqueeDesktopRef.current?.scrollWidth || 0;
                  const boxW = marqueeContainerRef.current?.clientWidth || window.innerWidth;
                  return Math.min(0, -(trackW - boxW) - 48);
                },
                duration: 2.6,
                ease: 'quad.out',
              },
              0.12,
            );
          }

          if (clientsRightRef.current) {
            cTimeline.fromTo(
              clientsRightRef.current,
              { x: () => window.innerWidth * 0.4, opacity: 0 },
              { x: 0, opacity: 1, duration: 1.0, ease: 'quart.out' },
              1.3,
            );
          }

          const cExit = gsap.timeline({
            scrollTrigger: {
              trigger: clientsWrapRef.current,
              start: () => `top+=${window.innerHeight * 4.0} top`,
              end: () => `+=${window.innerHeight * 1.5}`,
              scrub: 0.45,
            },
          });
          cExit.to(clientsInnerRef.current, { scale: 0.85, yPercent: -40, ease: 'quad.in' }, 0);
          if (clientsShadeRef.current)
            cExit.to(clientsShadeRef.current, { opacity: 0.75, ease: 'quad.in' }, 0);
        }

        // ============================================================
        // STAGE 3: IMAGINED IN UTAH (starts 575vh, h=610vh, mb=-250vh -> net 360vh)
        // ============================================================
        if (aboutWrapRef.current && aboutRiseRef.current && aboutViewRef.current) {
          const aPoly = { y1: 100, x2: 27.7, y2: 100, x3: 92.7, y3: 100, y4: 100 };
          const applyA = () => {
            if (!aboutRiseRef.current) return;
            aboutRiseRef.current.style.clipPath = `polygon(0% ${aPoly.y1}%, ${aPoly.x2}% ${aPoly.y2}%, ${aPoly.x3}% ${aPoly.y3}%, 100% ${aPoly.y4}%, 100% 100%, 0% 100%)`;
          };
          applyA();

          const aEnter = gsap.timeline({
            onUpdate: applyA,
            scrollTrigger: {
              trigger: aboutWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 3.1}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!aboutViewRef.current) return;
                aboutViewRef.current.style.pointerEvents = self.progress > 0.35 ? 'auto' : 'none';
              },
            },
          });

          aEnter.to(aPoly, { y3: 0, duration: 1.0, ease: 'quart.inOut' }, 0);
          aEnter.to(aPoly, { x3: 75, duration: 1.0, ease: 'quad.inOut' }, 0);
          aEnter.to(aPoly, { y4: 0, duration: 0.88, ease: 'quad.inOut' }, 0.13);
          aEnter.to(aPoly, { y2: 0, duration: 0.68, ease: 'quart.inOut' }, 0.32);
          aEnter.to(aPoly, { x2: 10, duration: 1.0, ease: 'quart.inOut' }, 0);
          aEnter.to(aPoly, { y1: 0, duration: 0.55, ease: 'quart.inOut' }, 0.45);

          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-0'),
            { yPercent: 45 },
            { yPercent: 0, duration: 1.35, ease: 'quart.inOut' },
            0,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-1'),
            { yPercent: 25 },
            { yPercent: 0, duration: 1.35, ease: 'quart.inOut' },
            0,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-2'),
            { yPercent: 16 },
            { yPercent: 0, duration: 1.35, ease: 'quart.inOut' },
            0,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-3'),
            { yPercent: 12 },
            { yPercent: 0, duration: 1.35, ease: 'quart.inOut' },
            0,
          );

          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-vline'),
            { scaleY: 0 },
            { scaleY: 1, duration: 0.85, ease: 'quad.inOut' },
            1.15,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-hline'),
            { scaleX: 0 },
            { scaleX: 1, duration: 0.85, ease: 'quad.inOut' },
            1.15,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-tilt-left'),
            { x: -320, rotate: -3, opacity: 0 },
            { x: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'quad.out' },
            1.28,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-tilt-right'),
            { y: -140, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, ease: 'quad.out' },
            1.3,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-rise-el'),
            { y: 160, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.08, duration: 0.85, ease: 'quad.out' },
            1.35,
          );

          const aSplit = gsap.timeline({
            scrollTrigger: {
              trigger: aboutWrapRef.current,
              start: () => `top+=${window.innerHeight * 3.6} top`,
              end: () => `+=${window.innerHeight * 1.5}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!aboutViewRef.current) return;
                if (self.progress > 0.15) aboutViewRef.current.style.pointerEvents = 'none';
              },
            },
          });
          if (aboutTopHalfRef.current && aboutBotHalfRef.current) {
            aSplit.to(aboutTopHalfRef.current, { yPercent: -30, ease: 'quad.inOut' }, 0);
            aSplit.to(aboutBotHalfRef.current, { yPercent: 30, ease: 'quad.inOut' }, 0);
          }
          if (aboutShadeRef.current)
            aSplit.to(aboutShadeRef.current, { opacity: 0.25, ease: 'quad.in' }, 0);
        }

        // ============================================================
        // STAGE 4: TEAM (z-[36], h=600vh, mb=-250vh -> net 350vh)
        // Exact dual-layer fixed center spotlight + jagged polygon portrait enter/swap/exit
        // ============================================================
        if (teamWrapRef.current && teamInnerRef.current && teamViewRef.current) {
          const dPoly = {
            topL: 51,
            topMid: 51,
            topR: 51,
            botL: 51,
            botMid: 51,
            botR: 51,
            xTop: 45.6,
            xBot: 43,
          };
          const applyDiamond = () => {
            if (!teamInnerRef.current) return;
            teamInnerRef.current.style.clipPath = `polygon(0% ${dPoly.topL}%, ${dPoly.xTop}% ${dPoly.topMid}%, 100% ${dPoly.topR}%, 100% ${dPoly.botR}%, ${dPoly.xBot}% ${dPoly.botMid}%, 0% ${dPoly.botL}%)`;
          };
          applyDiamond();

          const tEnter = gsap.timeline({
            onUpdate: applyDiamond,
            scrollTrigger: {
              trigger: teamWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.2}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!teamViewRef.current) return;
                teamViewRef.current.style.pointerEvents = self.progress > 0.35 ? 'auto' : 'none';
              },
            },
          });

          tEnter.to(dPoly, { topMid: 0, botMid: 100, duration: 0.72, ease: 'quart.inOut' }, 0);
          tEnter.to(
            dPoly,
            { topL: 0, topR: 0, botL: 100, botR: 100, duration: 0.88, ease: 'quad.inOut' },
            0.12,
          );
          tEnter.to(dPoly, { xTop: 35, xBot: 30, duration: 1.0, ease: 'quad.inOut' }, 0);

          if (teamStackRef.current) {
            tEnter.fromTo(
              teamStackRef.current,
              { scale: 0.85 },
              { scale: 1, duration: 1.0, ease: 'quad.inOut' },
              0,
            );
            const words = teamStackRef.current.querySelectorAll('.team-word');
            words.forEach((wEl, i) => {
              const offset = i - (words.length - 1) / 2;
              const startY = offset < 0 ? 70 : offset > 0 ? -70 : 0;
              tEnter.fromTo(
                wEl,
                { yPercent: startY },
                { yPercent: 0, duration: 0.72, ease: 'quart.out' },
                0.1 + Math.abs(offset) * 0.06,
              );
            });
          }
          if (teamBtnRef.current) {
            tEnter.fromTo(
              teamBtnRef.current,
              { y: 48, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.55, ease: 'quad.out' },
              0.45,
            );
          }

          // Synchronized 3-phase scrub for BOTH dimmed & spotlight roster layers:
          // Beat 1 (0..0.22): rises smoothly from bottom viewport to Row 0 entering spotlight (+110px)
          // Beat 2 (0.22..0.78): glides steadily row-by-row across the 44px center spotlight (+110px -> -110px)
          // Beat 3 (0.78..1.0): glides off the top edge of viewport (-110px -> -0.64vh)
          const rosterTracks = teamInnerRef.current.querySelectorAll<HTMLElement>(
            '.team-roster-track',
          );
          if (rosterTracks.length) {
            let lastZone: string = 'hidden';
            const contentTl = gsap.timeline({
              scrollTrigger: {
                trigger: teamWrapRef.current,
                start: () => `top+=${window.innerHeight * 1.1} top`,
                end: () => `+=${window.innerHeight * 2.3}`,
                scrub: 0.35,
                onUpdate: (self) => {
                  const p = self.progress;
                  let zone = 'hidden';
                  let nextIdx: number | null = null;

                  if (p < 0.16) {
                    zone = 'hidden';
                  } else if (p <= 0.84) {
                    const norm = Math.min(0.999, Math.max(0, (p - 0.16) / 0.68));
                    nextIdx = Math.min(
                      FEATURED_TEAM_HOME.length - 1,
                      Math.floor(norm * FEATURED_TEAM_HOME.length),
                    );
                    zone = `idx:${nextIdx}`;
                  } else {
                    zone = 'exit';
                  }

                  if (zone === lastZone) return;
                  const prevZone = lastZone;
                  lastZone = zone;

                  if (zone === 'hidden') {
                    setPortraitState((prev) => ({
                      activeIdx: null,
                      prevIdx: null,
                      phase: 'hidden',
                      seq: prev.seq + 1,
                    }));
                  } else if (zone === 'exit') {
                    setPortraitState((prev) => {
                      if (prev.activeIdx === null) return prev;
                      return {
                        activeIdx: prev.activeIdx,
                        prevIdx: prev.prevIdx,
                        phase: 'exit',
                        seq: prev.seq + 1,
                      };
                    });
                  } else if (nextIdx !== null) {
                    setPortraitState((prev) => {
                      const wasHidden =
                        prevZone === 'hidden' ||
                        prevZone === 'exit' ||
                        prev.activeIdx === null ||
                        prev.phase === 'hidden' ||
                        prev.phase === 'exit';
                      if (wasHidden) {
                        return {
                          activeIdx: nextIdx,
                          prevIdx: null,
                          phase: 'enter',
                          seq: prev.seq + 1,
                        };
                      }
                      return {
                        activeIdx: nextIdx,
                        prevIdx: prev.activeIdx,
                        phase: 'swap',
                        seq: prev.seq + 1,
                      };
                    });
                  }
                },
              },
            });

            contentTl.fromTo(
              rosterTracks,
              { y: () => window.innerHeight * 0.64 },
              { y: 120, duration: 0.22, ease: 'none' },
              0,
            );
            contentTl.to(rosterTracks, { y: -120, duration: 0.56, ease: 'none' }, 0.22);
            contentTl.to(
              rosterTracks,
              { y: () => -(window.innerHeight * 0.64), duration: 0.22, ease: 'none' },
              0.78,
            );
          }

          const tExit = gsap.timeline({
            scrollTrigger: {
              trigger: teamWrapRef.current,
              start: () => `top+=${window.innerHeight * 3.5} top`,
              end: () => `+=${window.innerHeight * 1.5}`,
              scrub: 0.45,
            },
          });
          tExit.to(teamInnerRef.current, { scale: 0.85, yPercent: -40, ease: 'quad.in' }, 0);
          if (teamShadeRef.current)
            tExit.to(teamShadeRef.current, { opacity: 0.75, ease: 'quad.in' }, 0);
        }

        // ============================================================
        // STAGE 5: STORIES (starts 1285vh, h=510vh, mb=-275vh -> net 235vh)
        // ============================================================
        if (storiesWrapRef.current && storiesInnerRef.current && storiesViewRef.current) {
          const sPoly = { y1: 100, y2: 100, y3: 100, y4: 100, y5: 100 };
          const applyS = () => {
            if (!storiesInnerRef.current) return;
            storiesInnerRef.current.style.clipPath = `polygon(0% ${sPoly.y1}%, 25% ${sPoly.y2}%, 50% ${sPoly.y3}%, 75% ${sPoly.y4}%, 100% ${sPoly.y5}%, 100% 100%, 0% 100%)`;
          };
          applyS();

          const sEnter = gsap.timeline({
            onUpdate: applyS,
            scrollTrigger: {
              trigger: storiesWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.6}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!storiesViewRef.current) return;
                storiesViewRef.current.style.pointerEvents = self.progress > 0.45 ? 'auto' : 'none';
              },
            },
          });
          sEnter.to(sPoly, { y1: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
          sEnter.to(sPoly, { y2: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
          sEnter.to(sPoly, { y3: 0, duration: 0.75, ease: 'quart.inOut' }, 0.25);
          sEnter.to(sPoly, { y4: 0, duration: 0.7, ease: 'quart.inOut' }, 0.38);
          sEnter.to(sPoly, { y5: 0, duration: 0.6, ease: 'quart.inOut' }, 0.52);

          if (storiesHLineRef.current)
            sEnter.fromTo(
              storiesHLineRef.current,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.65, ease: 'quart.inOut' },
              0.45,
            );
          if (storiesVLineRef.current)
            sEnter.fromTo(
              storiesVLineRef.current,
              { scaleY: 0 },
              { scaleY: 1, duration: 0.65, ease: 'quart.inOut' },
              0.48,
            );
          sEnter.fromTo(
            storiesInnerRef.current.querySelectorAll('.story-head-drop'),
            { y: -64, rotate: -5, opacity: 0 },
            { y: 0, rotate: 0, opacity: 1, stagger: -0.1, duration: 0.75, ease: 'quad.out' },
            0.42,
          );
          sEnter.fromTo(
            storiesInnerRef.current.querySelectorAll('.story-card-enter'),
            { xPercent: 120, opacity: 0 },
            { xPercent: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: 'quad.out' },
            0.52,
          );

          const sExit = gsap.timeline({
            scrollTrigger: {
              trigger: storiesWrapRef.current,
              start: () => `top+=${window.innerHeight * 2.35} top`,
              end: () => `+=${window.innerHeight * 1.5}`,
              scrub: 0.45,
            },
          });
          sExit.to(storiesInnerRef.current, { scale: 0.85, yPercent: -40, ease: 'quad.in' }, 0);
          if (storiesShadeRef.current)
            sExit.to(storiesShadeRef.current, { opacity: 0.75, ease: 'quad.in' }, 0);
        }

        // ============================================================
        // STAGE 6: CONTACT STRIP (starts 1520vh, h=400vh, mb=-225vh -> net 175vh)
        // Exact Venetian-blind collapsing deck entrance (`100vh`, `66.67vh`, `33.33vh` -> `0`)
        // ============================================================
        if (contactWrapRef.current && contactInnerRef.current && contactViewRef.current) {
          const bands = contactInnerRef.current.querySelectorAll<HTMLElement>('[data-contact-band]');

          const ctEnter = gsap.timeline({
            scrollTrigger: {
              trigger: contactWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.25}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!contactViewRef.current) return;
                contactViewRef.current.style.pointerEvents = self.progress > 0.25 ? 'auto' : 'none';
              },
            },
          });

          if (bands[0]) {
            ctEnter.fromTo(
              bands[0],
              { y: () => window.innerHeight },
              { y: 0, duration: 1, ease: 'quad.inOut' },
              0,
            );
          }
          if (bands[1]) {
            ctEnter.fromTo(
              bands[1],
              { y: () => window.innerHeight * 0.6667 },
              { y: 0, duration: 1, ease: 'quad.inOut' },
              0,
            );
          }
          if (bands[2]) {
            ctEnter.fromTo(
              bands[2],
              { y: () => window.innerHeight * 0.3333 },
              { y: 0, duration: 1, ease: 'quad.inOut' },
              0,
            );
          }

          const ctExit = gsap.timeline({
            scrollTrigger: {
              trigger: contactWrapRef.current,
              start: () => `top+=${window.innerHeight * 1.75} top`,
              end: () => `+=${window.innerHeight * 1.25}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (self.progress > 0.85) setContactReset((n) => n + 1);
              },
            },
          });
          ctExit.to(contactInnerRef.current, { scale: 0.85, yPercent: -40, ease: 'quad.in' }, 0);
          if (contactShadeRef.current)
            ctExit.to(contactShadeRef.current, { opacity: 0.85, ease: 'quad.in' }, 0);
        }

        // ============================================================
        // STAGE 7: FOOTER (starts 1695vh, h=225vh, mb=0 -> maxScroll 1820vh)
        // ============================================================
        if (footerWrapRef.current && footerViewRef.current) {
          const fPoly = { y1: 100, y2: 100, y3: 100, y4: 100 };
          const applyF = () => {
            if (!footerViewRef.current) return;
            footerViewRef.current.style.clipPath = `polygon(0% ${fPoly.y1}%, 33% ${fPoly.y2}%, 66% ${fPoly.y3}%, 100% ${fPoly.y4}%, 100% 100%, 0% 100%)`;
          };
          applyF();

          const fEnter = gsap.timeline({
            onUpdate: applyF,
            scrollTrigger: {
              trigger: footerWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.25}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!footerViewRef.current) return;
                footerViewRef.current.style.pointerEvents = self.progress > 0.5 ? 'auto' : 'none';
              },
            },
          });
          fEnter.to(fPoly, { y1: 0, duration: 0.85, ease: 'quad.inOut' }, 0);
          fEnter.to(fPoly, { y2: 0, duration: 0.9, ease: 'quart.inOut' }, 0.06);
          fEnter.to(fPoly, { y3: 0, duration: 0.82, ease: 'quad.inOut' }, 0.12);
          fEnter.to(fPoly, { y4: 0, duration: 0.78, ease: 'quart.inOut' }, 0.18);

          const fLogo = footerViewRef.current.querySelector('[data-footer-logo]');
          const fNav = footerViewRef.current.querySelector('[data-footer-nav]');
          const fMail = footerViewRef.current.querySelector('[data-footer-mail]');
          const fCopy = footerViewRef.current.querySelector('[data-footer-copy]');
          if (fLogo)
            fEnter.fromTo(fLogo, { y: 120 }, { y: 0, duration: 0.9, ease: 'quad.out' }, 0.14);
          if (fNav)
            fEnter.fromTo(fNav, { y: 160 }, { y: 0, duration: 0.9, ease: 'quad.out' }, 0.18);
          if (fMail)
            fEnter.fromTo(fMail, { y: 90 }, { y: 0, duration: 0.85, ease: 'quad.out' }, 0.24);
          if (fCopy)
            fEnter.fromTo(
              fCopy,
              { y: 40, opacity: 0.3 },
              { y: 0, opacity: 1, duration: 0.8, ease: 'quad.out' },
              0.3,
            );
        }
      });

      // ============================================================
      // MOBILE (< 1025px) FULL 7-STAGE SCROLL CHOREOGRAPHY
      // ============================================================
      mm.add('(max-width: 1024px)', () => {
        // STAGE 1: HERO — parting vermilion & crimson panels reveal full-bleed looping showreel
        if (heroWrapRef.current && mobileHeroTopRef.current && mobileHeroBotRef.current) {
          const mHero = gsap.timeline({
            scrollTrigger: {
              trigger: heroWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.15}`,
              scrub: 0.45,
            },
          });
          mHero.to(mobileHeroTopRef.current, { yPercent: -108, duration: 1, ease: 'quad.inOut' }, 0);
          mHero.to(mobileHeroBotRef.current, { yPercent: 108, duration: 1, ease: 'quad.inOut' }, 0);
        }

        // STAGE 2: CLIENTS — diagonal wipe, staircase title, exit scale/shade
        if (clientsWrapRef.current && clientsInnerRef.current && clientsViewRef.current) {
          const cPoly = { x1: 100, x2: 100 };
          const applyC = () => {
            if (!clientsInnerRef.current) return;
            clientsInnerRef.current.style.clipPath = `polygon(${cPoly.x1}% 0%, 100% 0%, 100% 100%, ${cPoly.x2}% 100%)`;
          };
          applyC();

          const cTl = gsap.timeline({
            onUpdate: applyC,
            scrollTrigger: {
              trigger: clientsWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.85}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!clientsViewRef.current) return;
                clientsViewRef.current.style.pointerEvents = self.progress > 0.2 ? 'auto' : 'none';
              },
            },
          });
          cTl.to(cPoly, { x1: 0, duration: 0.85, ease: 'quad.inOut' }, 0);
          cTl.to(cPoly, { x2: 0, duration: 1.0, ease: 'quart.inOut' }, 0);

          const clientLines = clientsInnerRef.current.querySelectorAll<HTMLElement>(
            '.clients-title-line',
          );
          if (clientLines.length) {
            cTl.fromTo(
              clientLines,
              { x: () => window.innerWidth * 0.85 },
              { x: 0, duration: 0.95, stagger: 0.08, ease: 'quad.inOut' },
              0.04,
            );
          }
          if (clientsRightRef.current) {
            cTl.fromTo(
              clientsRightRef.current,
              { x: 60, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.85, ease: 'quart.out' },
              0.42,
            );
          }

          const cExit = gsap.timeline({
            scrollTrigger: {
              trigger: clientsWrapRef.current,
              start: () => `top+=${window.innerHeight * 2.15} top`,
              end: () => `+=${window.innerHeight * 1.0}`,
              scrub: 0.45,
            },
          });
          cExit.to(clientsInnerRef.current, { scale: 0.94, yPercent: -12, ease: 'quad.in' }, 0);
          if (clientsShadeRef.current)
            cExit.to(clientsShadeRef.current, { opacity: 0.75, ease: 'quad.in' }, 0);
        }

        // STAGE 3: IMAGINED IN MANIPAL — jagged rise, 4-layer parallax, horizontal split exit
        if (aboutWrapRef.current && aboutRiseRef.current && aboutViewRef.current) {
          const aPoly = { y1: 100, x2: 27.7, y2: 100, x3: 92.7, y3: 100, y4: 100 };
          const applyA = () => {
            if (!aboutRiseRef.current) return;
            aboutRiseRef.current.style.clipPath = `polygon(0% ${aPoly.y1}%, ${aPoly.x2}% ${aPoly.y2}%, ${aPoly.x3}% ${aPoly.y3}%, 100% ${aPoly.y4}%, 100% 100%, 0% 100%)`;
          };
          applyA();

          const aEnter = gsap.timeline({
            onUpdate: applyA,
            scrollTrigger: {
              trigger: aboutWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.95}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!aboutViewRef.current) return;
                aboutViewRef.current.style.pointerEvents = self.progress > 0.3 ? 'auto' : 'none';
              },
            },
          });
          aEnter.to(aPoly, { y3: 0, duration: 0.9, ease: 'quart.inOut' }, 0);
          aEnter.to(aPoly, { x3: 75, duration: 0.9, ease: 'quad.inOut' }, 0);
          aEnter.to(aPoly, { y4: 0, duration: 0.8, ease: 'quad.inOut' }, 0.1);
          aEnter.to(aPoly, { y2: 0, duration: 0.65, ease: 'quart.inOut' }, 0.25);
          aEnter.to(aPoly, { x2: 10, duration: 0.9, ease: 'quart.inOut' }, 0);
          aEnter.to(aPoly, { y1: 0, duration: 0.55, ease: 'quart.inOut' }, 0.38);

          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-0'),
            { yPercent: 40 },
            { yPercent: 0, duration: 1.25, ease: 'quart.inOut' },
            0,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-1'),
            { yPercent: 24 },
            { yPercent: 0, duration: 1.25, ease: 'quart.inOut' },
            0,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-2'),
            { yPercent: 15 },
            { yPercent: 0, duration: 1.25, ease: 'quart.inOut' },
            0,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.utah-layer-3'),
            { yPercent: 10 },
            { yPercent: 0, duration: 1.25, ease: 'quart.inOut' },
            0,
          );

          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-tilt-left'),
            { x: -140, rotate: -3, opacity: 0 },
            { x: 0, rotate: 0, opacity: 1, duration: 0.85, ease: 'quad.out' },
            0.85,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-tilt-right'),
            { y: -60, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'quad.out' },
            0.9,
          );
          aEnter.fromTo(
            aboutRiseRef.current.querySelectorAll('.about-rise-el'),
            { y: 80, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: 'quad.out' },
            0.95,
          );

          const aSplit = gsap.timeline({
            scrollTrigger: {
              trigger: aboutWrapRef.current,
              start: () => `top+=${window.innerHeight * 2.25} top`,
              end: () => `+=${window.innerHeight * 0.85}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!aboutViewRef.current) return;
                if (self.progress > 0.15) aboutViewRef.current.style.pointerEvents = 'none';
              },
            },
          });
          if (aboutTopHalfRef.current && aboutBotHalfRef.current) {
            aSplit.to(aboutTopHalfRef.current, { yPercent: -20, ease: 'quart.in' }, 0);
            aSplit.to(aboutBotHalfRef.current, { yPercent: 20, ease: 'quart.in' }, 0);
          }
          if (aboutShadeRef.current)
            aSplit.to(aboutShadeRef.current, { opacity: 0.25, ease: 'quad.in' }, 0);
        }

        // STAGE 4: TEAM — lockstep diamond tear, rolling role pill + horizontal scroll-scrubbed carousel
        if (teamWrapRef.current && teamInnerRef.current && teamViewRef.current) {
          const dPoly = {
            topL: 51,
            topMid: 51,
            topR: 51,
            botL: 51,
            botMid: 51,
            botR: 51,
            xTop: 45.6,
            xBot: 43,
          };
          const applyDiamond = () => {
            if (!teamInnerRef.current) return;
            teamInnerRef.current.style.clipPath = `polygon(0% ${dPoly.topL}%, ${dPoly.xTop}% ${dPoly.topMid}%, 100% ${dPoly.topR}%, 100% ${dPoly.botR}%, ${dPoly.xBot}% ${dPoly.botMid}%, 0% ${dPoly.botL}%)`;
          };
          applyDiamond();

          const tEnter = gsap.timeline({
            onUpdate: applyDiamond,
            scrollTrigger: {
              trigger: teamWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 0.85}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!teamViewRef.current) return;
                teamViewRef.current.style.pointerEvents = self.progress > 0.35 ? 'auto' : 'none';
              },
            },
          });
          tEnter.to(dPoly, { topMid: 0, botMid: 100, duration: 0.62, ease: 'quart.out' }, 0);
          tEnter.to(
            dPoly,
            { topL: 0, topR: 0, botL: 100, botR: 100, duration: 0.82, ease: 'quad.inOut' },
            0.06,
          );
          tEnter.to(dPoly, { xTop: 35, xBot: 30, duration: 0.9, ease: 'quad.inOut' }, 0);

          if (mobileTeamHeaderRef.current) {
            tEnter.fromTo(
              mobileTeamHeaderRef.current,
              { y: 28, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.55, ease: 'quad.out' },
              0.38,
            );
          }

          if (mobileTeamTrackRef.current) {
            const cardWidth = 224;
            const cardStep = 240; // 224px width + 16px gap
            gsap.fromTo(
              mobileTeamTrackRef.current,
              { x: () => (window.innerWidth - cardWidth) / 2 },
              {
                x: () =>
                  (window.innerWidth - cardWidth) / 2 -
                  (FEATURED_TEAM_HOME.length - 1) * cardStep,
                ease: 'none',
                scrollTrigger: {
                  trigger: teamWrapRef.current,
                  start: () => `top+=${window.innerHeight * 0.85} top`,
                  end: () => `+=${window.innerHeight * 2.2}`,
                  scrub: 0.35,
                  onUpdate: (self) => {
                    const idx = Math.min(
                      FEATURED_TEAM_HOME.length - 1,
                      Math.max(0, Math.round(self.progress * (FEATURED_TEAM_HOME.length - 1))),
                    );
                    setMobileTeamIdx((prev) => (prev === idx ? prev : idx));
                  },
                },
              },
            );
          }

          const tExit = gsap.timeline({
            scrollTrigger: {
              trigger: teamWrapRef.current,
              start: () => `top+=${window.innerHeight * 3.15} top`,
              end: () => `+=${window.innerHeight * 1.0}`,
              scrub: 0.45,
            },
          });
          tExit.to(teamInnerRef.current, { scale: 0.92, yPercent: -16, ease: 'quad.in' }, 0);
          if (teamShadeRef.current)
            tExit.to(teamShadeRef.current, { opacity: 0.75, ease: 'quad.in' }, 0);
        }

        // STAGE 5: STORIES — 5-vertex jagged curtain rise, drop headline & card entrance
        if (storiesWrapRef.current && storiesInnerRef.current && storiesViewRef.current) {
          const sPoly = { y1: 100, y2: 100, y3: 100, y4: 100, y5: 100 };
          const applyS = () => {
            if (!storiesInnerRef.current) return;
            storiesInnerRef.current.style.clipPath = `polygon(0% ${sPoly.y1}%, 25% ${sPoly.y2}%, 50% ${sPoly.y3}%, 75% ${sPoly.y4}%, 100% ${sPoly.y5}%, 100% 100%, 0% 100%)`;
          };
          applyS();

          const sEnter = gsap.timeline({
            onUpdate: applyS,
            scrollTrigger: {
              trigger: storiesWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.3}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!storiesViewRef.current) return;
                storiesViewRef.current.style.pointerEvents = self.progress > 0.4 ? 'auto' : 'none';
              },
            },
          });
          sEnter.to(sPoly, { y1: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
          sEnter.to(sPoly, { y2: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
          sEnter.to(sPoly, { y3: 0, duration: 0.75, ease: 'quart.inOut' }, 0.25);
          sEnter.to(sPoly, { y4: 0, duration: 0.7, ease: 'quart.inOut' }, 0.38);
          sEnter.to(sPoly, { y5: 0, duration: 0.6, ease: 'quart.inOut' }, 0.52);

          sEnter.fromTo(
            storiesInnerRef.current.querySelectorAll('.story-head-drop'),
            { y: -44, rotate: -4, opacity: 0 },
            { y: 0, rotate: 0, opacity: 1, stagger: -0.1, duration: 0.7, ease: 'quad.out' },
            0.38,
          );
          sEnter.fromTo(
            storiesInnerRef.current.querySelectorAll('.story-card-enter'),
            { xPercent: 85, opacity: 0 },
            { xPercent: 0, opacity: 1, stagger: 0.08, duration: 0.75, ease: 'quad.out' },
            0.48,
          );

          const sExit = gsap.timeline({
            scrollTrigger: {
              trigger: storiesWrapRef.current,
              start: () => `top+=${window.innerHeight * 1.7} top`,
              end: () => `+=${window.innerHeight * 1.0}`,
              scrub: 0.45,
            },
          });
          sExit.to(storiesInnerRef.current, { scale: 0.88, yPercent: -32, ease: 'quad.in' }, 0);
          if (storiesShadeRef.current)
            sExit.to(storiesShadeRef.current, { opacity: 0.75, ease: 'quad.in' }, 0);
        }

        // STAGE 6: CONTACT STRIP — Venetian-blind collapsing deck rise + exit
        if (contactWrapRef.current && contactInnerRef.current && contactViewRef.current) {
          const bands = contactInnerRef.current.querySelectorAll<HTMLElement>('[data-contact-band]');
          const cHeader = contactInnerRef.current.querySelector<HTMLElement>('[data-contact-header]');

          const ctEnter = gsap.timeline({
            scrollTrigger: {
              trigger: contactWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 1.0}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!contactViewRef.current) return;
                contactViewRef.current.style.pointerEvents = self.progress > 0.25 ? 'auto' : 'none';
              },
            },
          });
          if (cHeader) {
            ctEnter.fromTo(cHeader, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'quad.out' }, 0.35);
          }
          if (bands[0]) {
            ctEnter.fromTo(
              bands[0],
              { y: () => window.innerHeight },
              { y: 0, duration: 1, ease: 'quad.inOut' },
              0,
            );
          }
          if (bands[1]) {
            ctEnter.fromTo(
              bands[1],
              { y: () => window.innerHeight * 0.6667 },
              { y: 0, duration: 1, ease: 'quad.inOut' },
              0,
            );
          }
          if (bands[2]) {
            ctEnter.fromTo(
              bands[2],
              { y: () => window.innerHeight * 0.3333 },
              { y: 0, duration: 1, ease: 'quad.inOut' },
              0,
            );
          }

          const ctExit = gsap.timeline({
            scrollTrigger: {
              trigger: contactWrapRef.current,
              start: () => `top+=${window.innerHeight * 1.35} top`,
              end: () => `+=${window.innerHeight * 0.9}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (self.progress > 0.85) setContactReset((n) => n + 1);
              },
            },
          });
          ctExit.to(contactInnerRef.current, { scale: 0.88, yPercent: -32, ease: 'quad.in' }, 0);
          if (contactShadeRef.current)
            ctExit.to(contactShadeRef.current, { opacity: 0.85, ease: 'quad.in' }, 0);
        }

        // STAGE 7: FOOTER — 4-vertex jagged curtain rise
        if (footerWrapRef.current && footerViewRef.current) {
          const fPoly = { y1: 100, y2: 100, y3: 100, y4: 100 };
          const applyF = () => {
            if (!footerViewRef.current) return;
            footerViewRef.current.style.clipPath = `polygon(0% ${fPoly.y1}%, 33% ${fPoly.y2}%, 66% ${fPoly.y3}%, 100% ${fPoly.y4}%, 100% 100%, 0% 100%)`;
          };
          applyF();

          const fEnter = gsap.timeline({
            onUpdate: applyF,
            scrollTrigger: {
              trigger: footerWrapRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 0.72}`,
              scrub: 0.45,
              onUpdate: (self) => {
                if (!footerViewRef.current) return;
                footerViewRef.current.style.pointerEvents = self.progress > 0.4 ? 'auto' : 'none';
              },
            },
          });
          fEnter.to(fPoly, { y1: 0, duration: 0.85, ease: 'quad.inOut' }, 0);
          fEnter.to(fPoly, { y2: 0, duration: 0.9, ease: 'quart.inOut' }, 0.06);
          fEnter.to(fPoly, { y3: 0, duration: 0.82, ease: 'quad.inOut' }, 0.12);
          fEnter.to(fPoly, { y4: 0, duration: 0.78, ease: 'quart.inOut' }, 0.18);

          const fLogo = footerViewRef.current.querySelector('[data-footer-logo]');
          const fNav = footerViewRef.current.querySelector('[data-footer-nav]');
          const fMail = footerViewRef.current.querySelector('[data-footer-mail]');
          const fCopy = footerViewRef.current.querySelector('[data-footer-copy]');
          if (fLogo)
            fEnter.fromTo(fLogo, { y: 70 }, { y: 0, duration: 0.85, ease: 'quad.out' }, 0.12);
          if (fNav)
            fEnter.fromTo(fNav, { y: 90 }, { y: 0, duration: 0.85, ease: 'quad.out' }, 0.16);
          if (fMail)
            fEnter.fromTo(fMail, { y: 55 }, { y: 0, duration: 0.8, ease: 'quad.out' }, 0.22);
          if (fCopy)
            fEnter.fromTo(
              fCopy,
              { y: 28, opacity: 0.3 },
              { y: 0, opacity: 1, duration: 0.75, ease: 'quad.out' },
              0.28,
            );
        }
      });

      window.setTimeout(() => ScrollTrigger.refresh(), 120);
    }, root);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, []);

  const scrollToClients = () => {
    const el = clientsWrapRef.current;
    if (el) scrollTo(el.offsetTop + window.innerHeight * 0.95, { duration: 1.05 });
  };

  const openHeroVimeo = () => {
    onOpenVimeo({
      vimeoId: MONUMENT_MEDIA.heroSizzleVimeoId,
      title: 'CREATE STUDIOS SHOWREEL',
      subtitle: '@NOTCREATING · 2026 REEL',
    });
  };

  const activeMember =
    portraitState.activeIdx !== null ? FEATURED_TEAM_HOME[portraitState.activeIdx] : null;
  const prevMember =
    portraitState.prevIdx !== null ? FEATURED_TEAM_HOME[portraitState.prevIdx] : null;

  return (
    <div ref={rootRef} className="relative w-full bg-[#020202]">
      {/* STAGE 1 — HERO (mobile: 430vh -290vh -> net 140vh, desktop: 450vh -275vh -> 175vh) */}
      <div
        ref={heroWrapRef}
        className="relative z-10 h-[430vh] -mb-[290vh] lg:h-[450vh] lg:-mb-[275vh] pointer-events-none"
      >
        <section className="pointer-events-auto sticky top-0 h-screen w-full overflow-hidden bg-[#120404]">
          <div className="relative hidden lg:block h-full w-full">
            <div ref={heroMediaWrapRef} className="absolute inset-0">
              {!isMobileViewport && <HeroReel />}
              <button
                type="button"
                onClick={openHeroVimeo}
                data-cursor="play"
                aria-label="Play CREATE Studios showreel"
                className="absolute inset-0 z-[5] cursor-pointer bg-transparent focus:outline-none"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 z-[8] pt-[15px] pl-[102px] pr-[75px]">
                <HeroHeadline color="#eee3d1" decorative />
              </div>
              <div
                aria-hidden="true"
                className="hero-arrow-layer pointer-events-none absolute top-[356px] right-[146px] z-[9] will-change-transform"
              >
                <BrutalistArrow color="#eee3d1" className="w-[140px] h-[136px]" />
              </div>
            </div>

            <div
              ref={leftWedgeRef}
              className="pointer-events-none absolute inset-0 z-[15]"
              style={{
                backgroundColor: '#760000',
                clipPath: 'polygon(0% 0%, 35% 0%, 33% 30%, 54% 100%, 0% 100%)',
                willChange: 'clip-path',
              }}
            >
              <div className="absolute inset-x-0 top-[15px] pl-[102px] pr-[75px]">
                <HeroHeadline color="#f85e34" />
              </div>
              <div
                ref={heroCopyRef}
                className="pointer-events-auto absolute bottom-[36px] left-[218px] w-[360px] z-20 will-change-transform"
              >
                <h2 className="font-editorial text-[clamp(1.9rem,2.7vw,2.65rem)] leading-[1.0] text-[#f85e34]">
                  Every brand has a story.
                  <br />
                  Most just don’t know
                  <br />
                  how to tell it.
                </h2>
                <p className="font-sans text-[16.5px] leading-[1.25] mt-6 text-[#f85e34]">
                  That’s where we come in. Branding, marketing, business automation systems, design
                  &amp; strategy.
                </p>
              </div>
            </div>

            <div
              ref={rightWedgeRef}
              className="pointer-events-none absolute inset-0 z-[16]"
              style={{
                backgroundColor: '#f85e34',
                clipPath: 'polygon(60% 0%, 100% 0%, 100% 100%, 80% 100%)',
                willChange: 'clip-path',
              }}
            >
              <VectorGridCanvas
                color="rgba(206, 31, 26, 0.70)"
                alwaysActive
                className="absolute inset-0 h-full w-full"
              />
              <div className="absolute inset-x-0 top-[15px] pl-[102px] pr-[75px]">
                <HeroHeadline color="#020202" decorative />
              </div>
              <button
                type="button"
                onClick={scrollToClients}
                aria-label="Scroll to clients"
                className="hero-arrow-layer pointer-events-auto group absolute top-[356px] right-[146px] z-20 cursor-pointer transition-transform duration-300 hover:translate-x-3 focus:outline-none will-change-transform"
              >
                <BrutalistArrow color="#020202" className="w-[140px] h-[136px]" />
              </button>
            </div>
          </div>

          <div className="relative flex lg:hidden h-full w-full flex-col bg-[#120404] overflow-hidden">
            {/* Full-bleed background looping showreel revealed as top/bottom panels part */}
            <div className="absolute inset-0">
              {isMobileViewport && (
                <video
                  ref={mobileHeroVideoRef}
                  src={MONUMENT_MEDIA.heroSizzleMp4}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="h-full w-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={openHeroVimeo}
                aria-label="Play CREATE Studios showreel"
                className="absolute inset-0 bg-black/20 flex items-center justify-center cursor-pointer focus:outline-none"
              >
                <span className="organic-circle-clip flex h-20 w-20 items-center justify-center bg-[#f8a351] text-[#020202]">
                  <PlayIcon className="w-6 h-6 ml-0.5" />
                </span>
              </button>
            </div>

            {/* Top vermilion wedge panel — slides upward on scroll */}
            <div
              ref={mobileHeroTopRef}
              className="relative z-10 h-[46%] overflow-hidden bg-[#f85e34] px-5 pt-[74px] pb-6 flex flex-col justify-between will-change-transform"
              style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 88%, 0% 100%)' }}
            >
              <VectorGridCanvas
                color="rgba(206, 31, 26, 0.70)"
                alwaysActive
                className="absolute inset-0 h-full w-full"
              />
              <h1 className="relative z-10 font-display text-[clamp(3.2rem,14.5vw,5.4rem)] leading-[0.84] text-[#020202]">
                <span className="block">
                  <span className="splitext-clip">
                    <span className="hero-split-part inline-block">READY</span>
                  </span>
                  <span>&nbsp;</span>
                  <span className="splitext-clip">
                    <span className="hero-split-part inline-block">FOR</span>
                  </span>
                </span>
                <span className="block">
                  <span className="splitext-clip">
                    <span className="hero-split-part inline-block">CREATE</span>
                  </span>
                </span>
                <span className="block">
                  <span className="splitext-clip">
                    <span className="hero-split-part inline-block">STUDIOS?</span>
                  </span>
                </span>
              </h1>
              <div className="relative z-10 flex justify-end mb-10">
                <button
                  type="button"
                  onClick={scrollToClients}
                  aria-label="Scroll down"
                  className="hero-arrow-layer cursor-pointer p-1 will-change-transform"
                >
                  <BrutalistArrow direction="down" color="#020202" className="w-11 h-11" />
                </button>
              </div>
            </div>

            {/* Bottom deep crimson wedge panel — slides downward on scroll */}
            <div
              ref={mobileHeroBotRef}
              className="relative z-10 mt-auto h-[34%] bg-[#760000] px-5 pt-9 pb-7 text-[#f85e34] flex flex-col justify-between will-change-transform"
              style={{ clipPath: 'polygon(0% 12%, 100% 0%, 100% 100%, 0% 100%)' }}
            >
              <h2 className="font-editorial text-[clamp(1.65rem,7.2vw,2.45rem)] leading-[1.02]">
                Every brand has a story. Most just don’t know how to tell it.
              </h2>
              <p className="font-sans text-[15px] leading-[1.3]">
                That’s where we come in. Branding, marketing, business automation systems, design
                &amp; strategy.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* STAGE 2 — CLIENTS */}
      <div
        id="clients-section"
        ref={clientsWrapRef}
        className="relative z-20 h-[500vh] -mb-[300vh] lg:h-[650vh] lg:-mb-[250vh] pointer-events-none"
      >
        <section
          ref={clientsViewRef}
          className="pointer-events-auto sticky top-0 h-screen w-full overflow-hidden"
        >
          <div
            ref={clientsInnerRef}
            className="nav-safe-pl relative h-screen w-full bg-[#760000] flex flex-col justify-between pr-6 pt-[74px] pb-4 md:pr-[75px] lg:pt-[36px] lg:pb-2 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
              <div className="lg:col-span-8">
                <h2
                  className="font-display leading-[0.85] tracking-[-0.02em] text-[#f85e34] text-[clamp(3.1rem,13.5vw,5.2rem)] lg:text-[min(13.8vw,25vh)]"
                >
                  <span className="clients-title-line inline-flex items-center gap-2 will-change-transform">
                    <span>MAJOR</span>
                    <CopyrightEmblem
                      color="#f85e34"
                      className="w-[0.62em] h-[0.75em] -mt-[0.04em] shrink-0"
                    />
                  </span>
                  <span className="clients-title-line block will-change-transform">BRANDS</span>
                  <span className="clients-title-line block will-change-transform">BUILT RIGHT.</span>
                </h2>
              </div>

              <div
                ref={clientsRightRef}
                className="lg:col-span-4 lg:pt-[21px] flex flex-col items-start justify-between h-full"
              >
                <div>
                  <p className="font-editorial text-[clamp(1.9rem,2.7vw,2.65rem)] leading-[1.0] text-[#f85e34] max-w-sm">
                    Visibility is not the problem. Perception is.
                  </p>
                  <p className="font-sans text-[0.95rem] md:text-[16.5px] leading-[1.25] text-[#f85e34]/95 mt-7 max-w-[310px]">
                    CREATE Studios brings together strategy, content, and systems to create
                    meaningful and measurable growth. Brands people talk about. Content people
                    remember. Growth that compounds.
                  </p>
                </div>
                <div className="mt-8 lg:mt-10">
                  <RectButton variant="flamingo" onClick={() => onNavigate('/work')}>
                    SEE OUR WORK
                  </RectButton>
                </div>
              </div>
            </div>

            {/* Real CREATE Studios (@notcreating) clients marquee */}
            <div
              ref={marqueeContainerRef}
              className="mt-4 lg:mt-0 flex-1 min-h-[160px] lg:min-h-[200px] lg:max-h-[280px] -mx-6 md:-mx-[75px] overflow-hidden flex items-center"
            >
              <div
                ref={marqueeDesktopRef}
                className="hidden lg:flex h-full w-max items-center gap-24 px-16 will-change-transform"
              >
                {CREATE_CLIENTS.map((client) => (
                  <div
                    key={client.name}
                    className="shrink-0 flex flex-col items-start justify-center text-[#f85e34] select-none"
                  >
                    {client.style === 'boxed' ? (
                      <span className="border-[3px] border-[#f85e34] px-6 py-2.5 font-display text-[3.4rem] leading-[0.9] tracking-[0.02em] whitespace-nowrap">
                        {client.name}
                      </span>
                    ) : client.style === 'serif' ? (
                      <span className="font-editorial text-[4.4rem] leading-[0.95] whitespace-nowrap">
                        {client.name}
                      </span>
                    ) : client.style === 'italic' ? (
                      <span className="font-sans font-extrabold italic text-[3.6rem] leading-[0.95] tracking-[-0.04em] whitespace-nowrap">
                        {client.name}
                      </span>
                    ) : (
                      <span className="font-display text-[4.6rem] leading-[0.88] tracking-[-0.02em] whitespace-nowrap">
                        {client.name}
                      </span>
                    )}
                    <span className="mt-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#f85e34]/75">
                      {client.tag}
                    </span>
                  </div>
                ))}
              </div>
              <div className="marquee-track flex lg:hidden items-center gap-14 px-6">
                {[...CREATE_CLIENTS, ...CREATE_CLIENTS].map((client, idx) => (
                  <span
                    key={`${client.name}-${idx}`}
                    className="shrink-0 font-display text-4xl text-[#f85e34] whitespace-nowrap"
                  >
                    {client.name}
                  </span>
                ))}
              </div>
            </div>

            <div
              ref={clientsShadeRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#020202] opacity-0"
            />
          </div>
        </section>
      </div>

      {/* STAGE 3 — IMAGINED IN MANIPAL */}
      <div
        ref={aboutWrapRef}
        className="relative z-[30] h-[430vh] -mb-[205vh] lg:h-[610vh] lg:-mb-[250vh] pointer-events-none"
      >
        <section
          ref={aboutViewRef}
          className="pointer-events-auto sticky top-0 h-screen w-full overflow-hidden"
        >
          <div
            ref={aboutRiseRef}
            className="relative h-screen w-full overflow-hidden bg-[#760000]"
          >
            <div className="relative h-full w-full">
              <div
                ref={aboutTopHalfRef}
                className="absolute inset-0 will-change-transform"
                style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 51%, 0% 51%)' }}
              >
                <UtahScene onNavigate={onNavigate} />
              </div>
              <div
                ref={aboutBotHalfRef}
                className="absolute inset-0 will-change-transform"
                style={{ clipPath: 'polygon(0% 51%, 100% 51%, 100% 100%, 0% 100%)' }}
              >
                <UtahScene onNavigate={onNavigate} isBottomHalf />
              </div>
            </div>
            <div
              ref={aboutShadeRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#020202] opacity-0"
            />
          </div>
        </section>
      </div>

      {/* STAGE 4 — TEAM */}
      <div
        ref={teamWrapRef}
        className="relative z-[36] h-[560vh] -mb-[240vh] lg:h-[600vh] lg:-mb-[250vh] pointer-events-none"
      >
        <section
          ref={teamViewRef}
          className="pointer-events-auto sticky top-0 h-screen w-full overflow-hidden"
        >
          <div
            ref={teamInnerRef}
            className="relative h-screen w-full bg-[#760000] overflow-hidden"
          >
            {/* MOBILE (<1025px): Scroll-driven rolling colored pill + horizontal grayscale→color portrait carousel */}
            <div className="flex lg:hidden relative z-[5] h-full w-full flex-col justify-between pt-[82px] pb-7 overflow-hidden">
              <div ref={mobileTeamHeaderRef} className="px-5">
                <h2 className="flex flex-wrap items-center gap-2.5 font-sans font-semibold text-[32px] leading-[1.1] tracking-[-0.03em] text-[#eee3d1]">
                  <span>We are</span>
                  <span
                    className="inline-flex items-start overflow-hidden rounded-xl px-3.5 h-[42px]"
                    style={{
                      backgroundColor: MOBILE_TEAM_META[mobileTeamIdx].bg,
                      color: MOBILE_TEAM_META[mobileTeamIdx].fg,
                      transition: 'background-color 0.35s ease, color 0.35s ease',
                    }}
                  >
                    <span
                      className="flex flex-col will-change-transform"
                      style={{
                        transform: `translate3d(0, ${-mobileTeamIdx * 42}px, 0)`,
                        transition: 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    >
                      {MOBILE_TEAM_META.map((meta) => (
                        <span
                          key={meta.word}
                          className="h-[42px] shrink-0 flex items-center font-sans font-semibold text-[28px] leading-none tracking-[-0.02em] whitespace-nowrap"
                        >
                          {meta.word}
                        </span>
                      ))}
                    </span>
                  </span>
                </h2>

                <p className="mt-3 font-sans text-[14.5px] leading-[1.45] text-[#eee3d1]/80 max-w-[330px]">
                  CREATE Studios is a tight crew in Manipal &amp; Udupi building brands, films,
                  storefronts, and automation systems people actually value.
                </p>

                <button
                  type="button"
                  onClick={() => onNavigate('/team')}
                  className="mt-3.5 inline-flex items-center gap-2 font-sans text-[14.5px] font-semibold text-[#eee3d1] hover:text-[#f8a351] cursor-pointer focus:outline-none"
                >
                  <span>Get to know the team</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>

              {/* Horizontal scroll-scrubbed portrait track */}
              <div className="relative flex-1 flex items-center w-full overflow-hidden my-2">
                <div
                  ref={mobileTeamTrackRef}
                  className="flex items-start gap-4 will-change-transform"
                >
                  {FEATURED_TEAM_HOME.map((m, idx) => {
                    const isActive = idx === mobileTeamIdx;
                    const meta = MOBILE_TEAM_META[idx];
                    return (
                      <button
                        key={m.num}
                        type="button"
                        onClick={() => onNavigate('/team')}
                        className="w-[224px] shrink-0 text-left cursor-pointer focus:outline-none"
                      >
                        <div
                          className={`relative w-[224px] aspect-[4/5] rounded-2xl overflow-hidden shadow-xl transition-all duration-500 ${
                            isActive ? 'scale-100 ring-2' : 'scale-[0.96]'
                          }`}
                          style={{
                            backgroundColor: isActive ? meta.bg : '#2a0808',
                            boxShadow: isActive ? `0 0 0 2px ${meta.bg}` : undefined,
                          }}
                        >
                          {m.image && (
                            <img
                              src={m.image}
                              alt={m.name}
                              loading="eager"
                              decoding="async"
                              className={`h-full w-full object-cover object-top transition-all duration-500 ease-out ${
                                isActive
                                  ? 'grayscale-0 contrast-100 opacity-100 scale-[1.02]'
                                  : 'grayscale contrast-105 opacity-75 scale-100'
                              }`}
                            />
                          )}
                        </div>
                        <div className="mt-3 px-0.5">
                          <div className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full transition-colors duration-300 shrink-0"
                              style={{
                                backgroundColor: isActive
                                  ? meta.bg
                                  : 'rgba(238, 227, 209, 0.28)',
                              }}
                            />
                            <span
                              className={`font-sans font-semibold text-[15px] leading-tight transition-colors duration-300 ${
                                isActive ? 'text-[#eee3d1]' : 'text-[#eee3d1]/60'
                              }`}
                            >
                              {m.name}
                            </span>
                          </div>
                          <p
                            className={`pl-4 mt-0.5 font-sans text-[13px] leading-snug transition-colors duration-300 ${
                              isActive ? 'text-[#eee3d1]/85' : 'text-[#eee3d1]/45'
                            }`}
                          >
                            {m.role}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom subtle 6-segment scroll progress indicator */}
              <div className="px-5 flex items-center justify-between text-xs font-sans text-[#eee3d1]/60">
                <div className="flex items-center gap-1.5">
                  {MOBILE_TEAM_META.map((meta, idx) => {
                    const active = idx === mobileTeamIdx;
                    return (
                      <span
                        key={meta.word}
                        className="h-1.5 rounded-full transition-all duration-300"
                        style={{
                          width: active ? 22 : 6,
                          backgroundColor: active ? meta.bg : 'rgba(238, 227, 209, 0.28)',
                        }}
                      />
                    );
                  })}
                </div>
                <span className="tabular-nums font-medium">
                  0{mobileTeamIdx + 1} / 0{FEATURED_TEAM_HOME.length}
                </span>
              </div>
            </div>

            {/* DESKTOP (>=1025px): Original monumental Team stack + floating portrait + spotlight */}
            <div className="hidden lg:flex relative z-[2] h-full w-full flex-col justify-between pl-[220px] pr-14 py-10">
              <h2
                ref={teamStackRef}
                className="font-display text-[#020202] leading-[0.85] tracking-[-0.02em] origin-left my-auto text-[min(12.2vw,20vh)]"
              >
                <span className="team-word block">GREAT</span>
                <span className="team-word block">BRANDS</span>
                <span className="team-word block">REQUIRE</span>
                <span className="team-word block">GREAT</span>
                <span className="team-word block">TEAMS</span>
              </h2>
            </div>

            {/* Pinned floating portrait with real 5-vertex jagged polygon enter/swap/exit wipes (desktop) */}
            <div
              ref={teamPortraitWrapRef}
              onClick={() => onNavigate('/team')}
              data-cursor="view"
              style={{
                clipPath:
                  'polygon(0% 100%, 24% 100%, 52% 100%, 78% 100%, 100% 100%, 100% 100%, 0% 100%)',
              }}
              className="hidden lg:block absolute left-[24%] top-1/2 -translate-y-1/2 z-[12] w-[242px] h-[314px] overflow-hidden bg-[#180808] cursor-pointer shadow-2xl will-change-[clip-path]"
            >
              {prevMember?.image && portraitState.phase === 'swap' && (
                <img
                  src={prevMember.image}
                  alt={prevMember.name}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              )}
              {activeMember?.image && (
                <img
                  key={`${activeMember.num}-${portraitState.seq}`}
                  data-team-incoming={portraitState.phase === 'swap' ? true : undefined}
                  src={activeMember.image}
                  alt={activeMember.name}
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              )}
            </div>

            {/* Dual-Layer Fixed Center Spotlight Roster (Layer 1: dimmed base 0.52, desktop) */}
            <div
              className="hidden lg:flex items-center absolute inset-0 z-[15] opacity-[0.52] pointer-events-none overflow-hidden"
            >
              <TeamRosterRows
                interactive
                onNavigate={onNavigate}
                onHoverMember={handleHoverMember}
              />
            </div>

            {/* Dual-Layer Fixed Center Spotlight Roster (Layer 2: bright 1.0 clipped to fixed center band, desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex team-spotlight-clip items-center absolute inset-0 z-[16] pointer-events-none overflow-hidden"
            >
              <TeamRosterRows onNavigate={onNavigate} />
            </div>

            {/* GET TO KNOW THE TEAM button aligned razor-sharp at left-[50%] above roster layers (desktop) */}
            <div
              ref={teamBtnRef}
              className="hidden lg:block absolute z-[25] bottom-[28px] left-[50%] whitespace-nowrap"
            >
              <RectButton variant="black" onClick={() => onNavigate('/team')}>
                GET TO KNOW THE TEAM
              </RectButton>
            </div>

            <div
              ref={teamShadeRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#020202] opacity-0 z-30"
            />
          </div>
        </section>
      </div>

      {/* STAGE 5 — STORIES */}
      <div
        ref={storiesWrapRef}
        className="relative z-[42] h-[375vh] -mb-[205vh] lg:h-[510vh] lg:-mb-[275vh] pointer-events-none"
      >
        <section
          ref={storiesViewRef}
          className="pointer-events-auto sticky top-0 h-screen w-full overflow-hidden"
        >
          <div
            ref={storiesInnerRef}
            className="relative h-screen w-full bg-[#eee3d1] text-[#020202] flex flex-col justify-between overflow-hidden"
          >
            <div className="nav-safe-pl pr-6 pt-[74px] pb-3 md:pr-[75px] lg:pt-8 lg:pb-6">
              <h2
                className="font-display leading-[0.85] tracking-[-0.02em] text-[#020202] text-[clamp(2.8rem,12.5vw,4.8rem)] lg:text-[min(12.5vw,20vh)]"
              >
                <span className="story-head-drop block origin-left">BIG IDEAS.</span>
                <span className="mt-1.5 lg:mt-2 flex flex-nowrap lg:flex-wrap items-center gap-3 sm:gap-6 md:gap-10">
                  <span className="story-head-drop inline-block origin-left shrink-0">
                    <EditorialEyeIcon
                      color="#3b758b"
                      className="w-[86px] h-[49px] sm:w-[190px] sm:h-[108px] md:w-[248px] md:h-[141px]"
                    />
                  </span>
                  <span className="story-head-drop inline-block origin-left whitespace-nowrap">
                    BIG IMPACT.
                  </span>
                </span>
              </h2>
            </div>

            <div className="relative flex-1 flex flex-col lg:grid lg:grid-cols-12 min-h-0">
              <div
                ref={storiesHLineRef}
                aria-hidden="true"
                className="hidden lg:block absolute inset-x-0 top-0 h-px bg-[#3b758b]/60 origin-left"
              />
              <div className="nav-safe-pl relative lg:col-span-4 flex flex-col justify-between pr-6 py-4 lg:py-10 border-t lg:border-t-0 border-[#3b758b]/30">
                <div
                  ref={storiesVLineRef}
                  aria-hidden="true"
                  className="hidden lg:block absolute right-0 top-0 bottom-0 w-px bg-[#3b758b]/60 origin-bottom"
                />
                <div>
                  <h3 className="font-editorial text-[clamp(1.65rem,2.8vw,2.6rem)] leading-[1.0] text-[#020202]">
                    The latest at
                    <br />
                    CREATE
                  </h3>
                  <p className="font-sans text-[14.5px] lg:text-[16.5px] leading-[1.2] text-[#020202]/80 mt-2.5 lg:mt-4 max-w-xs">
                    Client drops, behind-the-scenes reels, and brand strategy notes.
                  </p>
                </div>
                <div className="mt-4 lg:mt-8">
                  <RectButton variant="teal" onClick={() => onNavigate('/press')}>
                    READ JOURNAL
                  </RectButton>
                </div>
              </div>

              {/* Horizontally scrollable & draggable strip showing ~2.5 cards peeking right */}
              <div className="flex-1 lg:flex-none lg:col-span-8 flex items-center py-4 lg:py-10 pl-5 lg:pl-12 overflow-hidden">
                <div
                  ref={storiesScrollRef}
                  onMouseDown={(e) => {
                    const box = storiesScrollRef.current;
                    if (!box) return;
                    dragStateRef.current = {
                      active: true,
                      startX: e.pageX,
                      startScrollLeft: box.scrollLeft,
                      moved: false,
                    };
                  }}
                  onMouseMove={(e) => {
                    const st = dragStateRef.current;
                    const box = storiesScrollRef.current;
                    if (!st.active || !box) return;
                    const dx = e.pageX - st.startX;
                    if (Math.abs(dx) > 4) st.moved = true;
                    box.scrollLeft = st.startScrollLeft - dx;
                  }}
                  onMouseUp={() => {
                    dragStateRef.current.active = false;
                  }}
                  onMouseLeave={() => {
                    dragStateRef.current.active = false;
                  }}
                  className="flex gap-6 lg:gap-9 overflow-x-auto pr-8 lg:pr-12 pb-2 select-none cursor-grab active:cursor-grabbing"
                  style={{ scrollbarWidth: 'none' }}
                >
                  {HOME_STORIES.map((story) => (
                    <article
                      key={story.slug}
                      data-cursor="view"
                      onClick={() => {
                        if (dragStateRef.current.moved) return;
                        onNavigate(`/${story.slug}`);
                      }}
                      className="story-card-enter group shrink-0 w-[66vw] sm:w-[46vh] cursor-pointer flex flex-col"
                    >
                      <div className="card-clip-hover aspect-[16/10] lg:aspect-[539/368] w-full overflow-hidden bg-[#120404]">
                        <img
                          src={story.cardImage}
                          alt={story.title}
                          draggable={false}
                          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.5,1,0.89,1)] group-hover:scale-105"
                        />
                      </div>
                      <h4 className="underline-hover font-display text-[20px] lg:text-[27px] leading-[0.88] lg:leading-[0.85] text-[#020202] mt-3 lg:mt-5 group-hover:text-[#760000] transition-colors">
                        <span>{story.title}</span>
                      </h4>
                      <div className="mt-2 lg:mt-7 font-sans text-[13.5px] lg:text-[16.5px] font-normal tracking-[-0.02em] text-[#020202]/75">
                        {story.date}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
            <div
              ref={storiesShadeRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#020202] opacity-0"
            />
          </div>
        </section>
      </div>

      {/* STAGE 6 — SHARED 3-BAND CONTACT STRIP */}
      <div
        ref={contactWrapRef}
        className="relative z-[50] h-[315vh] -mb-[180vh] lg:h-[400vh] lg:-mb-[225vh] pointer-events-none"
      >
        <section
          ref={contactViewRef}
          className="pointer-events-auto sticky top-0 h-screen w-full overflow-hidden"
        >
          <div ref={contactInnerRef} className="relative h-full w-full overflow-hidden">
            <ContactStrip onOpenDrawer={onOpenDrawer} resetSignal={contactReset} disableSelfScroll />
            <div
              ref={contactShadeRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#020202] opacity-0 z-10"
            />
          </div>
        </section>
      </div>

      {/* STAGE 7 — SHARED FOOTER */}
      <div
        ref={footerWrapRef}
        className="relative z-[58] h-[175vh] lg:h-[225vh] pointer-events-none"
      >
        <div
          ref={footerViewRef}
          className="pointer-events-auto sticky top-0 h-screen w-full overflow-hidden"
        >
          <SiteFooter onNavigate={onNavigate} currentRoute="/" disableSelfScroll />
        </div>
      </div>
    </div>
  );
}
