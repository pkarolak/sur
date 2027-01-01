"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type ReactNode, type Ref } from "react";
import { spokojnyRuch } from "@/nawigacja/przejscia";
import { polozenieY, przesunSprezyna } from "@/ruch/sprezyna";
import s from "./Arkusz.module.css";

export interface UchwytArkusza {
  otworz: () => void;
  zamknij: () => void;
}

/** Arkusz zamyka się po przeciągnięciu o tyle swojej wysokości albo szybkim ruchem w dół (px na sekundę). */
const CZESC_DO_ZAMKNIECIA = 0.35;
const SZYBKO = 600;

/**
 * Arkusz wysuwany od dołu. Idzie za palcem od uchwytu, a od treści wtedy, gdy jest przewinięta do góry.
 * W każdej chwili ruchu można go złapać i zawrócić. Zamyka go też Esc, dotknięcie tła i przycisk w środku.
 */
export function Arkusz({ ref, tytul, children }: { ref: Ref<UchwytArkusza>; /** id nagłówka w środku */ tytul: string; children: ReactNode }) {
  const okno = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const tlo = useRef<HTMLDivElement>(null);

  const przygaszenie = useCallback((cel: number) => {
    const t = tlo.current!;
    const teraz = getComputedStyle(t).opacity;
    t.getAnimations().forEach((a) => a.cancel());
    t.style.opacity = String(cel);
    if (!spokojnyRuch()) t.animate({ opacity: [teraz, String(cel)] }, { duration: 260, easing: "ease-out" });
  }, []);

  const zamknij = useCallback(async (predkosc = 0) => {
    przygaszenie(0);
    if (await przesunSprezyna(panel.current!, panel.current!.offsetHeight, { predkosc })) okno.current?.close();
  }, [przygaszenie]);

  const pokaz = useCallback((predkosc = 0) => {
    przygaszenie(1);
    void przesunSprezyna(panel.current!, 0, { predkosc });
  }, [przygaszenie]);

  useImperativeHandle(ref, () => ({
    otworz: () => {
      const p = panel.current!;
      if (!okno.current!.open) {
        okno.current!.showModal();
        p.style.transform = `translateY(${p.offsetHeight}px)`;
      }
      pokaz();
    },
    zamknij: () => void zamknij(),
  }), [pokaz, zamknij]);

  useEffect(() => {
    const p = panel.current!;
    const tresc = p.querySelector<HTMLElement>("[data-tresc]")!;
    let start: { y: number; od: number } | null = null;
    let slady: { y: number; t: number }[] = [];

    const zlap = (y: number, t: number) => {
      start = { y, od: polozenieY(p) };
      p.getAnimations().forEach((a) => a.cancel());
      p.style.transform = `translateY(${start.od}px)`;
      slady = [{ y, t }];
    };
    const ciagnij = (y: number, t: number) => {
      if (!start) return;
      const droga = start.od + y - start.y;
      // W górę arkusz stawia opór, bo nie ma już dokąd iść.
      const dokad = droga < 0 ? droga * 0.12 : droga;
      p.style.transform = `translateY(${dokad}px)`;
      tlo.current!.style.opacity = String(Math.min(1, 1 - dokad / p.offsetHeight));
      slady = [...slady.filter((x) => t - x.t < 90), { y, t }];
    };
    const pusc = () => {
      if (!start) return;
      start = null;
      const [a, b] = [slady[0], slady[slady.length - 1]];
      const predkosc = b.t > a.t ? ((b.y - a.y) / (b.t - a.t)) * 1000 : 0;
      const daleko = polozenieY(p) > p.offsetHeight * CZESC_DO_ZAMKNIECIA;
      if (predkosc > SZYBKO || (daleko && predkosc > -SZYBKO)) void zamknij(predkosc);
      else pokaz(predkosc);
    };

    const uchwyt = p.querySelector<HTMLElement>("[data-uchwyt]")!;
    const wcisniety = (e: PointerEvent) => {
      if (e.button) return;
      uchwyt.setPointerCapture(e.pointerId);
      zlap(e.clientY, e.timeStamp);
    };
    const ruszony = (e: PointerEvent) => ciagnij(e.clientY, e.timeStamp);

    // Na treści palec najpierw przewija. Arkusz rusza dopiero, gdy nie ma już czego przewijać w górę.
    let dotyk = 0;
    const dotkniety = (e: TouchEvent) => {
      dotyk = e.touches[0].clientY;
    };
    const przesuwany = (e: TouchEvent) => {
      const y = e.touches[0].clientY;
      if (!start && tresc.scrollTop <= 0 && y > dotyk && e.cancelable) zlap(y, e.timeStamp);
      if (!start) return;
      if (e.cancelable) e.preventDefault();
      ciagnij(y, e.timeStamp);
    };

    uchwyt.addEventListener("pointerdown", wcisniety);
    uchwyt.addEventListener("pointermove", ruszony);
    uchwyt.addEventListener("pointerup", pusc);
    uchwyt.addEventListener("pointercancel", pusc);
    tresc.addEventListener("touchstart", dotkniety, { passive: true });
    tresc.addEventListener("touchmove", przesuwany, { passive: false });
    tresc.addEventListener("touchend", pusc);
    tresc.addEventListener("touchcancel", pusc);
    return () => {
      uchwyt.removeEventListener("pointerdown", wcisniety);
      uchwyt.removeEventListener("pointermove", ruszony);
      uchwyt.removeEventListener("pointerup", pusc);
      uchwyt.removeEventListener("pointercancel", pusc);
      tresc.removeEventListener("touchstart", dotkniety);
      tresc.removeEventListener("touchmove", przesuwany);
      tresc.removeEventListener("touchend", pusc);
      tresc.removeEventListener("touchcancel", pusc);
    };
  }, [pokaz, zamknij]);

  return (
    <dialog
      ref={okno}
      className={s.okno}
      aria-labelledby={tytul}
      onCancel={(e) => {
        e.preventDefault();
        void zamknij();
      }}
    >
      <div ref={tlo} className={s.tlo} onClick={() => void zamknij()} />
      <div ref={panel} className={`szklo szklo-geste ${s.panel}`}>
        <div className={s.uchwyt} data-uchwyt="" />
        <div className={s.tresc} data-tresc="">{children}</div>
      </div>
    </dialog>
  );
}
