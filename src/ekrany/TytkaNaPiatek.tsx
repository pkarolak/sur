"use client";

import { dane, dzienMiesiac, miesiac, numerDnia, type DataIso } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { Ksztalt, Rysunek } from "@/komponenty/Rysunek";
import { ZPotwierdzeniem } from "@/komponenty/ZPotwierdzeniem";
import { t, zloty } from "@/typografia";
import w from "./wspolne.module.css";

/** „8, 15, 22 i 29 stycznia”, a na przełomie miesięcy każda data ze swoim miesiącem. */
const listaDni = (dni: DataIso[]) => {
  const jedenMiesiac = dni.every((d) => miesiac(d) === miesiac(dni[0]));
  const daty = dni.map((d, i) => (jedenMiesiac && i < dni.length - 1 ? String(numerDnia(d)) : dzienMiesiac(d)));
  return `${daty.slice(0, -1).join(", ")} i ${daty.at(-1)}`;
};

export function TytkaNaPiatek() {
  const paczka = dane.pobierzPaczke();
  return (
    <Ekran
      tytul={paczka.nazwa}
      nadtytul="Propozycja"
      karta="sklep"
      przypis="niczego nie kupujesz"
      obraz={
        <div className={`${w.scena} ${w.ceglana}`} data-wspolny="tytka-na-piatek" data-duzy="">
          <Ksztalt nazwa="tytka-na-piatek" className={w.rysunekSceny} plan="10%" />
        </div>
      }
    >
      <p className={w.opis}>{t(paczka.zawartosc)}</p>
      <Fakty
        lista={[
          { nazwa: "Cena", wartosc: zloty(paczka.cena), dopisek: `${zloty(paczka.cena / paczka.liczbaOdbiorow)} za tytkę` },
          { nazwa: "Odbiór", wartosc: `${paczka.liczbaOdbiorow} piątki`, dopisek: t(listaDni(paczka.odbiory)) },
          { nazwa: "Wolne miejsca", wartosc: t(`${paczka.miejscaWolne} z ${paczka.miejscaRazem}`) },
        ]}
      />
      <ZPotwierdzeniem przycisk="Odłóż dla mnie" tytul={`Odłożone na imię ${paczka.przykladoweImie}`}>
        <p>{t(`Pierwszy odbiór w piątek, ${dzienMiesiac(paczka.odbiory[0])}.`)}</p>
      </ZPotwierdzeniem>

      <Sekcja tytul="W środku">
        <Lista>
          {paczka.zawarte.map((p) => (
            <li key={p.id}>
              <WierszOdnosnik href={`/sklep/${p.id}`} lewa={<Rysunek wpis={p.id} />} tytul={p.nazwa} opis={t(p.opis ?? p.jednostka)} />
            </li>
          ))}
        </Lista>
      </Sekcja>
    </Ekran>
  );
}
