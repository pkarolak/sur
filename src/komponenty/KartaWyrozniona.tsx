import type { ReactNode } from "react";
import s from "./KartaWyrozniona.module.css";

/** Jedna barwna karta na zakładce. Tekst i rysunek mają osobne miejsca, więc nigdy na siebie nie wchodzą. */
export const KartaWyrozniona = ({ ton, rysunek, wspolny, children }: {
  ton: "ceglana" | "zielona" | "nocna";
  rysunek: ReactNode;
  /** Ten sam klucz ma duży rysunek na ekranie szczegółów. */
  wspolny?: string;
  children: ReactNode;
}) => (
  <div className={`${s.karta} ${s[ton]}`} data-wiersz="">
    <div className={s.tresc}>{children}</div>
    <div className={s.rysunek} data-wspolny={wspolny} aria-hidden="true">{rysunek}</div>
  </div>
);
