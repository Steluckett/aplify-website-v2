/**
 * A stand-in logo for "your organisation" wherever a scene shows the
 * client's own site or email (Stephen, 18 Dec 2026: a plain rounded box
 * was not good enough). Two quarter discs and a dot: a mark, not a letter,
 * so it reads as somebody's brand without being anybody's.
 */
export const BrandMark = ({ className = "size-7" }: { className?: string }) => (
  <svg viewBox="0 0 28 28" aria-hidden className={className}>
    <path d="M3 15A12 12 0 0 1 15 3v12z" className="fill-crisp-ink" />
    <path d="M25 13A12 12 0 0 1 13 25V13z" className="fill-crisp-accent" />
    <circle cx="21" cy="7" r="3.5" className="fill-crisp-ink" />
  </svg>
);
