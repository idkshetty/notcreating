interface SplitTextRevealProps {
  text: string;
  className?: string;
  partClassName?: string;
  by?: 'word' | 'line';
}

/**
 * Wraps words (or a single line) in Monument.tv's `.splitext-clip > .split-part` markup
 * so GSAP can reveal each piece cleanly upward with `yPercent: 100 -> 0`.
 */
export function SplitTextReveal({
  text,
  className = '',
  partClassName = '',
  by = 'word',
}: SplitTextRevealProps) {
  if (by === 'line') {
    return (
      <span className={`splitext-clip ${className}`}>
        <span className={`split-part ${partClassName}`}>{text}</span>
      </span>
    );
  }

  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-flex">
          <span className="splitext-clip">
            <span className={`split-part ${partClassName}`}>{word}</span>
          </span>
          {idx < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </span>
  );
}
