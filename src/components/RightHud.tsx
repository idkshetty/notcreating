import { useEffect, useState } from 'react';
import { MONUMENT_INFO } from '../data/monumentData';

export type HudTone = 'dark' | 'light' | 'piper';

interface RightHudProps {
  tone?: HudTone;
  showTagline?: boolean;
}

function getSaltLakeTime(): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: MONUMENT_INFO.timezone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '12:00 PM';
  }
}

export function RightHud({ tone = 'light', showTagline = true }: RightHudProps) {
  const [timeStr, setTimeStr] = useState(getSaltLakeTime);

  useEffect(() => {
    const id = window.setInterval(() => setTimeStr(getSaltLakeTime()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const inkClass =
    tone === 'dark'
      ? 'text-[#020202]'
      : tone === 'piper'
        ? 'text-[#bd6623]'
        : 'text-[#eee3d1]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed right-3 md:right-4 top-0 bottom-0 z-[56] hidden sm:flex flex-col items-center justify-between py-5 transition-colors duration-300 ${inkClass}`}
    >
      {/* Top-right live Salt Lake City MT clock (larken serif) */}
      <div className="vertical-rl-flip font-editorial text-[14px] md:text-[16px] leading-[1.0] tracking-[-0.02em] opacity-90 whitespace-nowrap">
        <div>{timeStr}</div>
        <div>{MONUMENT_INFO.tzLabel}</div>
      </div>

      {/* Bottom-right tagline */}
      <div
        className={`vertical-rl-flip font-editorial text-[13px] md:text-[15px] leading-[1.04] tracking-[-0.02em] transition-opacity duration-300 whitespace-nowrap mb-24 ${
          showTagline ? 'opacity-85' : 'opacity-0'
        }`}
      >
        <div>{MONUMENT_INFO.tagline[0]}</div>
        <div>{MONUMENT_INFO.tagline[1]}</div>
      </div>
    </div>
  );
}
