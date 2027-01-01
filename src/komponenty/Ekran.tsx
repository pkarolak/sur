"use client";

import { CaretLeftIcon, HeartIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { kluczDuzego, przejdz, saPrzejscia, type Ruch } from "@/nawigacja/przejscia";
import { cofnij, odczytajRuch } from "@/nawigacja/stan";
import { useUlubione } from "@/ulubione/stan";
import { Przypis, type WyborStanu } from "./Przypis";
import s from "./Ekran.module.css";

interface Wlasciwosci {
  tytul: string;
  nadtytul?: string;
  /** Adres o poziom wyżej. Jego obecność oznacza ekran szczegółów z przyciskiem wstecz. */
  wyzej?: string;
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

export function Ekran({ tytul, nadtytul, wyzej, podTytulem, serce, obraz, stany, przypis, children }: Wlasciwosci) {
  const router = useRouter();
  const naglowek = useRef<HTMLHeadingElement>(null);
  const blok = useRef<HTMLDivElement>(null);
  const [zwiniety, setZwiniety] = useState(false);
  const [podTrescia, setPodTrescia] = useState(false);
  const [ruch] = useState(ruchEkranu);
  const maUlubione = useUlubione().length > 0;

  useEffect(() => {
    const cel = naglowek.current;
    if (!cel) return;
    const obserwator = new IntersectionObserver(([w]) => setZwiniety(!w.isIntersecting && w.boundingClientRect.top < 200), {
      rootMargin: "-60px 0px 0px 0px",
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

  return (
    <>
      <header className={s.gora} data-naglowek="" data-brzeg={(wyzej ? podTrescia || zwiniety : zwiniety) || undefined} data-zwiniety={zwiniety || undefined}>
        {wyzej ? (
          <button
            type="button"
            className={`szklo ${s.okragly}`}
            data-ksztalt="kolo"
            aria-label="Wstecz"
            onClick={() =>
              przejdz("wstecz", () => {
                const dokad = cofnij(wyzej);
                if (dokad) router.replace(dokad);
              }, kluczDuzego())
            }
          >
            <CaretLeftIcon size={22} weight="bold" aria-hidden="true" />
          </button>
        ) : (
          <span />
        )}
        <span className={`szklo ${s.malyTytul}`} aria-hidden="true"><span>{tytul}</span></span>
        {wyzej ? (
          serce ?? <span />
        ) : (
          <Odnosnik href="/ulubione" className={`szklo ${s.okragly}`} data-ksztalt="kolo" aria-label="Ulubione">
            <HeartIcon size={22} weight={maUlubione ? "fill" : "regular"} className={maUlubione ? s.pelne : undefined} aria-hidden="true" />
          </Odnosnik>
        )}
      </header>
      <main id="tresc" tabIndex={-1} className={`${s.ekran} ${s[ruch] ?? ""}`}>
        {obraz && <div className={`${s.scena} ${wyzej ? "" : s.niska}`}>{obraz}</div>}
        <div className={`${s.tresc} ${obraz ? s.warstwa : ""}`} data-tresc-wpisu={(obraz && wyzej) || undefined}>
          <div ref={blok} className={`${s.tytulowy} ${wyzej || obraz ? "" : s.zakladkowy}`}>
            <p className={s.nadtytul}>{nadtytul ?? "Południe"}</p>
            <h1 className={s.tytul} ref={naglowek}>{tytul}</h1>
            {podTytulem && <div className={s.podTytulem}>{podTytulem}</div>}
          </div>
          {children}
          <Przypis stany={stany} dopisek={przypis} />
        </div>
      </main>
    </>
  );
}
