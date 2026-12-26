import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PlayIcon } from '../components/BrandSvgs';
import { SplitTextReveal } from '../components/SplitTextReveal';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import type { VimeoModalData } from '../components/VimeoModal';
import {
  MONUMENT_COLLECTION,
  MONUMENT_MEDIA,
  WORK_TRAILERS,
  type DrawerIndex,
  type PageRoute,
} from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface WorkPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
  onOpenVimeo: (video: VimeoModalData) => void;
}

/**
 * Exact recreation of monument.tv/work/:
 * - Hero with full-bleed looping sizzle MP4 + `READY FOR / UNFORGETTABLE TV?`
 * - 3 sticky overlapping trailer showcases with real 15s looping MP4s + `PLAY TRAILER` opening VimeoModal
 * - Pure black `THE MONUMENT COLLECTION` 10-card 2-column grid opening VimeoModal for each show
 */
export function WorkPage({ onNavigate, onOpenDrawer, onOpenVimeo }: WorkPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.work-hero-split .split-part'),
        { yPercent: 105 },
        { yPercent: 0, duration: 0.85, stagger: 0.04, ease: 'quart.out', delay: 0.3 },
      );

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        el.querySelectorAll<HTMLElement>('[data-trailer-card]').forEach((card) => {
          const poly = { y1: 100, y2: 100, y3: 100, y4: 100 };
          const apply = () => {
            card.style.clipPath = `polygon(0% ${poly.y1}%, 30% ${poly.y2}%, 70% ${poly.y3}%, 100% ${poly.y4}%, 100% 100%, 0% 100%)`;
          };
          apply();

          const tl = gsap.timeline({
            onUpdate: apply,
            scrollTrigger: {
              trigger: card.parentElement,
              start: 'top 96%',
              end: 'top 8%',
              scrub: 0.5,
            },
          });
          tl.to(poly, { y1: 0, duration: 0.85, ease: 'quart.inOut' }, 0);
          tl.to(poly, { y2: 0, duration: 0.9, ease: 'quad.inOut' }, 0.06);
          tl.to(poly, { y3: 0, duration: 0.82, ease: 'quart.inOut' }, 0.12);
          tl.to(poly, { y4: 0, duration: 0.78, ease: 'quad.inOut' }, 0.18);
          const bg = card.querySelector('video');
          if (bg)
            tl.fromTo(
              bg,
              { yPercent: 14, scale: 1.08 },
              { yPercent: 0, scale: 1.01, duration: 1, ease: 'quart.out' },
              0,
            );
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full bg-[#020202]">
      {/* Hero */}
      <section data-hud-tone="light" className="relative h-screen w-full overflow-hidden bg-[#020202]">
        <video
          src={MONUMENT_MEDIA.heroSizzleMp4}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/70" />
        <div className="nav-safe-pl relative z-10 flex h-full w-full flex-col justify-end pr-6 pb-10 md:pr-14 md:pb-14">
          <h1 className="work-hero-split font-display text-[clamp(3.8rem,11.6vw,11rem)] leading-[0.85] tracking-[-0.02em] text-[#eee3d1] max-w-6xl">
            <span className="block">
              <SplitTextReveal text="READY FOR" by="word" />
            </span>
            <span className="block">
              <SplitTextReveal text="UNFORGETTABLE BRANDS?" by="word" />
            </span>
          </h1>
        </div>
      </section>

      {/* 3 Sticky Looping MP4 Trailer Showcases */}
      <section data-hud-tone="light" className="relative w-full bg-[#020202]">
        {WORK_TRAILERS.map((tr, i) => (
          <div
            key={tr.id}
            className={`relative lg:h-[135vh] ${i > 0 ? 'lg:-mt-[30vh]' : ''}`}
            style={{ zIndex: i + 2 }}
          >
            <div
              data-trailer-card
              className="lg:sticky lg:top-0 relative min-h-screen lg:h-screen w-full overflow-hidden bg-[#1b0404] flex flex-col"
            >
              <video
                src={tr.videoMp4}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover opacity-65"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(118,0,0,0.34) 0%, rgba(28,4,4,0.68) 58%, rgba(2,2,2,0.92) 100%)',
                }}
              />

              {/* Top ~60% open cinema space */}
              <div className="relative z-10 h-[52vh] lg:h-[58%] w-full flex items-start justify-end p-6 pt-20 lg:pt-8 md:p-12 pr-14">
                <span className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#eee3d1]/75">
                  {tr.network}
                </span>
              </div>

              {/* Crisp full-width 1px horizontal divider rule */}
              <div className="relative z-10 h-px w-full bg-[#eee3d1]/35" />

              {/* Bottom ~42% 2-column info bar */}
              <div className="nav-safe-pl relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 pr-6 py-8 md:pr-20 md:py-10">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <h2 className="font-display text-[clamp(3.6rem,9.2vw,8.6rem)] leading-[0.85] text-[#eee3d1]">
                    {tr.title}
                  </h2>
                  <span className="font-display text-sm tracking-[0.14em] text-[#eee3d1]/75 mt-4">
                    {tr.subtitle}
                  </span>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between items-start lg:pl-8">
                  <p className="font-sans text-sm md:text-[0.98rem] leading-[1.4] text-[#eee3d1]/88 max-w-md">
                    {tr.copy}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenVimeo({
                        vimeoId: tr.vimeoId,
                        title: tr.title,
                        subtitle: tr.subtitle,
                      })
                    }
                    data-cursor="play"
                    className="group/play mt-6 inline-flex cursor-pointer items-center gap-4 text-[#eee3d1] focus:outline-none"
                  >
                    <span className="organic-circle-clip flex h-14 w-14 items-center justify-center bg-[#f8a351] text-[#020202] transition-transform duration-300 ease-[cubic-bezier(0.5,1,0.89,1)] group-hover/play:scale-90">
                      <PlayIcon className="w-4 h-4 ml-0.5" />
                    </span>
                    <span className="font-display text-sm tracking-[0.12em]">PLAY TRAILER</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Pure Black 10-Card THE MONUMENT COLLECTION */}
      <section
        data-hud-tone="light"
        className="nav-safe-pl relative z-10 bg-[#020202] text-[#eee3d1] pr-6 py-20 md:pr-14 md:py-28"
      >
        <h2 className="font-display text-[clamp(3.6rem,9.2vw,8.6rem)] leading-[0.85] text-[#eee3d1]">
          THE CREATE ARCHIVE
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-b border-[#eee3d1]/20 py-7">
          <p className="font-editorial text-3xl md:text-4xl leading-[1.0] text-[#eee3d1]">
            Brands people talk about. Work that hits different.
          </p>
          <p className="font-sans text-base leading-[1.3] text-[#eee3d1]/75 max-w-md md:justify-self-end">
            Selected branding, reels, digital storefronts, and automation systems built in Manipal
            for ambitious teams.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-16 pr-2 md:pr-8">
          {MONUMENT_COLLECTION.map((show) => (
            <article
              key={show.id}
              data-cursor="play"
              onClick={() =>
                onOpenVimeo({
                  vimeoId: show.vimeoId,
                  title: show.title,
                  subtitle: 'THE CREATE ARCHIVE',
                })
              }
              className="group cursor-pointer flex flex-col"
            >
              <div className="card-clip-hover aspect-video w-full overflow-hidden bg-[#140505]">
                <img
                  src={show.image}
                  alt={show.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.5,1,0.89,1)] group-hover:scale-105"
                />
              </div>
              <h3 className="underline-hover font-display text-2xl md:text-3xl leading-[0.95] text-[#eee3d1] mt-4">
                <span>{show.title}</span>
              </h3>
            </article>
          ))}
        </div>
      </section>

      <ContactStrip onOpenDrawer={onOpenDrawer} />
      <SiteFooter onNavigate={onNavigate} currentRoute="/work" />
    </div>
  );
}
