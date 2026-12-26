import { useEffect } from 'react';
import { useLenis } from '../hooks/useLenis';

export interface VimeoModalData {
  vimeoId: string;
  title: string;
  subtitle?: string;
}

interface VimeoModalProps {
  video: VimeoModalData | null;
  onClose: () => void;
}

export function VimeoModal({ video, onClose }: VimeoModalProps) {
  const { stop, start } = useLenis();

  useEffect(() => {
    if (!video) return;
    stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      start();
    };
  }, [video, onClose, stop, start]);

  if (!video) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      data-cursor="close"
      onClick={onClose}
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center bg-[#020202]/94 p-4 sm:p-8 md:p-12"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        data-cursor=""
        className="relative w-full max-w-6xl bg-[#020202] border border-[#eee3d1]/20 shadow-2xl"
      >
        {/* Minimal top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#eee3d1]/15 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            {video.subtitle && (
              <p className="font-display text-xs tracking-[0.14em] text-[#f85e34] truncate">
                {video.subtitle}
              </p>
            )}
            <h2 className="font-display text-xl sm:text-2xl text-[#eee3d1] truncate leading-none mt-0.5">
              {video.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="shrink-0 cursor-pointer bg-[#eee3d1] px-4 py-2 font-display text-xs sm:text-sm tracking-[0.1em] text-[#020202] transition-colors hover:bg-[#f85e34]"
          >
            CLOSE ×
          </button>
        </div>

        {/* Responsive 16:9 Vimeo Player */}
        <div className="relative aspect-video w-full bg-black">
          <iframe
            src={`https://player.vimeo.com/video/${video.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&color=f85e34`}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
