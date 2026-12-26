import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NotCreatingWordmark } from './BrandSvgs';
import { VectorGridCanvas } from './VectorGridCanvas';
import { MONUMENT_INFO, MONUMENT_NAV, type PageRoute } from '../data/monumentData';

gsap.registerPlugin(ScrollTrigger);

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
  currentRoute?: PageRoute;
  className?: string;
  disableSelfScroll?: boolean;
}

/**
 * Exact 1:1 recreation of monument.tv's Footer:
 * - Pure black `#020202` canvas with live interactive `VectorGridCanvas` (`rgba(238,227,209,0.3)`)
 * - Colossal stacked `MONU / MENT` wordmark on left
 * - Address, Explore (sibling-dimming hover), Follow us, Giant underlined `INFO@MONUMENT.TV`
 * - Bottom-left `Copyright © Monument 2026` + clickable `Privacy` link to `/privacy-policy`
 */
export function SiteFooter({
  onNavigate,
  currentRoute,
  className = '',
  disableSelfScroll = false,
}: SiteFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);
  const mailRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (disableSelfScroll) return;
    const footer = footerRef.current;
    const inner = innerRef.current;
    if (!footer || !inner) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        const poly = { y1: 100, y2: 100, y3: 100, y4: 100 };
        const apply = () => {
          inner.style.clipPath = `polygon(0% ${poly.y1}%, 33% ${poly.y2}%, 66% ${poly.y3}%, 100% ${poly.y4}%, 100% 100%, 0% 100%)`;
        };
        apply();

        const tl = gsap.timeline({
          onUpdate: apply,
          scrollTrigger: {
            trigger: footer,
            start: 'top 95%',
            end: 'top 10%',
            scrub: 0.6,
          },
        });
        tl.to(poly, { y1: 0, duration: 0.85, ease: 'quad.inOut' }, 0);
        tl.to(poly, { y2: 0, duration: 0.9, ease: 'quart.inOut' }, 0.06);
        tl.to(poly, { y3: 0, duration: 0.82, ease: 'quad.inOut' }, 0.12);
        tl.to(poly, { y4: 0, duration: 0.78, ease: 'quart.inOut' }, 0.18);
        if (logoRef.current)
          tl.fromTo(logoRef.current, { y: 90 }, { y: 0, duration: 0.9, ease: 'quad.out' }, 0.12);
        if (navRef.current)
          tl.fromTo(navRef.current, { y: 120 }, { y: 0, duration: 0.9, ease: 'quad.out' }, 0.16);
        if (mailRef.current)
          tl.fromTo(mailRef.current, { y: 70 }, { y: 0, duration: 0.85, ease: 'quad.out' }, 0.2);
        if (copyRef.current)
          tl.fromTo(
            copyRef.current,
            { y: 36, opacity: 0.3 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'quad.out' },
            0.24,
          );
      });
    }, footer);

    return () => ctx.revert();
  }, [disableSelfScroll]);

  return (
    <footer
      ref={footerRef}
      data-hud-tone="light"
      className={`relative min-h-screen w-full overflow-hidden bg-[#020202] text-[#eee3d1] ${className}`}
    >
      <div
        ref={innerRef}
        className="nav-safe-pl relative flex min-h-screen w-full flex-col justify-between pr-6 py-10 md:pr-14 md:py-14 pt-20 lg:pt-14"
      >
        <VectorGridCanvas
          color="rgba(238, 227, 209, 0.3)"
          xGap={44}
          breaks={3}
          lineWidth={1}
          className="absolute inset-0 h-full w-full"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start flex-1 pt-2 md:pt-4">
          {/* Left ~54%: colossal stacked cream MONU / MENT */}
          <div ref={logoRef} data-footer-logo className="lg:col-span-6 flex items-start">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              data-cursor="open"
              className="w-full max-w-[340px] cursor-pointer text-left transition-opacity duration-300 hover:opacity-90 focus:outline-none"
              aria-label="CREATE Studios Home"
            >
              <NotCreatingWordmark color="#eee3d1" className="w-full h-auto" />
            </button>
          </div>

          {/* Right ~46%: Address, Explore, Follow us, Say hello */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full lg:pl-10 pr-2 md:pr-10">
            <div ref={navRef} data-footer-nav>
              <div>
                <p className="font-sans text-xs md:text-sm text-[#eee3d1]/45 tracking-[0.04em] mb-2">
                  Address
                </p>
                <p className="font-display text-2xl md:text-[2.2rem] leading-[0.9] text-[#eee3d1] max-w-md">
                  {MONUMENT_INFO.address}
                </p>
              </div>

              <div className="mt-12 md:mt-16 grid grid-cols-2 gap-8 max-w-md">
                <div>
                  <p className="font-sans text-xs md:text-sm text-[#eee3d1]/45 tracking-[0.04em] mb-3">
                    Explore
                  </p>
                  <ul className="footer-nav-dim flex flex-col gap-1.5">
                    {MONUMENT_NAV.map((item) => {
                      const active = currentRoute === item.route;
                      return (
                        <li key={item.route}>
                          <button
                            type="button"
                            onClick={() => onNavigate(item.route)}
                            className={`cursor-pointer font-display text-2xl md:text-[1.9rem] leading-[1.0] text-[#eee3d1] hover:text-[#f85e34] ${
                              active ? 'border-b border-[#eee3d1]' : ''
                            }`}
                          >
                            {item.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <p className="font-sans text-xs md:text-sm text-[#eee3d1]/45 tracking-[0.04em] mb-3">
                    Follow us
                  </p>
                  <ul className="footer-nav-dim flex flex-col gap-1.5">
                    {MONUMENT_INFO.socials.map((soc) => (
                      <li key={soc.label}>
                        <a
                          href={soc.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-display text-2xl md:text-[1.9rem] leading-[1.0] text-[#eee3d1] hover:text-[#f85e34]"
                        >
                          {soc.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div ref={mailRef} data-footer-mail className="mt-16 lg:mt-auto pt-10">
              <p className="font-sans text-xs md:text-sm text-[#eee3d1]/45 tracking-[0.04em] mb-2">
                Say hello
              </p>
              <a
                href={`mailto:${MONUMENT_INFO.email.toLowerCase()}`}
                className="inline-block max-w-full font-display text-[clamp(2rem,4vw,3.6rem)] leading-[0.88] text-[#eee3d1] border-b-[2px] border-[#eee3d1] pb-2 transition-colors hover:text-[#f85e34] hover:border-[#f85e34] whitespace-nowrap"
              >
                {MONUMENT_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div
          ref={copyRef}
          data-footer-copy
          className="relative z-10 mt-10 flex flex-wrap items-center gap-8 md:gap-14 text-xs font-medium text-[#eee3d1]/75"
        >
          <span>Copyright © CREATE Studios 2026</span>
          <button
            type="button"
            onClick={() => onNavigate('/privacy-policy')}
            className="cursor-pointer transition-colors hover:text-[#f85e34] focus:outline-none"
          >
            Privacy
          </button>
        </div>
      </div>
    </footer>
  );
}
