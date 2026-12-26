import type { SVGProps } from 'react';

/**
 * Authentic geometric stacked monogram for CREATE Studios (`@notcreating`):
 * Bold blocky `CR` (top-left) and `AT` (bottom-left) united by a tall shared vertical `E`
 * spanning both rows on the right inside a framed square, resting over a clean lowercase
 * `studios` bar with underline (`viewBox="0 0 220 205"`).
 */
export function NotCreatingWordmark({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 205"
      fill="none"
      className={className}
      aria-label="CREATE Studios"
    >
      {/* Top Row: C */}
      <path d="M8 8h64v22H32v22h40v22H8V8z" fill={color} />
      {/* Top Row: R */}
      <path d="M80 8h60v36h-16l18 30h-24l-14-26v26H80V8zm24 17v9h14v-9h-14z" fill={color} />

      {/* Bottom Row: A */}
      <path d="M8 148 28 84h24l20 64H49l-4-13H35l-4 13H8zm29-39-2 12h10l-2-12h-6z" fill={color} />
      {/* Bottom Row: T */}
      <path d="M76 84h66v20h-21v44H97v-44H76V84z" fill={color} />

      {/* Shared Tall Right-Side E Spanning Both Rows */}
      <path d="M150 8h62v24h-38v28h32v24h-32v40h38v24h-62V8z" fill={color} />

      {/* Crisp divider rule */}
      <rect x="8" y="156" width="204" height="4" fill={color} />

      {/* Lowercase `studios` geometric bar */}
      <text
        x="110"
        y="186"
        textAnchor="middle"
        fill={color}
        fontFamily="'neue-haas-grotesk-text', 'Plus Jakarta Sans', sans-serif"
        fontWeight="700"
        fontSize="30"
        letterSpacing="0.2em"
      >
        studios
      </text>
      <rect x="28" y="196" width="164" height="4" fill={color} />
    </svg>
  );
}

/**
 * Chiseled copyright emblem (`viewBox="0 0 162 196"`).
 */
export function CopyrightEmblem({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="162"
      height="196"
      fill="none"
      viewBox="0 0 162 196"
      className={className}
      aria-hidden="true"
    >
      <g fill={color}>
        <path d="M159.004 60.357 145.6 25.454 117.822 5.217 80.733 0l-32.24 3.74-28.21 16.528L7.68 41.613.77 75.24 0 105.71l4.555 37.812 17.036 33.364 28.132 15.851L91.075 196l34.287-8.249 21.361-19.113 12.358-34.227 2.77-37.119-2.832-36.98zm-20.283 60.235-9.219 31.764-21.176 17.974-27.608 4.279-31.826-6.079-19.437-20.837-7.894-38.074 3.662-49.462 18.222-29.316 37.273-8.88 34.888 7.433 16.928 19.868 6.679 30.517-.508 40.813z" />
        <path d="M92.664 88.5h31.963V67L114.44 42.885l-18.96-8.018-32.272 1.078L44.68 48.518l-9.172 26.746-.492 40.275 6.417 26.516 12.235 14.189 26.593 6.202 28.008-5.664 13.789-16.959 3.048-32.241H92.91l-.046 14.59-4.14 9.572-12.004 1.369-7.448-13.65-.94-33.872 2.94-18.406 6.74-6.079 11.774 2.2 3.124 13.267z" />
      </g>
    </svg>
  );
}

/**
 * Chiseled brutalist arrow (`viewBox="0 0 187 181"`).
 */
export function BrutalistArrow({
  className = '',
  direction = 'right',
  color = 'currentColor',
}: {
  className?: string;
  direction?: 'right' | 'down' | 'left';
  color?: string;
}) {
  const rotation =
    direction === 'down' ? 'rotate(90deg)' : direction === 'left' ? 'rotate(180deg)' : undefined;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="187"
      height="181"
      fill="none"
      viewBox="0 0 187 181"
      className={className}
      style={rotation ? { transform: rotation } : undefined}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="m145.541 71.171-21.881-6.788-22.451-5.47-21.923-7.15-21.749-8.621 9.824-21.047L75.53 0l43.532 29.8 21.749 14.584 22.229 13.855 21.957 13.377L187 91.46l-2.254 19.645-21.074 14.64-23.439 11.863-43.964 28.522L75.64 181l-7.43-20.505-8.87-20.006 20.551-7.545 22.194-6.247 21.457-8.573 22.277-5.949.425-3.651-23.516 2.651-23.12.445-23.119-.452-25.672 1.437-25.7-.416L0 112.286l.598-40.892 24.713.305 25.603-.729 48.653 2.228 23.161-.624 23.321 1.416-.508-2.812z"
      />
    </svg>
  );
}

/**
 * Chiseled editorial eye icon (`viewBox="0 0 331 188"`).
 */
export function EditorialEyeIcon({
  className = '',
  color = '#3b758b',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="331"
      height="188"
      fill="none"
      viewBox="0 0 331 188"
      className={className}
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="31">
        <path d="m257.499 48.202 50.17 47.063-45.227 40.955-57.761 30.722-56.368 5.135-64.694-23.897-45.28-37.468-16.024-15.935 32.628-30.575 69.392-41.696 63.379-6.646z" />
        <path d="m151.155 79.51 6.256 13.725 2.072 4.547 4.337 2.48 12.456 7.123 5.08 2.906-.302.476-16.465 6.586-11.313-3.489-8.79-11.518.48-16.608 6.112-6.397z" />
      </g>
    </svg>
  );
}

/**
 * Toothpick bar 1 (`viewBox="0 0 38 9"`).
 */
export function HamburgerToothpick1({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 38 9"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M5.78.246H0l.369 4.181L0 8.608h8.485l7.994-.246h8.362l4.55-.614h7.994L38 4.18 37.385.738h-7.993l-4.55-.492-4.92.246H16.48L10.084 0z"
      />
    </svg>
  );
}

/**
 * Toothpick bar 2 (`viewBox="0 0 38 9"`).
 */
export function HamburgerToothpick2({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 38 9"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        fill={color}
        d="M5.78.23H0l.369 4.182L0 8.592h8.485l7.994-.245h8.362l4.55-.615h7.994L38 4.166l-.615-3.444h-7.993l-4.55-.492-4.92.246H16.48L10.085-.016z"
      />
    </svg>
  );
}

/**
 * Play triangle icon.
 */
export function PlayIcon({ className = 'w-5 h-5' }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="m20.555 11.168-15-10A1 1 0 0 0 4 2v20a1 1 0 0 0 1.555.832l15-10a1 1 0 0 0 0-1.664"
      />
    </svg>
  );
}

/**
 * Pause icon.
 */
export function PauseIcon({ className = 'w-5 h-5' }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <g fill="currentColor" fillRule="evenodd" clipRule="evenodd">
        <path d="M3 3h7v18H3zM14 3h7v18h-7z" />
      </g>
    </svg>
  );
}

/**
 * Global zero-size SVG declaring hand-cut paper `<clipPath>` masks.
 */
export function GlobalSvgMasks() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <defs>
        <clipPath id="nav-toggle-mask" clipPathUnits="objectBoundingBox">
          <path d="M0.00406 0.8214L0.00205 1L0.35144 1L0.7016 0.9979L0.9836 1L0.9836 0.8819L1 0.6631L0.9918 0.4213L1 0.1806L0.9836 0L0.4938 0.00096L0.00406 0L0.00406 0.2271L0 0.4711L0.00406 0.8214Z" />
        </clipPath>
        <clipPath id="nav-toggle-mask-m" clipPathUnits="objectBoundingBox">
          <path d="M0.821 0.996L1 0.996L1 0.648L0.997 0.301L1 0.016L0.882 0.016L0.663 0L0.421 0.008L0.181 0L0 0.016L0.001 0.517L0 0.996L0.227 0.996L0.471 1L0.821 0.996Z" />
        </clipPath>
        <clipPath id="left-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.002973 0.81379L0.002973 0.99806L0.023052 0.99806L0.982799 0.99807L0.998846 1L0.998846 0.882307L1 0.663857L0.997823 0.422068L1 0.182215L0.99655 0.00192L0.755304 0.005518L0.513923 0.00144L0.272541 0.005038L0.03116 0.00096L0.003089 0L0.003089 0.226741L0 0.470999L0.002973 0.81379Z" />
        </clipPath>
        <clipPath id="right-clip" clipPathUnits="objectBoundingBox">
          <path d="M0.010968 0.813063L0.008016 1L0.036399 1L0.982913 0.998064L0.998034 1L0.998034 0.882109L1 0.663077L0.997835 0.421584L1 0.181038L0.996801 0.00048L0.757324 0.004085L0.517697 -1.70468e-05L0.278069 0.003605L0.039664 0.00048L-5.78507e-05 0.003605L0.003063 0.225301L0.008016 0.469887L0.010968 0.813063Z" />
        </clipPath>
      </defs>
    </svg>
  );
}
