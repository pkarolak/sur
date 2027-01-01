/** Własny znak pokazu: słońce w południe nad horyzontem. To nie jest logo lokalu. */
export const ZnakPoludnia = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 120 64" className={className} aria-hidden="true" fill="currentColor">
    <path d="M36 62a24 24 0 0 1 48 0Z" />
    {[-72, -36, 0, 36, 72].map((kat) => (
      <rect key={kat} x="57.500" y="10" width="5" height="18" rx="2.500" transform={`rotate(${kat} 60 62)`} />
    ))}
  </svg>
);
