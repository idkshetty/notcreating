const UTAH_LAYERS = [
  {
    src: `${import.meta.env.BASE_URL}images/manipal-layer-0.webp`,
    alt: 'Manipal End Point sunset overlooking the Swarna River valley and Western Ghats',
    cls: 'utah-layer-0',
    z: 1,
  },
  {
    src: `${import.meta.env.BASE_URL}images/manipal-layer-1.webp`,
    alt: '',
    cls: 'utah-layer-1',
    z: 2,
  },
  {
    src: `${import.meta.env.BASE_URL}images/manipal-layer-2.webp`,
    alt: '',
    cls: 'utah-layer-2',
    z: 3,
  },
  {
    src: `${import.meta.env.BASE_URL}images/manipal-layer-3.webp`,
    alt: '',
    cls: 'utah-layer-3',
    z: 4,
  },
];

interface UtahParallaxProps {
  className?: string;
  decorative?: boolean;
}

/**
 * Monument.tv's authentic 4-layer stacked Monument Valley canyon parallax WebP cutouts.
 * Each layer uses `h-[120%] -top-[10%]` so deep vertical parallax scrubs (up to 45% -> 0%)
 * never expose top/bottom background gaps.
 */
export function UtahParallax({ className = '', decorative = false }: UtahParallaxProps) {
  return (
    <div
      className={`pointer-events-none select-none overflow-hidden bg-[#2a100c] ${className}`}
      aria-hidden={decorative || undefined}
    >
      {UTAH_LAYERS.map((layer, idx) => (
        <img
          key={layer.src}
          src={layer.src}
          alt={decorative || idx > 0 ? '' : layer.alt}
          aria-hidden={decorative || idx > 0 || undefined}
          className={`${layer.cls} absolute left-0 -top-[10%] h-[120%] w-full object-cover will-change-transform`}
          style={{ zIndex: layer.z }}
        />
      ))}
      {/* Monument.tv subtle rgba(0,0,0,0.16) scrim above canyon layers */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-black/16" />
    </div>
  );
}
