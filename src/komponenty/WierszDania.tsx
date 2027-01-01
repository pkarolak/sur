import type { Danie, PozycjaWidok } from "@/dane";
import { pelnaPorcja } from "@/dane";
import { Etykiety } from "./Etykiety";
import { Serduszko } from "./Serduszko";
import { WierszOferty } from "./WierszOferty";
import { ZdjecieDania } from "./ZdjecieDania";

/** Kilka wielkości porcji i pełna nazwa są na stronie dania. */
export function WierszDania({ danie, pozycja, notatka, naglowek }: {
  danie: Danie;
  pozycja?: PozycjaWidok;
  /** Krótki dopisek obok etykiet. Bez niego stoi tu godzina albo „wyprzedane”. */
  notatka?: string;
  naglowek?: "h3" | "h4" | "p";
}) {
  const wyprzedane = pozycja?.stan === "wyprzedane";
  return (
    <WierszOferty
      href={`/restauracja/${danie.id}`}
      obraz={<ZdjecieDania danie={danie} />}
      nazwa={danie.nazwaNaLiscie ?? danie.nazwa}
      etykiety={<Etykiety oznaczenie={wyprzedane ? undefined : pozycja?.oznaczenie} cechy={danie.cechy} />}
      dopisek={wyprzedane ? "wyprzedane" : (notatka ?? (pozycja?.odGodziny && `od ${pozycja.odGodziny}`))}
      cena={pelnaPorcja(pozycja?.cena === undefined ? danie : pozycja)?.cena}
      serce={<Serduszko typ="danie" id={danie.id} nazwa={danie.nazwa} />}
      nieMa={wyprzedane ? "wyprzedane" : undefined}
      naglowek={naglowek}
    />
  );
}
