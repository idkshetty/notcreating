import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrutalistArrow } from '../components/BrandSvgs';
import { VectorGridCanvas } from '../components/VectorGridCanvas';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import {
  FEATURED_PRESS,
  PRESS_ARTICLES,
  type DrawerIndex,
  type PageRoute,
  type PressCategory,
} from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface PressPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
}

const FILTERS: ('All' | PressCategory)[] = ['All', 'Behind The Scenes', 'Insights', 'Client Drops'];
const PER_PAGE = 6;

export function PressPage({ onNavigate, onOpenDrawer }: PressPageProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLDivElement | null>(null);
  const pressRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<'All' | PressCategory>('All');
  const [page, setPage] = useState(1);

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
            trigger: el.querySelector('[data-press-hero]'),
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (pressRef.current) {
        const poly = { y1: 100, y2: 100, y3: 100, y4: 100, y5: 100 };
        const apply = () => {
          pressRef.current!.style.clipPath = `polygon(0% ${poly.y1}%, 25% ${poly.y2}%, 50% ${poly.y3}%, 75% ${poly.y4}%, 100% ${poly.y5}%, 100% 100%, 0% 100%)`;
        };
        apply();
        const tl = gsap.timeline({
          onUpdate: apply,
          scrollTrigger: {
            trigger: pressRef.current,
            start: 'top 95%',
            end: 'top 25%',
            scrub: 0.55,
          },
        });
        tl.to(poly, { y1: 0, duration: 0.9, ease: 'quad.inOut' }, 0);
        tl.to(poly, { y2: 0, duration: 0.85, ease: 'quad.inOut' }, 0.06);
        tl.to(poly, { y3: 0, duration: 0.78, ease: 'quad.inOut' }, 0.12);
        tl.to(poly, { y4: 0, duration: 0.72, ease: 'quad.inOut' }, 0.18);
        tl.to(poly, { y5: 0, duration: 0.65, ease: 'quad.inOut' }, 0.24);
      }
    }, el);

    return () => ctx.revert();
  }, []);

  const countFor = (cat: 'All' | PressCategory) =>
    cat === 'All'
      ? PRESS_ARTICLES.length
      : PRESS_ARTICLES.filter((a) => a.categories.includes(cat)).length;

  const filteredArticles =
    filter === 'All'
      ? PRESS_ARTICLES
      : PRESS_ARTICLES.filter((a) => a.categories.includes(filter));

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleArticles = filteredArticles.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleSelectFilter = (cat: 'All' | PressCategory) => {
    setFilter(cat);
    setPage(1);
  };

  return (
    <div ref={rootRef} className="w-full bg-[#020202]">
      {/* Hero */}
      <section
        data-press-hero
        data-hud-tone="light"
        className="nav-safe-pl relative min-h-screen w-full overflow-hidden bg-[#760000] text-[#f85e34] flex flex-col justify-between pr-6 pt-24 pb-10 md:pr-14 md:py-14"
      >
        <VectorGridCanvas
          color="rgba(248, 94, 52, 0.4)"
          alwaysActive
          className="absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 text-center pt-4">
          <h1 className="font-display text-[clamp(3.8rem,11.8vw,11rem)] leading-[0.85] tracking-[-0.02em]">
            <span className="block">STAY UP TO DATE</span>
            <span className="block">WITH EVERYTHING</span>
          </h1>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8 pt-14 pr-4 md:pr-10">
          <div ref={arrowRef} className="md:pl-16">
            <BrutalistArrow
              direction="down"
              color="#f85e34"
              className="w-20 h-20 md:w-28 md:h-28"
            />
          </div>
          <p className="font-sans text-base leading-[1.35] max-w-sm opacity-95">
            Client drops, brand strategy notes, and raw behind-the-scenes stories from CREATE
            Studios (@notcreating).
          </p>
        </div>
      </section>

      {/* Cream Featured External Press Showcase */}
      <section
        ref={pressRef}
        data-hud-tone="dark"
        className="nav-safe-pl bg-[#eee3d1] text-[#020202] pr-6 py-20 md:pr-14 md:py-24"
      >
        <h2 className="font-display text-[clamp(3.2rem,8.4vw,7.6rem)] leading-[0.85] mb-14">
          CREATE IN THE SPOTLIGHT
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#020202]/20 border-t border-[#020202]/20 pt-10 pr-2 md:pr-8">
          {FEATURED_PRESS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="open"
              className={`group flex flex-col py-8 md:py-0 ${idx === 0 ? 'md:pr-10' : 'md:pl-10'}`}
            >
              <div className="card-clip-hover aspect-[16/10] w-full overflow-hidden bg-[#120404]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.5,1,0.89,1)] group-hover:scale-105"
                />
              </div>
              <div className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.1em] text-[#760000]">
                {item.date} | {item.author}
              </div>
              <h3 className="underline-hover font-editorial text-3xl md:text-4xl leading-[1.02] mt-2 text-[#020202]">
                <span>{item.title}</span>
              </h3>
            </a>
          ))}
        </div>
      </section>

      {/* Pure Black Articles Grid + Sticky Filter Sidebar + Pagination */}
      <section
        data-hud-tone="light"
        className="nav-safe-pl bg-[#020202] text-[#eee3d1] pr-6 py-20 md:pr-14 md:py-28"
      >
        <h2 className="font-display text-[clamp(3.2rem,8.4vw,7.6rem)] leading-[0.85] mb-14 max-w-5xl">
          WHAT’S NEW AT CREATE YOU’RE ASKING?
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-[#eee3d1]/20 pt-10 gap-10 pr-2 md:pr-8">
          {/* Sticky left filter sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-14 self-start lg:border-r lg:border-[#eee3d1]/20 lg:pr-8">
            <ul className="flex flex-wrap lg:flex-col gap-4 lg:gap-3">
              {FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleSelectFilter(cat)}
                      className={`cursor-pointer text-left flex items-center gap-2 transition-colors ${
                        active
                          ? 'text-[#eee3d1] font-sans text-lg font-semibold'
                          : 'text-[#eee3d1]/45 font-editorial text-2xl hover:text-[#eee3d1]'
                      }`}
                    >
                      {active && <BrutalistArrow className="w-3.5 h-3.5 text-[#f85e34]" />}
                      <span>{cat}</span>
                      <sup className="text-[11px] opacity-75 ml-0.5 tabular-nums">
                        {countFor(cat)}
                      </sup>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right 2-column articles grid + pagination */}
          <div className="lg:col-span-9">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-14">
              {visibleArticles.map((art) => (
                <article
                  key={art.slug}
                  data-cursor="view"
                  onClick={() => onNavigate(`/${art.slug}`)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="card-clip-hover aspect-[539/368] w-full overflow-hidden bg-[#140505]">
                    <img
                      src={art.cardImage}
                      alt={art.title}
                      className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.5,1,0.89,1)] group-hover:scale-105"
                    />
                  </div>
                  <h3 className="underline-hover font-display text-2xl md:text-[1.75rem] leading-[0.9] text-[#eee3d1] mt-4">
                    <span>{art.title}</span>
                  </h3>
                  <div className="mt-2 font-sans text-xs font-medium tracking-[0.06em] text-[#eee3d1]/60">
                    {art.date}
                  </div>
                </article>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-16 flex items-center gap-3 border-t border-[#eee3d1]/20 pt-8">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
                  const active = num === safePage;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={`h-10 w-10 cursor-pointer font-display text-lg transition-colors ${
                        active
                          ? 'bg-[#f85e34] text-[#020202]'
                          : 'border border-[#eee3d1]/30 text-[#eee3d1] hover:border-[#f85e34] hover:text-[#f85e34]'
                      }`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <ContactStrip onOpenDrawer={onOpenDrawer} />
      <SiteFooter onNavigate={onNavigate} currentRoute="/press" />
    </div>
  );
}
