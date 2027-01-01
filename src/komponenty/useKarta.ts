import { useEffect, useEffectEvent, useLayoutEffect } from "react";
import { pokazPodklad, schowajPodklad } from "@/nawigacja/podklad";
import { glebokosc } from "@/nawigacja/stan";
import { polozenieY, przesunSprezyna } from "@/ruch/sprezyna";

/** Karta zamyka się po ściągnięciu o tyle wysokości ekranu albo szybkim ruchem w dół (px na sekundę). */
const CZESC_DO_ZAMKNIECIA = 0.28;
const SZYBKO = 600;

/** Esc i ściągnięcie w dół zamykają kartę tak samo jak przycisk. Palcem ciągnie się od początku treści, myszą za zdjęcie. */
export function useKarta(karta: boolean, zamknij: (sciagnieta: boolean) => void) {
  const zamknijTeraz = useEffectEvent(zamknij);

  useEffect(() => {
    if (!karta) return;
    const klawisz = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || document.querySelector("dialog[open]")) return;
      zamknijTeraz(false);
    };
    window.addEventListener("keydown", klawisz);
    return () => window.removeEventListener("keydown", klawisz);
  }, [karta]);

  useLayoutEffect(() => {
    const k = document.querySelector<HTMLElement>(".kolumna");
    if (!karta || !k) return;
    let start: { y: number; od: number } | null = null;
    let slady: { y: number; t: number }[] = [];
    let dotyk: { x: number; y: number } | null = null;
    let koniec = false;

    const odslon = (y: number, plynnie = false) => {
      const pod = pokazPodklad(glebokosc() - 1);
      const ile = Math.min(1, y / window.innerHeight);
      pod.toggleAttribute("data-plynnie", plynnie);
      pod.style.setProperty("--ile", ile.toFixed(3));
    };
    const posprzataj = () => {
      k.getAnimations().forEach((a) => a.cancel());
      k.style.transform = "";
      k.removeAttribute("data-ciagnieta");
      schowajPodklad();
    };
    const zlap = (y: number, t: number) => {
      start = { y, od: polozenieY(k) };
      k.getAnimations().forEach((a) => a.cancel());
      k.setAttribute("data-ciagnieta", "");
      slady = [{ y, t }];
      ciagnij(y, t);
    };
    const ciagnij = (y: number, t: number) => {
      if (!start) return;
      const droga = Math.max(0, start.od + y - start.y);
      k.style.transform = `translateY(${droga}px)`;
      odslon(droga);
      slady = [...slady.filter((x) => t - x.t < 90), { y, t }];
    };
    const pusc = async () => {
      dotyk = null;
      if (!start) return;
      start = null;
      const [a, b] = [slady[0], slady[slady.length - 1]];
      const predkosc = b.t > a.t ? ((b.y - a.y) / (b.t - a.t)) * 1000 : 0;
      const daleko = polozenieY(k) > window.innerHeight * CZESC_DO_ZAMKNIECIA;
      const zamyka = predkosc > SZYBKO || (daleko && predkosc > -SZYBKO);
      odslon(zamyka ? window.innerHeight : 0, true);
      if (!(await przesunSprezyna(k, zamyka ? window.innerHeight : 0, { predkosc })) || koniec) return;
      // Po zamknięciu sprząta dopiero zmiana ekranu, więc między kartą a ekranem pod nią nic nie mignie.
      if (zamyka) zamknijTeraz(true);
      else posprzataj();
    };

    const dotkniety = (e: TouchEvent) => {
      dotyk = e.touches.length === 1 && window.scrollY <= 0 && !(e.target as Element).closest("dialog") ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    };
    const przesuwany = (e: TouchEvent) => {
      const { clientX: x, clientY: y } = e.touches[0];
      if (!start && dotyk && e.cancelable && window.scrollY <= 0 && y - dotyk.y > Math.abs(x - dotyk.x)) zlap(y, e.timeStamp);
      if (!start) return;
      if (e.cancelable) e.preventDefault();
      ciagnij(y, e.timeStamp);
    };
    const wcisniety = (e: PointerEvent) => {
      const cel = e.target as Element;
      if (e.pointerType !== "mouse" || e.button || window.scrollY > 0 || !cel.closest("[data-scena]") || cel.closest("a, button")) return;
      e.preventDefault();
      dotyk = { x: e.clientX, y: e.clientY };
    };
    const ruszony = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !dotyk) return;
      if (!start && e.clientY - dotyk.y > 4) zlap(e.clientY, e.timeStamp);
      ciagnij(e.clientY, e.timeStamp);
    };
    const puszczony = (e: PointerEvent) => e.pointerType === "mouse" && void pusc();
    const bezPrzenoszenia = (e: DragEvent) => (e.target as Element).closest?.("[data-scena]") && e.preventDefault();

    k.addEventListener("touchstart", dotkniety, { passive: true });
    k.addEventListener("touchmove", przesuwany, { passive: false });
    k.addEventListener("touchend", pusc);
    k.addEventListener("touchcancel", pusc);
    k.addEventListener("pointerdown", wcisniety);
    k.addEventListener("dragstart", bezPrzenoszenia);
    window.addEventListener("pointermove", ruszony);
    window.addEventListener("pointerup", puszczony);
    return () => {
      koniec = true;
      k.removeEventListener("touchstart", dotkniety);
      k.removeEventListener("touchmove", przesuwany);
      k.removeEventListener("touchend", pusc);
      k.removeEventListener("touchcancel", pusc);
      k.removeEventListener("pointerdown", wcisniety);
      k.removeEventListener("dragstart", bezPrzenoszenia);
      window.removeEventListener("pointermove", ruszony);
      window.removeEventListener("pointerup", puszczony);
      posprzataj();
    };
  }, [karta]);
}
