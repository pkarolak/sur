"use client";

import { dane, dzienMiesiac, slowoDostepny, slowoUprawy, wielka, wzglednie, type Id } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Etykiety } from "@/komponenty/Etykiety";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { Rysunek } from "@/komponenty/Rysunek";
import { Serduszko } from "@/komponenty/Serduszko";
import { Stan } from "@/komponenty/Stan";
import { t, zloty } from "@/typografia";
import w from "./wspolne.module.css";

const GRUPY = { "z-pieca": "Z pieca", "z-gospodarstwa": "Z gospodarstwa", "do-domu": "Do domu" };

export function Produkt({ id }: { id: Id }) {
  const produkt = dane.pobierzProdukt(id)!;
  const powiazana = produkt.roslina ? dane.pobierzRosline(produkt.roslina) : null;
  const uprawa = powiazana?.uprawa;
  const przedZbiorem = Boolean(uprawa?.zbior && uprawa.zbior > dane.dzis);
  const zamkniete = dane.czyZamkniete("sklep");
  const wypiek = dane.dzisiejszyWypiek(id);

  return (
    <Ekran
      tytul={produkt.nazwa}
      nadtytul={GRUPY[produkt.grupa]}
      podTytulem={!zamkniete && produkt.dostepny && wypiek?.oznaczenie && <Etykiety oznaczenie={wypiek.oznaczenie} />}
      karta="sklep"
      obraz={<Rysunek wpis={produkt.id} duzy />}
      serce={<Serduszko naSzkle typ="produkt" id={produkt.id} nazwa={produkt.nazwa} />}
    >
      {produkt.opis && <p className={w.opis}>{t(produkt.opis)}</p>}
      <Fakty
        lista={[
          {
            nazwa: "Dziś",
            wartosc: zamkniete ? "sklep zamknięty" : <Stan jest={produkt.dostepny}>{slowoDostepny(produkt)}</Stan>,
            dopisek: !zamkniete && wypiek?.uwaga,
          },
          { nazwa: "Cena", wartosc: zloty(produkt.cena), dopisek: produkt.jednostka },
          {
            nazwa: przedZbiorem ? "Najbliższy zbiór" : "Ostatni zbiór",
            wartosc: uprawa?.zbior && dzienMiesiac(uprawa.zbior),
            dopisek: uprawa?.zbior && wzglednie(dane.dzis, uprawa.zbior),
          },
        ]}
      />
      {powiazana && (
        <Sekcja tytul="Z naszych upraw">
          <Lista>
            <li>
              <WierszOdnosnik
                href={`/gospodarstwo/${powiazana.roslina.id}`}
                lewa={<Rysunek wpis={powiazana.roslina.id} />}
                tytul={powiazana.roslina.nazwa}
                opis={uprawa && wielka(slowoUprawy(powiazana.roslina, uprawa.stan))}
              />
            </li>
            {powiazana.przepisy.map((p) => (
              <li key={p.id}>
                <WierszOdnosnik href={`/gospodarstwo/przepisy/${p.id}`} tytul={t(p.tytul)} opis="Przepis kuchni" prawa={t(p.czas)} />
              </li>
            ))}
          </Lista>
        </Sekcja>
      )}
    </Ekran>
  );
}
