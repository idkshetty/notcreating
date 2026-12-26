import { BrutalistArrow } from '../components/BrandSvgs';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import { PRIVACY_POLICY, type DrawerIndex, type PageRoute } from '../data/monumentData';

interface PrivacyPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
}

export function PrivacyPage({ onNavigate, onOpenDrawer }: PrivacyPageProps) {
  return (
    <div className="w-full bg-[#eee3d1] text-[#020202]">
      <section
        data-hud-tone="dark"
        className="nav-safe-pl min-h-[85vh] pr-6 pt-24 pb-24 md:pr-16 md:pt-14 md:pb-32"
      >
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="group inline-flex cursor-pointer items-center gap-3 mb-12 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center bg-[#3b758b] text-[#eee3d1] transition-transform duration-200 group-hover:-translate-x-1">
            <BrutalistArrow direction="left" className="w-4 h-4" />
          </span>
          <span className="font-display text-lg tracking-[0.06em] text-[#020202] group-hover:text-[#3b758b] transition-colors">
            HOME
          </span>
        </button>

        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.86] text-[#020202]">
            {PRIVACY_POLICY.title}
          </h1>
          <p className="font-sans text-sm font-semibold text-[#760000] mt-4">
            {PRIVACY_POLICY.lastUpdated}
          </p>

          <div className="mt-10 space-y-6 font-sans text-base md:text-lg leading-[1.58] text-[#020202]/88">
            {PRIVACY_POLICY.paragraphs.map((p, idx) => {
              if (p.includes('hello@notcreating.com')) {
                const [before, after] = p.split('hello@notcreating.com');
                return (
                  <p key={idx}>
                    {before}
                    <a
                      href="mailto:hello@notcreating.com"
                      className="underline decoration-[#3b758b] underline-offset-4 text-[#020202] hover:text-[#760000]"
                    >
                      hello@notcreating.com
                    </a>
                    {after}
                  </p>
                );
              }
              return <p key={idx}>{p}</p>;
            })}
          </div>
        </div>
      </section>

      <ContactStrip onOpenDrawer={onOpenDrawer} />
      <SiteFooter onNavigate={onNavigate} currentRoute="/privacy-policy" />
    </div>
  );
}
