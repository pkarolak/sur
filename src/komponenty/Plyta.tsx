/** Płyta gramofonowa: rysunek wszystkich ekranów milongi. */
export const Plyta = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none">
    <circle cx="100" cy="100" r="96" fill="var(--kolor-nocna-ozdoba)" />
    <g stroke="var(--kolor-nocna-tlo)" strokeWidth="1.500">
      {[86, 77, 68, 59, 50].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} />
      ))}
    </g>
    <circle cx="100" cy="100" r="36" fill="var(--kolor-ceglana-tlo)" />
    <path d="M82 104a18 18 0 0 1 36 0Z" fill="var(--kolor-ilustracja-miekisz)" />
    <circle cx="100" cy="104" r="4" fill="var(--kolor-nocna-tlo)" />
  </svg>
);
