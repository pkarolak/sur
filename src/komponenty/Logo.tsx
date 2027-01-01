/** Oficjalne logo lokalu. Plik ma 330 × 200 px, więc przy gęstości 3x jest ostry najwyżej do szerokości 110. */
export const Logo = ({ alt = "", className }: { alt?: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/logo/poludnie.webp" width={330} height={200} alt={alt} className={className} fetchPriority="high" />
);
