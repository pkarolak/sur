"use client";

import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useEffectEvent, useImperativeHandle, useLayoutEffect, useRef, useState, type CSSProperties, type Ref } from "react";
import { flushSync } from "react-dom";
import { dzienMiesiac, type MemWidok } from "@/dane";
import { spokojnyRuch } from "@/nawigacja/przejscia";
import { dodajWpisPodgladu, otwartyPodglad, ustawPodglad } from "@/nawigacja/stan";
import { polozenie, przesunSprezyna } from "@/ruch/sprezyna";
import { obrazMemu } from "./obrazMemu";
import s from "./Podglad.module.css";

export interface UchwytPodgladu {
  otworz: (nr: number) => void;
}

const ODSTEP = 24;
/** Następny obrazek wchodzi po przesunięciu o tyle szerokości ekranu albo szybkim ruchu (px na sekundę). */
const CZESC_DO_ZMIANY = 0.4;
const SZYBKO_W_BOK = 350;
const CZESC_DO_ZAMKNIECIA = 0.16;
const SZYBKO_W_DOL = 600;
/** Mniejszy ruch to jeszcze dotknięcie. */
const DRGNIECIE = 8;

const miniaturaMemu = (id: string) => document.querySelector<HTMLElement>(`[data-mem="${id}"]`);
const biezacy = (scena: HTMLElement) => scena.querySelector<HTMLElement>("[data-biezacy] img")!;
const zmienna = (nazwa: string) => getComputedStyle(document.documentElement).getPropertyValue(nazwa).trim();

/** Ułożenie dużego obrazka dokładnie na miniaturze, także wtedy, gdy ta pokazuje tylko jego dolny kwadrat. */
function naMiniaturze(obraz: HTMLElement, miniatura: HTMLElement): Keyframe {
  const m = miniatura.getBoundingClientRect();
  const d = obraz.getBoundingClientRect();
  const skala = Math.max(m.width / d.width, m.height / d.height);
  const [bok, gora] = [(d.width - m.width / skala) / 2, d.height - m.height / skala];
  const x = m.left + m.width / 2 - (d.left + d.width / 2);
  const y = m.top + m.height / 2 - (d.top + d.height / 2) - (gora / 2) * skala;
  const styl = getComputedStyle(miniatura);
  const rogi = [styl.borderTopLeftRadius, styl.borderTopRightRadius, styl.borderBottomRightRadius, styl.borderBottomLeftRadius]
    .map((r) => `${(parseFloat(r) || 0) / skala}px`).join(" ");
  return { transform: `translate(${x}px, ${y}px) scale(${skala})`, clipPath: `inset(${gora}px ${bok}px 0px ${bok}px round ${rogi})` };
}

const CALY: Keyframe = { transform: "translate(0px, 0px) scale(1)", clipPath: "inset(0px 0px 0px 0px round 0px)" };

/**
 * Obrazki na pełnym ekranie. Otwarty wyrasta ze swojej miniatury i do niej wraca. W bok przechodzi się do następnych,
 * a ściągnięcie w dół, krzyżyk, Escape i powrót przeglądarki zamykają podgląd. Ma własny wpis w historii, bez zmiany adresu.
 */
export function Podglad({ ref, memy }: { ref: Ref<UchwytPodgladu>; memy: MemWidok[] }) {
  const okno = useRef<HTMLDialogElement>(null);
  const tlo = useRef<HTMLDivElement>(null);
  const scena = useRef<HTMLDivElement>(null);
  const tasma = useRef<HTMLDivElement>(null);
  const zamyka = useRef(false);
  const [nr, setNr] = useState<number | null>(null);
  const [schowane, setSchowane] = useState(false);
  /** Plik, który miniatura ma już w pamięci. Leży pod dużym, więc obrazek rośnie od razu z treścią. */
  const [zastepczy, setZastepczy] = useState<{ id: string; adres: string } | null>(null);
  const id = nr === null ? null : memy[nr].id;

  const ruch = () => ({ duration: spokojnyRuch() ? 0 : parseFloat(zmienna("--ruch-otwarcie")), easing: zmienna("--krzywa-sprezyna-arkusz"), fill: "both" as const });

  const pokaz = (i: number, { wpis = true, plynnie = true } = {}) => {
    // Poprzedni wpis mógł jeszcze nie zejść z historii.
    if (okno.current!.open || (wpis && otwartyPodglad())) return;
    const miniatura = miniaturaMemu(memy[i].id);
    zamyka.current = false;
    okno.current!.showModal();
    flushSync(() => {
      setZastepczy(miniatura instanceof HTMLImageElement ? { id: memy[i].id, adres: miniatura.currentSrc } : null);
      setSchowane(false);
      setNr(i);
    });
    if (wpis) dodajWpisPodgladu(memy[i].id);
    if (!plynnie || !miniatura) return;
    const obraz = biezacy(scena.current!);
    // Po ruchu zostają same style, bez nich pierwszy dotyk zaczynałby od animacji.
    const wzrost = obraz.animate([naMiniaturze(obraz, miniatura), CALY], ruch());
    wzrost.finished.then(() => wzrost.cancel(), () => {});
    const tloWchodzi = tlo.current!.animate({ opacity: [0, 1] }, { ...ruch(), easing: "ease-out" });
    tloWchodzi.finished.then(() => tloWchodzi.cancel(), () => {});
  };

  const zamknij = async ({ odrazu = false } = {}) => {
    if (zamyka.current || nr === null) return;
    zamyka.current = true;
    if (otwartyPodglad()) window.history.back();
    setSchowane(true);
    const obraz = biezacy(scena.current!);
    const miniatura = miniaturaMemu(memy[nr].id);
    if (miniatura) {
      const { top, bottom } = miniatura.getBoundingClientRect();
      if (bottom < 0 || top > window.innerHeight) miniatura.scrollIntoView({ block: "center", behavior: "instant" });
    }
    const { transform, clipPath } = getComputedStyle(obraz);
    const skad: Keyframe = { transform: transform === "none" ? CALY.transform : transform, clipPath: clipPath === "none" ? CALY.clipPath : clipPath };
    const { opacity } = getComputedStyle(tlo.current!);
    obraz.getAnimations().forEach((a) => a.cancel());
    obraz.style.transform = "";
    const dokad: Keyframe = miniatura ? naMiniaturze(obraz, miniatura) : { ...skad, opacity: 0 };
    const opcje = odrazu ? { ...ruch(), duration: 0 } : ruch();
    tlo.current!.getAnimations().forEach((a) => a.cancel());
    tlo.current!.animate({ opacity: [opacity, "0"] }, { ...opcje, easing: "ease-out" });
    await obraz.animate([miniatura ? skad : { ...skad, opacity: 1 }, dokad], opcje).finished.catch(() => {});
    okno.current?.close();
  };

  /** Chrome przy drugim Escape zamyka okno sam, dlatego porządki są tutaj. */
  const poZamknieciu = () => {
    if (nr === null) return;
    if (!zamyka.current && otwartyPodglad()) window.history.back();
    const miniatura = miniaturaMemu(memy[nr].id);
    tlo.current!.getAnimations().forEach((a) => a.cancel());
    tlo.current!.style.opacity = "";
    flushSync(() => setNr(null));
    miniatura?.closest("button")?.focus({ preventScroll: true });
  };

  /** O jeden obrazek w bok albo, przy zerze, z powrotem na miejsce. Ruch w toku płynnie przechodzi w następny. */
  const przewin = (o: -1 | 0 | 1, predkosc = 0) => {
    const t = tasma.current!;
    if (nr === null || zamyka.current) return;
    const jest = o && memy[nr + o] ? o : 0;
    const x = polozenie(t, "X") + jest * (t.offsetWidth + ODSTEP);
    t.getAnimations().forEach((a) => a.cancel());
    if (jest) flushSync(() => setNr(nr + jest));
    t.style.transform = `translateX(${x}px)`;
    void przesunSprezyna(t, 0, { predkosc, os: "X" });
  };

  useImperativeHandle(ref, () => ({ otworz: (i) => pokaz(i) }));

  // Miniatura otwartego obrazka znika z listy, więc widać, że to ona urosła.
  useLayoutEffect(() => {
    const miniatura = id && miniaturaMemu(id);
    if (!miniatura) return;
    miniatura.style.setProperty("visibility", "hidden");
    return () => void miniatura.style.removeProperty("visibility");
  }, [id]);

  const poPowrocie = useEffectEvent((wskazany: string | undefined, odrazu: boolean) => {
    if (nr !== null) return void zamknij({ odrazu });
    const i = memy.findIndex((m) => m.id === wskazany);
    if (i >= 0) pokaz(i, { wpis: false, plynnie: false });
  });
  useEffect(() => {
    // Po odświeżeniu strony albo przejściu w przód wpis podglądu jest już w historii.
    poPowrocie(otwartyPodglad(), true);
    return ustawPodglad(poPowrocie);
  }, []);

  const naPrzewiniecie = useEffectEvent(przewin);
  const naZamkniecie = useEffectEvent(() => void zamknij());
  const naDotkniecie = useEffectEvent(() => setSchowane(!schowane));
  const pozaBrzegiem = useEffectEvent((droga: number) => nr !== null && !memy[nr + (droga > 0 ? -1 : 1)]);
  const zajety = useEffectEvent(() => zamyka.current || nr === null);

  useEffect(() => {
    const e = scena.current!;
    let start: { id: number; x: number; y: number; od: number } | null = null;
    let os: "bok" | "dol" | null = null;
    let slady: { x: number; y: number; t: number }[] = [];

    const wcisniety = (p: PointerEvent) => {
      if (start || p.button || zajety()) return;
      e.setPointerCapture(p.pointerId);
      const t = tasma.current!;
      const od = polozenie(t, "X");
      start = { id: p.pointerId, x: p.clientX, y: p.clientY, od };
      slady = [{ x: p.clientX, y: p.clientY, t: p.timeStamp }];
      // Obrazek złapany w locie zatrzymuje się pod palcem.
      os = Math.abs(od) > 1 ? "bok" : null;
      if (os) {
        t.getAnimations().forEach((a) => a.cancel());
        t.style.transform = `translateX(${od}px)`;
      }
    };
    const ruszony = (p: PointerEvent) => {
      if (!start || p.pointerId !== start.id || zajety()) return;
      const [dx, dy] = [p.clientX - start.x, p.clientY - start.y];
      if (!os) {
        if (Math.hypot(dx, dy) < DRGNIECIE) return;
        os = dy > Math.abs(dx) ? "dol" : "bok";
      }
      slady = [...slady.filter((x) => p.timeStamp - x.t < 90), { x: p.clientX, y: p.clientY, t: p.timeStamp }];
      if (os === "bok") {
        const droga = start.od + dx;
        const szer = e.offsetWidth;
        // Za ostatnim obrazkiem nic nie ma, więc taśma stawia coraz większy opór.
        const x = pozaBrzegiem(droga) ? Math.sign(droga) * szer * (1 - 1 / ((Math.abs(droga) * 0.55) / szer + 1)) : droga;
        tasma.current!.style.transform = `translateX(${x}px)`;
      } else {
        const wDol = Math.max(0, dy);
        const ile = Math.min(1, wDol / e.offsetHeight);
        const obraz = biezacy(scena.current!);
        [obraz, tlo.current!].forEach((x) => x.getAnimations().forEach((a) => a.cancel()));
        obraz.style.transform = `translate(${dx}px, ${wDol}px) scale(${1 - ile * 0.3})`;
        tlo.current!.style.opacity = String(Math.max(0, 1 - ile * 1.6));
        okno.current!.toggleAttribute("data-schowane", true);
      }
    };
    const puszczony = (p: PointerEvent) => {
      if (!start || p.pointerId !== start.id) return;
      const jak = os;
      const [dx, dy] = [p.clientX - start.x, p.clientY - start.y];
      start = os = null;
      if (zajety()) return;
      if (!jak) return p.type === "pointerup" ? naDotkniecie() : undefined;
      const [a, b] = [slady[0], slady[slady.length - 1]];
      const czas = (b.t - a.t) / 1000;
      const [vx, vy] = czas > 0 && p.timeStamp - b.t < 100 ? [(b.x - a.x) / czas, (b.y - a.y) / czas] : [0, 0];
      if (jak === "bok") {
        const x = polozenie(tasma.current!, "X");
        const daleko = Math.abs(x) > e.offsetWidth * CZESC_DO_ZMIANY && vx * x > -1;
        if (Math.abs(vx) > SZYBKO_W_BOK) naPrzewiniecie(vx * x < 0 ? 0 : vx < 0 ? 1 : -1, vx);
        else naPrzewiniecie(daleko ? (x < 0 ? 1 : -1) : 0, vx);
        return;
      }
      if (p.type === "pointerup" && (vy > SZYBKO_W_DOL || (dy > e.offsetHeight * CZESC_DO_ZAMKNIECIA && vy > -SZYBKO_W_DOL))) return naZamkniecie();
      okno.current!.removeAttribute("data-schowane");
      const obraz = biezacy(scena.current!);
      const opcje = { duration: spokojnyRuch() ? 0 : 320, easing: "ease-out" };
      obraz.animate([{ transform: `translate(${dx}px, ${Math.max(0, dy)}px) scale(${1 - Math.max(0, dy / e.offsetHeight) * 0.3})` }, { transform: CALY.transform as string }], opcje);
      tlo.current!.animate({ opacity: [getComputedStyle(tlo.current!).opacity, "1"] }, opcje);
      obraz.style.transform = tlo.current!.style.opacity = "";
    };

    e.addEventListener("pointerdown", wcisniety);
    e.addEventListener("pointermove", ruszony);
    e.addEventListener("pointerup", puszczony);
    e.addEventListener("pointercancel", puszczony);
    return () => {
      e.removeEventListener("pointerdown", wcisniety);
      e.removeEventListener("pointermove", ruszony);
      e.removeEventListener("pointerup", puszczony);
      e.removeEventListener("pointercancel", puszczony);
    };
  }, []);

  return (
    <dialog
      ref={okno}
      className={s.okno}
      aria-label="Mem dnia"
      data-schowane={schowane || undefined}
      onCancel={(e) => {
        e.preventDefault();
        void zamknij();
      }}
      onClose={poZamknieciu}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") przewin(1);
        else if (e.key === "ArrowLeft") przewin(-1);
        else if (e.key === "Tab") setSchowane(false);
      }}
    >
      <div ref={tlo} className={s.tlo} />
      <div ref={scena} className={s.scena}>
        <div ref={tasma} className={s.tasma}>
          {nr !== null && memy.map((m, i) => Math.abs(i - nr) <= 2 && (
            <div key={m.id} className={s.slajd} style={{ "--nr": i - nr, "--proporcje": m.obraz.szerokosc / m.obraz.wysokosc } as CSSProperties} aria-hidden={i !== nr} data-biezacy={i === nr || undefined}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...obrazMemu(m.obraz, "(min-width: 1024px) 1024px, 100vw")}
                alt={m.obraz.alt}
                style={zastepczy?.id === m.id ? { backgroundImage: `url("${zastepczy.adres}")` } : undefined}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      {nr !== null && (
        <div className={s.sterowanie}>
          <button type="button" className={`szklo ${s.zamknij}`} data-ksztalt="kolo" aria-label="Zamknij" onClick={() => void zamknij()}>
            <XIcon size={22} weight="bold" aria-hidden="true" />
          </button>
          <p className={s.data} aria-live="polite">{dzienMiesiac(memy[nr].data)}</p>
          {nr > 0 && (
            <button type="button" className={`szklo ${s.obok} ${s.nowszy}`} data-ksztalt="kolo" aria-label="Nowszy mem" onClick={() => przewin(-1)}>
              <CaretLeftIcon size={22} weight="bold" aria-hidden="true" />
            </button>
          )}
          {nr < memy.length - 1 && (
            <button type="button" className={`szklo ${s.obok} ${s.starszy}`} data-ksztalt="kolo" aria-label="Starszy mem" onClick={() => przewin(1)}>
              <CaretRightIcon size={22} weight="bold" aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}
