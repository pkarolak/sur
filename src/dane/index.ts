import { DZIEN_POKAZU } from "./dzien-pokazu";
import { zbiorPrzykladowy } from "./przyklady";
import { utworzWarstwe } from "./warstwa";

/**
 * MIEJSCE NA SANITY: zamiast `zbiorPrzykladowy` wstaw zbiór pobrany z API
 * o tym samym typie `Zbior`. Ekrany i reguły nie wymagają wtedy zmian.
 */
export const dane = utworzWarstwe(zbiorPrzykladowy, DZIEN_POKAZU);

export * from "./daty";
export { DOMYSLNY_TRYB_MAILI, pelnaPorcja, slowoDostepny, slowoUprawy } from "./warstwa";
export type * from "./typy";
export type * from "./warstwa";
