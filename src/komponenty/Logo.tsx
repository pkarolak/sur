/** Oficjalne logo lokalu. Żeby je wymienić, wystarczy podmienić ten jeden plik: proporcje bierze z niego. */
export const Logo = ({ alt = "" }: { alt?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src="/logo/logo-poludnie.png" width={330} height={200} alt={alt} fetchPriority="high" />
);
