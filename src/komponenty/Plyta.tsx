/** Płyta gramofonowa: rysunek wszystkich ekranów milongi. */
export const Plyta = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} data-obrot="" aria-hidden="true" fill="none">
    <circle cx="100" cy="100" r="96" fill="var(--kolor-nocna-ozdoba)" />
    <g stroke="var(--kolor-nocna-tlo)" strokeWidth="1.500">
      {[86, 77, 68, 59, 50].map((r) => (
        <circle key={r} cx="100" cy="100" r={r} />
      ))}
    </g>
    <path d="M100 100L62 12A96 96 0 0 1 138 12ZM100 100L138 188A96 96 0 0 1 62 188Z" fill="var(--kolor-nocna-tekst)" opacity="0.07" />
    <circle cx="100" cy="100" r="36" fill="var(--kolor-ceglana-tlo)" />
    <path d="M82 104a18 18 0 0 1 36 0Z" fill="var(--kolor-ilustracja-miekisz)" />
    <circle cx="100" cy="104" r="4" fill="var(--kolor-nocna-tlo)" />
  </svg>
);
