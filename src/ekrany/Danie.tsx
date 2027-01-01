"use client";

import { Fragment } from "react";
import { dane, slowoUprawy, wielka, type Id, type PozycjaWidok } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Etykiety } from "@/komponenty/Etykiety";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { Rysunek } from "@/komponenty/Rysunek";
import { Serduszko } from "@/komponenty/Serduszko";
import { Stan } from "@/komponenty/Stan";
import { ZdjecieDania } from "@/komponenty/ZdjecieDania";
import { t, zloty } from "@/typografia";
import s from "./Danie.module.css";
import w from "./wspolne.module.css";

const wKarcie = (pozycja: PozycjaWidok | undefined, kiedy: string) => {
  if (!pozycja) return <Stan jest={false}>{t(`nie ma ${kiedy} w karcie`)}</Stan>;
  if (pozycja.stan === "wyprzedane") return <Stan jest={false}>wyprzedane</Stan>;
  return <Stan jest>{pozycja.odGodziny ? `w karcie od ${pozycja.odGodziny}` : "w karcie"}</Stan>;
};

export function Danie({ id }: { id: Id }) {
  const { danie, grupa, dzis, jutro, zUpraw, alergeny } = dane.pobierzDanie(id)!;
  const pozycja = dzis ?? jutro;
  const { cena, wielkosc, druga } = pozycja?.cena === undefined ? danie : pozycja;
  const ceny = cena === undefined ? [] : [{ cena, wielkosc }, ...(druga ? [druga] : [])];

  return (
    <Ekran
      tytul={t(danie.nazwa)}
      nadtytul={grupa}
      podTytulem={<Etykiety oznaczenie={pozycja?.stan === "jest" ? pozycja.oznaczenie : undefined} cechy={danie.cechy} />}
      karta="restauracja"
      obraz={danie.zdjecie && <ZdjecieDania danie={danie} rozmiar="duze" />}
      serce={<Serduszko naSzkle typ="danie" id={danie.id} nazwa={danie.nazwa} />}
    >
      {ceny.length > 0 && (
        <p className={s.ceny}>
          {ceny.map((c) => (
            <Fragment key={c.cena}>
              <span className={s.cena}>
                {zloty(c.cena)}
                {c.wielkosc && <small>{c.wielkosc}</small>}
              </span>{" "}
            </Fragment>
          ))}
        </p>
      )}

      <Sekcja tytul="Skład">
        <p className={w.opis}>{t(danie.skladniki.join(", "))}</p>
      </Sekcja>

      <Sekcja tytul="Alergeny">
        <ul className={s.alergeny}>
          {alergeny.map((a) => <li key={a}>{wielka(a)}</li>)}
        </ul>
      </Sekcja>

      {zUpraw.length > 0 && (
        <Sekcja tytul="Z naszych upraw">
          <Lista>
            {zUpraw.map((r) => {
              const uprawa = dane.uprawaRosliny(r.id);
              return (
                <li key={r.id}>
                  <WierszOdnosnik
                    href={`/gospodarstwo/${r.id}`}
                    lewa={<Rysunek wpis={r.id} />}
                    tytul={r.nazwa}
                    opis={uprawa && wielka(slowoUprawy(r, uprawa.stan))}
                  />
                </li>
              );
            })}
          </Lista>
        </Sekcja>
      )}

      <Sekcja tytul="W karcie">
        <div className={s.wKarcie}>
          <Fakty
            lista={[
              { nazwa: "Dziś", wartosc: wKarcie(dzis, "dziś") },
              { nazwa: "Jutro", wartosc: wKarcie(jutro, "jutro") },
            ]}
          />
        </div>
      </Sekcja>
    </Ekran>
  );
}
