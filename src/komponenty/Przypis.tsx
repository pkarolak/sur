"use client";

import { CheckIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { zmienDopisek } from "@/nawigacja/stan";
import { t } from "@/typografia";
import { Arkusz, type UchwytArkusza } from "./Arkusz";
import p from "./Przycisk.module.css";
import s from "./Przypis.module.css";

export interface WyborStanu {
  aktualny: string;
  sciezka: string;
  lista: { id: string; nazwa: string }[];
}

/** Jedyna wzmianka o wersji pokazowej na ekranie. Po dotknięciu mówi, co jest prawdziwe, i zmienia porę dnia. */
export function Przypis({ stany, dopisek = "dane przykładowe" }: { stany?: WyborStanu; dopisek?: string }) {
  const arkusz = useRef<UchwytArkusza>(null);
  const zamknij = () => arkusz.current?.zamknij();

  return (
    <>
      <button type="button" className={s.przypis} aria-haspopup="dialog" onClick={() => arkusz.current?.otworz()}>
        {t(`Wersja pokazowa, ${dopisek}`)}
      </button>
      <Arkusz ref={arkusz} tytul="o-pokazie">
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
          <p>{t("Adres, telefon, godziny kuchni, sobotnie milongi i wejście za 25 zł, imiona zespołu i DJ-ów. Nazwy dań i ich zdjęcia, oprócz dwóch zup. Dzisiejszy mem.")}</p>
          <h3 className={s.podtytul}>Przykładowe</h3>
          <p>{t("Zestaw dań na dziś i jutro, powitanie wzorowane na wpisie Południa, przerwa w kuchni, wypieki, stany w sklepie, uprawy, przepis i to, kto gra w którą sobotę. Sześć starszych memów to zdjęcia dań z Południa z dopisanym zdaniem.")}</p>
          <p>{t("Ceny dań są z wpisów Południa z różnych dni. Dorsz, ryba w tom-yum, szparagi, placki z cukinii, leniwe i knedle mają ceny podobnych dań. W sklepie prawdziwa jest tylko cena Tytki dobroci z pola.")}</p>
          <p>{t("Składy, alergeny i zdjęcia obu zup też są przykładowe.")}</p>
          <h3 className={s.podtytul}>Propozycje</h3>
          <p>{t("Tytka na piątek, karnet na milongę, promocja miesiąca i klub. Ceny i zasady zatwierdza właściciel.")}</p>
          <button type="button" className={`${p.glowny} ${s.gotowe}`} onClick={zamknij}>Gotowe</button>
        </div>
      </Arkusz>
    </>
  );
}
