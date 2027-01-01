import type { Mem, Powitanie, Promocja } from "../typy";

/** Wzorowane na wpisie Południa z ostatniego dnia 2026 roku. */
export const powitania: Powitanie[] = [
  {
    id: "powitanie-dzis",
    autor: "kamila",
    data: { za: 0 },
    tresc: "Lecę na śniadanko, a Was zapraszam do Południa do godziny... hmm, Fabri mówi, że do {zamkniecie}. Ale zobaczymy.\nŚciskam Was",
  },
];

/** Podpis jest przykładowy, zdjęcie jest z lokalu. */
export const memy: Mem[] = [
  { id: "mem-dzis", autor: "emka", data: { za: 0 }, danie: "leniwe-pierogi", podpis: "Leniwe. Leżą, nic nie robią i wszyscy je lubią." },
];

/** Oferta przykładowa, w sklepie jej nie ma. */
export const promocje: Promocja[] = [
  { id: "promocja-sloiki", autor: "szymi", data: { za: 0 }, tytul: "Drugi słoik za pół ceny", produkt: "sloiki", sztuk: 2, cena: 36 },
];
