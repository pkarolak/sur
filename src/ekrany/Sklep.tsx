"use client";

import { MoonStarsIcon } from "@phosphor-icons/react";
import { Suspense } from "react";
import { dane, pelnaData, wDniu } from "@/dane";
import { EkranZakladki } from "@/komponenty/EkranZakladki";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { KartaWyrozniona } from "@/komponenty/KartaWyrozniona";
import { Ksztalt } from "@/komponenty/Rysunek";
import { StanPusty } from "@/komponenty/StanPusty";
import { WierszProduktu } from "@/komponenty/WierszProduktu";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t, zloty } from "@/typografia";
import { useStanEkranu } from "./useStanEkranu";
import w from "./wspolne.module.css";

const STANY = ["dzien", "wieczor", "zamkniete"] as const;
type Stan = (typeof STANY)[number];

const LISTA_STANOW = [
  { id: "dzien", nazwa: "W ciągu dnia" },
  { id: "wieczor", nazwa: "Wieczór, są wypieki na jutro" },
  { id: "zamkniete", nazwa: "Dzień wolny" },
];

function Tytka() {
  const paczka = dane.pobierzPaczke();
  return (
    <KartaWyrozniona ton="ceglana" wspolny="tytka-na-piatek" rysunek={<Ksztalt nazwa="tytka-na-piatek" />}>
      <h2 className={w.kartaTytul}>
        <Odnosnik href="/sklep/tytka-na-piatek" className={w.kartaOdnosnik}>{t(paczka.nazwa)}</Odnosnik>
      </h2>
      <p className={w.kartaOpis}>{t("Chleb i cynamonki odłożone na Twoje imię.")}</p>
      <p className={w.kartaDane}>
        <strong>{zloty(paczka.cena)}</strong>
        {t(`za ${paczka.liczbaOdbiorow} piątki, propozycja`)}
      </p>
    </KartaWyrozniona>
  );
}

function Widok({ stan }: { stan: Stan }) {
  const dzis = dane.pobierzWypieki("dzis");
  const jutro = stan === "wieczor" ? dane.pobierzWypieki("jutro") : null;
  const zamkniete = stan === "zamkniete" || dane.czyZamkniete("sklep");
  const otwarcie = dane.najblizszeOtwarcie("sklep");

  return (
    <EkranZakladki tytul="Sklep i piekarnia" stany={{ aktualny: stan, sciezka: "/sklep", lista: LISTA_STANOW }}>
      <Tytka />

      {zamkniete ? (
        <StanPusty ikona={<MoonStarsIcon size={32} />} tytul="Dziś zamknięte">
          {otwarcie && <p>{t(`Wracamy ${wDniu(otwarcie.data)}.`)}</p>}
        </StanPusty>
      ) : (
        dzis && (
          <Sekcja tytul="Dziś z pieca" obok={pelnaData(dzis.data)}>
            <Lista>
              {dzis.wypieki.map((x) => (
                <WierszProduktu key={x.produkt.id} produkt={x.produkt} uwaga={x.uwaga} />
              ))}
            </Lista>
          </Sekcja>
        )
      )}

      {jutro && (
        <Sekcja tytul="Jutro z pieca" obok={pelnaData(jutro.data)}>
          <Lista>
            {jutro.wypieki.map((x) => (
              <WierszProduktu key={x.produkt.id} produkt={x.produkt} uwaga={x.uwaga} zeStanem={false} />
            ))}
          </Lista>
        </Sekcja>
      )}

      {dane.pobierzGrupyProduktow().map((g) => (
        <Sekcja key={g.grupa} tytul={g.nazwa}>
          <Lista>
            {g.produkty.map((p) => (
              <WierszProduktu key={p.id} produkt={p} uwaga={zamkniete ? undefined : p.uwaga} zeStanem={!zamkniete} />
            ))}
          </Lista>
        </Sekcja>
      ))}
    </EkranZakladki>
  );
}

const ZAdresu = () => <Widok stan={useStanEkranu(STANY, "dzien")} />;

export const Sklep = () => (
  <Suspense fallback={<Widok stan="dzien" />}>
    <ZAdresu />
  </Suspense>
);
