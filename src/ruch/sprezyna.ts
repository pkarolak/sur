import { spokojnyRuch } from "@/nawigacja/przejscia";
import { przebiegSprezyny } from "./przebieg-sprezyny.mjs";

const liczba = (nazwa: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(nazwa));

/** Gdzie element naprawdę jest w tej chwili, także w środku ruchu. */
export const polozenieY = (e: HTMLElement) => new DOMMatrixReadOnly(getComputedStyle(e).transform).m42;

/**
 * Przesuwa element w pionie sprężyną z tokenów i przejmuje prędkość palca (w px na sekundę).
 * Klatki są policzone z góry, więc ruch idzie poza głównym wątkiem, a w każdej chwili można go przerwać.
 */
export function przesunSprezyna(e: HTMLElement, cel: number, { predkosc = 0, sprezyna = "arkusz" } = {}): Promise<boolean> {
  const od = polozenieY(e);
  e.getAnimations().forEach((a) => a.cancel());
  e.style.transform = cel ? `translateY(${cel}px)` : "";
  if (spokojnyRuch() || Math.abs(od - cel) < 1) return Promise.resolve(true);
  const { wartosci, czas } = przebiegSprezyny({
    od, cel, predkosc,
    sztywnosc: liczba(`--sprezyna-${sprezyna}-sztywnosc`),
    tlumienie: liczba(`--sprezyna-${sprezyna}-tlumienie`),
  });
  const ruch = e.animate(wartosci.map((y) => ({ transform: `translateY(${y.toFixed(2)}px)` })), { duration: czas });
  return ruch.finished.then(() => true, () => false);
}
