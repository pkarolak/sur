"use client";

import { Ekran } from "@/komponenty/Ekran";
import p from "@/komponenty/Przycisk.module.css";
import { t } from "@/typografia";

/** Ekran, który się nie narysował. Nagłówek i pasek zakładek dalej działają. */
export default function Blad({ reset }: { reset: () => void }) {
  return (
    <Ekran tytul="Coś się nie wczytało" wstecz="/restauracja">
      <p style={{ marginBottom: "var(--odstep-xl)" }}>{t("Spróbuj jeszcze raz. Jeśli to nie pomoże, zadzwoń do nas.")}</p>
      <button type="button" className={p.glowny} onClick={reset}>Spróbuj jeszcze raz</button>
    </Ekran>
  );
}
