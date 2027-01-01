"use client";

import { dane, slowoDostepny, slowoUprawy, wielka, type Id } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { Ksztalt, Rysunek } from "@/komponenty/Rysunek";
import { Stan } from "@/komponenty/Stan";
import { t } from "@/typografia";
import s from "./Przepis.module.css";
import w from "./wspolne.module.css";

export function Przepis({ id }: { id: Id }) {
  const przepis = dane.pobierzPrzepis(id)!;
  const powiazane = przepis.rosliny.map((r) => dane.pobierzRosline(r)!);
  return (
    <Ekran
      tytul={przepis.tytul}
      nadtytul="Przepis kuchni"
      wyzej={`/gospodarstwo/${przepis.rosliny[0]}`}
      obraz={<div className={`${w.scena} ${w.polna}`}><Ksztalt nazwa="salatka" className={w.rysunekSceny} plan="10%" /></div>}
    >
      <p>{przepis.podpis}</p>
      <Fakty lista={[{ nazwa: "Porcje", wartosc: przepis.porcje }, { nazwa: "Czas", wartosc: t(przepis.czas) }]} />

      <Sekcja tytul="Składniki">
        <Lista>
          {przepis.skladniki.map((x) => <li key={x} className={s.skladnik}>{t(x)}</li>)}
        </Lista>
      </Sekcja>

      <Sekcja tytul="Kroki">
        <ol className={s.kroki}>
          {przepis.kroki.map((x, i) => (
            <li key={x}>
              <span className={s.numer} aria-hidden="true">{i + 1}</span>
              <p>{t(x)}</p>
            </li>
          ))}
        </ol>
        <p className={w.drobny}>{t(przepis.notka)}</p>
      </Sekcja>

      <Sekcja tytul={`Skąd ${powiazane[0].roslina.nazwa.toLowerCase()}`}>
        <Lista>
          {powiazane.map(({ roslina, uprawa }) => (
            <li key={roslina.id}>
              <WierszOdnosnik href={`/gospodarstwo/${roslina.id}`} lewa={<Rysunek wpis={roslina.id} />} tytul="Z naszych upraw" opis={uprawa && wielka(slowoUprawy(roslina, uprawa.stan))} />
            </li>
          ))}
          {powiazane.flatMap((x) => x.produkty).map((p) => (
            <li key={p.id}>
              <WierszOdnosnik
                href={`/sklep/${p.id}`}
                lewa={<Rysunek wpis={p.id} przygaszony={!p.dostepny} />}
                tytul={t("W sklepie")}
                prawa={dane.czyZamkniete("sklep") ? "dziś zamknięte" : <Stan jest={p.dostepny}>{slowoDostepny(p)}</Stan>}
              />
            </li>
          ))}
        </Lista>
      </Sekcja>
    </Ekran>
  );
}
