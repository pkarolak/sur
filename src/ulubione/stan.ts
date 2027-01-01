import { useSyncExternalStore } from "react";
import { dane, type Id, type TrybMaili, type TypUlubionego } from "@/dane";

export interface Ulubione {
  typ: TypUlubionego;
  id: Id;
  /** Tylko przy daniu. */
  maile?: TrybMaili;
}

const KLUCZ = "poludnie.ulubione.v1";
const PUSTE: Ulubione[] = [];
const TYPY: TypUlubionego[] = ["danie", "produkt", "roslina", "dj"];

let surowe: string | null = null;
let lista = PUSTE;
const sluchacze = new Set<() => void>();

const poprawne = (w: unknown): w is Ulubione =>
  typeof w === "object" && w !== null && TYPY.includes((w as Ulubione).typ) && typeof (w as Ulubione).id === "string";

/** Zapis z telefonu może wskazywać wpis, którego już nie ma na stronie. */
const istnieje = (u: Ulubione) => dane.stanUlubionego(u.typ, u.id) !== null;

function odczytaj(): Ulubione[] {
  let zapis: string | null = null;
  try {
    zapis = localStorage.getItem(KLUCZ);
  } catch {
    return lista;
  }
  if (zapis === surowe) return lista;
  surowe = zapis;
  try {
    const wpisy: unknown = JSON.parse(zapis ?? "[]");
    lista = Array.isArray(wpisy) ? wpisy.filter(poprawne).filter(istnieje) : PUSTE;
  } catch {
    lista = PUSTE;
  }
  return lista;
}

function zapisz(nowa: Ulubione[]) {
  lista = nowa;
  try {
    surowe = JSON.stringify(nowa);
    localStorage.setItem(KLUCZ, surowe);
  } catch {
    // W trybie prywatnym z pełną pamięcią serduszka działają do zamknięcia strony.
  }
  sluchacze.forEach((s) => s());
}

function subskrybuj(s: () => void) {
  sluchacze.add(s);
  window.addEventListener("storage", s);
  return () => {
    sluchacze.delete(s);
    window.removeEventListener("storage", s);
  };
}

const ten = (typ: TypUlubionego, id: Id) => (u: Ulubione) => u.typ === typ && u.id === id;

export const useUlubione = () => useSyncExternalStore(subskrybuj, odczytaj, () => PUSTE);
export const czyUlubione = (ulubione: Ulubione[], typ: TypUlubionego, id: Id) => ulubione.some(ten(typ, id));

/** Zwraca usunięty wpis, żeby dało się go przywrócić. */
export function przelacz(typ: TypUlubionego, id: Id): Ulubione | null {
  const obecne = odczytaj();
  const wpis = obecne.find(ten(typ, id));
  if (wpis) zapisz(obecne.filter((u) => u !== wpis));
  else zapisz([...obecne, { typ, id }]);
  return wpis ?? null;
}

export function przywroc(wpis: Ulubione) {
  if (!czyUlubione(odczytaj(), wpis.typ, wpis.id)) zapisz([...odczytaj(), wpis]);
}

export function ustawMaile(id: Id, maile: TrybMaili) {
  zapisz(odczytaj().map((u) => (u.typ === "danie" && u.id === id ? { ...u, maile } : u)));
}
