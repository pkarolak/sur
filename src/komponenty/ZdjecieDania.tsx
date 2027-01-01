"use client";

import { ForkKnifeIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Danie } from "@/dane";
import s from "./ZdjecieDania.module.css";

/** Te same szerokości i proporcje 4:3 zapisuje `scripts/zdjecia.mjs`. */
const SZEROKOSCI = [320, 480, 960];

const adres = (plik: string, szerokosc: number) => `/zdjecia/dania/${plik}-${szerokosc}.webp`;

/**
 * `miniatura` to kwadrat w wierszu, `duze` leży z tyłu karty, `ozdoba` nad początkiem zakładki, a `kafel` wypełnia
 * miejsce, w którym stoi. Opis dla czytnika ma tylko duże, bo przy pozostałych nazwa jest obok.
 */
export function ZdjecieDania({ danie, rozmiar = "miniatura", wspolny = rozmiar === "miniatura" || rozmiar === "duze" ? `danie-${danie.id}` : undefined }: {
  danie: Danie;
  rozmiar?: "miniatura" | "kafel" | "duze" | "ozdoba";
  /** Klucz przejścia. Ten sam mają małe i duże zdjęcie jednego wpisu. */
  wspolny?: string;
}) {
  const [brak, setBrak] = useState(false);
  if (!danie.zdjecie) return null;
  const { plik, alt, kadr = 50 } = danie.zdjecie;
  const wielkosc = s[rozmiar];
  const duze = rozmiar === "duze";
  const wazne = rozmiar !== "miniatura";
  if (brak)
    return (
      <span className={`${wielkosc} ${s.brak}`} data-brak="">
        <ForkKnifeIcon size={wazne ? 40 : 22} aria-hidden="true" />
      </span>
    );
  return (
    // Strona jest eksportem statycznym, więc rozmiary są gotowe w repozytorium, a next/image nic by tu nie dodał.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      // Błąd mógł przyjść, zanim React zaczął słuchać.
      ref={(e) => {
        if (e?.complete && e.src && !e.naturalWidth) setBrak(true);
      }}
      onError={() => setBrak(true)}
      className={wielkosc}
      src={adres(plik, wazne ? 960 : 320)}
      srcSet={SZEROKOSCI.map((w) => `${adres(plik, w)} ${w}w`).join(", ")}
      sizes={rozmiar === "kafel" ? "(min-width: 560px) 480px, 92vw" : wazne ? "(min-width: 768px) 600px, (min-width: 560px) 480px, 112vw" : "102px"}
      width={960}
      height={720}
      // Duże zdjęcie ma pod spodem miniaturę z listy, więc przejście nie zaczyna się od pustego pola.
      style={{ objectPosition: `${kadr}% 50%`, backgroundImage: wazne ? `url(${adres(plik, 320)})` : undefined }}
      alt={duze ? alt : ""}
      loading={duze || rozmiar === "ozdoba" ? "eager" : "lazy"}
      fetchPriority={duze || rozmiar === "ozdoba" ? "high" : undefined}
      decoding="async"
      data-wspolny={wspolny}
      data-duzy={duze || undefined}
    />
  );
}
