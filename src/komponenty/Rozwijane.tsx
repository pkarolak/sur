"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import { useId, useState, type ReactNode } from "react";
import s from "./Rozwijane.module.css";

/** Przycisk i treść, która płynnie wysuwa się pod nim. Klasa przycisku decyduje, czy to pigułka, czy cały wiersz. */
export function Rozwijane({ przycisk, className, children }: { przycisk: ReactNode; className: string; children: ReactNode }) {
  const [otwarte, setOtwarte] = useState(false);
  const id = useId();
  return (
    <>
      <button type="button" className={className} aria-expanded={otwarte} aria-controls={id} onClick={() => setOtwarte(!otwarte)}>
        {przycisk}
        <CaretDownIcon size={14} weight="bold" className={s.strzalka} aria-hidden="true" />
      </button>
      <div id={id} className={s.panel} data-otwarte={otwarte || undefined} inert={!otwarte}>
        <div className={s.srodek}>{children}</div>
      </div>
    </>
  );
}
