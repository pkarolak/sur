"use client";

import { useSearchParams } from "next/navigation";

/** Prowadzący pokaz zmienia porę dnia dopiskiem ?stan= w adresie. Nieznany dopisek daje zwykły dzień. */
export function useStanEkranu<T extends string>(dozwolone: readonly T[], domyslny: T): T {
  const stan = useSearchParams().get("stan");
  return dozwolone.find((s) => s === stan) ?? domyslny;
}

/** Pory dnia, które zmieniają i stronę Południe, i Restaurację. */
export const PORY = ["dzien", "wieczor", "rano", "zamkniete"] as const;
export type Pora = (typeof PORY)[number];

export const LISTA_POR = [
  { id: "dzien", nazwa: "W ciągu dnia" },
  { id: "wieczor", nazwa: "Wieczór, jest menu na jutro" },
  { id: "rano", nazwa: "Rano, przed menu" },
  { id: "zamkniete", nazwa: "Dzień wolny" },
];
