import { dane } from "../../src/dane";

export const SOBOTY = dane.pobierzWieczory().map((w) => w.data);

export const PIERWSZA_SOBOTA = SOBOTY[0];
export const EKRANY = [
  "/", "/?stan=wieczor", "/?stan=rano", "/?stan=zamkniete", "/mem-dnia", "/promocja-miesiaca",
  "/restauracja", "/restauracja?stan=wieczor", "/restauracja?stan=rano", "/restauracja?stan=zamkniete",
  ...dane.pobierzDania().map((d) => `/restauracja/${d.id}`),
  "/sklep", "/sklep?stan=wieczor", "/sklep?stan=zamkniete", "/sklep/rukola-peczek", "/sklep/chleb-poludniowy", "/sklep/tytka-na-piatek",
  "/gospodarstwo", "/gospodarstwo/rukola", "/gospodarstwo/szpinak", "/gospodarstwo/cukinia", "/gospodarstwo/przepisy/salatka-z-rukola",
  "/milonga", `/milonga/${SOBOTY[0]}`, `/milonga/${SOBOTY.at(-1)}`, "/milonga/karnet",
  "/ulubione", "/ulubione/przykladowy-mail", "/klub", "/ustawienia", "/prywatnosc", "/zespol",
];
