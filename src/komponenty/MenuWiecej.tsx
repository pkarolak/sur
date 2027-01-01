"use client";

import { DotsThreeIcon, GearSixIcon, MoonIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState, type MouseEvent } from "react";
import { przejdz } from "@/nawigacja/przejscia";
import { dodajWpisPodgladu, otwartyPodglad, przygotujWejscie, ustawPodglad, zapamietajPrzewiniecie } from "@/nawigacja/stan";
import { useCiemny, wyglad } from "@/pamiec/wyglad";
import e from "./Ekran.module.css";
import s from "./MenuWiecej.module.css";

const WPIS = "menu";

/** Małe menu przy przycisku. Ma własny wpis w historii, więc powrót przeglądarki zamyka tylko je. */
export function MenuWiecej() {
  const okno = useRef<HTMLDialogElement>(null);
  const wychodzi = useRef(false);
  const [otwarte, setOtwarte] = useState(false);
  const ciemny = useCiemny();
  const router = useRouter();

  const pokaz = (wpis = true) => {
    // Poprzedni wpis mógł jeszcze nie zejść z historii.
    if (okno.current!.open || (wpis && otwartyPodglad())) return;
    if (wpis) {
      zapamietajPrzewiniecie();
      dodajWpisPodgladu(WPIS);
    }
    okno.current!.showModal();
    setOtwarte(true);
  };

  const poPowrocie = useEffectEvent((wskazany: string | undefined) => {
    if (wskazany === WPIS) pokaz(false);
    else okno.current!.close();
  });
  useEffect(() => {
    // Po odświeżeniu strony wpis menu jest już w historii.
    poPowrocie(otwartyPodglad());
    return ustawPodglad(poPowrocie);
  }, []);

  /** Nowy ekran zajmuje w historii miejsce menu, więc „Wstecz” wraca od razu na zakładkę. */
  const idz = (zdarzenie: MouseEvent<HTMLAnchorElement>) => {
    if (zdarzenie.metaKey || zdarzenie.ctrlKey || zdarzenie.shiftKey || zdarzenie.altKey) return;
    zdarzenie.preventDefault();
    const href = zdarzenie.currentTarget.pathname;
    wychodzi.current = true;
    okno.current!.close();
    przygotujWejscie(href);
    przejdz("wglab", () => router.replace(href));
  };

  return (
    <>
      <button
        type="button"
        className={`szklo ${e.okragly}`}
        data-ksztalt="kolo"
        data-przycisk="wiecej"
        aria-haspopup="dialog"
        aria-expanded={otwarte}
        aria-label="Więcej"
        onClick={() => pokaz()}
      >
        <DotsThreeIcon size={26} weight="bold" aria-hidden="true" />
      </button>
      <dialog
        ref={okno}
        className={`szklo szklo-geste ${s.menu}`}
        aria-label="Więcej"
        onClick={(z) => z.target === z.currentTarget && okno.current!.close()}
        onClose={() => {
          setOtwarte(false);
          if (!wychodzi.current && otwartyPodglad() === WPIS) window.history.back();
        }}
      >
        <div className={s.srodek}>
          <button type="button" role="switch" aria-checked={ciemny} className={s.wiersz} onClick={() => wyglad.ustaw(ciemny ? "jasny" : "ciemny")}>
            <MoonIcon size={22} aria-hidden="true" />
            <span>Ciemny wygląd</span>
            <span className={s.suwak} aria-hidden="true" />
          </button>
          <hr className={s.kreska} />
          {/* Zwykłe odnośniki: przejście i historię menu prowadzi samo. */}
          <a href="/prywatnosc" className={s.wiersz} onClick={idz}>
            <ShieldCheckIcon size={22} aria-hidden="true" />
            Polityka prywatności
          </a>
          <a href="/ustawienia" className={s.wiersz} onClick={idz}>
            <GearSixIcon size={22} aria-hidden="true" />
            Ustawienia
          </a>
        </div>
      </dialog>
    </>
  );
}
