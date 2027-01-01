"use client";

import { useSearchParams } from "next/navigation";

/** Prowadzący pokaz zmienia porę dnia dopiskiem ?stan= w adresie. Nieznany dopisek daje zwykły dzień. */
export function useStanEkranu<T extends string>(dozwolone: readonly T[], domyslny: T): T {
  const stan = useSearchParams().get("stan");
  return dozwolone.find((s) => s === stan) ?? domyslny;
}
