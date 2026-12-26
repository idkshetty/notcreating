import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrutalistArrow } from '../components/BrandSvgs';
import { VectorGridCanvas } from '../components/VectorGridCanvas';
import { RectButton } from '../components/RectButton';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import { CASTING_SHOWS, type DrawerIndex, type PageRoute } from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface CastingPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
}

export function CastingPage({ onNavigate, onOpenDrawer }: CastingPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);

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
          yPercent: 105,
          ease: 'none',
          scrollTrigger: {
            trigger: el.querySelector('[data-casting-hero]'),
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      el.querySelectorAll<HTMLElement>('[data-casting-img]').forEach((imgWrap) => {
        const poly = { y1: 100, y2: 100, y3: 100, y4: 100 };
        const apply = () => {
          imgWrap.style.clipPath = `polygon(0% ${poly.y1}%, 30% ${poly.y2}%, 70% ${poly.y3}%, 100% ${poly.y4}%, 100% 100%, 0% 100%)`;
        };
        apply();
        const tl = gsap.timeline({
          onUpdate: apply,
          scrollTrigger: {
            trigger: imgWrap,
            start: 'top 94%',
            end: 'top 25%',
            scrub: 0.5,
          },
        });
        tl.to(poly, { y1: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
        tl.to(poly, { y2: 0, duration: 0.9, ease: 'quad.inOut' }, 0.06);
        tl.to(poly, { y3: 0, duration: 0.82, ease: 'quart.inOut' }, 0.12);
        tl.to(poly, { y4: 0, duration: 0.78, ease: 'quad.inOut' }, 0.18);
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full bg-[#eee3d1]">
      {/* Hero */}
      <section
        data-casting-hero
        data-hud-tone="light"
        className="nav-safe-pl relative min-h-screen w-full overflow-hidden bg-[#760000] text-[#f85e34] flex flex-col justify-between pr-6 pt-24 pb-10 md:pr-14 md:py-14"
      >
        <VectorGridCanvas
          color="rgba(248, 94, 52, 0.4)"
          alwaysActive
          className="absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 pt-2">
          <h1 className="font-display text-[clamp(4.2rem,12.8vw,12rem)] leading-[0.85] tracking-[-0.02em]">
            <span className="block">CALLING ALL</span>
            <span className="block md:text-center">CREATORS</span>
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-6 md:gap-10 md:pl-[14vw]">
            <div ref={arrowRef} className="shrink-0">
              <BrutalistArrow
                direction="down"
                color="#f85e34"
                className="w-16 h-16 md:w-24 md:h-24 shrink-0"
              />
            </div>
            <p className="font-editorial text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.0]">
              ...the bold, the brilliant, the restless
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 pt-14 pr-4 md:pr-10">
          <p className="font-sans text-base leading-[1.35] max-w-md opacity-95">
            —those who bring obsession, taste, and grit to projects that inspire, move, and refuse
            to blend in.
          </p>
          <RectButton variant="flamingo" onClick={() => onOpenDrawer(2)} className="shrink-0">
            APPLY TO JOIN US
          </RectButton>
        </div>
      </section>

      {/* Open Casting Calls (piper #bd6623 right-edge timezone tone) */}
      <section data-hud-tone="piper" className="bg-[#eee3d1] text-[#020202] overflow-hidden">
        <div className="bg-[#f8a351] py-3.5 overflow-hidden border-y border-[#bd6623]/25">
          <div className="marquee-track flex items-center gap-10">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="shrink-0 font-display text-3xl md:text-5xl leading-none tracking-[0.02em] text-[#bd6623]"
              >
                OPEN ROLES &amp; COLLABORATIONS AT CREATE —
              </span>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#020202]/20">
          {CASTING_SHOWS.map((show) => (
            <div key={show.id} className="grid grid-cols-1 lg:grid-cols-12 min-h-[75vh]">
              <div data-casting-img className="lg:col-span-6 relative overflow-hidden min-h-[360px] bg-[#140505]">
                <img
                  src={show.image}
                  alt={show.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between p-8 md:p-14 pr-10 md:pr-16">
                <div>
                  <span className="font-display text-sm tracking-[0.14em] text-[#760000]">
                    {show.title}
                  </span>
                  <h2 className="font-editorial text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.02] mt-3 text-[#020202]">
                    {show.serif}
                  </h2>

                  <div className="mt-6 space-y-4 font-sans text-sm md:text-[0.98rem] leading-[1.48] text-[#020202]/85 max-w-xl">
                    {show.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                    {show.bullets && (
                      <ul className="list-disc pl-5 space-y-1.5 font-medium text-[#020202]">
                        {show.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {show.footnote && (
                      <p className="text-xs md:text-sm italic text-[#020202]/70 pt-1">
                        {show.footnote}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-10">
                  <RectButton variant="flamingo" onClick={() => onOpenDrawer(show.drawerIndex)}>
                    APPLY NOW
                  </RectButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactStrip onOpenDrawer={onOpenDrawer} />
      <SiteFooter onNavigate={onNavigate} currentRoute="/talent" />
    </div>
  );
}
