"use client";

import { dane } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { ZnakPoludnia } from "@/komponenty/ZnakPoludnia";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t, zloty } from "@/typografia";
import s from "./PrzykladowyMail.module.css";

/** Stała treść pokazu. W pełnej wersji mail powstanie z ulubionych gościa. */
export function PrzykladowyMail() {
  const danie = dane.pobierzKarte("jutro")!.grupy.flatMap((g) => g.pozycje).find((p) => p.danie.id === "poledwiczka-z-salata")!;
  const wypiek = dane.pobierzWypieki("jutro")!.wypieki.find((x) => x.produkt.id === "chachalki")!;
  const dymka = dane.stanUlubionego("roslina", "dymka")!;
  const mila = dane.stanUlubionego("dj", "mila")!;
  const pozycje = [
    { href: `/restauracja?stan=wieczor#jutro-${danie.danie.id}`, nazwa: danie.danie.nazwa, prawa: zloty(danie.cena) },
    { href: `/sklep/${wypiek.produkt.id}`, nazwa: wypiek.produkt.nazwa, prawa: wypiek.uwaga },
    { href: dymka.href!, nazwa: dymka.nazwa, prawa: dymka.stan },
    { href: mila.href!, nazwa: mila.nazwa, prawa: mila.stan },
  ];
  return (
    <Ekran tytul="Wieczorny mail" nadtytul="Ulubione" wyzej="/ulubione" przypis="niczego nie wysyłamy">
      <article className={s.mail}>
        <div className={s.koperta}>
          <ZnakPoludnia className={s.znak} />
          <div>
            <p className={s.nadawca}>Południe</p>
            <p className={s.drobny}>do Oli, {dane.ustawienia.godziny["dzien-wczesniej"].mailGlowny}</p>
          </div>
        </div>
        <h2 className={s.temat}>{t("Jutro polędwiczka z sałatą i chachałki")}</h2>
        <ul>
          {pozycje.map((x) => (
            <li key={x.href} className={s.pozycja}>
              <Odnosnik href={x.href}>{t(x.nazwa)}</Odnosnik>
              {x.prawa && <span>{x.prawa}</span>}
            </li>
          ))}
        </ul>
        <p className={`${s.stopka} ${s.drobny}`}>{t("Jutrzejsze menu może się zmienić. O czym piszemy, ustawisz w Ulubionych.")}</p>
      </article>
    </Ekran>
  );
}
