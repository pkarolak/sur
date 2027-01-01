"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import s from "./Dymek.module.css";

interface Tresc {
  klucz: number;
  tekst: string;
  akcja?: { podpis: string; wykonaj: () => void };
}

let tresc: Tresc | null = null;
let licznik = 0;
const sluchacze = new Set<() => void>();
const ustaw = (nowa: Tresc | null) => {
  tresc = nowa;
  sluchacze.forEach((f) => f());
};

/** Krótka odpowiedź na działanie gościa, nad paskiem zakładek. */
export const pokazDymek = (tekst: string, akcja?: Tresc["akcja"]) => ustaw({ klucz: ++licznik, tekst, akcja });

export function Dymek() {
  const obecna = useSyncExternalStore(
    (f) => {
      sluchacze.add(f);
      return () => sluchacze.delete(f);
    },
    () => tresc,
    () => null,
  );
  const [zatrzymany, setZatrzymany] = useState(false);

  useEffect(() => {
    if (!obecna || zatrzymany) return;
    const id = window.setTimeout(() => ustaw(null), obecna.akcja ? 6000 : 2200);
    return () => window.clearTimeout(id);
  }, [obecna, zatrzymany]);

  return (
    <div className={s.miejsce} role="status">
      {obecna && (
        <div
          key={obecna.klucz}
          className={`szklo szklo-geste ${s.dymek}`}
          onFocus={() => setZatrzymany(true)}
          onBlur={() => setZatrzymany(false)}
          onPointerEnter={() => setZatrzymany(true)}
          onPointerLeave={() => setZatrzymany(false)}
        >
          <span>{obecna.tekst}</span>
          {obecna.akcja && (
            <button
              type="button"
              className={s.akcja}
              onClick={() => {
                obecna.akcja?.wykonaj();
                setZatrzymany(false);
                ustaw(null);
              }}
            >
              {obecna.akcja.podpis}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
