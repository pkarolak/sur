"use client";

import { dane, dzienMiesiac, slowoDostepny, slowoUprawy, wzglednie, type Id } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { Rysunek } from "@/komponenty/Rysunek";
import { Serduszko } from "@/komponenty/Serduszko";
import { Stan } from "@/komponenty/Stan";
import { ZdjecieDania } from "@/komponenty/ZdjecieDania";
import { t, zloty } from "@/typografia";
import w from "./wspolne.module.css";

export function Roslina({ id }: { id: Id }) {
  const { roslina, uprawa, przepisy, produkty, dania } = dane.pobierzRosline(id)!;
  const przedZbiorem = Boolean(uprawa?.zbior && uprawa.zbior > dane.dzis);
  return (
    <Ekran
      tytul={roslina.nazwa}
      nadtytul="Z naszych upraw"
      wyzej="/gospodarstwo"
      obraz={<Rysunek wpis={roslina.id} duzy />}
      przyTytule={<Serduszko typ="roslina" id={roslina.id} nazwa={roslina.nazwa} />}
    >
      <p className={w.opis}>{t(roslina.opis)}</p>
      <Fakty
        lista={[
          {
            nazwa: "Stan",
            wartosc: uprawa && <Stan jest={uprawa.stan === "gotowe" || uprawa.stan === "zebrane"}>{slowoUprawy(roslina, uprawa.stan)}</Stan>,
          },
          { nazwa: "Ilość", wartosc: uprawa?.ilosc && t(uprawa.ilosc) },
          {
            nazwa: przedZbiorem ? "Najbliższy zbiór" : "Ostatni zbiór",
            wartosc: uprawa?.zbior && dzienMiesiac(uprawa.zbior),
            dopisek: uprawa?.zbior && wzglednie(dane.dzis, uprawa.zbior),
          },
        ]}
      />
      {dania.length > 0 && (
        <Sekcja tytul="Dziś w karcie">
          <Lista>
            {dania.map((p) => (
              <li key={p.danie.id}>
                <WierszOdnosnik
                  href={`/restauracja/${p.danie.id}`}
                  lewa={p.danie.zdjecie && <ZdjecieDania danie={p.danie} />}
                  tytul={t(p.danie.nazwa)}
                  prawa={p.cena !== undefined && <strong>{zloty(p.cena)}</strong>}
                />
              </li>
            ))}
          </Lista>
        </Sekcja>
      )}
      {produkty.length > 0 && (
        <Sekcja tytul="W sklepie">
          <Lista>
            {produkty.map((p) => (
              <li key={p.id}>
                <WierszOdnosnik
                  href={`/sklep/${p.id}`}
                  lewa={<Rysunek wpis={p.id} przygaszony={!p.dostepny} />}
                  tytul={p.nazwa}
                  prawa={dane.czyZamkniete("sklep") ? "dziś zamknięte" : <Stan jest={p.dostepny}>{slowoDostepny(p)}</Stan>}
                />
              </li>
            ))}
          </Lista>
        </Sekcja>
      )}
      {przepisy.length > 0 && (
        <Sekcja tytul="Przepis kuchni">
          <Lista>
            {przepisy.map((p) => (
              <li key={p.id}>
                <WierszOdnosnik href={`/gospodarstwo/przepisy/${p.id}`} tytul={t(p.tytul)} prawa={t(p.czas)} />
              </li>
            ))}
          </Lista>
        </Sekcja>
      )}
    </Ekran>
  );
}
