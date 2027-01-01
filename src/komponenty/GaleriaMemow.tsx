"use client";

import { useRef } from "react";
import { dzienMiesiac, type MemWidok } from "@/dane";
import { obrazMemu } from "./obrazMemu";
import { Podglad, type UchwytPodgladu } from "./Podglad";
import s from "./GaleriaMemow.module.css";

/** Siatka wszystkich memów albo sam dzisiejszy, w całości. W obu dotknięcie otwiera podgląd, w którym można przejść do pozostałych. */
export function GaleriaMemow({ memy, siatka = false }: { memy: MemWidok[]; siatka?: boolean }) {
  const podglad = useRef<UchwytPodgladu>(null);
  const miniatura = (mem: MemWidok, nr: number) => (
    <button type="button" className={siatka ? s.pole : s.kafel} aria-haspopup="dialog" onClick={() => podglad.current?.otworz(nr)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        {...obrazMemu(mem.obraz, siatka ? "(min-width: 768px) 200px, 33vw" : "(min-width: 768px) 600px, 100vw")}
        alt={mem.obraz.alt}
        loading={siatka ? "eager" : "lazy"}
        decoding="async"
        data-mem={mem.id}
      />
      {siatka && <span className="tylko-czytnik">{dzienMiesiac(mem.data)}</span>}
    </button>
  );
  return (
    <>
      {siatka ? <ul className={s.siatka}>{memy.map((m, i) => <li key={m.id}>{miniatura(m, i)}</li>)}</ul> : miniatura(memy[0], 0)}
      <Podglad ref={podglad} memy={memy} />
    </>
  );
}
