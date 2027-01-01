"use client";

import { BreadIcon, ForkKnifeIcon, PlantIcon, SunIcon, VinylRecordIcon, type Icon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import { kluczDuzego, przejdz, spokojnyRuch } from "@/nawigacja/przejscia";
import { cofnij, przygotujZakladke, useNawigacja, zacznijPowrot, zamknijKarty } from "@/nawigacja/stan";
import { ZAKLADKI, poczatekZakladki, zakladkaAdresu, type IdZakladki } from "@/nawigacja/zakladki";
import s from "./PasekZakladek.module.css";

const IKONY: Record<IdZakladki, Icon> = {
  restauracja: ForkKnifeIcon,
  sklep: BreadIcon,
  poludnie: SunIcon,
  gospodarstwo: PlantIcon,
  milonga: VinylRecordIcon,
};

/**
 * Podpisy mają różną długość, więc zakładki po bokach też. Obie strony mają razem tyle samo, dlatego koło stoi
 * dokładnie na środku. `od` to udziały po lewej, a `szer` własny. Te same liczby ma siatka w CSS.
 */
const MIEJSCA: Record<IdZakladki, { od: number; szer: number; kola: 0 | 1; kolo: 0 | 1 }> = {
  restauracja: { od: 0, szer: 1.24, kola: 0, kolo: 0 },
  sklep: { od: 1.24, szer: 0.76, kola: 0, kolo: 0 },
  poludnie: { od: 2, szer: 0, kola: 0, kolo: 1 },
  gospodarstwo: { od: 2, szer: 1.26, kola: 1, kolo: 0 },
  milonga: { od: 3.26, szer: 0.74, kola: 1, kolo: 0 },
};

const miejsce = (id: IdZakladki) => {
  const { od, szer, kola, kolo } = MIEJSCA[id];
  return { "--od": od, "--szer": szer, "--kola": kola, "--kolo": kolo } as CSSProperties;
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
      <div className={`szklo ${s.szyba}`} data-ksztalt="pasek">
      {aktywna && <span ref={kropla} className={s.kropla} style={miejsce(aktywna)} aria-hidden="true" />}
      <ul className={s.lista}>
        {ZAKLADKI.map(({ id, nazwa, href }) => {
          const jest = id === aktywna;
          const Ikona = IKONY[id];
          return (
            <li key={id}>
              <Link
                href={jest ? href : ostatnie[id]}
                scroll={false}
                className={`${s.zakladka} ${id === "poludnie" ? s.srodkowa : ""}`}
                aria-current={jest ? "page" : undefined}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                  e.preventDefault();
                  przejdzDo(id);
                }}
              >
                {id === "poludnie" ? (
                  <div className={s.kolo}><Ikona size={32} weight={jest ? "fill" : "regular"} aria-hidden="true" /></div>
                ) : (
                  <Ikona size={24} weight={jest ? "fill" : "regular"} aria-hidden="true" />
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
