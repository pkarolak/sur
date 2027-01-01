"use client";

import { useRef, useState } from "react";
import { spokojnyRuch } from "@/nawigacja/przejscia";
import { t } from "@/typografia";
import p from "../Przycisk.module.css";
import { ZnakPoludnia } from "../ZnakPoludnia";
import s from "./KarnetZPolami.module.css";

const DOSZLO = ["lampki nad parkietem", "światła w oknach", "druga girlanda", "gwiazdy", "bandoneon i światło na parkiecie"];

/**
 * Pola wejść pod obrazkiem. Przycisk prowadzącego odbija wejście w pierwszym wolnym polu.
 * Stan żyje tylko na tym ekranie, więc odświeżenie przywraca pełny karnet.
 */
export function KarnetZPolami({ razem, odbite, zmien }: { razem: number; odbite: number; zmien: (ile: number) => void }) {
  const [ruszony, setRuszony] = useState(false);
  const odNowa = useRef<HTMLButtonElement>(null);
  const pelny = odbite === razem;

  const odbij = () => {
    // To, co przybywa na obrazku, ma być widać także wtedy, gdy gość trochę przewinął.
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: spokojnyRuch() ? "instant" : "smooth" });
    setRuszony(true);
    zmien(odbite + 1);
    // Wyłączony przycisk gubi fokus klawiatury.
    if (odbite + 1 === razem) window.setTimeout(() => odNowa.current?.focus({ preventScroll: true }));
  };

  return (
    <section aria-label="Wejścia" className={s.modul}>
      <div className={s.gora}>
        <p className={s.licznik} aria-live="polite">
          {t(`Zostało ${razem - odbite} z ${razem} wejść`)}
          {odbite > 0 && <span className="tylko-czytnik">{`. Na obrazku doszło: ${DOSZLO[odbite - 1]}.`}</span>}
        </p>
        {odbite > 0 && (
          <button ref={odNowa} type="button" className={`${p.tekstowy} ${s.odNowa}`} onClick={() => zmien(0)}>Od nowa</button>
        )}
      </div>
      <ol className={s.pola} aria-hidden="true">
        {Array.from({ length: razem }, (_, i) => (
          <li key={i} className={s.pole} data-odbite={i < odbite || undefined} data-nowe={(ruszony && i === odbite - 1) || undefined}>
            {i < odbite ? <span className={s.stempel}><ZnakPoludnia /></span> : i + 1}
          </li>
        ))}
      </ol>
      <button type="button" className={`${p.glowny} ${p.spokojny}`} disabled={pelny} onClick={odbij}>
        {pelny ? "Wszystkie wejścia odbite" : "Odbij wejście"}
      </button>
    </section>
  );
}
