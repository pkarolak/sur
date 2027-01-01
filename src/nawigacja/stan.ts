import { useSyncExternalStore } from "react";
import { zglosNarysowanie, type Ruch } from "./przejscia";
import { ZAKLADKI, poczatekZakladki, zakladkaAdresu, type IdZakladki } from "./zakladki";

/**
 * Nawigacja jak w iOS na zwykłej historii przeglądarki. Każdy wpis historii pamięta swoją
 * zakładkę i głębokość, więc Ulubione i klub zostają przy zakładce, z której je otwarto,
 * a przycisk wstecz wie, czy ma dokąd wrócić także po odświeżeniu strony.
 */
interface Stan {
  zakladka: IdZakladki | null;
  ostatnie: Record<IdZakladki, string>;
  glebokosc: number;
}

const KLUCZ = "poludnie.nawigacja.v1";
const POCZATEK: Stan = {
  zakladka: null,
  ostatnie: Object.fromEntries(ZAKLADKI.map((z) => [z.id, z.href])) as Stan["ostatnie"],
  glebokosc: 0,
};

let stan = POCZATEK;
let odwiedzono = false;
let ruch: Ruch = "brak";
let celZakladki: IdZakladki | null = null;
let zastapienie = false;
let przewinDo: number | null = null;
const przewiniecia = new Map<string, number>();
const sluchacze = new Set<() => void>();

const adres = () => window.location.pathname + window.location.search;

function ustaw(zmiana: Partial<Stan>) {
  stan = { ...stan, ...zmiana };
  sessionStorage.setItem(KLUCZ, JSON.stringify(stan));
  sluchacze.forEach((s) => s());
}

function wczytaj() {
  try {
    const zapis = JSON.parse(sessionStorage.getItem(KLUCZ) ?? "null");
    if (zapis?.ostatnie) stan = { ...POCZATEK, ...zapis, ostatnie: { ...POCZATEK.ostatnie, ...zapis.ostatnie } };
  } catch {
    sessionStorage.removeItem(KLUCZ);
  }
}

/** Wywoływane po każdej zmianie ekranu. */
export function zapiszEkran(sciezka: string) {
  if (!odwiedzono) wczytaj();
  const wpis = window.history.state ?? {};
  const wlasna = zakladkaAdresu(sciezka);
  let zakladka: IdZakladki = wpis.zakladka ?? wlasna ?? celZakladki ?? stan.zakladka ?? "restauracja";
  if (wlasna) zakladka = wlasna;
  const glebokosc: number = wpis.glebokosc ?? (odwiedzono ? stan.glebokosc + (zastapienie ? 0 : 1) : 0);
  if (wpis.glebokosc === undefined) window.history.replaceState({ ...wpis, zakladka, glebokosc }, "");

  const pierwszy = !odwiedzono;
  odwiedzono = true;
  celZakladki = null;
  zastapienie = false;
  ustaw({ zakladka, glebokosc, ostatnie: { ...stan.ostatnie, [zakladka]: adres() } });

  if (przewinDo !== null) {
    window.scrollTo({ top: przewinDo, behavior: "instant" });
    przewinDo = null;
  }
  if (!pierwszy) document.getElementById("tresc")?.focus({ preventScroll: true });
  zglosNarysowanie();
}

/** Zmiana dopisku w adresie, np. ?stan=wieczor, bez nowego wpisu w historii. */
export function zmienDopisek(nowy: string) {
  // Bez pól wewnętrznych Next.js, bo z nimi router nie zauważyłby zmiany adresu.
  const { zakladka, glebokosc } = window.history.state ?? {};
  window.history.replaceState({ zakladka, glebokosc }, "", nowy);
  if (stan.zakladka) ustaw({ ostatnie: { ...stan.ostatnie, [stan.zakladka]: adres() } });
}

export const odczytajRuch = (): Ruch => ruch;
export const ustawRuch = (nowy: Ruch) => {
  ruch = nowy;
};

const zapamietajPrzewiniecie = () => przewiniecia.set(adres(), window.scrollY);

export function przygotujWejscie(cel: string) {
  ruch = "wglab";
  zapamietajPrzewiniecie();
  // Do konkretnej pozycji na liście przewija sam router.
  przewinDo = cel.includes("#") ? null : 0;
}

/** Po cofnięciu ekran wraca w to samo miejsce. */
export function przygotujPowrot() {
  przewinDo = przewiniecia.get(adres()) ?? null;
}

export function przygotujZakladke(cel: IdZakladki) {
  ruch = "zakladka";
  celZakladki = cel;
  zapamietajPrzewiniecie();
  przewinDo = przewiniecia.get(stan.ostatnie[cel]) ?? 0;
}

export function przygotujPowrotNaPoczatek() {
  ruch = "wstecz";
  przewinDo = 0;
}

/** Zwraca adres, gdy nie ma poprzedniego ekranu i trzeba wejść poziom wyżej. */
export function cofnij(poziomWyzej: string | null): string | null {
  ruch = "wstecz";
  if (stan.glebokosc > 0) {
    window.history.back();
    return null;
  }
  zastapienie = true;
  return poziomWyzej ?? poczatekZakladki(stan.zakladka ?? "restauracja");
}

const subskrybuj = (s: () => void) => {
  sluchacze.add(s);
  return () => sluchacze.delete(s);
};

export const useNawigacja = () => useSyncExternalStore(subskrybuj, () => stan, () => POCZATEK);
