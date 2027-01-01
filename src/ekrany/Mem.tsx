"use client";

import { dane, dzienMiesiac } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { ObrazMemu } from "@/komponenty/ObrazMemu";

export function Mem() {
  const { obraz, data } = dane.pobierzMem()!;
  return <Ekran tytul="Mem dnia" nadtytul={dzienMiesiac(data)} karta="poludnie" obraz={<ObrazMemu obraz={obraz} duzy />}>{null}</Ekran>;
}
