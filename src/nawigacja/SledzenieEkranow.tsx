"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { odczytajRuch, przygotujPowrot, ustawRuch, zapiszEkran } from "./stan";

const useEfektUkladu = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function SledzenieEkranow() {
  const sciezka = usePathname();

  useEfektUkladu(() => zapiszEkran(sciezka), [sciezka]);

  useEffect(() => {
    // Gest cofania w Safari ma własną animację, więc nasza by ją powtórzyła.
    const poCofnieciu = () => {
      if (odczytajRuch() !== "wstecz") ustawRuch("brak");
      przygotujPowrot();
    };
    // Przed routerem, bo on rysuje ekran jeszcze w trakcie obsługi tego zdarzenia.
    window.addEventListener("popstate", poCofnieciu, true);
    return () => window.removeEventListener("popstate", poCofnieciu, true);
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ustawRuch("brak"), 400);
    return () => window.clearTimeout(id);
  }, [sciezka]);

  return null;
}
