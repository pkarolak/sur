"use client";

import { pokazDymek } from "@/komponenty/Dymek";
import { Ekran } from "@/komponenty/Ekran";
import { Lista, Sekcja, WierszOdnosnik } from "@/komponenty/Karta";
import { Przelacznik } from "@/komponenty/Przelacznik";
import p from "@/komponenty/Przycisk.module.css";
import { maile, useTrybMaili } from "@/pamiec/maile";
import { useJestZapis, wyczyscZapis } from "@/pamiec/wyczysc";
import { wyglad } from "@/pamiec/wyglad";
import { t } from "@/typografia";
import { TRYBY_MAILI } from "./Ulubione";
import w from "./wspolne.module.css";

const WYGLAD = [
  { id: "systemowy", nazwa: "Systemowy" },
  { id: "jasny", nazwa: "Jasny" },
  { id: "ciemny", nazwa: "Ciemny" },
] as const;

export function Ustawienia() {
  const wybrany = wyglad.useWybor();
  const tryb = useTrybMaili();
  const jestZapis = useJestZapis();

  return (
    <Ekran tytul="Ustawienia" nadtytul="Na tym urządzeniu" wstecz="/" przypis="niczego nie wysyłamy">
      <Sekcja tytul="Wygląd">
        <Przelacznik opis="Wygląd" nazwa="wyglad" opcje={WYGLAD} wybrana={wybrany ?? "systemowy"} zmien={(id) => wyglad.ustaw(id === "systemowy" ? null : id)} />
      </Sekcja>

      <Sekcja tytul="Maile o ulubionych daniach">
        <Przelacznik opis="Kiedy wysyłać mail o ulubionym daniu" nazwa="maile" opcje={TRYBY_MAILI} wybrana={tryb} zmien={maile.ustaw} />
        <p className={w.drobny}>{t("To ustawienie dla wszystkich dań. Przy każdym możesz je zmienić w Ulubionych. W pokazie maile nie przychodzą.")}</p>
        <Lista className={w.podTekstem}>
          <li><WierszOdnosnik href="/ulubione" tytul="Ulubione" /></li>
          <li><WierszOdnosnik href="/ulubione/przykladowy-mail" tytul={t("Zobacz, jak będzie wyglądać mail")} /></li>
        </Lista>
      </Sekcja>

      <Sekcja tytul="Zapisane dane">
        <p className={w.opis}>{t("Ulubione, pokazowe logowanie i te ustawienia są tylko w tej przeglądarce.")}</p>
        <button
          type="button"
          className={`${p.glowny} ${p.spokojny} ${w.podTekstem}`}
          disabled={!jestZapis}
          onClick={() => pokazDymek("Wyczyszczono zapisane dane", { podpis: "Cofnij", wykonaj: wyczyscZapis() })}
        >
          {jestZapis ? "Wyczyść zapisane dane" : "Nic nie jest zapisane"}
        </button>
      </Sekcja>
    </Ekran>
  );
}
