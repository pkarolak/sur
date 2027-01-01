"use client";

import { useEffect, useState } from "react";

interface Mapa {
  id: string;
  szerokosc: number;
  wysokosc: number;
  sila: number;
  obraz: string;
}

/** Jak szeroki brzeg załamuje światło. */
const BRZEG = 14;
/** O ile px przesuwa to, co pod nim. Pod paskiem jedzie tekst, więc tam obraz się ściska, ale nie odwraca. */
const SILA = { kolo: 32, pasek: 14 };

/** Mapa przesunięć szyby o okrągłych bokach: środek jest płaski, a brzeg odchyla obraz do środka. */
function narysuj(ksztalt: keyof typeof SILA, w: number, h: number): Mapa | null {
  const plotno = document.createElement("canvas");
  plotno.width = w;
  plotno.height = h;
  const c = plotno.getContext("2d");
  if (!c) return null;
  const obraz = c.createImageData(w, h);
  const r = h / 2;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const dx = x + 0.5 - Math.min(Math.max(x + 0.5, r), w - r);
      const dy = y + 0.5 - r;
      const odSrodka = Math.hypot(dx, dy) || 1;
      const sila = Math.min(Math.max(1 - (r - odSrodka) / BRZEG, 0), 1) ** 2;
      const i = (y * w + x) * 4;
      obraz.data[i] = 128 - (dx / odSrodka) * sila * 127;
      obraz.data[i + 1] = 128 - (dy / odSrodka) * sila * 127;
      // Niebieski mówi, gdzie obraz jest załamany, a gdzie rozmyty.
      obraz.data[i + 2] = Math.min(sila * 2.2, 1) * 255;
      obraz.data[i + 3] = 255;
    }
  c.putImageData(obraz, 0, 0);
  return { id: `soczewka-${ksztalt}`, sila: SILA[ksztalt], szerokosc: w, wysokosc: h, obraz: plotno.toDataURL() };
}

/** WebKit i Firefox przyjmują taki zapis filtra, ale go nie rysują, więc pytamy o silnik, a nie o składnię. */
const maSoczewke = () =>
  Boolean((navigator as { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands.some((b) => b.brand === "Chromium")) &&
  !matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more)").matches;

/** Ulepszenie dla Chromium. Bez niego szkło ma to samo rozmycie, krawędź i cień. */
export function Soczewka() {
  const [mapy, setMapy] = useState<Mapa[]>([]);

  useEffect(() => {
    if (!maSoczewke()) return;
    const rysuj = () => {
      const pasek = document.querySelector<HTMLElement>('[data-ksztalt="pasek"]');
      const rozmiary: [keyof typeof SILA, number, number][] = [["kolo", 44, 44]];
      if (pasek) rozmiary.push(["pasek", pasek.offsetWidth, pasek.offsetHeight]);
      setMapy(rozmiary.flatMap(([k, w, h]) => narysuj(k, w, h) ?? []));
      document.documentElement.dataset.soczewka = "";
    };
    rysuj();
    window.addEventListener("resize", rysuj);
    return () => window.removeEventListener("resize", rysuj);
  }, []);

  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      {mapy.map((m) => (
        <filter key={m.id} id={m.id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={m.obraz} x="0" y="0" width={m.szerokosc} height={m.wysokosc} result="mapa" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="srodek" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="ostry" />
          <feDisplacementMap in="ostry" in2="mapa" scale={m.sila} xChannelSelector="R" yChannelSelector="G" result="zalamany" />
          <feColorMatrix in="mapa" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 1 0 0" result="gdzie" />
          <feComposite in="zalamany" in2="gdzie" operator="in" result="brzeg" />
          <feComposite in="brzeg" in2="srodek" operator="over" />
        </filter>
      ))}
    </svg>
  );
}
