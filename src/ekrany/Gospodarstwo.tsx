import { dane, dzienMiesiac, slowoUprawy, wzglednie, type UprawaWidok } from "@/dane";
import { EkranZakladki } from "@/komponenty/EkranZakladki";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { KartaWyrozniona } from "@/komponenty/KartaWyrozniona";
import { Ksztalt, Rysunek } from "@/komponenty/Rysunek";
import { Serduszko } from "@/komponenty/Serduszko";
import { Stan } from "@/komponenty/Stan";
import p from "@/komponenty/WierszProduktu.module.css";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t } from "@/typografia";
import s from "./Gospodarstwo.module.css";
import w from "./wspolne.module.css";

const WierszUprawy = ({ uprawa: { roslina, stan, ilosc, zbior } }: { uprawa: UprawaWidok }) => (
  <li className={p.wiersz}>
    <Rysunek wpis={roslina.id} przygaszony={stan === "poza-sezonem"} />
    <div className={p.srodek}>
      <p className={p.nazwa}>
        <Odnosnik href={`/gospodarstwo/${roslina.id}`} className={p.odnosnik}>{roslina.nazwa}</Odnosnik>
      </p>
      {ilosc && <p className={p.opis}>{t(ilosc)}</p>}
    </div>
    <div className={p.prawa}>
      <Stan jest={stan === "gotowe" || stan === "zebrane"}>{slowoUprawy(roslina, stan)}</Stan>
      {zbior && <p className={p.uwaga}>{zbior > dane.dzis ? `zbiór ${dzienMiesiac(zbior)}` : wzglednie(dane.dzis, zbior)}</p>}
    </div>
    <Serduszko typ="roslina" id={roslina.id} nazwa={roslina.nazwa} />
  </li>
);

export function Gospodarstwo() {
  const dzisZUpraw = dane.pobierzKarte("dzis")?.zNaszychUpraw ?? [];
  return (
    <EkranZakladki tytul="Gospodarstwo">
      {dzisZUpraw.length > 0 && (
        <KartaWyrozniona ton="zielona" rysunek={<Ksztalt nazwa="salata" />}>
          <h2 className={w.kartaOpis}>{t("Dziś na talerzu z naszych upraw")}</h2>
          <ul className={s.rosliny}>
            {dzisZUpraw.map((r, i) => (
              <li key={r.id}>
                <Odnosnik href={`/gospodarstwo/${r.id}`}>{i ? r.nazwa.toLowerCase() : r.nazwa}</Odnosnik>
                {i < dzisZUpraw.length - 1 && ","}
              </li>
            ))}
          </ul>
        </KartaWyrozniona>
      )}

      {dane.pobierzWydarzenia().map((x) => (
        <Sekcja key={x.id} tytul="Co w polu" obok={dzienMiesiac(x.data)}>
          <p className={s.wiadomosc}><strong>{t(x.tytul)}</strong> {t(x.tresc)}</p>
        </Sekcja>
      ))}

      <Sekcja tytul="Uprawy">
        <Lista>
          {dane.pobierzUprawy().map((u) => <WierszUprawy key={u.roslina.id} uprawa={u} />)}
        </Lista>
      </Sekcja>
    </EkranZakladki>
  );
}
