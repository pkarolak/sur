import type { Zbior } from "../typy";
import { dje, karnety, wieczory } from "./milonga";
import { dania, karty, przepisy } from "./kuchnia";
import { godziny, informacje, kluby, komunikaty, ustawienia } from "./informacje";
import { memy, powitania, promocje } from "./poludnie";
import { listyWypiekow, paczki, produkty } from "./sklep";
import { osoby } from "./zespol";
import { rosliny, uprawy, wydarzenia } from "./gospodarstwo";

export const zbiorPrzykladowy: Zbior = {
  osoby, rosliny, uprawy, wydarzenia, produkty, dania, przepisy, karty, paczki, karnety, kluby,
  listyWypiekow, ustawienia, komunikaty, informacje, godziny, dje, wieczory, powitania, memy, promocje,
};
