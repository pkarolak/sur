import { dane, type Zakres } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { Odnosnik } from "@/nawigacja/Odnosnik";
import { t } from "@/typografia";
import s from "./Zespol.module.css";

const ZAKRESY: Record<Zakres, { nazwa: string; obejmuje: string }> = {
  "informacje-dnia": {
    nazwa: "Informacje dnia",
    obejmuje: "Powitanie, mem dnia, karta dnia, wyprzedane, godziny kuchni, przerwy, informacje praktyczne i klub.",
  },
  sklep: { nazwa: "Sklep", obejmuje: "Produkty, ceny, wypieki na dany dzień, Tytka na piątek, promocja miesiąca i dni wolne." },
  gospodarstwo: { nazwa: "Gospodarstwo", obejmuje: "Rośliny, ilości, terminy zbioru i nowości z pola." },
  "obsada-milongi": {
    nazwa: "Obsada milongi",
    obejmuje: "Kto gra, muzyka, cena wejścia, karnet, informacja dla początkujących i odwołanie wieczoru.",
  },
  kuchnia: { nazwa: "Kuchnia", obejmuje: "Wspólna lista dań i przepisy." },
};

const wymien = (imiona: string[]) => new Intl.ListFormat("pl", { type: "conjunction" }).format(imiona);

const W_SANITY = [
  ["Strona Południe", "powitanie, mem dnia, promocja miesiąca"],
  ["Dania i karty dnia", "lista dań, z której codziennie układa się kartę"],
  ["Sklep", "produkty, wypieki, Tytka na piątek"],
  ["Gospodarstwo", "rośliny, uprawy, nowości"],
  ["Przepisy", "powiązane z roślinami, podpisane"],
  ["Milonga", "wieczory, DJ-e, karnet"],
  ["Lokal", "godziny, komunikaty, klub, pory publikacji"],
  ["Osoby", "imię, zakresy, czy konto jest aktywne"],
];

export const Zespol = () => (
  <Ekran tytul="Kto co uzupełnia" nadtytul="Dla zespołu" wstecz="/" przypis="wpisy są przykładowe">
    <p>{t("Każdy ma własne konto i zmienia tylko swoje treści. To podgląd, nic się tu nie zapisuje.")}</p>
    {dane.pobierzPodgladZespolu().map(({ zakres, osoby, wpis }) => (
      <Sekcja key={zakres} tytul={ZAKRESY[zakres].nazwa} obok={wymien(osoby) || "do ustalenia"}>
        <p className={s.obejmuje}>{t(ZAKRESY[zakres].obejmuje)}</p>
        {zakres === "obsada-milongi" && <p className={s.obejmuje}>{`DJ-e: ${wymien(dane.pobierzDjow().map((d) => d.pseudonim))}.`}</p>}
        <div className={s.wpis}>
          <p className={s.rodzaj}>{[wpis.rodzaj, wpis.imieAutora].filter(Boolean).join(", ")}</p>
          <p>{t(wpis.tresc)}</p>
          <Odnosnik href={wpis.href}>Zobacz u gościa: {wpis.gdzie}</Odnosnik>
        </div>
      </Sekcja>
    ))}
    <Sekcja tytul="Co trafi do Sanity">
      <Lista>
        {W_SANITY.map(([nazwa, opis]) => (
          <li key={nazwa} className={s.zbior}>
            <h3>{nazwa}</h3>
            <p>{t(opis)}</p>
          </li>
        ))}
      </Lista>
    </Sekcja>
  </Ekran>
);
