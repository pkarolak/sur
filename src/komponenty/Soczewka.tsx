"use client";

import { useEffect, useState } from "react";

const ROZMIAR = 44;
/** Jak szeroki brzeg załamuje światło i o ile px przesuwa to, co pod nim. */
const BRZEG = 14;
const SILA = 32;

/** Mapa przesunięć okrągłego szkła: środek jest płaski, a brzeg odchyla obraz do środka. */
function narysujMape() {
  const plotno = document.createElement("canvas");
  plotno.width = plotno.height = ROZMIAR;
  const c = plotno.getContext("2d");
  if (!c) return null;
  const obraz = c.createImageData(ROZMIAR, ROZMIAR);
  const r = ROZMIAR / 2;
  for (let y = 0; y < ROZMIAR; y++)
    for (let x = 0; x < ROZMIAR; x++) {
      const dx = x + 0.5 - r;
      const dy = y + 0.5 - r;
      const odSrodka = Math.hypot(dx, dy) || 1;
      const sila = Math.min(Math.max(1 - (r - odSrodka) / BRZEG, 0), 1) ** 2;
      const i = (y * ROZMIAR + x) * 4;
      obraz.data[i] = 128 - (dx / odSrodka) * sila * 127;
      obraz.data[i + 1] = 128 - (dy / odSrodka) * sila * 127;
      // Niebieski mówi, gdzie obraz jest załamany, a gdzie rozmyty.
      obraz.data[i + 2] = Math.min(sila * 2.2, 1) * 255;
      obraz.data[i + 3] = 255;
    }
  c.putImageData(obraz, 0, 0);
  return plotno.toDataURL();
}

/** WebKit i Firefox przyjmują taki zapis filtra, ale go nie rysują, więc pytamy o silnik, a nie o składnię. */
const maSoczewke = () =>
  Boolean((navigator as { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands.some((b) => b.brand === "Chromium")) &&
  !matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more)").matches;

/**
 * Załamanie obrazu na brzegu okrągłych przycisków nad zdjęciem. Ulepszenie dla Chromium: bez niego szkło ma
 * to samo rozmycie, krawędź i cień. Pasek zakładek go nie ma, bo pod nim jedzie tekst i robiły się z niego smugi.
 */
export function Soczewka() {
  const [mapa, setMapa] = useState<string | null>(null);

  useEffect(() => {
    if (!maSoczewke()) return;
    const klatka = requestAnimationFrame(() => {
      setMapa(narysujMape());
      document.documentElement.dataset.soczewka = "";
    });
    return () => cancelAnimationFrame(klatka);
  }, []);

  if (!mapa) return null;
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="soczewka" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={mapa} x="0" y="0" width={ROZMIAR} height={ROZMIAR} result="mapa" />
        <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="srodek" />
        <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="ostry" />
        <feDisplacementMap in="ostry" in2="mapa" scale={SILA} xChannelSelector="R" yChannelSelector="G" result="zalamany" />
        <feColorMatrix in="mapa" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 1 0 0" result="gdzie" />
        <feComposite in="zalamany" in2="gdzie" operator="in" result="brzeg" />
        <feComposite in="brzeg" in2="srodek" operator="over" />
      </filter>
    </svg>
  );
}
