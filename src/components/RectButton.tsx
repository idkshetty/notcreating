import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import gsap from 'gsap';
import { BrutalistArrow } from './BrandSvgs';

interface RectButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode;
  variant?: 'flamingo' | 'vermilion' | 'cream' | 'black' | 'teal' | 'crimson';
  arrowClassName?: string;
}

const VARIANT_CLASSES: Record<NonNullable<RectButtonProps['variant']>, string> = {
  flamingo: 'bg-[#f85e34] text-[#020202]',
  vermilion: 'bg-[#f85e34] text-[#020202]',
  cream: 'bg-[#eee3d1] text-[#020202]',
  black: 'bg-[#020202] text-[#eee3d1]',
  teal: 'bg-[#3b758b] text-[#eee3d1]',
  crimson: 'bg-[#760000] text-[#eee3d1]',
};

const REST_CLIP =
  'polygon(0% 0%, 25.5% 0%, 64.9% 0%, 100% 0%, 100% 31.9%, 100% 100%, 31.3% 100%, 0% 100%, 0% 66.7%)';
const HOVER_CLIP =
  'polygon(0% 0%, 25.5% 3.2%, 64.9% 6%, 100% 0%, 99% 32%, 100% 100%, 31.3% 96.4%, 0% 100%, 1% 66.7%)';

/**
 * Exact GSAP recreation of monument.tv's `.rect-bt` (`class xt`):
 * - Morphs clip-path polygon into pinched brutalist slab (`0.3s quad.out`)
 * - Right arrow exits RIGHT, left arrow enters FROM LEFT, label glides across
 *   to swap sides cleanly, reversing mid-flight on mouseleave.
 */
export function RectButton({
  children,
  variant = 'flamingo',
  className = '',
  arrowClassName = 'w-4 h-4',
  type = 'button',
  onMouseEnter,
  onMouseLeave,
  ...props
}: RectButtonProps) {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const leftArrowRef = useRef<HTMLSpanElement | null>(null);
  const rightArrowRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const left = leftArrowRef.current;
    const right = rightArrowRef.current;
    const label = labelRef.current;
    if (!btn || !left || !right || !label) return;

    gsap.set(btn, { clipPath: REST_CLIP });
    gsap.set(left, { xPercent: -160, opacity: 0 });
    gsap.set(right, { xPercent: 0, opacity: 1 });
    gsap.set(label, { x: 0 });

    const tl = gsap.timeline({ paused: true });
    tl.to(btn, { clipPath: HOVER_CLIP, duration: 0.3, ease: 'quad.out' }, 0);
    tl.to(right, { xPercent: 160, opacity: 0, duration: 0.25, ease: 'quad.inOut' }, 0);
    tl.to(left, { xPercent: 0, opacity: 1, duration: 0.3, ease: 'quad.inOut' }, 0);
    tl.to(label, { x: 26, duration: 0.3, ease: 'quad.inOut' }, 0);

    tlRef.current = tl;
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <button
      ref={btnRef}
      type={type}
      onMouseEnter={(e) => {
        tlRef.current?.play();
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        tlRef.current?.reverse();
        onMouseLeave?.(e);
      }}
      className={`relative inline-flex cursor-pointer items-center overflow-hidden px-6 py-3.5 font-display text-sm tracking-[0.06em] uppercase select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#eee3d1] ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      <span
        ref={leftArrowRef}
        aria-hidden="true"
        className="absolute left-6 inline-flex items-center"
      >
        <BrutalistArrow className={arrowClassName} />
      </span>

      <span ref={labelRef} className="relative inline-block pr-7">
        {children}
      </span>

      <span
        ref={rightArrowRef}
        aria-hidden="true"
        className="absolute right-6 inline-flex items-center"
      >
        <BrutalistArrow className={arrowClassName} />
      </span>
    </button>
  );
}
