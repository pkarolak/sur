/**
 * Przejścia między ekranami na View Transitions. Jeden mechanizm obsługuje wejście głębiej,
 * i cofnięcie, także wtedy, gdy ruch idzie przez historię przeglądarki. Zmiana zakładki go nie używa,
 * żeby znacznik na pasku i szkło pozostały żywe.
 * Gdzie przeglądarka ich nie zna, `Ekran` animuje samo wejście. Przy ograniczonym ruchu zmiana jest od razu.
 */
export type Ruch = "brak" | "wglab" | "wstecz" | "otwarcie" | "zamkniecie" | "zakladka";

const NAZWA = "wspolny-rysunek";
/** Gdy nowy ekran się spóźnia, strona nie czeka na niego zamrożona. */
const NAJDLUZEJ = 500;

let narysowano: (() => void) | null = null;
let biezace: ViewTransition | null = null;

export const spokojnyRuch = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const saPrzejscia = () => typeof document !== "undefined" && "startViewTransition" in document && !spokojnyRuch();

/** Nowy ekran jest już w dokumencie i stoi na swoim miejscu przewinięcia. */
export const zglosNarysowanie = () => narysowano?.();

const widoczny = (e: HTMLElement) => {
  const { top, bottom } = e.getBoundingClientRect();
  return bottom > 0 && top < window.innerHeight;
};

/** Ten sam rysunek na liście i na ekranie szczegółów ma wspólny klucz. */
const znajdz = (klucz: string, duzy: boolean) =>
  [...document.querySelectorAll<HTMLElement>(`[data-wspolny="${klucz}"]`)].find((e) => e.hasAttribute("data-duzy") === duzy && widoczny(e));

export const kluczDuzego = () => document.querySelector<HTMLElement>("[data-wspolny][data-duzy]")?.dataset.wspolny;

export function przejdz(ruch: "wglab" | "wstecz", nawiguj: () => void, { klucz, karta }: { klucz?: string; karta?: boolean } = {}) {
  if (!saPrzejscia()) return nawiguj();
  const html = document.documentElement;
  const wglab = ruch === "wglab";
  const oznaczone: HTMLElement[] = [];
  const oznacz = (e: HTMLElement | undefined) => {
    if (!e) return;
    e.style.setProperty("view-transition-name", NAZWA);
    oznaczone.push(e);
  };
  const zdejmij = () => oznaczone.splice(0).forEach((e) => e.style.removeProperty("view-transition-name"));

  html.dataset.ruch = ruch;
  delete html.dataset.wspolneZdjecie;
  delete html.dataset.otwarcie;
  html.toggleAttribute("data-karta", !!karta);
  if (klucz) oznacz(znajdz(klucz, !wglab));
  if (oznaczone.length) html.dataset.otwarcie = "";
  const przejscie = document.startViewTransition(async () => {
    const gotowe = new Promise<void>((dalej) => {
      narysowano = dalej;
      window.setTimeout(dalej, NAJDLUZEJ);
    });
    nawiguj();
    await gotowe;
    narysowano = null;
    const mial = oznaczone.length > 0;
    zdejmij();
    const cel = klucz && mial ? znajdz(klucz, wglab) : undefined;
    oznacz(cel);
    if (wglab && !cel) delete html.dataset.otwarcie;
    if (cel instanceof HTMLImageElement) {
      html.dataset.wspolneZdjecie = "";
      html.style.setProperty("--kadr", cel.style.objectPosition);
    }
  });
  biezace = przejscie;
  // Przejście przerwane następnym dotknięciem odrzuca `ready`. To zwykła sytuacja, nie błąd.
  przejscie.ready.catch(() => {});
  przejscie.finished.finally(() => {
    zdejmij();
    if (biezace !== przejscie) return;
    biezace = null;
    delete html.dataset.ruch;
    delete html.dataset.wspolneZdjecie;
    delete html.dataset.otwarcie;
    delete html.dataset.karta;
    html.style.removeProperty("--kadr");
  });
}
