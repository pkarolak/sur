import { useSyncExternalStore } from "react";

/** Jeden zapamiętany wybór gościa. `null` znaczy, że niczego nie wybrał. */
export function utworzWybor<T extends string>(klucz: string, mozliwe: readonly T[]) {
  const sluchacze = new Set<() => void>();
  // Gdy przeglądarka blokuje zapis, wybór działa do zamknięcia strony.
  let bezZapisu: T | null = null;

  const odczytaj = (): T | null => {
    try {
      const zapis = localStorage.getItem(klucz);
      return mozliwe.find((m) => m === zapis) ?? null;
    } catch {
      return bezZapisu;
    }
  };
  const subskrybuj = (s: () => void) => {
    sluchacze.add(s);
    window.addEventListener("storage", s);
    return () => {
      sluchacze.delete(s);
      window.removeEventListener("storage", s);
    };
  };
  const ustaw = (nowy: T | null) => {
    bezZapisu = nowy;
    try {
      if (nowy === null) localStorage.removeItem(klucz);
      else localStorage.setItem(klucz, nowy);
    } catch {}
    sluchacze.forEach((s) => s());
  };

  return { odczytaj, subskrybuj, ustaw, useWybor: () => useSyncExternalStore(subskrybuj, odczytaj, () => null) };
}
