import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { ComponentProps, ReactNode } from "react";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import s from "./Karta.module.css";

/** Lista wprost na tle ekranu. Wiersze dzieli cienka kreska, a dane stoją po prawej. */
export const Lista = ({ className = "", ...reszta }: ComponentProps<"ul">) => (
  <ul className={`${s.lista} ${className}`} {...reszta} />
);

export function Sekcja({ tytul, obok, poziom = 2, id, children }: {
  tytul: string;
  obok?: ReactNode;
  poziom?: 2 | 3;
  id?: string;
  children: ReactNode;
}) {
  const Naglowek = poziom === 2 ? "h2" : "h3";
  return (
    <section className={poziom === 2 ? s.sekcja : s.podsekcja} id={id}>
      <div className={s.naglowek}>
        <Naglowek tabIndex={id ? -1 : undefined} className={poziom === 2 ? s.tytul : s.podtytul}>{tytul}</Naglowek>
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
