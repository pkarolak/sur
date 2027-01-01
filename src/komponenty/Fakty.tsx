import type { ReactNode } from "react";
import s from "./Fakty.module.css";

/** Krótkie dane wpisu: nazwa po lewej, wartość po prawej. Puste pola nie są pokazywane. */
export function Fakty({ lista }: { lista: { nazwa: string; wartosc?: ReactNode; dopisek?: ReactNode }[] }) {
  const pelne = lista.filter((f) => f.wartosc);
  if (!pelne.length) return null;
  return (
    <dl className={s.fakty}>
      {pelne.map((f) => (
        <div key={f.nazwa}>
          <dt>{f.nazwa}</dt>
          <dd>
            {f.wartosc}
            {f.dopisek && <small>{f.dopisek}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
