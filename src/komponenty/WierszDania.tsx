import type { Danie, PozycjaWidok } from "@/dane";
import { pelnaPorcja } from "@/dane";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t, zloty } from "@/typografia";
import { Etykiety } from "./Etykiety";
import { Serduszko } from "./Serduszko";
import { ZdjecieDania } from "./ZdjecieDania";
import s from "./WierszDania.module.css";

/**
 * Ten sam wiersz na każdej liście dań. Zdjęcie, nazwa, linia pod nazwą, cena i serce mają stałe miejsca,
 * a puste pole zostaje puste. Kilka wielkości porcji i pełna nazwa są na stronie dania.
 */
export function WierszDania({ danie, pozycja, notatka, naglowek: Nazwa = "p" }: {
  danie: Danie;
  pozycja?: PozycjaWidok;
  /** Krótki dopisek obok etykiet. Bez niego stoi tu godzina albo „wyprzedane”. */
  notatka?: string;
  naglowek?: "h3" | "h4" | "p";
}) {
  const wyprzedane = pozycja?.stan === "wyprzedane";
  const dopisek = wyprzedane ? "wyprzedane" : (notatka ?? (pozycja?.odGodziny && `od ${pozycja.odGodziny}`));
  const cena = pelnaPorcja(pozycja?.cena === undefined ? danie : pozycja)?.cena;
  return (
    <div className={s.ramka}>
      <div className={`${s.wiersz} ${wyprzedane ? s.wyprzedane : ""}`}>
        <ZdjecieDania danie={danie} />
        <Nazwa className={s.nazwa}>
          <Odnosnik href={`/restauracja/${danie.id}`} className={s.odnosnik}>{t(danie.nazwaNaLiscie ?? danie.nazwa)}</Odnosnik>
        </Nazwa>
        <div className={s.linia}>
          <Etykiety danie={danie} pozycja={pozycja} />
          {dopisek && <p>{dopisek}</p>}
        </div>
        <p className={s.cena}>{cena !== undefined && zloty(cena)}</p>
        <Serduszko typ="danie" id={danie.id} nazwa={danie.nazwa} />
      </div>
    </div>
  );
}
