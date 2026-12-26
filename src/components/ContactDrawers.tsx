import { type FormEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { RectButton } from './RectButton';
import { useLenis } from '../hooks/useLenis';
import { DRAWER_CONFIGS, type DrawerIndex } from '../data/monumentData';

interface ContactDrawersProps {
  activeDrawer: DrawerIndex | null;
  onClose: () => void;
}

/**
 * Exact 1:1 recreation of monument.tv's 5 color-coded slide-in `.contact-forms` drawers:
 * - Index 0: Contact (`#760000`, `#f85e34`)
 * - Index 1: Pitch Us (`#3b758b`, `#020202`)
 * - Index 2: Casting General (`#f8a351`, `#020202`)
 * - Index 3: Botched Homes (`#f85e34`, `#020202`)
 * - Index 4: Kind and Seek (`#f85e34`, `#020202`)
 */
export function ContactDrawers({ activeDrawer, onClose }: ContactDrawersProps) {
  const [mountedIdx, setMountedIdx] = useState<DrawerIndex | null>(activeDrawer);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const { stop, start } = useLenis();

  useEffect(() => {
    if (activeDrawer !== null) {
      setMountedIdx(activeDrawer);
      setSubmitted(false);
      stop();
    } else {
      if (panelRef.current?.contains(document.activeElement)) {
        (document.activeElement as HTMLElement | null)?.blur?.();
      }
      start();
    }
  }, [activeDrawer, stop, start]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeDrawer !== null) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeDrawer, onClose]);

  useEffect(() => {
    if (mountedIdx === null) return;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    const tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        setMountedIdx(null);
      },
    });
    tl.fromTo(backdrop, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'quad.inOut' }, 0);
    tl.fromTo(panel, { xPercent: 102 }, { xPercent: 0, duration: 0.72, ease: 'quart.inOut' }, 0.04);

    tlRef.current = tl;
    if (activeDrawer !== null) tl.play();

    return () => {
      tl.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mountedIdx]);

  useEffect(() => {
    const tl = tlRef.current;
    if (!tl || mountedIdx === null) return;
    if (activeDrawer !== null) tl.play();
    else tl.timeScale(1.25).reverse();
  }, [activeDrawer, mountedIdx]);

  if (mountedIdx === null) return null;

  const cfg = DRAWER_CONFIGS[mountedIdx];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[99] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={cfg.title}
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        className="absolute inset-0 bg-[#020202]/80"
      />

      <div
        ref={panelRef}
        style={{ backgroundColor: cfg.bg, color: cfg.fg }}
        className="contact-drawer-edge relative z-10 h-full w-full max-w-[680px] overflow-y-auto px-8 py-10 sm:px-14 sm:py-12"
      >
        {/* Top-right circular #eee3d1 close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close form drawer"
          className="absolute right-6 top-6 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#eee3d1] text-[#020202] transition-transform duration-200 hover:scale-110"
        >
          <span className="font-sans text-lg font-bold leading-none">×</span>
        </button>

        <div className="pr-10">
          <h2 className="font-display text-[clamp(2.8rem,5.8vw,4.5rem)] leading-[0.9] tracking-[-0.015em]">
            {cfg.title}
          </h2>
          {cfg.subtitle && (
            <p className="font-sans text-base leading-[1.45] mt-4 max-w-lg opacity-90">
              {cfg.subtitle}
            </p>
          )}
        </div>

        {submitted ? (
          <div className="mt-10 bg-[#020202] p-8 text-[#eee3d1]">
            <div className="font-display text-4xl leading-[0.92]">THANK YOU, {name.toUpperCase()}.</div>
            <p className="font-editorial text-2xl mt-3 text-[#eee3d1]/90">
              Your submission has been received. Our team will reach out at {email}.
            </p>
            <div className="mt-7">
              <RectButton variant="cream" onClick={onClose}>
                CLOSE
              </RectButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            <div>
              <label
                htmlFor="notcreating-form-name"
                className="block font-display text-sm tracking-[0.06em] mb-2"
              >
                {cfg.nameLabel}
              </label>
              <input
                id="notcreating-form-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full bg-[#eee3d1] px-4 py-3.5 font-sans text-sm text-[#020202] placeholder:text-[#020202]/45 border border-transparent transition-colors focus:border-[#020202] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="notcreating-form-email"
                className="block font-display text-sm tracking-[0.06em] mb-2"
              >
                {cfg.emailLabel}
              </label>
              <input
                id="notcreating-form-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full bg-[#eee3d1] px-4 py-3.5 font-sans text-sm text-[#020202] placeholder:text-[#020202]/45 border border-transparent transition-colors focus:border-[#020202] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="notcreating-form-msg"
                className="block font-display text-sm tracking-[0.06em] mb-2"
              >
                {cfg.messageLabel}
              </label>
              <textarea
                id="notcreating-form-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type here"
                className="w-full h-28 bg-[#eee3d1] px-4 py-3.5 font-sans text-sm text-[#020202] placeholder:text-[#020202]/45 border border-transparent transition-colors focus:border-[#020202] focus:outline-none resize-none"
              />
            </div>

            <div className="pt-2">
              <RectButton type="submit" variant="black" className="px-8 py-4">
                SEND
              </RectButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
