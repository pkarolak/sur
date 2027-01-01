import { spokojnyRuch } from "@/nawigacja/przejscia";
import { przebiegSprezyny } from "./przebieg-sprezyny.mjs";

const liczba = (nazwa: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(nazwa));

/** Gdzie element naprawdę jest w tej chwili, także w środku ruchu. */
export const polozenie = (e: HTMLElement, os: "X" | "Y") => new DOMMatrixReadOnly(getComputedStyle(e).transform)[os === "X" ? "m41" : "m42"];
export const polozenieY = (e: HTMLElement) => polozenie(e, "Y");

/**
 * Przesuwa element sprężyną z tokenów i przejmuje prędkość palca (w px na sekundę).
 * Klatki są policzone z góry, więc ruch idzie poza głównym wątkiem, a w każdej chwili można go przerwać.
 */
export function przesunSprezyna(e: HTMLElement, cel: number, { predkosc = 0, sprezyna = "arkusz", os = "Y" as "X" | "Y" } = {}): Promise<boolean> {
  const od = polozenie(e, os);
  e.getAnimations().forEach((a) => a.cancel());
  e.style.transform = cel ? `translate${os}(${cel}px)` : "";
  if (spokojnyRuch() || Math.abs(od - cel) < 1) return Promise.resolve(true);
  const { wartosci, czas } = przebiegSprezyny({
    od, cel, predkosc,
    sztywnosc: liczba(`--sprezyna-${sprezyna}-sztywnosc`),
    tlumienie: liczba(`--sprezyna-${sprezyna}-tlumienie`),
  });
  const ruch = e.animate(wartosci.map((y) => ({ transform: `translate${os}(${y.toFixed(2)}px)` })), { duration: czas });
  return ruch.finished.then(() => true, () => false);
}
