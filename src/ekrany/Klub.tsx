import { dane } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Fakty } from "@/komponenty/Fakty";
import { Lista, Sekcja } from "@/komponenty/Karta";
import { naPlanie } from "@/komponenty/plan";
import { ZnakPoludnia } from "@/komponenty/ZnakPoludnia";
import { t, zloty } from "@/typografia";
import s from "./Klub.module.css";
import w from "./wspolne.module.css";

export function Klub() {
  const klub = dane.pobierzKlub();
  return (
    <Ekran
      tytul={klub.nazwa}
      nadtytul="Propozycja"
      wstecz="/restauracja"
      przypis="nie prowadzimy zapisów"
      obraz={
        <div className={`${w.scena} ${w.ceglana}`} aria-hidden="true">
          <div className={s.karta} {...naPlanie("14%")}>
            <ZnakPoludnia className={s.znak} />
            <span className={s.nazwa}>Klub Południa</span>
            <span className={s.imie}>Ola</span>
          </div>
        </div>
      }
    >
      <p className={w.opis}>{t("Dla tych, którzy i tak wpadają co tydzień.")}</p>
      <Fakty lista={[{ nazwa: "Cena", wartosc: zloty(klub.cenaRoczna), dopisek: "za rok" }]} />
      <Sekcja tytul="Co dostajesz">
        <Lista>
          {klub.korzysci.map((k) => (
            <li key={k.tytul} className={s.korzysc}>
              <h3>{t(k.tytul)}</h3>
              <p>{t(k.opis)}</p>
            </li>
          ))}
        </Lista>
      </Sekcja>
      <p className={w.drobny}>{t("Menu, ulubione i powiadomienia zostają bezpłatne dla wszystkich.")}</p>
    </Ekran>
  );
}
