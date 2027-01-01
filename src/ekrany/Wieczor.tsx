import { dane, dzienMiesiac, nazwaDnia, wielka, type WieczorWidok } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { Plyta } from "@/komponenty/Plyta";
import { Serduszko } from "@/komponenty/Serduszko";
import { t, zakres, zloty } from "@/typografia";
import s from "./Wieczor.module.css";
import w from "./wspolne.module.css";

export function Wieczor({ wieczor }: { wieczor: WieczorWidok }) {
  const kuchnia = dane.godzinyDnia("kuchnia", wieczor.data);
  return (
    <Ekran
      tytul={`${wielka(nazwaDnia(wieczor.data))}, ${dzienMiesiac(wieczor.data)}`}
      nadtytul="Milonga"
      wyzej="/milonga"
      obraz={<div className={`${w.scena} ${w.nocna}`}><Plyta className={s.plyta} /></div>}
    >
      {wieczor.odwolany ? (
        <p><strong className={s.odwolane}>Odwołane.</strong> Tej soboty nie tańczymy.</p>
      ) : (
        <>
          <p>Tańczymy w&nbsp;sali restauracji.{wieczor.dlaPoczatkujacych && ` ${t(wieczor.dlaPoczatkujacych)}`}</p>
          <Fakty
            lista={[
              { nazwa: "Tango", wartosc: zakres(wieczor.od, wieczor.do) },
              { nazwa: "Wejście", wartosc: wieczor.cenaWejscia !== undefined && zloty(wieczor.cenaWejscia) },
              { nazwa: "Kuchnia", wartosc: kuchnia && !kuchnia.zamkniete && kuchnia.przedzialy.map((p) => zakres(p.od, p.do)).join(", ") },
            ]}
          />
          <Sekcja tytul="Kto gra">
            {wieczor.dj ? (
              <Lista>
                <li className={s.dj}>
                  <div className={s.opis}>
                    <h3>DJ {wieczor.dj.pseudonim}</h3>
                    {wieczor.dj.opis && <p>{t(wieczor.dj.opis)}</p>}
                  </div>
                  <Serduszko typ="dj" id={wieczor.dj.id} nazwa={`DJ ${wieczor.dj.pseudonim}`} />
                </li>
                {wieczor.muzyka && (
                  <li className={s.opis}>
                    <h3>Muzyka</h3>
                    <p>{t(wieczor.muzyka)}</p>
                  </li>
                )}
              </Lista>
            ) : (
              <p>{t("DJ-a podamy wkrótce.")}</p>
            )}
          </Sekcja>
        </>
      )}
    </Ekran>
  );
}
