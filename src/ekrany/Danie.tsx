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

const UWAGI = { LIMIT: "mała liczba porcji", OSTATNI: "ostatnie porcje", NOWOŚĆ: "nowość" };
const uwaga = (p?: PozycjaWidok) => (p?.stan === "jest" && p.oznaczenie ? UWAGI[p.oznaczenie] : undefined);

export function Danie({ id }: { id: Id }) {
  const { danie, grupa, dzis, jutro, zUpraw, alergeny } = dane.pobierzDanie(id)!;
  const pozycja = dzis ?? jutro;
  const cena = pozycja?.cena ?? danie.cena;
  const ceny = cena === undefined ? [] : [{ cena, wielkosc: pozycja?.wielkosc }, ...(pozycja?.druga ? [pozycja.druga] : [])];
  const potwierdzone = danie.alergeny?.stan === "potwierdzone";
  const niepelny = danie.brakuje !== undefined;

  return (
    <Ekran
      tytul={t(danie.nazwa)}
      nadtytul={grupa}
      podTytulem={<Etykiety danie={danie} pozycja={pozycja} />}
      wyzej="/restauracja"
      obraz={
        danie.zdjecie && (
          <figure className={s.zdjecie}>
            <ZdjecieDania danie={danie} duze />
            {danie.zdjecie.zrodlo === "pogladowe" && <figcaption className={s.podpis}>Zdjęcie poglądowe</figcaption>}
          </figure>
        )
      }
      przyTytule={<Serduszko typ="danie" id={danie.id} nazwa={danie.nazwa} />}
    >
      {ceny.length > 0 ? (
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
      ) : (
        <p className={s.bezCeny}>Cenę dopisze kuchnia.</p>
      )}

      <Sekcja tytul="Skład">
        {danie.skladniki ? (
          <p className={w.opis}>{t(danie.skladniki.join(", "))}</p>
        ) : (
          <p className={s.drugi}>{t("Skład dopisze kuchnia.")}</p>
        )}
        {danie.brakuje && (
          <p className={s.niepelny}>{t(`Skład niepełny, brakuje w nim ${danie.brakuje}. Zapytaj w kuchni.`)}</p>
        )}
      </Sekcja>

      <Sekcja tytul="Alergeny">
        {niepelny && alergeny.length > 0 && (
          <p className={s.przedLista}>{t("Lista jest niepełna, tak jak skład. Na razie wynikają z niego:")}</p>
        )}
        {alergeny.length > 0 && (
          <ul className={s.alergeny}>
            {alergeny.map((a) => (
              <li key={a.nazwa}>
                <strong>{wielka(a.nazwa)}</strong>
                {a.skladniki.length > 0 && <span>{t(a.skladniki.join(", "))}</span>}
                {a.uwaga && <p>{t(a.uwaga)}</p>}
              </li>
            ))}
          </ul>
        )}
        <p className={s.drugi}>
          {t(
            potwierdzone
              ? "Listę podała kuchnia. W razie wątpliwości zapytaj w kuchni."
              : niepelny
                ? alergeny.length > 0
                  ? "Kuchnia jeszcze tego nie potwierdziła. Przy alergii zapytaj w kuchni."
                  : "Nie podajemy ich, bo skład jest niepełny. Przy alergii zapytaj w kuchni."
                : alergeny.length > 0
                  ? "To wstępna lista na podstawie składników. Kuchnia jej jeszcze nie potwierdziła i może być niepełna. Przy alergii zapytaj w kuchni."
                  : "Kuchnia jeszcze ich nie podała. Przy alergii zapytaj w kuchni.",
          )}
        </p>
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
              {
                nazwa: "Dziś",
                wartosc: wKarcie(dzis, "dziś"),
                dopisek: uwaga(dzis),
              },
              { nazwa: "Jutro", wartosc: wKarcie(jutro, "jutro"), dopisek: jutro && [uwaga(jutro), "może się zmienić"].filter(Boolean).join(", ") },
            ]}
          />
        </div>
      </Sekcja>
    </Ekran>
  );
}
