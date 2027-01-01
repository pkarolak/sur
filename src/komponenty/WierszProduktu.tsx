import { slowoDostepny, type Produkt } from "@/dane";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t, zloty } from "@/typografia";
import { Rysunek } from "./Rysunek";
import { Serduszko } from "./Serduszko";
import { Stan } from "./Stan";
import s from "./WierszProduktu.module.css";

/** Uwaga, np. „od 10:00”, zastępuje słowo o dostępności. Na liście na jutro stanu nie ma, zostaje sama uwaga. */
export const WierszProduktu = ({ produkt, uwaga, zeStanem = true }: { produkt: Produkt; uwaga?: string; zeStanem?: boolean }) => (
  <li className={s.wiersz}>
    <Rysunek wpis={produkt.id} przygaszony={zeStanem && !produkt.dostepny} />
    <div className={s.srodek}>
      <p className={s.nazwa}>
        <Odnosnik href={`/sklep/${produkt.id}`} className={s.odnosnik}>{t(produkt.nazwa)}</Odnosnik>
      </p>
      {produkt.opis && <p className={s.opis}>{t(produkt.opis)}</p>}
    </div>
    <div className={s.prawa}>
      {produkt.cena !== undefined && <p className={s.cena}>{zloty(produkt.cena)}</p>}
      {zeStanem ? (
        <Stan jest={produkt.dostepny}>
          {uwaga && <span className="tylko-czytnik">{`${slowoDostepny(produkt)}, `}</span>}
          {uwaga ?? slowoDostepny(produkt)}
        </Stan>
      ) : (
        uwaga && <p className={s.uwaga}>{uwaga}</p>
      )}
    </div>
    <Serduszko typ="produkt" id={produkt.id} nazwa={produkt.nazwa} />
  </li>
);
