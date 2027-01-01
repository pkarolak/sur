import type { ReactNode } from "react";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t, zloty } from "@/typografia";
import s from "./WierszOferty.module.css";

/**
 * Ten sam wiersz dla dań i produktów na każdej liście. Obraz, nazwa, linia pod nazwą, cena i serce mają stałe
 * miejsca, a puste pole zostaje puste.
 */
export function WierszOferty({ href, obraz, nazwa, etykiety, dopisek, cena, serce, nieMa, naglowek: Nazwa = "p" }: {
  href: string;
  /** Kwadrat 72 px. */
  obraz: ReactNode;
  nazwa: string;
  etykiety?: ReactNode;
  dopisek?: string;
  cena?: number;
  serce: ReactNode;
  /** Wyprzedane danie jest przekreślone. Produkt, którego dziś brak, ma tylko cichszą cenę, bo wróci. */
  nieMa?: "wyprzedane" | "brak";
  naglowek?: "h3" | "h4" | "p";
}) {
  return (
    <div className={s.ramka}>
      <div className={`${s.wiersz} ${nieMa ? s[nieMa] : ""}`}>
        {obraz}
        <Nazwa className={s.nazwa}>
          <Odnosnik href={href} className={s.odnosnik}>{t(nazwa)}</Odnosnik>
        </Nazwa>
        <div className={s.linia}>
          {etykiety}
          {dopisek && <p>{t(dopisek)}</p>}
        </div>
        <p className={s.cena}>{cena !== undefined && zloty(cena)}</p>
        {serce}
      </div>
    </div>
  );
}
