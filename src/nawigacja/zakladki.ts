export const ZAKLADKI = [
  { id: "restauracja", nazwa: "Restauracja", href: "/restauracja" },
  { id: "sklep", nazwa: "Sklep", href: "/sklep" },
  { id: "poludnie", nazwa: "Południe", href: "/" },
  { id: "gospodarstwo", nazwa: "Gospodarstwo", href: "/gospodarstwo" },
  { id: "milonga", nazwa: "Milonga", href: "/milonga" },
] as const;

export type IdZakladki = (typeof ZAKLADKI)[number]["id"];

/** Zakładka Południe ma adres „/”, więc jej karty trzeba wymienić. */
const KARTY_POLUDNIA = ["/mem-dnia", "/promocja-miesiaca"];

/** Ulubione i klub nie mają własnej zakładki, dlatego zwracają null. */
export const zakladkaAdresu = (sciezka: string): IdZakladki | null =>
  KARTY_POLUDNIA.includes(sciezka)
    ? "poludnie"
    : (ZAKLADKI.find((z) => sciezka === z.href || sciezka.startsWith(`${z.href}/`))?.id ?? null);

export const czyPoczatekZakladki = (sciezka: string) => ZAKLADKI.some((z) => z.href === sciezka);

/** Karta to wpis wewnątrz zakładki: danie, produkt, roślina, przepis, wieczór, karnet, mem. Leży na ekranie, z którego ją otwarto. */
export const czyKarta = (sciezka: string) => zakladkaAdresu(sciezka) !== null && !czyPoczatekZakladki(sciezka);

export const poczatekZakladki = (id: IdZakladki) => ZAKLADKI.find((z) => z.id === id)!.href;
