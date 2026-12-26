import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { BrutalistArrow } from './BrandSvgs';
import { VectorGridCanvas } from './VectorGridCanvas';
import { MONUMENT_INFO, MONUMENT_MEDIA, MONUMENT_NAV, type PageRoute } from '../data/monumentData';

interface NavDrawerProps {
  open: boolean;
  currentRoute: PageRoute;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

/**
 * Exact recreation of monument.tv's split Navigation Drawer:
 * - Black backdrop fades in
 * - Left fiery vermilion panel (`#left-clip` + live VectorGridCanvas) & Right editorial photo panel
 *   (`#right-clip` with real set photo IMG_0216) wipe left-to-right via a 4-vertex jagged polygon
 * - On `<1025px` mobile/tablet, displays full-screen left panel with top clearance for mobile bar
 */
export function NavDrawer({ open, currentRoute, onClose, onNavigate }: NavDrawerProps) {
  const [mounted, setMounted] = useState(open);

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const leftPanelRef = useRef<HTMLElement | null>(null);
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const navLinksRef = useRef<(HTMLButtonElement | null)[]>([]);
  const socialLinksRef = useRef<(HTMLElement | null)[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setMounted(true);
      document.body.style.overflow = 'hidden';
    } else {
      if (backdropRef.current?.contains(document.activeElement)) {
        (document.activeElement as HTMLElement | null)?.blur?.();
      }
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!mounted) return;
    const backdrop = backdropRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    const photo = photoRef.current;
    if (!backdrop || !leftPanel) return;

    const makeJagged = (x1: number, x2: number, x3: number, x4: number) =>
      `polygon(0% 0%, ${x1}% 0%, ${x2}% 33%, ${x3}% 66%, ${x4}% 100%, 0% 100%)`;

    const lState = { x1: 0, x2: 0, x3: 0, x4: 0 };
    const rState = { x1: 0, x2: 0, x3: 0, x4: 0 };

    const tl = gsap.timeline({
      paused: true,
      onUpdate: () => {
        leftPanel.style.clipPath = makeJagged(lState.x1, lState.x2, lState.x3, lState.x4);
        if (rightPanel) {
          rightPanel.style.clipPath = makeJagged(rState.x1, rState.x2, rState.x3, rState.x4);
        }
      },
      onComplete: () => {
        leftPanel.style.clipPath = '';
        if (rightPanel) rightPanel.style.clipPath = '';
      },
      onReverseComplete: () => {
        setMounted(false);
      },
    });

    tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'quad.inOut' }, 0);

    tl.to(lState, { x1: 105, duration: 0.6, ease: 'quart.inOut' }, 0.04);
    tl.to(lState, { x2: 105, duration: 0.54, ease: 'quart.inOut' }, 0.1);
    tl.to(lState, { x3: 105, duration: 0.48, ease: 'quad.inOut' }, 0.15);
    tl.to(lState, { x4: 105, duration: 0.42, ease: 'quad.inOut' }, 0.2);

    if (rightPanel) {
      tl.to(rState, { x1: 105, duration: 0.6, ease: 'quart.inOut' }, 0.12);
      tl.to(rState, { x2: 105, duration: 0.54, ease: 'quart.inOut' }, 0.18);
      tl.to(rState, { x3: 105, duration: 0.48, ease: 'quad.inOut' }, 0.23);
      tl.to(rState, { x4: 105, duration: 0.42, ease: 'quad.inOut' }, 0.28);
    }

    if (photo) {
      tl.fromTo(photo, { scale: 1.1 }, { scale: 1, duration: 0.9, ease: 'quad.inOut' }, 0.18);
    }

    const validNav = navLinksRef.current.filter(Boolean);
    tl.fromTo(
      validNav,
      { yPercent: -105 },
      { yPercent: 0, duration: 0.55, stagger: 0.065, ease: 'quart.out' },
      0.42,
    );

    const validSocial = socialLinksRef.current.filter(Boolean);
    tl.fromTo(
      validSocial,
      { yPercent: 105 },
      { yPercent: 0, duration: 0.5, stagger: -0.065, ease: 'quart.out' },
      0.55,
    );

    tlRef.current = tl;
    if (open) {
      tl.timeScale(1.6).play();
    }

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl || !mounted) return;
    if (open) {
      tl.timeScale(1.6).play();
    } else {
      tl.timeScale(1.5).reverse();
    }
  }, [open, mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={backdropRef}
      aria-hidden={!open}
      className="fixed inset-0 z-[65] bg-[#020202] pt-[74px] px-[12px] pb-[12px] lg:pt-[15px] lg:pr-[15px] lg:pb-[15px] lg:pl-[96px]"
    >
      {/* Framed 50/50 split with crisp 15px black gutter matching monument.tv */}
      <div className="grid h-full w-full grid-cols-1 lg:grid-cols-2 gap-[15px]">
        {/* Left fiery flamingo panel with hand-cut #left-clip & interactive VectorGridCanvas */}
        <nav
          ref={leftPanelRef}
          aria-label="Full screen navigation"
          className="nav-drawer-left-clip relative flex flex-col justify-between overflow-hidden px-7 py-8 lg:px-14 lg:py-12"
          style={{ backgroundColor: 'var(--flamingo)' }}
        >
          <VectorGridCanvas
            color="rgba(206, 31, 26, 0.70)"
            alwaysActive
            className="absolute inset-0 h-full w-full"
          />

          <ul className="relative z-10 flex flex-col gap-3 lg:gap-4 mt-2">
            {MONUMENT_NAV.map((item, idx) => {
              const isActive = currentRoute === item.route;
              return (
                <li key={item.route} className="overflow-clip">
                  <button
                    ref={(el) => {
                      navLinksRef.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => {
                      onNavigate(item.route);
                      onClose();
                    }}
                    className={`group/navlink relative flex items-center text-left cursor-pointer font-display text-[clamp(3.6rem,8vw,6.8rem)] leading-[0.88] tracking-[-0.02em] focus:outline-none ${
                      isActive ? 'text-[#020202]' : 'text-[#eee3d1] hover:text-[#020202]'
                    }`}
                    style={{ transition: 'color 0.3s cubic-bezier(0.45, 0, 0.55, 1)' }}
                  >
                    <span
                      aria-hidden="true"
                      className={`inline-flex overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.5,1,0.89,1)] ${
                        isActive
                          ? 'w-[0.78em] mr-[0.18em] opacity-100'
                          : 'w-0 mr-0 opacity-0 group-hover/navlink:w-[0.78em] group-hover/navlink:mr-[0.18em] group-hover/navlink:opacity-100'
                      }`}
                    >
                      <BrutalistArrow color="#020202" className="w-[0.72em] h-[0.68em] shrink-0" />
                    </span>
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Bottom-left stacked social links */}
          <div className="relative z-10 flex flex-col gap-1 pt-8">
            {MONUMENT_INFO.socials.map((soc, i) => (
              <div key={soc.label} className="overflow-clip">
                <a
                  ref={(el) => {
                    socialLinksRef.current[i] = el;
                  }}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="underline-hover inline-block font-display text-xl lg:text-2xl tracking-[0.01em] text-[#eee3d1] transition-colors hover:text-[#020202]"
                >
                  <span>{soc.label}</span>
                </a>
              </div>
            ))}
          </div>
        </nav>

        {/* Right full-bleed real Monument set photo panel (#right-clip, desktop only) */}
        <div
          ref={rightPanelRef}
          className="nav-drawer-right-clip relative hidden lg:block overflow-hidden bg-[#120404]"
        >
          <img
            ref={photoRef}
            src={MONUMENT_MEDIA.navDrawerPhoto}
            alt="CREATE Studios crew on set"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
