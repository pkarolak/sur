"use client";

import { useState } from "react";
import { dane } from "@/dane";
import { Ekran } from "@/komponenty/Ekran";
import { Fakty } from "@/komponenty/Fakty";
import { KarnetZPolami } from "@/komponenty/karnet/KarnetZPolami";
import { ObrazTango } from "@/komponenty/karnet/ObrazTango";
import { ZPotwierdzeniem } from "@/komponenty/ZPotwierdzeniem";
import { t, zloty } from "@/typografia";
import s from "./Karnet.module.css";

export function Karnet() {
  const karnet = dane.pobierzKarnet();
  const [odbite, setOdbite] = useState(0);
  return (
    <Ekran
      tytul={karnet.nazwa}
      nadtytul="Propozycja"
      wyzej="/milonga"
      przypis="niczego nie kupujesz"
      obraz={<div className={s.scena}><ObrazTango wejscia={odbite} /></div>}
    >
      <KarnetZPolami razem={karnet.liczbaWejsc} odbite={odbite} zmien={setOdbite} />
      <Fakty
        lista={[
          { nazwa: "Cena", wartosc: zloty(karnet.cena), dopisek: `zamiast ${zloty(karnet.cenaOsobno)}` },
          { nazwa: "Ważność", wartosc: `${karnet.waznoscMiesiecy}\u00a0miesiące`, dopisek: "od pierwszego wejścia" },
          { nazwa: "Dla kogo", wartosc: "imienny", dopisek: t("jedno wejście możesz oddać osobie, z którą przychodzisz") },
        ]}
      />
      <ZPotwierdzeniem przycisk="Wybieram karnet" tytul={`Karnet na imię ${karnet.przykladoweImie}`}>
        <p>{t(`${karnet.liczbaWejsc} wejść, ważne ${karnet.waznoscMiesiecy} miesiące od pierwszego.`)}</p>
      </ZPotwierdzeniem>
    </Ekran>
  );
}
