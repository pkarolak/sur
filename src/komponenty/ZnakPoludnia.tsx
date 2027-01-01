/**
 * Własny znak pokazu: kompas z igłą na południe. To nie jest logo lokalu.
 * Kreska jest tak gruba jak w ikonach 24 px obok, gdy znak ma 28 px.
 */
export const ZnakPoludnia = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <circle cx="14" cy="14" r="13.25" />
    <path d="M10.5 14 14 5.750 17.5 14" />
    <path d="M10.5 14h7L14 22.250Z" fill="currentColor" />
  </svg>
);
