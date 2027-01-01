import { dane } from "@/dane";
import { EkranZakladki } from "@/komponenty/EkranZakladki";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { KartaWyrozniona } from "@/komponenty/KartaWyrozniona";
import { Plyta } from "@/komponenty/Plyta";
import { WierszWieczoru } from "@/komponenty/WierszWieczoru";
import { t, zakres, zloty } from "@/typografia";
import w from "./wspolne.module.css";

export function Milonga() {
  const wieczory = dane.pobierzWieczory();
  const pierwszy = wieczory[0];
  const karnet = dane.pobierzKarnet();
  return (
    <EkranZakladki tytul="Milonga">
      <KartaWyrozniona ton="nocna" rysunek={<Plyta />}>
        <h2 className={w.kartaTytul}>{t("Tango w każdą sobotę")}</h2>
        <p className={w.kartaDane}>
          <strong>{zakres(pierwszy.od, pierwszy.do)}</strong>
          {pierwszy.cenaWejscia !== undefined && `wejście ${zloty(pierwszy.cenaWejscia)}`}
        </p>
      </KartaWyrozniona>

      <Sekcja tytul="Najbliższe soboty">
        <Lista>
          {wieczory.map((x) => <WierszWieczoru key={x.data} wieczor={x} />)}
        </Lista>
      </Sekcja>

      <Sekcja tytul="Przychodzisz częściej">
        <Lista>
          <li>
            <WierszOdnosnik
              href="/milonga/karnet"
              tytul={karnet.nazwa}
              opis={t(`${karnet.liczbaWejsc} wejść, propozycja`)}
              prawa={<strong>{zloty(karnet.cena)}</strong>}
            />
          </li>
        </Lista>
      </Sekcja>
    </EkranZakladki>
  );
}
