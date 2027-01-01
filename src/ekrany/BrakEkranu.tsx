"use client";

import { useSyncExternalStore } from "react";
import { Ekran } from "@/komponenty/Ekran";
import p from "@/komponenty/Przycisk.module.css";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { ZAKLADKI, zakladkaAdresu } from "@/nawigacja/zakladki";
import { t } from "@/typografia";
import s from "./BrakEkranu.module.css";

const bezSubskrypcji = () => () => {};

/** Nieistniejący adres prowadzi do zakładki, do której najbardziej pasuje. */
export function BrakEkranu() {
  const sciezka = useSyncExternalStore(bezSubskrypcji, () => window.location.pathname, () => "/");
  const zakladka = ZAKLADKI.find((z) => z.id === (zakladkaAdresu(sciezka) ?? "poludnie"))!;
  return (
    <Ekran tytul="Nie ma takiej strony" wstecz={zakladka.href}>
      <p>{t("Adres mógł się zmienić albo ma literówkę.")}</p>
      <Odnosnik href={zakladka.href} className={`${p.glowny} ${s.dalej}`}>{zakladka.nazwa}</Odnosnik>
    </Ekran>
  );
}
