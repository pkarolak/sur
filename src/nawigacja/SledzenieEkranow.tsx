"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { kluczDuzego, przejdz, saPrzejscia } from "./przejscia";
import { odbierzPodglad, odbierzPowrot, przygotujPowrot, ustawRuch, zamknietoKarte, zapiszEkran } from "./stan";

const useEfektUkladu = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function SledzenieEkranow() {
  const sciezka = usePathname();

  useEfektUkladu(() => zapiszEkran(sciezka), [sciezka]);

  useEffect(() => {
    let czeka = false;
    let powtorzone: Event | null = null;
    const poCofnieciu = (e: PopStateEvent) => {
      if (e === powtorzone) return;
      // Drugie cofnięcie w trakcie pierwszego: czekające przejście i tak odczyta najnowszy wpis.
      if (czeka) return e.stopImmediatePropagation();
      if (odbierzPodglad(e.hasUAVisualTransition === true)) return e.stopImmediatePropagation();
      const czyje = odbierzPowrot();
      if (czyje === "pasek") return e.stopImmediatePropagation();
      przygotujPowrot();
      if (czyje === "ekran") return;
      // Gest cofania w Safari ma własną animację, więc nasza by ją powtórzyła. Starsze Safari nie mówi, czy była.
      const zamyka = zamknietoKarte() && e.hasUAVisualTransition === false;
      ustawRuch(zamyka ? "zamkniecie" : "brak");
      if (!zamyka || !saPrzejscia()) return;
      // Przeglądarka musi zobaczyć kartę, zanim router ją zdejmie, więc router dostaje zdarzenie dopiero w przejściu.
      e.stopImmediatePropagation();
      czeka = true;
      przejdz("wstecz", () => {
        czeka = false;
        przygotujPowrot();
        powtorzone = new PopStateEvent("popstate", { state: window.history.state });
        window.dispatchEvent(powtorzone);
      }, { klucz: kluczDuzego(), karta: true });
    };
    // Przed routerem, bo on rysuje ekran jeszcze w trakcie obsługi tego zdarzenia.
    window.addEventListener("popstate", poCofnieciu, true);
    return () => window.removeEventListener("popstate", poCofnieciu, true);
  }, []);

  // „Przejdź do treści” bez wpisu w historii. Z nim zamknięcie karty cofałoby tylko do niej samej.
  useEffect(() => {
    const doTresci = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.(".pomin")) return;
      e.preventDefault();
      document.getElementById("tresc")?.focus();
    };
    document.addEventListener("click", doTresci);
    return () => document.removeEventListener("click", doTresci);
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ustawRuch("brak"), 400);
    return () => window.clearTimeout(id);
  }, [sciezka]);

  return null;
}
