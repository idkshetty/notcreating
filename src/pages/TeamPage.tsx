import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrutalistArrow } from '../components/BrandSvgs';
import { VectorGridCanvas } from '../components/VectorGridCanvas';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import { REST_OF_TEAM, TEAM_SLIDES, type DrawerIndex, type PageRoute } from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface TeamPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
}

/**
 * Exact recreation of monument.tv/team/:
 * - Hero `MEET THE / TEAM`
 * - Slides 1-6: live `#f85e34` `VectorGridCanvas` left + sticky right 7-vertex jagged portrait wipe
 * - Rest of the Team: Expanding fiery orange `#f85e34` burst with colossal pinned `#ce1f1a`
 *   background text, 19-row cream list, and upper-center masked portrait hover reveal for members 1-17
 *   (gracefully hidden for #18 & #19 who have no photo on the live site).
 */
export function TeamPage({ onNavigate, onOpenDrawer }: TeamPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const vLineRef = useRef<HTMLDivElement | null>(null);
  const restSectionRef = useRef<HTMLElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredCrew, setHoveredCrew] = useState<number | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const portraitRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (vLineRef.current) {
        gsap.fromTo(
          vLineRef.current,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.85, ease: 'quad.inOut', delay: 0.2 },
        );
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        TEAM_SLIDES.forEach((_, idx) => {
          const triggerEl = slideRefs.current[idx];
          const pEl = portraitRefs.current[idx];
          if (!triggerEl || !pEl) return;

          ScrollTrigger.create({
            trigger: triggerEl,
            start: 'top 55%',
            end: 'bottom 55%',
            onEnter: () => setActiveIdx(idx),
            onEnterBack: () => setActiveIdx(idx),
          });

          if (idx === 0) {
            gsap.fromTo(
              pEl,
              { yPercent: -100 },
              {
                yPercent: 0,
                ease: 'none',
                scrollTrigger: {
                  trigger: triggerEl,
                  start: 'top bottom',
                  end: 'top 15%',
                  scrub: 0.45,
                },
              },
            );
            return;
          }

          const poly = { y1: 100, y2: 100, y3: 100, y4: 100, y5: 100 };
          const apply = () => {
            pEl.style.clipPath = `polygon(0% ${poly.y1}%, 16% ${poly.y2}%, 55% ${poly.y3}%, 79% ${poly.y4}%, 100% ${poly.y5}%, 100% 100%, 0% 100%)`;
          };
          apply();

          const tl = gsap.timeline({
            onUpdate: apply,
            scrollTrigger: {
              trigger: triggerEl,
              start: 'top 95%',
              end: 'top 15%',
              scrub: 0.45,
            },
          });
          tl.to(poly, { y1: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
          tl.to(poly, { y2: 0, duration: 0.78, ease: 'quad.inOut' }, 0.05);
          tl.to(poly, { y3: 0, duration: 0.82, ease: 'quart.inOut' }, 0.1);
          tl.to(poly, { y4: 0, duration: 0.9, ease: 'quad.inOut' }, 0.15);
          tl.to(poly, { y5: 0, duration: 0.95, ease: 'quad.inOut' }, 0.2);
        });
      });

      mm.add('(max-width: 1024px)', () => {
        el.querySelectorAll<HTMLElement>('[data-mobile-team-portrait]').forEach((pEl) => {
          const poly = { y1: 100, y2: 100, y3: 100, y4: 100, y5: 100 };
          const apply = () => {
            pEl.style.clipPath = `polygon(0% ${poly.y1}%, 16% ${poly.y2}%, 55% ${poly.y3}%, 79% ${poly.y4}%, 100% ${poly.y5}%, 100% 100%, 0% 100%)`;
          };
          apply();
          const tl = gsap.timeline({
            onUpdate: apply,
            scrollTrigger: {
              trigger: pEl,
              start: 'top 95%',
              end: 'top 35%',
              scrub: 0.45,
            },
          });
          tl.to(poly, { y1: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
          tl.to(poly, { y2: 0, duration: 0.78, ease: 'quad.inOut' }, 0.05);
          tl.to(poly, { y3: 0, duration: 0.82, ease: 'quart.inOut' }, 0.1);
          tl.to(poly, { y4: 0, duration: 0.9, ease: 'quart.inOut' }, 0.15);
          tl.to(poly, { y5: 0, duration: 0.95, ease: 'quad.inOut' }, 0.2);
        });
      });

      if (restSectionRef.current) {
        gsap.fromTo(
          restSectionRef.current,
          { clipPath: 'polygon(40% 25%, 60% 25%, 68% 50%, 60% 75%, 40% 75%, 32% 50%)' },
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%, 0% 50%)',
            ease: 'quart.inOut',
            scrollTrigger: {
              trigger: restSectionRef.current,
              start: 'top 95%',
              end: 'top 25%',
              scrub: 0.5,
            },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const currentMember = TEAM_SLIDES[activeIdx] ?? TEAM_SLIDES[0];
  const activeCrewPhoto = hoveredCrew !== null ? REST_OF_TEAM[hoveredCrew]?.image : null;

  return (
    <div ref={rootRef} className="w-full bg-[#760000] text-[#f85e34]">
      {/* Slide 0: MEET THE TEAM Header */}
      <section
        data-hud-tone="light"
        className="nav-safe-pl relative min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 border-b border-[#f85e34]/40"
      >
        <div className="lg:col-span-7 flex flex-col justify-between pr-6 pt-24 pb-10 md:pr-14 md:py-14">
          <div>
            <h1 className="font-display text-[clamp(4.4rem,11.8vw,11rem)] leading-[0.85] tracking-[-0.02em]">
              <span className="block">MEET THE</span>
              <span className="block">TEAM</span>
            </h1>
            <p className="font-editorial text-[clamp(1.9rem,3.2vw,3rem)] leading-[1.0] mt-8 max-w-xl">
              The strategists, filmmakers, designers &amp; builders behind CREATE Studios (@notcreating).
            </p>
          </div>
          <div className="mt-12">
            <BrutalistArrow
              direction="down"
              color="#f85e34"
              className="w-16 h-16 md:w-20 md:h-20"
            />
          </div>
        </div>

        <div className="relative lg:col-span-5 flex flex-col justify-between pr-6 py-10 md:p-14 md:pr-16">
          <div
            ref={vLineRef}
            aria-hidden="true"
            className="hidden lg:block absolute left-0 top-0 bottom-0 w-px bg-[#f85e34]/65 origin-top"
          />
          <p className="font-sans text-base md:text-lg leading-[1.4] max-w-md">
            From story hunters to visual shapers, our crew is as dynamic as the work we create.
            This is the team that obsesses over every frame, every moment—making sure every story
            is handled with care.
          </p>
        </div>
      </section>

      {/* Slides 1-6: Leadership Split Showcase */}
      <section data-hud-tone="light" className="relative grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:border-r border-[#f85e34]/50">
          {TEAM_SLIDES.map((member, idx) => (
            <div
              key={member.name}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="flex flex-col min-h-[85vh] lg:h-screen border-b border-[#f85e34]/45"
            >
              <div className="nav-safe-pl pr-6 py-10 md:pr-14 md:py-12 border-b border-[#f85e34]/45">
                <span className="font-display text-sm tracking-[0.14em] opacity-75">
                  0{idx + 1} / 06
                </span>
                <h2 className="font-display text-[clamp(3.8rem,9.2vw,8.6rem)] leading-[0.85] mt-1">
                  {member.name}
                </h2>
                <p className="lg:hidden font-editorial text-2xl mt-2 text-[#eee3d1]">
                  {member.role}
                </p>
              </div>

              <div className="relative flex-1 overflow-hidden min-h-[260px]">
                <VectorGridCanvas
                  color="#f85e34"
                  breaks={2}
                  xGap={18}
                  className="absolute inset-0 h-full w-full opacity-80"
                />
                {member.image && (
                  <div data-mobile-team-portrait className="lg:hidden relative z-10 p-6">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full max-w-sm aspect-[4/3] object-cover object-top"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden lg:block lg:col-span-5">
          <div className="sticky top-0 h-screen flex flex-col justify-center px-12 pr-16">
            <p className="font-editorial text-4xl xl:text-5xl text-[#f85e34] mb-6 transition-all duration-300">
              {currentMember.role}
            </p>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#3a0707]">
              {TEAM_SLIDES.map((member, idx) => (
                <div
                  key={member.name}
                  ref={(el) => {
                    portraitRefs.current[idx] = el;
                  }}
                  className="absolute inset-0"
                  style={{ zIndex: idx + 1 }}
                >
                  {member.image && (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fiery Orange Rest of the Team (19 members, real portraits for #1-#17) */}
      <section
        ref={restSectionRef}
        data-hud-tone="dark"
        className="nav-safe-pl relative bg-[#f85e34] text-[#eee3d1] pr-6 py-24 md:pr-14 md:py-32 overflow-x-clip"
      >
        {/* Pinned colossal #ce1f1a background display text */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex sticky top-0 -mb-[100vh] h-screen w-full items-center justify-center text-center"
        >
          <div className="font-display text-[clamp(5.2rem,12.2vw,11.6rem)] leading-[0.84] tracking-[-0.02em] text-[#ce1f1a] opacity-95 select-none">
            <span className="block">MEET THE</span>
            <span className="block">REST OF</span>
            <span className="block">THE TEAM</span>
            <span className="block">MEMBERS</span>
          </div>
        </div>

        {/* Mobile fallback title */}
        <h2 className="lg:hidden font-display text-5xl leading-[0.86] text-[#ce1f1a] mb-10">
          MEET THE REST OF THE TEAM MEMBERS
        </h2>

        {/* Upper-center floating masked portrait reveal on row hover/tap (only when member has photo) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed right-4 top-[76px] w-[112px] lg:left-1/2 lg:right-auto lg:top-[22vh] lg:-translate-x-1/2 lg:w-[180px] z-[25] aspect-[3/4] overflow-hidden shadow-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            activeCrewPhoto ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          {activeCrewPhoto && hoveredCrew !== null && (
            <img
              src={activeCrewPhoto}
              alt={REST_OF_TEAM[hoveredCrew].name}
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>

        {/* Full-width 19-row cream list */}
        <div className="relative z-10 border-t border-[#eee3d1]/30 pr-2 md:pr-12">
          {REST_OF_TEAM.map((person, idx) => {
            const active = hoveredCrew === idx;
            return (
              <div
                key={person.name}
                onMouseEnter={() => setHoveredCrew(idx)}
                onMouseLeave={() => setHoveredCrew(null)}
                onClick={() => setHoveredCrew(hoveredCrew === idx ? null : idx)}
                className={`grid grid-cols-12 items-baseline gap-3 border-b border-[#eee3d1]/30 py-3 md:py-3.5 transition-all duration-200 cursor-pointer ${
                  active ? 'bg-[#ce1f1a]/25 text-white' : 'text-[#eee3d1]/92'
                }`}
              >
                <span className="col-span-2 md:col-span-1 font-sans text-xs md:text-sm font-semibold tabular-nums pl-2">
                  {Number(person.num)}
                </span>
                <span className="col-span-6 md:col-span-6 font-display text-2xl md:text-[2rem] uppercase tracking-[0.01em]">
                  {person.name}
                </span>
                <span className="col-span-4 md:col-span-5 font-sans text-xs md:text-sm font-medium text-right pr-2">
                  {person.role}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <ContactStrip onOpenDrawer={onOpenDrawer} />
      <SiteFooter onNavigate={onNavigate} currentRoute="/team" />
    </div>
  );
}
