import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { ComponentProps, ReactNode } from "react";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import s from "./Karta.module.css";

/** Lista wprost na tle ekranu. Wiersze dzieli cienka kreska, a dane stoją po prawej. */
export const Lista = ({ className = "", ...reszta }: ComponentProps<"ul">) => (
  <ul className={`${s.lista} ${className}`} {...reszta} />
);

export function Sekcja({ tytul, href, obok, poziom = 2, id, children }: {
  tytul: string;
  /** Cała sekcja prowadzi wtedy w jedno miejsce, a przy nagłówku stoi strzałka. */
  href?: string;
  obok?: ReactNode;
  poziom?: 2 | 3;
  id?: string;
  children: ReactNode;
}) {
  const Naglowek = poziom === 2 ? "h2" : "h3";
  return (
    <section className={`${poziom === 2 ? s.sekcja : s.podsekcja} ${href ? s.prowadzi : ""}`} id={id} data-wiersz={href && ""}>
      <div className={s.naglowek}>
        <Naglowek tabIndex={id ? -1 : undefined} className={poziom === 2 ? s.tytul : s.podtytul}>
          {href ? (
            <Odnosnik href={href} className={s.wNaglowku}>
              {tytul}
              <CaretRightIcon size={18} weight="bold" className={s.strzalka} aria-hidden="true" />
            </Odnosnik>
          ) : tytul}
        </Naglowek>
        {obok && <span className={s.obok}>{obok}</span>}
      </div>
      {children}
    </section>
  );
}

/** Wiersz prowadzący do innego ekranu. `lewa` to rysunek, `prawa` to cena, stan albo godzina. */
export const WierszOdnosnik = ({ href, lewa, tytul, opis, prawa }: {
  href: string;
  lewa?: ReactNode;
  tytul: ReactNode;
  opis?: ReactNode;
  prawa?: ReactNode;
}) => (
  <Odnosnik href={href} className={s.wiersz} data-wiersz="">
    {lewa}
    <span className={s.srodek}>
      <span className={s.nazwa}>{tytul}</span>
      {opis && <span className={s.opis}>{opis}</span>}
    </span>
    {prawa && <span className={s.prawa}>{prawa}</span>}
    <CaretRightIcon size={14} weight="bold" className={s.strzalka} aria-hidden="true" />
  </Odnosnik>
);
