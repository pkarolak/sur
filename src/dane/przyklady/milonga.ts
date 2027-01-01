import type { Dj, Id, Karnet, Wieczor } from "../typy";

/** Prawdziwe pseudonimy. Sly to ta sama osoba co w zespole, stąd wspólny identyfikator. */
export const dje: Dj[] = [
  { id: "m-and-ms", autor: null, pseudonim: "M&M's" },
  { id: "darek", autor: null, pseudonim: "Darek" },
  { id: "pawel", autor: null, pseudonim: "Paweł" },
  { id: "patryk", autor: null, pseudonim: "Patryk" },
  { id: "marek", autor: null, pseudonim: "Marek" },
  { id: "maryna", autor: null, pseudonim: "Maryna" },
  { id: "sly", autor: null, pseudonim: "Sly" },
];

/** Prawdziwa cena wejścia od stycznia 2027, a nie przykład. */
const CENA_WEJSCIA = 25;

const wieczor = (sobota: number, dje: Id[]): Wieczor => ({
  id: `wieczor-${sobota + 1}`,
  autor: null,
  data: { sobota },
  od: "19:00",
  do: "23:00",
  stan: "planowany",
  cenaWejscia: CENA_WEJSCIA,
  dje,
});

/** Kto gra w którą sobotę, to przykład. */
export const wieczory: Wieczor[] = [
  wieczor(0, ["m-and-ms"]),
  wieczor(1, ["darek", "pawel"]),
  wieczor(2, ["patryk", "marek"]),
  wieczor(3, ["maryna", "sly"]),
  wieczor(4, []),
];

/** Oferta przykładowa, karnetu nie ma w sprzedaży. */
export const karnety: Karnet[] = [
  {
    id: "karnet-milongowy",
    autor: null,
    nazwa: "Karnet milongowy",
    liczbaWejsc: 5,
    cena: 110,
    cenaOsobno: 5 * CENA_WEJSCIA,
    waznoscMiesiecy: 2,
    przykladoweImie: "Ola",
    przyklad: true,
  },
];
