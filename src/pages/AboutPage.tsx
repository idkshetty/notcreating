import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrutalistArrow } from '../components/BrandSvgs';
import { VectorGridCanvas } from '../components/VectorGridCanvas';
import { UtahParallax } from '../components/UtahParallax';
import { RectButton } from '../components/RectButton';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import {
  ABOUT_PILLARS,
  CREATE_SERVICES_AND_PROCESS,
  MONUMENT_MEDIA,
  type DrawerIndex,
  type PageRoute,
} from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
}

/**
 * Exact recreation of monument.tv/about/:
 * - Hero `READY FOR / MAJOR TV? / WE ARE!` + live `VectorGridCanvas` + scrubbing down arrow
 * - 4-layer Monument Valley parallax (`UtahParallax`) with centered vertical `IMAGINED IN UTAH`
 * - 3-column sticky center-photo storytelling stage (`01`, `02`, `03` with real WebP photos)
 * - `#760000` Partners section with `#ce1f1a` headings + 4 real partner SVG logos
 * - Full-bleed team group banner (`team-1536x1025.webp`)
 */
export function AboutPage({ onNavigate, onOpenDrawer }: AboutPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);
  const landscapeRef = useRef<HTMLElement | null>(null);
  const pillarTriggersRef = useRef<(HTMLDivElement | null)[]>([]);
  const pillarImgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const partnersRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (arrowRef.current) {
        gsap.fromTo(
          arrowRef.current,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'quart.out', delay: 0.45 },
        );
        gsap.to(arrowRef.current, {
          yPercent: 110,
          ease: 'none',
          scrollTrigger: {
            trigger: el.querySelector('[data-about-hero]'),
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 4-layer Monument Valley canyon depth scrub
      if (landscapeRef.current) {
        const lTl = gsap.timeline({
          scrollTrigger: {
            trigger: landscapeRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
        lTl.to(landscapeRef.current.querySelectorAll('.utah-layer-0'), { yPercent: -4, ease: 'none' }, 0);
        lTl.to(landscapeRef.current.querySelectorAll('.utah-layer-1'), { yPercent: -10, ease: 'none' }, 0);
        lTl.to(landscapeRef.current.querySelectorAll('.utah-layer-2'), { yPercent: -16, ease: 'none' }, 0);
        lTl.to(landscapeRef.current.querySelectorAll('.utah-layer-3'), { yPercent: -24, ease: 'none' }, 0);
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        ABOUT_PILLARS.forEach((_, idx) => {
          const trigger = pillarTriggersRef.current[idx];
          const img = pillarImgRefs.current[idx];
          if (!trigger || !img) return;
          if (idx === 0) {
            img.style.clipPath = 'inset(0% 0% 0% 0%)';
            return;
          }
          gsap.fromTo(
            img,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger,
                start: 'top 90%',
                end: 'top 15%',
                scrub: 0.45,
              },
            },
          );
        });
      });

      mm.add('(max-width: 1024px)', () => {
        el.querySelectorAll<HTMLElement>('[data-pillar-mobile-img]').forEach((img) => {
          gsap.fromTo(
            img,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top 92%',
                end: 'top 35%',
                scrub: 0.45,
              },
            },
          );
        });
      });

      if (partnersRef.current) {
        const poly = { y1: 18, y2: 6, y3: 14, y4: 2 };
        const apply = () => {
          if (!partnersRef.current) return;
          partnersRef.current.style.clipPath = `polygon(0% ${poly.y1}%, 34% ${poly.y2}%, 68% ${poly.y3}%, 100% ${poly.y4}%, 100% 100%, 0% 100%)`;
        };
        apply();
        const tl = gsap.timeline({
          onUpdate: apply,
          scrollTrigger: {
            trigger: partnersRef.current,
            start: 'top 95%',
            end: 'top 30%',
            scrub: 0.5,
          },
        });
        tl.to(poly, { y1: 0, y2: 0, y3: 0, y4: 0, duration: 1, ease: 'quad.out' }, 0);
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full bg-[#020202]">
      {/* Hero */}
      <section
        data-about-hero
        data-hud-tone="light"
        className="nav-safe-pl relative min-h-screen w-full overflow-hidden bg-[#760000] text-[#f85e34] flex flex-col justify-between pr-6 pt-24 pb-10 md:pr-14 md:py-12"
      >
        <VectorGridCanvas
          color="rgba(248, 94, 52, 0.4)"
          alwaysActive
          className="absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 flex flex-col pt-2 md:pt-4">
          <h1 className="font-display text-[clamp(4rem,13.5vw,13rem)] leading-[0.85] tracking-[-0.02em]">
            <span className="block">READY TO</span>
            <span className="block text-right pr-4 md:pr-10">CREATE?</span>
            <span className="mt-2 inline-flex items-center gap-6 md:gap-10">
              <span>WE ARE!</span>
              <span ref={arrowRef} className="inline-block">
                <BrutalistArrow
                  direction="down"
                  color="#f85e34"
                  className="w-16 h-16 md:w-28 md:h-28"
                />
              </span>
            </span>
          </h1>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-end pt-14 pr-4 md:pr-10">
          <p className="font-editorial text-[clamp(1.9rem,3vw,2.8rem)] leading-[1.0] max-w-md">
            Visibility is not the problem. Perception is.
          </p>
          <p className="font-sans text-sm md:text-base leading-[1.35] max-w-sm md:justify-self-end opacity-95">
            CREATE Studios replaces scattered marketing with structured, strategy-led execution.
            Everything is designed to perform, connect, and grow.
          </p>
        </div>
      </section>

      {/* 4-Layer Monument Valley Parallax Landscape */}
      <section
        ref={landscapeRef}
        data-hud-tone="light"
        className="relative min-h-[150vh] w-full overflow-hidden bg-[#1a0908]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <UtahParallax className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0 z-[5] bg-gradient-to-b from-black/20 via-black/25 to-black/68" />
        </div>
        <div className="relative z-10 -mt-[100vh] min-h-[150vh] flex flex-col items-center justify-between py-24 px-6 text-center">
          <h2 className="lg:vertical-rl-flip font-display text-[clamp(3.2rem,8.5vw,8.2rem)] leading-[0.85] text-[#eee3d1]">
            IMAGINED IN MANIPAL
          </h2>
          <p className="font-editorial text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02] text-[#eee3d1] max-w-2xl mt-20">
            Creativity sparks attention. Strategy gives it purpose. Execution turns it into
            momentum.
          </p>
        </div>
      </section>

      {/* 3-Column Sticky Center-Photo Storytelling Stage */}
      <section data-hud-tone="light" className="relative bg-[#020202] text-[#eee3d1]">
        <VectorGridCanvas
          color="rgba(238, 227, 209, 0.25)"
          xGap={42}
          className="absolute inset-0 h-full w-full"
        />

        <div className="nav-safe-pl relative z-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left 33% scrolling titles & copy */}
          <div className="lg:col-span-4 lg:border-r border-[#eee3d1]/20">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.num}
                ref={(el) => {
                  pillarTriggersRef.current[idx] = el;
                }}
                className="flex min-h-[75vh] lg:h-screen flex-col justify-between p-6 md:p-10 lg:pl-6 border-b border-[#eee3d1]/20"
              >
                <h3 className="font-display text-[clamp(3.6rem,6.6vw,6.2rem)] leading-[0.85] text-[#eee3d1]">
                  {pillar.title}
                </h3>
                <div data-pillar-mobile-img className="lg:hidden my-6 aspect-[4/5] w-full max-w-sm overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="font-sans text-sm md:text-base leading-[1.4] text-[#eee3d1]/82 max-w-sm border-t border-[#eee3d1]/20 pt-6">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>

          {/* Center 33% STICKY pinned photo column */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#120404]">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.num}
                  ref={(el) => {
                    pillarImgRefs.current[idx] = el;
                  }}
                  className="absolute inset-0"
                  style={{ zIndex: idx + 1 }}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right 33% serif subtitles + giant 90° rotated cream numerals */}
          <div className="lg:col-span-4 lg:border-l border-[#eee3d1]/20">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="flex min-h-[38vh] lg:h-screen flex-col justify-between p-6 md:p-10 pr-10 md:pr-16 border-b border-[#eee3d1]/20"
              >
                <p className="font-editorial text-3xl md:text-4xl text-[#eee3d1] leading-[1.0]">
                  {pillar.serif}
                </p>
                <div className="self-start lg:self-end">
                  <span className="vertical-rl-flip font-display text-[clamp(5.5rem,11vw,10rem)] leading-none text-[#eee3d1]">
                    {pillar.num}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* `#760000` Partners Section with `#ce1f1a` headings & 4 real partner SVGs */}
      <section
        ref={partnersRef}
        data-hud-tone="light"
        className="nav-safe-pl bg-[#760000] text-[#ce1f1a] pr-6 py-20 md:pr-14 md:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pr-2 md:pr-10">
          <div className="lg:col-span-5 lg:sticky lg:top-16 self-start">
            <h2 className="font-display text-[clamp(3.6rem,7.8vw,7.2rem)] leading-[0.85] text-[#ce1f1a]">
              STRATEGY,
              <br />
              CONTENT &amp;
              <br />
              SYSTEMS.
            </h2>
            <div className="mt-8">
              <RectButton variant="flamingo" onClick={() => onOpenDrawer(0)}>
                START A PROJECT
              </RectButton>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <p className="font-editorial text-3xl md:text-4xl leading-[1.02] max-w-xl text-[#ce1f1a]">
              How we work: four clear steps replacing scattered marketing with structured,
              strategy-led execution.
            </p>
            <div className="divide-y divide-[#f85e34]/30 border-t border-[#f85e34]/30">
              {CREATE_SERVICES_AND_PROCESS.map((step) => (
                <div key={step.label} className="py-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl md:text-3xl tracking-[0.01em] text-[#f85e34]">
                      {step.label}
                    </h3>
                    <span className="font-editorial text-2xl text-[#eee3d1]">{step.subtitle}</span>
                  </div>
                  <p className="font-sans text-sm md:text-base leading-[1.4] text-[#f85e34]/90 mt-3 max-w-xl">
                    {step.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full-bleed Team Group Photo Banner */}
      <section
        data-hud-tone="light"
        className="relative h-[85vh] w-full overflow-hidden bg-[#120404] flex flex-col items-center justify-center text-center px-6"
      >
        <img
          src={MONUMENT_MEDIA.aboutTeamBanner}
          alt="CREATE Studios team group photo"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 flex flex-col items-center">
          <h2 className="font-display text-[clamp(3.6rem,9.2vw,8.6rem)] leading-[0.85] text-[#eee3d1]">
            GREAT BRANDS REQUIRE
            <br />
            GREAT TEAMS
          </h2>
          <div className="mt-8">
            <RectButton variant="flamingo" onClick={() => onNavigate('/team')}>
              MEET CREATE’S TEAM
            </RectButton>
          </div>
        </div>
      </section>

      <ContactStrip onOpenDrawer={onOpenDrawer} />
      <SiteFooter onNavigate={onNavigate} currentRoute="/about" />
    </div>
  );
}
