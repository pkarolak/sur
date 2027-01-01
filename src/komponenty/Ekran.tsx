"use client";

import { CaretLeftIcon, HeartIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { kluczDuzego, przejdz, saPrzejscia } from "@/nawigacja/przejscia";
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
  /** Serduszko wpisu obok tytułu. */
  przyTytule?: ReactNode;
  /** Duży rysunek nad tytułem, od brzegu do brzegu. */
  obraz?: ReactNode;
  stany?: WyborStanu;
  /** Druga część przypisu na dole, np. „niczego nie kupujesz”. */
  przypis?: string;
  children: ReactNode;
}

export function Ekran({ tytul, nadtytul, wyzej, podTytulem, przyTytule, obraz, stany, przypis, children }: Wlasciwosci) {
  const router = useRouter();
  const naglowek = useRef<HTMLHeadingElement>(null);
  const blok = useRef<HTMLDivElement>(null);
  const [zwiniety, setZwiniety] = useState(false);
  const [szklo, setSzklo] = useState(false);
  // Gdzie działają View Transitions, ruch robi przeglądarka, a nie ten ekran.
  const [ruch] = useState(() => (saPrzejscia() ? "brak" : odczytajRuch()));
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

  // W głębi przycisk wstecz stoi nad treścią, więc szkło pojawia się, gdy tylko tytuł pod niego wjeżdża.
  useEffect(() => {
    const cel = blok.current;
    if (!cel || !wyzej) return;
    const obserwator = new IntersectionObserver(([w]) => setSzklo(w.intersectionRatio < 1 && w.boundingClientRect.top < 200), {
      rootMargin: "-52px 0px 0px 0px",
      threshold: [0, 1],
    });
    obserwator.observe(cel);
    return () => obserwator.disconnect();
  }, [wyzej]);

  return (
    <>
      <header className={s.gora} data-szklo={szklo || zwiniety || undefined} data-zwiniety={zwiniety || undefined}>
        {wyzej ? (
          <button
            type="button"
            className={s.okragly}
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
        <span className={s.malyTytul} aria-hidden="true">{tytul}</span>
        {!wyzej && (
          <Odnosnik href="/ulubione" className={s.okragly} aria-label="Ulubione">
            <HeartIcon size={22} weight={maUlubione ? "fill" : "regular"} className={maUlubione ? s.pelne : undefined} aria-hidden="true" />
          </Odnosnik>
        )}
      </header>
      <main id="tresc" tabIndex={-1} className={`${s.tresc} ${s[ruch] ?? ""}`}>
        {obraz && <div className={s.obraz}>{obraz}</div>}
        <div ref={blok} className={`${s.tytulowy} ${wyzej ? "" : s.zakladkowy}`}>
          <div className={s.tytuly}>
            <p className={s.nadtytul}>{nadtytul ?? "Południe"}</p>
            <h1 className={s.tytul} ref={naglowek}>{tytul}</h1>
            {podTytulem && <div className={s.podTytulem}>{podTytulem}</div>}
          </div>
          {przyTytule}
        </div>
        {children}
        <Przypis stany={stany} dopisek={przypis} />
      </main>
    </>
  );
}
