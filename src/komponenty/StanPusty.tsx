import type { ReactNode } from "react";
import s from "./StanPusty.module.css";

export const StanPusty = ({ ikona, tytul, children }: { ikona: ReactNode; tytul: string; children?: ReactNode }) => (
  <div className={s.pusty}>
    <span className={s.ikona} aria-hidden="true">{ikona}</span>
    <h2 className={s.tytul}>{tytul}</h2>
    {children && <div className={s.opis}>{children}</div>}
  </div>
);
