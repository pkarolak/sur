"use client";

import { dane, dzienMiesiac } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { Rysunek } from "@/komponenty/Rysunek";
import { WierszProduktu } from "@/komponenty/WierszProduktu";
import { t, zloty } from "@/typografia";

export function Promocja() {
  const { tytul, produkt, sztuk, cena, cenaOsobno, doDnia } = dane.pobierzPromocje()!;
  return (
    <Ekran tytul={t(tytul)} nadtytul="Promocja miesiąca" karta="poludnie" obraz={<Rysunek wpis={produkt.id} duzy />}>
      <Fakty
        lista={[
          { nazwa: "Cena", wartosc: `${zloty(cena)} za\u00a0${sztuk}`, dopisek: `zamiast ${zloty(cenaOsobno)}` },
          { nazwa: "Kiedy", wartosc: `do ${dzienMiesiac(doDnia)}` },
        ]}
      />
      <Sekcja tytul="W sklepie">
        <Lista>
          <li><WierszProduktu produkt={produkt} zeStanem={!dane.czyZamkniete("sklep")} /></li>
        </Lista>
      </Sekcja>
    </Ekran>
  );
}
