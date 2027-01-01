import type { CSSProperties } from "react";
import s from "./Przelacznik.module.css";

/** Kilka możliwości obok siebie, zawsze wybrana jest jedna. Jeden znacznik przesuwa się między nimi. */
export function Przelacznik<T extends string>({ opis, nazwa, opcje, wybrana, zmien }: {
  /** Nazwa grupy dla czytnika ekranu. */
  opis: string;
  nazwa: string;
  opcje: readonly { id: T; nazwa: string }[];
  wybrana: T;
  zmien: (id: T) => void;
}) {
  const ktora = opcje.findIndex((o) => o.id === wybrana);
  return (
    <fieldset className={s.grupa}>
      <legend className="tylko-czytnik">{opis}</legend>
      <div className={s.przelacznik} style={{ "--ile": opcje.length, "--ktora": ktora } as CSSProperties}>
        {opcje.map((o) => (
          <label key={o.id} className={s.opcja}>
            <input type="radio" className="tylko-czytnik" name={nazwa} checked={o.id === wybrana} onChange={() => zmien(o.id)} />
            <span>{o.nazwa}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
