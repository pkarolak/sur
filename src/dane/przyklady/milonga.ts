import type { Dj, Karnet, Wieczor } from "../typy";

/** DJ-e i opisy muzyki są zmyśleni na potrzeby pokazu. */
export const dje: Dj[] = [
  { id: "mila", autor: "darek", pseudonim: "Mila", opis: "Walce i orkiestry lat czterdziestych." },
  { id: "olek", autor: "darek", pseudonim: "Olek", opis: "Szybki rytm i pełny parkiet." },
  { id: "tamara", autor: "darek", pseudonim: "Tamara", opis: "Klasyka i nowsze nagrania." },
];

/** Prawdziwa cena wejścia od stycznia 2027, a nie przykład. */
const CENA_WEJSCIA = 25;

const wieczor = (sobota: number, reszta: Pick<Wieczor, "dje" | "muzyka">): Wieczor => ({
  id: `wieczor-${sobota + 1}`,
  autor: "darek",
  data: { sobota },
  od: "19:00",
  do: "23:00",
  stan: "planowany",
  cenaWejscia: CENA_WEJSCIA,
  ...reszta,
});

export const wieczory: Wieczor[] = [
  wieczor(0, { dje: ["mila"], muzyka: "Di Sarli, Troilo i dużo walców" }),
  wieczor(1, { dje: ["olek"], muzyka: "D’Arienzo, Biagi i milongi" }),
  wieczor(2, { dje: ["tamara"], muzyka: "Klasyka, a po 22:00 tango nuevo" }),
  wieczor(3, { dje: ["mila"], muzyka: "Caló, Fresedo, Di Sarli" }),
  wieczor(4, { dje: [] }),
];

/** Oferta przykładowa, karnetu nie ma w sprzedaży. */
export const karnety: Karnet[] = [
  {
    id: "karnet-milongowy",
    autor: "darek",
    nazwa: "Karnet milongowy",
    liczbaWejsc: 5,
    cena: 110,
    cenaOsobno: 5 * CENA_WEJSCIA,
    waznoscMiesiecy: 2,
    przykladoweImie: "Ola",
    przyklad: true,
  },
];
