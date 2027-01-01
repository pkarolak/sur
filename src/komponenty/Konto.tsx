"use client";

import { HeartIcon, IdentificationCardIcon, UserIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { konto, OSOBA_POKAZU } from "@/pamiec/konto";
import { t } from "@/typografia";
import { useUlubione } from "@/ulubione/stan";
import { Arkusz, type UchwytArkusza } from "./Arkusz";
import { Lista, WierszOdnosnik } from "./Karta";
import e from "./Ekran.module.css";
import p from "./Przycisk.module.css";
import s from "./Konto.module.css";

/** Pokazowe logowanie i konto na jednym arkuszu. Ulubione są tu także bez logowania. */
export function Konto() {
  const arkusz = useRef<UchwytArkusza>(null);
  const tytul = useRef<HTMLHeadingElement>(null);
  const zalogowany = konto.useWybor() !== null;
  const ile = useUlubione().length;

  const zmien = (nowe: "pokazowe" | null) => {
    konto.ustaw(nowe);
    // Dotknięty przycisk znika, więc fokus przechodzi na tytuł, który mówi, co się zmieniło.
    tytul.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        className={`szklo ${e.okragly}`}
        data-ksztalt="kolo"
        data-przycisk="konto"
        aria-haspopup="dialog"
        aria-label={zalogowany ? "Konto" : "Zaloguj"}
        onClick={() => arkusz.current?.otworz()}
      >
        <UserIcon size={22} weight={zalogowany ? "fill" : "regular"} className={zalogowany ? e.pelne : undefined} aria-hidden="true" />
      </button>
      <Arkusz ref={arkusz} tytul="konto-tytul">
        <div className={s.tresc}>
          <div className={s.gora}>
            {zalogowany && <span className={s.awatar} aria-hidden="true">{OSOBA_POKAZU[0]}</span>}
            <div>
              <h2 id="konto-tytul" ref={tytul} tabIndex={-1} className={s.tytul}>{zalogowany ? OSOBA_POKAZU : "Zaloguj się"}</h2>
              <p className={s.opis}>
                {t(zalogowany
                  ? "Konto pokazowe"
                  : `W pełnej wersji podasz adres e-mail i kod z wiadomości. Tu wchodzisz od razu jako ${OSOBA_POKAZU}, osoba na potrzeby pokazu.`)}
              </p>
            </div>
          </div>
          {!zalogowany && <button type="button" className={p.glowny} onClick={() => zmien("pokazowe")}>Zaloguj jako {OSOBA_POKAZU}</button>}
          <Lista className={s.lista}>
            <li>
              <WierszOdnosnik
                href="/ulubione"
                lewa={<HeartIcon size={24} aria-hidden="true" />}
                tytul="Ulubione"
                opis={zalogowany ? undefined : "Działają też bez logowania"}
                prawa={ile || undefined}
              />
            </li>
            {zalogowany && (
              <li><WierszOdnosnik href="/klub" lewa={<IdentificationCardIcon size={24} aria-hidden="true" />} tytul="Klub Południa" /></li>
            )}
          </Lista>
          {zalogowany && <button type="button" className={`${p.glowny} ${p.spokojny}`} onClick={() => zmien(null)}>Wyloguj</button>}
        </div>
      </Arkusz>
    </>
  );
}
