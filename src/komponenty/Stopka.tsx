import { dane, dzienMiesiac } from "@/dane";
import { LOKAL } from "@/lokal";
import { t, zakres } from "@/typografia";
import { Lista, Sekcja, WierszOdnosnik } from "./Karta";
import k from "./Karta.module.css";
import { Rozwijane } from "./Rozwijane";
import s from "./Stopka.module.css";

const DNI = ["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela"];

/** Dół każdej zakładki: dokąd przyjść, gdzie zadzwonić i do której gotują. Cały tydzień jest po rozwinięciu. */
export function Stopka({ kuchniaZamknieta = false }: { kuchniaZamknieta?: boolean }) {
  const { wiersze, wyjatki } = dane.pobierzTydzienKuchni();
  const dzis = dane.godzinyDnia("kuchnia", dane.dzis);
  return (
    <Sekcja tytul="Adres i godziny">
      <Lista>
        <li>
          <a className={k.wiersz} href={LOKAL.mapa} target="_blank" rel="noreferrer">
            <span className={k.srodek}>
              <span className={k.nazwa}>{LOKAL.ulica}</span>
              <span className={k.opis}>{LOKAL.miasto}</span>
            </span>
            <span className={s.akcja}>Mapa<span className="tylko-czytnik">, otwiera nową kartę</span></span>
          </a>
        </li>
        <li>
          <a className={k.wiersz} href={LOKAL.telefonOdnosnik}>
            <span className={k.srodek}>
              <span className={k.nazwa}>{LOKAL.telefon}</span>
              <span className={k.opis}>{t(dane.informacja("rezerwacje") ?? "")}</span>
            </span>
            <span className={s.akcja}>Zadzwoń</span>
          </a>
        </li>
        <li>
          <Rozwijane
            className={`${k.wiersz} ${s.kuchnia}`}
            przycisk={
              <>
                <span className={k.srodek}><span className={k.nazwa}>Kuchnia dziś</span></span>
                <span className={k.prawa}>
                  {kuchniaZamknieta || !dzis || dzis.zamkniete ? "zamknięta" : dzis.przedzialy.map((p) => zakres(p.od, p.do)).join(", ")}
                </span>
              </>
            }
          >
            <dl className={s.godziny}>
              {wiersze.map(({ dni: [od, doDnia], godziny, potwierdzone }) => (
                <div key={od}>
                  <dt>{od === doDnia ? DNI[od - 1] : `${DNI[od - 1]}–${DNI[doDnia - 1]}`}{!potwierdzone && ", do potwierdzenia"}</dt>
                  <dd>{zakres(godziny.od, godziny.do)}</dd>
                </div>
              ))}
              {wyjatki.map((w) => (
                <div key={w.data}>
                  <dt>{[dzienMiesiac(w.data), w.powod].filter(Boolean).join(", ")}</dt>
                  <dd>{zakres(w.godziny.od, w.godziny.do)}</dd>
                </div>
              ))}
            </dl>
          </Rozwijane>
        </li>
        <li>
          <WierszOdnosnik href="/klub" tytul="Klub Południa" opis={t("Pomysł na kartę stałego gościa")} />
        </li>
      </Lista>
    </Sekcja>
  );
}
