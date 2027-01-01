import { useSyncExternalStore } from "react";

const PRZEDROSTEK = "poludnie.";

const klucze = () => {
  try {
    return Object.keys(localStorage).filter((k) => k.startsWith(PRZEDROSTEK));
  } catch {
    return [];
  }
};
/** Wszystkie części strony słuchają już tego zdarzenia, bo tak przychodzą zmiany z innej karty. */
const powiadom = () => window.dispatchEvent(new Event("storage"));

/** Usuwa to, co strona zapisała na stałe. Zwraca funkcję, która to przywraca. */
export function wyczyscZapis() {
  const zapis = klucze().map((k) => [k, localStorage.getItem(k)!] as const);
  zapis.forEach(([k]) => localStorage.removeItem(k));
  powiadom();
  return () => {
    zapis.forEach(([k, w]) => localStorage.setItem(k, w));
    powiadom();
  };
}

const subskrybuj = (s: () => void) => {
  window.addEventListener("storage", s);
  return () => window.removeEventListener("storage", s);
};

export const useJestZapis = () => useSyncExternalStore(subskrybuj, () => klucze().length > 0, () => false);
