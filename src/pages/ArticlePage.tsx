import { BrutalistArrow } from '../components/BrandSvgs';
import { ContactStrip } from '../components/ContactStrip';
import { SiteFooter } from '../components/SiteFooter';
import {
  PRESS_ARTICLES,
  type ArticleParagraphSegment,
  type ArticleSlug,
  type DrawerIndex,
  type PageRoute,
} from '../data/monumentData';

interface ArticlePageProps {
  slug: ArticleSlug;
  onNavigate: (route: PageRoute) => void;
  onOpenDrawer: (idx: DrawerIndex) => void;
}

function renderSegments(segments: ArticleParagraphSegment[]) {
  return segments.map((seg, i) =>
    seg.href ? (
      <a
        key={i}
        href={seg.href}
        target="_blank"
        rel="noreferrer"
        className="underline decoration-[#3b758b] underline-offset-4 text-[#020202] transition-colors hover:text-[#760000] hover:decoration-[#760000]"
      >
        {seg.text}
      </a>
    ) : (
      <span key={i}>{seg.text}</span>
    ),
  );
}

/**
 * Exact recreation of monument.tv's Single Press Article template (`/<slug>/`):
 * - Cream `#eee3d1` editorial background with `#020202` ink
 * - Top-left `#3b758b` teal square back button + `BACK` label linking to `/press`
 * - Meta (`shortDate — author`), display headline, optional subheading, lead images + captions, body paragraphs
 * - Bottom 3-column `OTHER ARTICLES` section + shared ContactStrip + SiteFooter
 */
export function ArticlePage({ slug, onNavigate, onOpenDrawer }: ArticlePageProps) {
  const article = PRESS_ARTICLES.find((a) => a.slug === slug) ?? PRESS_ARTICLES[0];
  const related = article.relatedSlugs
    .map((s) => PRESS_ARTICLES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div className="w-full bg-[#eee3d1] text-[#020202]">
      {/* Main Article Content */}
      <article
        data-hud-tone="dark"
        className="nav-safe-pl pr-6 pt-24 pb-20 md:pr-16 md:pt-12 md:pb-28"
      >
        {/* Top-left teal Back button */}
        <button
          type="button"
          onClick={() => onNavigate('/press')}
          className="group inline-flex cursor-pointer items-center gap-3 mb-12 md:mb-16 focus:outline-none"
        >
          <span className="flex h-10 w-10 items-center justify-center bg-[#3b758b] text-[#eee3d1] transition-transform duration-200 group-hover:-translate-x-1">
            <BrutalistArrow direction="left" className="w-4 h-4" />
          </span>
          <span className="font-display text-lg tracking-[0.06em] text-[#020202] group-hover:text-[#3b758b] transition-colors">
            BACK
          </span>
        </button>

        {/* Centered Editorial Column */}
        <div className="mx-auto max-w-4xl">
          <div className="font-sans text-sm md:text-base font-medium text-[#020202]/70 mb-4">
            {article.shortDate} — {article.author}
          </div>

          <h1 className="font-display text-[clamp(2.8rem,6.8vw,6.2rem)] leading-[0.86] tracking-[-0.02em] text-[#020202]">
            {article.title}
          </h1>

          {article.leadSubheading && (
            <p className="font-editorial text-2xl md:text-3xl leading-[1.08] text-[#020202]/85 mt-6">
              {article.leadSubheading}
            </p>
          )}

          {/* Lead Image(s) & Captions */}
          <div className="mt-10 space-y-8">
            {article.leadImages.map((img) => (
              <figure key={img.src} className="w-full">
                <div className="w-full overflow-hidden bg-[#120404]">
                  <img src={img.src} alt={img.alt} className="w-full h-auto object-cover" />
                </div>
                {img.caption && (
                  <figcaption className="mt-2.5 font-sans text-xs md:text-sm italic text-[#020202]/65">
                    {renderSegments(img.caption)}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          {/* Verbatim Body Paragraphs */}
          <div className="mt-10 space-y-6 font-sans text-base md:text-lg leading-[1.55] text-[#020202]/90 max-w-3xl">
            {article.paragraphs.map((segs, idx) => (
              <p key={idx}>{renderSegments(segs)}</p>
            ))}
          </div>
        </div>
      </article>

      {/* Other Articles (3-column grid) */}
      <section
        data-hud-tone="dark"
        className="nav-safe-pl border-t border-[#020202]/20 pr-6 py-16 md:pr-16 md:py-24"
      >
        <h2 className="font-display text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.86] text-[#020202] mb-12">
          OTHER ARTICLES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {related.map((rel) => (
            <article
              key={rel.slug}
              data-cursor="view"
              onClick={() => onNavigate(`/${rel.slug}`)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="card-clip-hover aspect-[539/368] w-full overflow-hidden bg-[#120404]">
                <img
                  src={rel.cardImage}
                  alt={rel.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.5,1,0.89,1)] group-hover:scale-105"
                />
              </div>
              <h3 className="underline-hover font-display text-xl md:text-2xl leading-[0.92] text-[#020202] mt-4 group-hover:text-[#760000] transition-colors">
                <span>{rel.title}</span>
              </h3>
              <div className="mt-2 font-sans text-xs font-medium tracking-[0.06em] text-[#020202]/65">
                {rel.date}
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactStrip onOpenDrawer={onOpenDrawer} />
      <SiteFooter onNavigate={onNavigate} currentRoute="/press" />
    </div>
  );
}
