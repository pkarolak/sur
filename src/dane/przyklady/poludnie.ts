import type { Mem, Powitanie, Promocja } from "../typy";
import { PRZYKLADOWE_MEMY } from "./memy";

/** Wzorowane na wpisie Południa z ostatniego dnia 2026 roku. */
export const powitania: Powitanie[] = [
  {
    id: "powitanie-dzis",
    autor: "kamila",
    data: { za: 0 },
    tresc: "Lecę na śniadanko, a Was zapraszam do Południa do godziny... hmm, Fabri mówi, że do {zamkniecie}. Ale zobaczymy.",
    zakonczenie: "Ściskam Was",
  },
];

/** Dzisiejszy jest prawdziwy, starsze to przykłady. */
export const memy: Mem[] = [
  {
    id: "mem-dzis",
    autor: "emka",
    data: { za: 0 },
    obraz: {
      plik: "szymi-i-sylwek",
      alt: "Znajdź kogoś, kto będzie patrzył na Ciebie tak, jak Szymi patrzy na Sylwka",
      szerokosc: 1024,
      wysokosc: 767,
    },
  },
  ...PRZYKLADOWE_MEMY,
];

/** Oferta przykładowa, w sklepie jej nie ma. */
export const promocje: Promocja[] = [
  { id: "promocja-sloiki", autor: "szymi", data: { za: 0 }, tytul: "Drugi słoik za pół ceny", produkt: "sloiki", sztuk: 2, cena: 36 },
];
