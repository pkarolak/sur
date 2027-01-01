"use client";

import { CheckIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { zmienDopisek } from "@/nawigacja/stan";
import { t } from "@/typografia";
import p from "./Przycisk.module.css";
import s from "./Przypis.module.css";

export interface WyborStanu {
  aktualny: string;
  sciezka: string;
  lista: { id: string; nazwa: string }[];
}

/** Jedyna wzmianka o wersji pokazowej na ekranie. Po dotknięciu mówi, co jest prawdziwe, i zmienia porę dnia. */
export function Przypis({ stany, dopisek = "dane przykładowe" }: { stany?: WyborStanu; dopisek?: string }) {
  const arkusz = useRef<HTMLDialogElement>(null);
  const zamknij = () => arkusz.current?.close();

  return (
    <>
      <button type="button" className={s.przypis} aria-haspopup="dialog" onClick={() => arkusz.current?.showModal()}>
        {t(`Wersja pokazowa, ${dopisek}`)}
      </button>
      <dialog
        ref={arkusz}
        className={s.arkusz}
        aria-labelledby="o-pokazie"
        onClick={(e) => {
          if (e.target === e.currentTarget) zamknij();
        }}
      >
        <div className={s.tresc}>
          <h2 id="o-pokazie" className={s.tytul}>Wersja pokazowa</h2>
          {stany && (
            <fieldset className={s.stany}>
              <legend className={s.podtytul}>Pora dnia</legend>
              {stany.lista.map((stan) => (
                <label key={stan.id} className={s.stan}>
                  <input
                    type="radio"
                    name="stan-ekranu"
                    className="tylko-czytnik"
                    checked={stan.id === stany.aktualny}
                    onChange={() => zmienDopisek(stan.id === "dzien" ? stany.sciezka : `${stany.sciezka}?stan=${stan.id}`)}
                  />
                  <span>{stan.nazwa}</span>
                  {stan.id === stany.aktualny && <CheckIcon size={20} weight="bold" aria-hidden="true" />}
                </label>
              ))}
            </fieldset>
          )}
          <h3 className={s.podtytul}>Prawdziwe</h3>
          <p>{t("Adres, telefon, godziny kuchni, sobotnie milongi i wejście za 25 zł, imiona zespołu i DJ-ów. Dania i składniki podało Południe. Zdjęcia dań też są z lokalu, oprócz dwóch zup.")}</p>
          <h3 className={s.podtytul}>Przykładowe</h3>
          <p>{t("Zestaw dań na dziś i jutro, wstępne alergeny, wstęp do karty wzorowany na wpisie Południa, przerwa w kuchni, wypieki, stany w sklepie, uprawy, przepis i to, kto gra w którą sobotę.")}</p>
          <p>{t("Ceny dań są z wpisów Południa z różnych dni. Dorsz, ryba w tom-yum, szparagi, placki z cukinii, leniwe i knedle mają ceny podobnych dań. Zdjęcia zup tom-ka i harira są poglądowe, wygenerowane komputerowo.")}</p>
          <h3 className={s.podtytul}>Propozycje</h3>
          <p>{t("Tytka na piątek, karnet milongowy i klub. Ceny i zasady zatwierdza właściciel.")}</p>
          <button type="button" className={`${p.glowny} ${s.gotowe}`} onClick={zamknij}>Gotowe</button>
        </div>
      </dialog>
    </>
  );
}
