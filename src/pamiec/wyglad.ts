import { useSyncExternalStore } from "react";
import { TLO_EKRANU } from "@/style/tlo-ekranu";
import { CIEMNY_SYSTEM, KLUCZ_WYGLADU } from "./skrypt-motywu";
import { utworzWybor } from "./wybor";

type Motyw = "jasny" | "ciemny";

/** Bez wyboru strona wygląda tak jak system. */
export const wyglad = utworzWybor<Motyw>(KLUCZ_WYGLADU, ["jasny", "ciemny"]);

const obecny = (): Motyw => wyglad.odczytaj() ?? (matchMedia(CIEMNY_SYSTEM).matches ? "ciemny" : "jasny");

function zastosuj() {
  const motyw = obecny();
  document.documentElement.dataset.motyw = motyw;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = TLO_EKRANU[motyw];
}

/** Trzyma stronę w zgodzie z wyborem, także zmienionym w innej karcie, i z systemem. */
export function pilnujWygladu(poZmianie: () => void = () => {}) {
  const zmiana = () => {
    zastosuj();
    poZmianie();
  };
  const system = matchMedia(CIEMNY_SYSTEM);
  const koniec = wyglad.subskrybuj(zmiana);
  system.addEventListener("change", zmiana);
  return () => {
    koniec();
    system.removeEventListener("change", zmiana);
  };
}

export const useCiemny = () => useSyncExternalStore(pilnujWygladu, () => obecny() === "ciemny", () => false);
