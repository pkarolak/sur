"use client";

import { BreadIcon, ForkKnifeIcon, PlantIcon, VinylRecordIcon, type Icon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { kluczDuzego, przejdz, spokojnyRuch } from "@/nawigacja/przejscia";
import { cofnij, przygotujZakladke, useNawigacja, zacznijPowrot, zamknijKarty } from "@/nawigacja/stan";
import { ZAKLADKI, poczatekZakladki, zakladkaAdresu, type IdZakladki } from "@/nawigacja/zakladki";
import { ZnakPoludnia } from "./ZnakPoludnia";
import s from "./PasekZakladek.module.css";

/** Chleb jest niski, a płyta zwarta, więc w tym samym rozmiarze wyglądałyby na mniejsze niż sztućce. */
const IKONY: Record<Exclude<IdZakladki, "poludnie">, { Ikona: Icon; rozmiar: number }> = {
  restauracja: { Ikona: ForkKnifeIcon, rozmiar: 24 },
  sklep: { Ikona: BreadIcon, rozmiar: 26 },
  gospodarstwo: { Ikona: PlantIcon, rozmiar: 24 },
  milonga: { Ikona: VinylRecordIcon, rozmiar: 25 },
};

const useEfektUkladu = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Pasek maleje, gdy gość czyta w dół, a wraca przy pierwszym ruchu w górę i na początku ekranu. */
function useMalyPrzyCzytaniu(sciezka: string) {
  const pasek = useRef<HTMLElement>(null);
  useEffect(() => {
    let ostatnio = window.scrollY;
    let droga = 0;
    const ustaw = (maly: boolean) => pasek.current?.toggleAttribute("data-maly", maly);
    // Nowy ekran ustawia własne przewinięcie. To nie jest ruch gościa.
    let gotowy = false;
    const zegar = window.setTimeout(() => {
      ostatnio = window.scrollY;
      gotowy = true;
    }, 120);
    ustaw(false);
    const przewijanie = () => {
      const y = window.scrollY;
      const krok = y - ostatnio;
      ostatnio = y;
      if (!gotowy || spokojnyRuch()) return;
      droga = Math.sign(krok) === Math.sign(droga) ? droga + krok : krok;
      if (y < 80 || droga < -12) ustaw(false);
      else if (droga > 32) ustaw(true);
    };
    window.addEventListener("scroll", przewijanie, { passive: true });
    return () => {
      window.clearTimeout(zegar);
      window.removeEventListener("scroll", przewijanie);
    };
  }, [sciezka]);
  return pasek;
}

/** Znacznik sam przepływa w CSS. Tu dostaje rozciągnięcie, tym większe, im dalej ma do przejścia. */
function useKropla(ktora: number) {
  const kropla = useRef<HTMLSpanElement>(null);
  const poprzednia = useRef(ktora);
  useEfektUkladu(() => {
    const ile = Math.abs(ktora - poprzednia.current);
    poprzednia.current = ktora;
    if (!ile || spokojnyRuch()) return;
    kropla.current?.animate({ scale: ["1 1", `${1 + 0.14 * ile} 0.88`, "1 1"] }, { duration: 380, easing: "ease-out" });
  }, [ktora]);
  return kropla;
}

export function PasekZakladek() {
  const sciezka = usePathname();
  const router = useRouter();
  const { zakladka, ostatnie, karty, doPoczatku } = useNawigacja();
  const aktywna = zakladka ?? zakladkaAdresu(sciezka);
  const ktora = ZAKLADKI.findIndex((z) => z.id === aktywna);
  const pasek = useMalyPrzyCzytaniu(sciezka);
  const kropla = useKropla(ktora);
  if (sciezka.startsWith("/zespol")) return null;

  /** Dotknięcie zakładki zamyka otwarte karty. Własna zakładka odsłania przy tym swój początek. */
  const przejdzDo = (id: IdZakladki) => {
    const jest = id === aktywna;
    const href = poczatekZakladki(id);
    if (jest && sciezka === href) return window.scrollTo({ top: 0, behavior: spokojnyRuch() ? "instant" : "smooth" });
    if (!zacznijPowrot()) return;
    if (jest && doPoczatku) {
      const karta = karty > 0;
      return przejdz("wstecz", () => void cofnij(karta ? "zamkniecie" : "wstecz", href, doPoczatku), {
        klucz: doPoczatku === 1 ? kluczDuzego() : undefined,
        karta,
      });
    }
    zamknijKarty((zastap) => {
      przygotujZakladke(id);
      router[zastap ? "replace" : "push"](jest ? href : ostatnie[id], { scroll: false });
    });
  };

  return (
    <nav ref={pasek} className={s.pasek} aria-label="Zakładki">
      <div className={s.szyba} data-ksztalt="pasek">
      {/* Szkło paska leży obok koła, a nie pod nim w drzewie, bo inaczej koło nie rozmywałoby strony. */}
      <div className={`szklo ${s.tafla}`}>
        {aktywna && <span ref={kropla} className={s.kropla} data-znacznik={aktywna} aria-hidden="true" />}
      </div>
      <ul className={s.lista}>
        {ZAKLADKI.map(({ id, nazwa, href }) => {
          const jest = id === aktywna;
          const ikona = id === "poludnie" ? null : IKONY[id];
          return (
            <li key={id}>
              <Link
                href={jest ? href : ostatnie[id]}
                scroll={false}
                className={`${s.zakladka} ${ikona ? "" : s.srodkowa}`}
                aria-current={jest ? "page" : undefined}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  przejdzDo(id);
                }}
              >
                {ikona ? (
                  <div className={s.ikona}><ikona.Ikona size={ikona.rozmiar} weight={jest ? "fill" : "regular"} aria-hidden="true" /></div>
                ) : (
                  <div className={`szklo szklo-geste ${s.kolo}`}><ZnakPoludnia /></div>
                )}
                <span>{nazwa}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      </div>
    </nav>
  );
}
