"use client";

import { HeartIcon } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";
import { DOMYSLNY_TRYB_MAILI, dane, type DanieWidok, type TrybMaili, type TypUlubionego } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { Serduszko } from "@/komponenty/Serduszko";
import { Stan } from "@/komponenty/Stan";
import { StanPusty } from "@/komponenty/StanPusty";
import { WierszDania } from "@/komponenty/WierszDania";
import { WierszProduktu } from "@/komponenty/WierszProduktu";
import p from "@/komponenty/WierszWpisu.module.css";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t } from "@/typografia";
import { ustawMaile, useUlubione } from "@/ulubione/stan";
import s from "./Ulubione.module.css";
import w from "./wspolne.module.css";

const GRUPY: { typ: TypUlubionego; nazwa: string }[] = [
  { typ: "danie", nazwa: "Dania" },
  { typ: "produkt", nazwa: "Ze sklepu" },
  { typ: "roslina", nazwa: "Z upraw" },
  { typ: "dj", nazwa: "DJ-e" },
];

const TRYBY: { id: TrybMaili; nazwa: string }[] = [
  { id: "codziennie", nazwa: "Mail, gdy jest" },
  { id: "gdy-wraca", nazwa: "Mail, gdy wraca" },
];

function WyborMaili({ id, nazwa, tryb }: { id: string; nazwa: string; tryb: TrybMaili }) {
  return (
    <fieldset className={s.maile}>
      <legend className="tylko-czytnik">{`Mail o daniu: ${nazwa}`}</legend>
      <div className={s.przelacznik}>
        {TRYBY.map((x) => (
          <label key={x.id} className={s.tryb}>
            <input type="radio" className="tylko-czytnik" name={`maile-${id}`} checked={tryb === x.id} onChange={() => ustawMaile(id, x.id)} />
            <span>{x.nazwa}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Obok etykiety mieści się tylko krótkie słowo. */
const wKarcie = ({ dzis, jutro }: DanieWidok) => (dzis && jutro ? "dziś i jutro" : dzis ? "dziś" : jutro ? "jutro" : "poza kartą");

const bezSubskrypcji = () => () => {};

export function Ulubione() {
  const ulubione = useUlubione();
  // Zapis z urządzenia znamy dopiero w przeglądarce. Do tego czasu nie pokazujemy pustej listy.
  const gotowe = useSyncExternalStore(bezSubskrypcji, () => true, () => false);
  const grupy = GRUPY.map((g) => ({
    ...g,
    wpisy: ulubione.filter((u) => u.typ === g.typ).flatMap((u) => {
      const stan = dane.stanUlubionego(u.typ, u.id);
      return stan ? [{ ...u, ...stan }] : [];
    }),
  })).filter((g) => g.wpisy.length > 0);

  return (
    <Ekran tytul="Ulubione" nadtytul="Na tym urządzeniu" wstecz="/restauracja">
      {gotowe && grupy.length === 0 && (
        <StanPusty ikona={<HeartIcon size={32} />} tytul="Jeszcze nic tu nie ma">
          <p>{t("Dotknij serca przy daniu, chlebie albo DJ-u. Tu sprawdzisz, kiedy znów będą.")}</p>
        </StanPusty>
      )}
      {gotowe && grupy.map((g) => (
        <Sekcja key={g.typ} tytul={g.nazwa}>
          <Lista>
            {g.wpisy.map((u) => {
              const danie = u.typ === "danie" ? dane.pobierzDanie(u.id) : null;
              const produkt = u.typ === "produkt" ? dane.pobierzProdukt(u.id) : null;
              return (
                <li key={u.id}>
                  {danie ? (
                    <WierszDania danie={danie.danie} pozycja={danie.dzis ?? danie.jutro} notatka={wKarcie(danie)} />
                  ) : produkt ? (
                    <WierszProduktu
                      produkt={produkt}
                      wypiek={dane.dzisiejszyWypiek(u.id)}
                      notatka={dane.czyZamkniete("sklep") ? "sklep zamknięty" : undefined}
                      zeStanem={!dane.czyZamkniete("sklep")}
                    />
                  ) : (
                    <div className={p.wiersz}>
                      <div className={p.srodek}>
                        <p className={p.nazwa}>
                          {u.href ? <Odnosnik href={u.href} className={p.odnosnik}>{t(u.nazwa)}</Odnosnik> : t(u.nazwa)}
                        </p>
                        <p className={p.opis}><Stan jest={u.jest}>{u.stan}</Stan></p>
                      </div>
                      <Serduszko typ={u.typ} id={u.id} nazwa={u.nazwa} />
                    </div>
                  )}
                  {u.typ === "danie" && <WyborMaili id={u.id} nazwa={u.nazwa} tryb={u.maile ?? DOMYSLNY_TRYB_MAILI} />}
                </li>
              );
            })}
          </Lista>
        </Sekcja>
      ))}

      <Sekcja tytul="Wieczorny mail">
        <Lista>
          <li><WierszOdnosnik href="/ulubione/przykladowy-mail" tytul={t("Zobacz, jak będzie wyglądać")} /></li>
        </Lista>
        <p className={w.drobny}>{t("Lista jest tylko w tej przeglądarce i może z niej zniknąć. W pełnej wersji będzie na Twoim koncie.")}</p>
      </Sekcja>
    </Ekran>
  );
}
