export const ZAKLADKI = [
  { id: "restauracja", nazwa: "Restauracja", href: "/restauracja" },
  { id: "sklep", nazwa: "Sklep", href: "/sklep" },
  { id: "gospodarstwo", nazwa: "Gospodarstwo", href: "/gospodarstwo" },
  { id: "milonga", nazwa: "Milonga", href: "/milonga" },
] as const;

export type IdZakladki = (typeof ZAKLADKI)[number]["id"];

/** Ulubione i klub nie mają własnej zakładki, dlatego zwracają null. */
export const zakladkaAdresu = (sciezka: string): IdZakladki | null =>
  ZAKLADKI.find((z) => sciezka === z.href || sciezka.startsWith(`${z.href}/`))?.id ?? null;

/** Karta to wpis wewnątrz zakładki: danie, produkt, roślina, przepis, wieczór, karnet. Leży na ekranie, z którego ją otwarto. */
export const czyKarta = (sciezka: string) => zakladkaAdresu(sciezka) !== null && !ZAKLADKI.some((z) => z.href === sciezka);

export const poczatekZakladki = (id: IdZakladki) => ZAKLADKI.find((z) => z.id === id)!.href;
