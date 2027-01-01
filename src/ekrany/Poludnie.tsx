"use client";

import { CaretRightIcon, CookingPotIcon, MoonStarsIcon } from "@phosphor-icons/react";
import { Suspense, type FocusEvent, type ReactNode } from "react";
import { dane, dzienMiesiac, wDniu, type KartaWidok, type MemWidok } from "@/dane";
import { EkranZakladki } from "@/komponenty/EkranZakladki";
import { GaleriaMemow } from "@/komponenty/GaleriaMemow";
import { Sekcja } from "@/komponenty/Karta";
import { KartaWyrozniona } from "@/komponenty/KartaWyrozniona";
import { ObrazTango } from "@/komponenty/karnet/ObrazTango";
import { Ksztalt, Rysunek } from "@/komponenty/Rysunek";
import { Wiadomosc } from "@/komponenty/Wiadomosc";
import { ZdjecieDania } from "@/komponenty/ZdjecieDania";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t, zloty } from "@/typografia";
import { LISTA_POR, PORY, useStanEkranu, type Pora } from "./useStanEkranu";
import s from "./Poludnie.module.css";
import w from "./wspolne.module.css";

/** Trzy zdjęcia z lokalu. Wszystko inne jest w Restauracji. */
function Karta({ karta, tytul, href }: { karta: KartaWidok; tytul: string; href: string }) {
  const zdjecia = karta.grupy.flatMap((g) => g.pozycje.map((p) => p.danie)).filter((d) => d.grupa === "dania" && d.zdjecie?.zrodlo === "poludnie").slice(0, 3);
  return (
    <Sekcja tytul={tytul} href={href}>
      <div className={s.kolaz}>
        {zdjecia.map((d) => <ZdjecieDania key={d.id} danie={d} rozmiar="kafel" />)}
      </div>
    </Sekcja>
  );
}

const BezKarty = ({ tytul, href, ikona, children }: { tytul: string; href: string; ikona: ReactNode; children: ReactNode }) => (
  <Sekcja tytul={tytul} href={href}>
    <KartaWyrozniona ton="zielona" rysunek={ikona}>
      <p className={w.kartaTytul}>{children}</p>
    </KartaWyrozniona>
  </Sekcja>
);

function WKarcie({ pora }: { pora: Pora }) {
  const dzis = dane.pobierzKarte("dzis");
  const jutro = dane.pobierzKarte("jutro");
  const otwarcie = dane.najblizszeOtwarcie("kuchnia");
  if (pora === "zamkniete" || dane.czyZamkniete("kuchnia"))
    return (
      <BezKarty tytul="Dziś zamknięte" href="/restauracja?stan=zamkniete" ikona={<MoonStarsIcon size={72} />}>
        {otwarcie && t(`Wracamy ${wDniu(otwarcie.data)}${otwarcie.od ? `, od ${otwarcie.od}` : ""}`)}
      </BezKarty>
    );
  if (pora === "wieczor" && jutro)
    return <Karta karta={jutro} tytul="Jutro w karcie" href="/restauracja?stan=wieczor#jutro" />;
  if (pora === "rano" || !dzis)
    return (
      <BezKarty tytul="Dziś w karcie" href="/restauracja?stan=rano" ikona={<CookingPotIcon size={72} />}>
        {t(`Menu pojawi się około ${dane.godzinaDzisiejszejKarty}`)}
      </BezKarty>
    );
  return <Karta karta={dzis} tytul="Dziś w karcie" href="/restauracja" />;
}

/** Kafel, który już trochę widać, przeglądarka uznaje za odsłonięty. Przy klawiaturze wjeżdża więc cały. */
const odslonKafel = ({ target }: FocusEvent<HTMLElement>) => {
  if (!target.matches(":focus-visible") || target.closest("dialog")) return;
  target.closest("li")?.scrollIntoView({ block: "nearest", inline: "nearest" });
};

/** Kafle przesuwane w bok, wspólne dla powitania z memem i dla ofert. */
const Rzad = ({ children }: { children: ReactNode }) => (
  <ul className={s.karuzela} onFocus={odslonKafel}>{children}</ul>
);

/** Mem w całości, pod nim nagłówek. Obrazek otwiera podgląd, nagłówek galerię. */
const KafelMemu = ({ memy }: { memy: MemWidok[] }) => (
  <li className={`${s.kafel} ${s.mem}`}>
    <h2 className={s.memTytul}>
      <Odnosnik href="/mem-dnia" className={s.nazwa}>
        Mem dnia
        <CaretRightIcon size={18} weight="bold" aria-hidden="true" />
      </Odnosnik>
    </h2>
    <GaleriaMemow memy={memy} />
  </li>
);

/** Nazwa i jedna linia pod obrazem, a na nim mała etykieta. */
const Oferta = ({ href, nazwa, opis, etykieta, children }: { href: string; nazwa: string; opis: string; etykieta: string; children: ReactNode }) => (
  <li className={`${s.kafel} ${s.oferta}`}>
    <Odnosnik href={href} className={s.nazwa}>{t(nazwa)}</Odnosnik>
    <p className={s.opis}>{t(opis)}</p>
    <div className={s.obraz}>
      {children}
      <span className={s.etykieta}>{t(etykieta)}</span>
    </div>
  </li>
);

function Oferty() {
  const paczka = dane.pobierzPaczke();
  const karnet = dane.pobierzKarnet();
  const promocja = dane.pobierzPromocje();
  return (
    <Sekcja tytul="Oferty">
      <Rzad>
        <Oferta href="/sklep/tytka-na-piatek" nazwa={paczka.nazwa} opis={`Chleb i cynamonki na ${paczka.liczbaOdbiorow} piątki`} etykieta={zloty(paczka.cena)}>
          <div className={s.ceglana} data-wspolny="tytka-na-piatek"><Ksztalt nazwa="tytka-na-piatek" /></div>
        </Oferta>
        <Oferta href="/milonga/karnet" nazwa={karnet.nazwa} opis={`${karnet.liczbaWejsc} wejść na sobotnie tango`} etykieta={zloty(karnet.cena)}>
          <div className={s.tango}><ObrazTango wejscia={3} /></div>
        </Oferta>
        {promocja && (
          <Oferta href="/promocja-miesiaca" nazwa="Promocja miesiąca" opis={promocja.tytul} etykieta={`do ${dzienMiesiac(promocja.doDnia)}`}>
            <Rysunek wpis={promocja.produkt.id} />
          </Oferta>
        )}
      </Rzad>
    </Sekcja>
  );
}

function Widok({ pora }: { pora: Pora }) {
  // Powitanie zaprasza do godziny zamknięcia, więc po niej już się nie pokazuje.
  const powitanie = pora === "dzien" || pora === "rano" ? dane.pobierzPowitanie() : null;
  const memy = dane.pobierzMemy();
  // Bez powitania najważniejsza jest karta albo wiadomość, że zamknięte, więc mem stoi pod nią.
  const rzad = (
    <Rzad>
      {powitanie && <li className={`${s.kafel} ${s.powitanie}`}><Wiadomosc {...powitanie} /></li>}
      {memy.length > 0 && <KafelMemu memy={memy} />}
    </Rzad>
  );
  return (
    <EkranZakladki
      tytul="Południe"
      logo
      stany={{ aktualny: pora, sciezka: "/", lista: LISTA_POR }}
      kuchniaZamknieta={pora === "zamkniete"}
    >
      {powitanie && rzad}
      <WKarcie pora={pora} />
      {!powitanie && memy.length > 0 && rzad}
      <Oferty />
    </EkranZakladki>
  );
}

const ZAdresu = () => <Widok pora={useStanEkranu(PORY, "dzien")} />;

export const Poludnie = () => (
  <Suspense fallback={<Widok pora="dzien" />}>
    <ZAdresu />
  </Suspense>
);
