"use client";

import { CookingPotIcon, MoonStarsIcon } from "@phosphor-icons/react";
import { Suspense, type ReactNode } from "react";
import { dane, dzienMiesiac, wDniu, type KartaWidok } from "@/dane";
import { EkranZakladki } from "@/komponenty/EkranZakladki";
import { Sekcja } from "@/komponenty/Karta";
import { KartaWyrozniona } from "@/komponenty/KartaWyrozniona";
import { ObrazTango } from "@/komponenty/karnet/ObrazTango";
import { Ksztalt, Rysunek } from "@/komponenty/Rysunek";
import { Stan } from "@/komponenty/Stan";
import { Wiadomosc } from "@/komponenty/Wiadomosc";
import { ZdjecieDania } from "@/komponenty/ZdjecieDania";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { ileDan, t, zakres, zloty } from "@/typografia";
import { LISTA_POR, PORY, useStanEkranu, type Pora } from "./useStanEkranu";
import s from "./Poludnie.module.css";
import w from "./wspolne.module.css";

/** Jedna linia nad tytułem. Przerwa w kuchni dzieli godziny na dwa przedziały. */
function Dzis({ pora }: { pora: Pora }) {
  const godziny = dane.godzinyDnia("kuchnia", dane.dzis);
  const otwarcie = dane.najblizszeOtwarcie("kuchnia");
  if (pora === "zamkniete" || !godziny || godziny.zamkniete) return <Stan jest={false}>Dziś zamknięte</Stan>;
  if (pora === "rano") return <Stan jest={false}>{t(`Zamknięte, otwieramy o ${godziny.przedzialy[0].od}`)}</Stan>;
  if (pora === "wieczor")
    return <Stan jest={false}>{t(otwarcie?.data === dane.jutro && otwarcie.od ? `Zamknięte, jutro od ${otwarcie.od}` : "Zamknięte")}</Stan>;
  return <Stan jest>{t(`Otwarte ${godziny.przedzialy.map((p) => zakres(p.od, p.do)).join(" i ")}`)}</Stan>;
}

/** Trzy zdjęcia z lokalu i jedna linia pod nimi. */
function Karta({ karta, tytul, href, dopisek }: { karta: KartaWidok; tytul: string; href: string; dopisek: string }) {
  const pozycje = karta.grupy.flatMap((g) => g.pozycje);
  const zdjecia = pozycje.map((p) => p.danie).filter((d) => d.grupa === "dania" && d.zdjecie?.zrodlo === "poludnie").slice(0, 3);
  return (
    <Sekcja tytul={tytul} href={href}>
      <div className={s.kolaz}>
        {zdjecia.map((d) => <ZdjecieDania key={d.id} danie={d} rozmiar="kafel" />)}
      </div>
      <p className={s.linia}>{t(`${ileDan(pozycje.length)}, ${dopisek}`)}</p>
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
    return <Karta karta={jutro} tytul="Jutro w karcie" href="/restauracja?stan=wieczor#jutro" dopisek={`karta na ${dzienMiesiac(jutro.data)}`} />;
  if (pora === "rano" || !dzis)
    return (
      <BezKarty tytul="Dziś w karcie" href="/restauracja?stan=rano" ikona={<CookingPotIcon size={72} />}>
        {t(`Menu pojawi się około ${dane.godzinaDzisiejszejKarty}`)}
      </BezKarty>
    );
  return <Karta karta={dzis} tytul="Dziś w karcie" href="/restauracja" dopisek={`karta z ${dzis.ostatniaZmiana}`} />;
}

/** Nazwa i jedna linia pod obrazem, a na nim mała etykieta. */
const Oferta = ({ href, nazwa, opis, etykieta, children }: { href: string; nazwa: string; opis: string; etykieta: string; children: ReactNode }) => (
  <li className={s.oferta}>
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
      <ul className={s.karuzela}>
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
      </ul>
    </Sekcja>
  );
}

function Widok({ pora }: { pora: Pora }) {
  // Powitanie zaprasza do godziny zamknięcia, więc po niej już się nie pokazuje.
  const powitanie = pora === "dzien" || pora === "rano" ? dane.pobierzPowitanie() : null;
  const mem = dane.pobierzMem();
  return (
    <EkranZakladki
      tytul="Południe"
      nadtytul={<span className={s.dzis}><Dzis pora={pora} /></span>}
      stany={{ aktualny: pora, sciezka: "/", lista: LISTA_POR }}
      kuchniaZamknieta={pora === "zamkniete"}
    >
      {powitanie && <Wiadomosc {...powitanie} />}
      <WKarcie pora={pora} />
      <Oferty />
      {mem && (
        <Sekcja tytul="Mem dnia" href="/mem-dnia">
          <div className={s.mem}>
            <ZdjecieDania danie={mem.danie} rozmiar="kafel" wspolny="mem-dnia" />
            <p>{t(mem.podpis)}</p>
          </div>
        </Sekcja>
      )}
    </EkranZakladki>
  );
}

const ZAdresu = () => <Widok pora={useStanEkranu(PORY, "dzien")} />;

export const Poludnie = () => (
  <Suspense fallback={<Widok pora="dzien" />}>
    <ZAdresu />
  </Suspense>
);
