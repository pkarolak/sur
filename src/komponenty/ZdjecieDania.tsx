"use client";

import { ForkKnifeIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Danie } from "@/dane";
import s from "./ZdjecieDania.module.css";

/** Te same szerokości i proporcje 4:3 zapisuje `scripts/zdjecia.mjs`. */
const SZEROKOSCI = [320, 480, 960];

const adres = (plik: string, szerokosc: number) => `/zdjecia/dania/${plik}-${szerokosc}.webp`;

/** Kwadratowa miniatura w wierszu albo duże zdjęcie z tyłu ekranu. Miniatura stoi przy nazwie, więc czytnik ją pomija. */
export function ZdjecieDania({ danie, duze = false, ozdoba = false }: {
  danie: Danie;
  duze?: boolean;
  /** Zdjęcie nad początkiem zakładki: nie opisuje żadnego wpisu i nie bierze udziału w przejściu. */
  ozdoba?: boolean;
}) {
  const [brak, setBrak] = useState(false);
  if (!danie.zdjecie) return null;
  const { plik, alt, kadr = 50 } = danie.zdjecie;
  const wielkosc = ozdoba ? s.ozdoba : duze ? s.duze : s.miniatura;
  const wazne = duze || ozdoba;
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
      sizes={wazne ? "(min-width: 768px) 600px, (min-width: 560px) 480px, 112vw" : "102px"}
      width={960}
      height={720}
      // Duże zdjęcie ma pod spodem miniaturę z listy, więc przejście nie zaczyna się od pustego pola.
      style={{ objectPosition: `${kadr}% 50%`, backgroundImage: wazne ? `url(${adres(plik, 320)})` : undefined }}
      alt={duze ? alt : ""}
      loading={wazne ? "eager" : "lazy"}
      fetchPriority={wazne ? "high" : undefined}
      decoding="async"
      data-wspolny={ozdoba ? undefined : `danie-${danie.id}`}
      data-duzy={duze || undefined}
    />
  );
}
