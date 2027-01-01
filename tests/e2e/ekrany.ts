import { dane } from "../../src/dane";

const wieczory = dane.pobierzWieczory().map((w) => w.data);

export const PIERWSZA_SOBOTA = wieczory[0];
export const EKRANY = [
  "/restauracja", "/restauracja?stan=wieczor", "/restauracja?stan=rano", "/restauracja?stan=zamkniete",
  "/sklep", "/sklep?stan=wieczor", "/sklep?stan=zamkniete", "/sklep/rukola-peczek", "/sklep/chleb-poludniowy", "/sklep/tytka-na-piatek",
  "/gospodarstwo", "/gospodarstwo/rukola", "/gospodarstwo/szpinak", "/gospodarstwo/cukinia", "/gospodarstwo/przepisy/salatka-z-rukola",
  "/milonga", `/milonga/${wieczory[0]}`, `/milonga/${wieczory[4]}`, "/milonga/karnet",
  "/ulubione", "/ulubione/przykladowy-mail", "/klub", "/zespol",
];
