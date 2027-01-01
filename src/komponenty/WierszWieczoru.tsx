import { miesiacKrotko, nazwaDnia, numerDnia, type WieczorWidok } from "@/dane";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t, zloty } from "@/typografia";
import { Serduszko } from "./Serduszko";
import p from "./WierszProduktu.module.css";
import s from "./WierszWieczoru.module.css";

export const obsada = (w: WieczorWidok) =>
  w.dje.length ? w.dje.map((d) => `DJ ${d.pseudonim}`).join(", ") : "Obsadę podamy wkrótce";

/** Sobota na liście milong. Odwołana zostaje na swoim miejscu, a zamiast ceny ma słowo „odwołane”. */
export const WierszWieczoru = ({ wieczor: w }: { wieczor: WieczorWidok }) => (
  <li className={`${p.wiersz} ${p.miejsceNaSerce} ${w.odwolany ? s.odwolany : ""}`}>
    <span className={s.data} aria-hidden="true">
      <span className={s.numer}>{numerDnia(w.data)}</span>
      <span className={s.miesiac}>{miesiacKrotko(w.data)}</span>
    </span>
    <div className={p.srodek}>
      <p className={`${p.nazwa} ${w.dje.length ? "" : s.bezObsady}`}>
        <Odnosnik href={`/milonga/${w.data}`} className={p.odnosnik}>
          <span className="tylko-czytnik">{`${nazwaDnia(w.data)}, ${numerDnia(w.data)} ${miesiacKrotko(w.data)}: `}</span>
          {obsada(w)}
        </Odnosnik>
      </p>
      {w.muzyka && !w.odwolany && <p className={p.opis}>{t(w.muzyka)}</p>}
    </div>
    <div className={p.prawa}>
      {w.odwolany ? (
        <p className={s.slowo}>odwołane</p>
      ) : (
        <>
          {w.cenaWejscia !== undefined && <p className={p.cena}>{zloty(w.cenaWejscia)}</p>}
          <p className={p.uwaga}>{w.od}</p>
        </>
      )}
    </div>
    {w.dje.length === 1 && <Serduszko typ="dj" id={w.dje[0].id} nazwa={`DJ ${w.dje[0].pseudonim}`} />}
  </li>
);
