"use client";

import { dane, dzienMiesiac } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { WierszDania } from "@/komponenty/WierszDania";
import { ZdjecieDania } from "@/komponenty/ZdjecieDania";
import { t } from "@/typografia";

export function Mem() {
  const { podpis, danie, data } = dane.pobierzMem()!;
  const pozycja = dane.pobierzDanie(danie.id)?.dzis;
  return (
    <Ekran
      tytul={t(podpis)}
      nadtytul={`Mem dnia, ${dzienMiesiac(data)}`}
      karta="poludnie"
      obraz={<ZdjecieDania danie={danie} rozmiar="duze" wspolny="mem-dnia" />}
    >
      <Sekcja tytul="Na zdjęciu">
        <Lista>
          <li><WierszDania danie={danie} pozycja={pozycja} /></li>
        </Lista>
      </Sekcja>
    </Ekran>
  );
}
