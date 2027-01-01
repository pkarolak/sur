"use client";

import { CaretLeftIcon, HeartIcon, XIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { kluczDuzego, przejdz, saPrzejscia, type Ruch } from "@/nawigacja/przejscia";
import { cofnij, odczytajRuch, zacznijPowrot } from "@/nawigacja/stan";
import { poczatekZakladki, type IdZakladki } from "@/nawigacja/zakladki";
import { useUlubione } from "@/ulubione/stan";
import { Logo } from "./Logo";
import { Przypis, type WyborStanu } from "./Przypis";
import { useKarta } from "./useKarta";
import s from "./Ekran.module.css";

interface Wlasciwosci {
  tytul: string;
  /** Samo logo lokalu na środku, bez serca i wiersza nad nim. Tytuł zostaje jego opisem. */
  logo?: boolean;
  nadtytul?: string;
  /** Karta wpisu i jej własna zakładka. Zamyka się krzyżykiem i odsłania ekran, z którego ją otwarto. */
  karta?: IdZakladki;
  /** Pełny ekran poza zakładkami, z przyciskiem wstecz. Tu jest adres na wypadek wejścia prosto z linku. */
  wstecz?: string;
  /** Oznaczenia pod tytułem. */
  podTytulem?: ReactNode;
  /** Serduszko wpisu. Stoi w prawym górnym rogu, więc jest pod ręką także po przewinięciu. */
  serce?: ReactNode;
  /** Zdjęcie albo rysunek z tyłu. Treść wsuwa się na nie przy przewijaniu. */
  obraz?: ReactNode;
  stany?: WyborStanu;
  /** Druga część przypisu na dole, np. „niczego nie kupujesz”. */
  przypis?: string;
  children: ReactNode;
}

/** Gdzie działają View Transitions, wejście i powrót rysuje przeglądarka. Zmiana zakładki to zawsze samo przenikanie treści. */
const ruchEkranu = (): Ruch => {
  const ruch = odczytajRuch();
  return ruch !== "zakladka" && saPrzejscia() ? "brak" : ruch;
};

export function Ekran({ tytul, logo, nadtytul, karta, wstecz, podTytulem, serce, obraz, stany, przypis, children }: Wlasciwosci) {
  const router = useRouter();
  const naglowek = useRef<HTMLHeadingElement>(null);
  const gora = useRef<HTMLElement>(null);
  const pasek = useRef<HTMLSpanElement>(null);
  const blok = useRef<HTMLDivElement>(null);
  const [zwiniety, setZwiniety] = useState(false);
  const [podTrescia, setPodTrescia] = useState(false);
  const [ruch] = useState(ruchEkranu);
  const wyzej = karta ? poczatekZakladki(karta) : wstecz;
  const maUlubione = useUlubione().length > 0;

  useEffect(() => {
    const cel = naglowek.current;
    if (!cel) return;
    const obserwator = new IntersectionObserver(([w]) => setZwiniety(!w.isIntersecting && w.boundingClientRect.top < 200), {
      // Dolny brzeg nagłówka, razem z bezpiecznym obszarem nad nim.
      rootMargin: `-${Math.max(gora.current!.offsetHeight, pasek.current!.offsetHeight)}px 0px 0px 0px`,
    });
    obserwator.observe(cel);
    return () => obserwator.disconnect();
  }, []);

  // Łagodny brzeg pod przyciskami pojawia się dopiero wtedy, gdy wjeżdża pod nie tekst, a nie nad zdjęciem.
  useEffect(() => {
    const cel = blok.current;
    if (!cel) return;
    const obserwator = new IntersectionObserver(([w]) => setPodTrescia(w.intersectionRatio < 1 && w.boundingClientRect.top < 200), {
      rootMargin: "-52px 0px 0px 0px",
      threshold: [0, 1],
    });
    obserwator.observe(cel);
    return () => obserwator.disconnect();
  }, []);

  const wroc = (sciagnieta = false) => {
    if (!wyzej || !zacznijPowrot()) return;
    const nawiguj = () => {
      const dokad = cofnij(sciagnieta ? "brak" : karta ? "zamkniecie" : "wstecz", wyzej);
      if (dokad) router.replace(dokad);
    };
    if (sciagnieta) nawiguj();
    else przejdz("wstecz", nawiguj, { klucz: kluczDuzego(), karta: !!karta });
  };
  useKarta(!!karta, wroc);

  return (
    <>
      <header ref={gora} className={s.gora} data-naglowek="" data-logo={logo || undefined} data-brzeg={(wyzej ? podTrescia || zwiniety : zwiniety) || undefined} data-zwiniety={zwiniety || undefined}>
        {wyzej ? (
          <button
            type="button"
            className={`szklo ${s.okragly}`}
            data-ksztalt="kolo"
            aria-label={karta ? "Zamknij" : "Wstecz"}
            onClick={() => wroc()}
          >
            {karta ? <XIcon size={22} weight="bold" aria-hidden="true" /> : <CaretLeftIcon size={22} weight="bold" aria-hidden="true" />}
          </button>
        ) : (
          <span />
        )}
        <span ref={pasek} className={`szklo ${logo ? `szklo-geste ${s.pasekLogo}` : s.malyTytul}`} aria-hidden="true">{logo ? <Logo /> : <span>{tytul}</span>}</span>
        {wyzej || logo ? (
          serce ?? <span />
        ) : (
          <Odnosnik href="/ulubione" className={`szklo ${s.okragly}`} data-ksztalt="kolo" aria-label="Ulubione">
            <HeartIcon size={22} weight={maUlubione ? "fill" : "regular"} className={maUlubione ? s.pelne : undefined} aria-hidden="true" />
          </Odnosnik>
        )}
      </header>
      <main id="tresc" tabIndex={-1} className={`${s.ekran} ${s[ruch] ?? ""}`}>
        {obraz && <div data-scena="" className={`${s.scena} ${wyzej ? "" : s.niska}`}>{obraz}</div>}
        <div className={`${s.tresc} ${obraz ? s.warstwa : ""}`} data-tresc-wpisu={(obraz && wyzej) || undefined}>
          <div ref={blok} className={`${s.tytulowy} ${logo ? s.zLogo : wyzej || obraz ? "" : s.zakladkowy}`}>
            {!logo && <p className={s.nadtytul}>{nadtytul ?? "Południe"}</p>}
            <h1 className={logo ? undefined : s.tytul} ref={naglowek}>{logo ? <Logo alt={tytul} /> : tytul}</h1>
            {podTytulem && <div className={s.podTytulem}>{podTytulem}</div>}
          </div>
          {children}
          <Przypis stany={stany} dopisek={przypis} />
        </div>
      </main>
    </>
  );
}
