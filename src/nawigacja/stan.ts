import { useSyncExternalStore } from "react";
import { zapamietajPodklad } from "./podklad";
import { zglosNarysowanie, type Ruch } from "./przejscia";
import { ZAKLADKI, czyKarta, czyPoczatekZakladki, zakladkaAdresu, type IdZakladki } from "./zakladki";

/**
 * Nawigacja jak w iOS na zwykłej historii przeglądarki. W zakładce leży jej początek, a na nim karty
 * i pełne ekrany. Pod każdą kartą w historii jest dokładnie ten ekran, z którego ją otwarto, dlatego zakładka
 * nigdy nie otwiera zapamiętanej karty od nowa: wtedy pod spodem leżałaby inna zakładka.
 */
interface Wpis {
  /** Zakładka, od której gość zaczął. Karta z innego działu jej nie zmienia. */
  zakladka: IdZakladki | null;
  /** Ile wpisów tej wizyty leży pod spodem. */
  glebokosc: number;
  /** Ile kart leży jedna na drugiej, razem z tą. */
  karty: number;
  /** Ile wpisów dzieli ekran od początku zakładki. Bez wartości, gdy wejście było z linku. */
  doPoczatku: number | null;
  przewiniecie?: number;
}

interface Stan extends Wpis {
  ostatnie: Record<IdZakladki, string>;
}

const KLUCZ = "poludnie.nawigacja.v2";
const POCZATEK: Stan = {
  zakladka: null,
  glebokosc: 0,
  karty: 0,
  doPoczatku: null,
  ostatnie: Object.fromEntries(ZAKLADKI.map((z) => [z.id, z.href])) as Stan["ostatnie"],
};

let stan = POCZATEK;
let odwiedzono = false;
let ruch: Ruch = "brak";
let zastapienie = false;
let przewinDo: number | null = null;
/** Powrót już trwa. Drugie szybkie dotknięcie zamknęłoby też kartę pod spodem. */
let wraca = 0;
let wlasnyPowrot = false;
let poPowrocie: (() => void) | null = null;
const przewiniecia = new Map<string, number>();
const sluchacze = new Set<() => void>();

const adres = () => window.location.pathname + window.location.search;
const odczytajWpis = (): Wpis | undefined => window.history.state?.poludnie;
const zapiszWpis = (wpis: Wpis) => window.history.replaceState({ ...window.history.state, poludnie: wpis }, "");

function ustaw(zmiana: Partial<Stan>) {
  stan = { ...stan, ...zmiana };
  sessionStorage.setItem(KLUCZ, JSON.stringify(stan));
  sluchacze.forEach((s) => s());
}

const obecny = (): Wpis => odczytajWpis() ?? { zakladka: stan.zakladka, glebokosc: stan.glebokosc, karty: stan.karty, doPoczatku: stan.doPoczatku };

function wczytaj() {
  try {
    const zapis = JSON.parse(sessionStorage.getItem(KLUCZ) ?? "null");
    if (zapis?.ostatnie) stan = { ...POCZATEK, ...zapis, ostatnie: { ...POCZATEK.ostatnie, ...zapis.ostatnie } };
  } catch {
    sessionStorage.removeItem(KLUCZ);
  }
}

function nowyWpis(sciezka: string): Wpis {
  const wlasna = zakladkaAdresu(sciezka);
  const karta = czyKarta(sciezka);
  const poczatek = wlasna !== null && !karta;
  const pod = odwiedzono && !zastapienie ? stan : null;
  return {
    // Ekran dla zespołu nie ma paska, więc karta otwarta z niego należy do swojej zakładki.
    zakladka: sciezka.startsWith("/zespol") ? null : poczatek ? wlasna : ((pod ? pod.zakladka : null) ?? wlasna ?? stan.zakladka ?? "poludnie"),
    glebokosc: pod ? pod.glebokosc + 1 : 0,
    karty: karta ? (pod?.karty ?? 0) + 1 : 0,
    doPoczatku: poczatek ? 0 : pod && pod.doPoczatku !== null ? pod.doPoczatku + 1 : null,
  };
}

/** Wywoływane po każdej zmianie ekranu. */
export function zapiszEkran(sciezka: string) {
  if (!odwiedzono) wczytaj();
  let wpis = odczytajWpis();
  if (!wpis) zapiszWpis((wpis = nowyWpis(sciezka)));

  const pierwszy = !odwiedzono;
  odwiedzono = true;
  zastapienie = false;
  wraca = 0;
  const { zakladka, glebokosc, karty, doPoczatku } = wpis;
  ustaw({ zakladka, glebokosc, karty, doPoczatku, ostatnie: zakladka && doPoczatku === 0 ? { ...stan.ostatnie, [zakladka]: adres() } : stan.ostatnie });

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
  window.history.replaceState({ poludnie: obecny() }, "", nowy);
  if (stan.zakladka && stan.doPoczatku === 0) ustaw({ ostatnie: { ...stan.ostatnie, [stan.zakladka]: adres() } });
}

export const odczytajRuch = (): Ruch => ruch;
export const ustawRuch = (nowy: Ruch) => {
  ruch = nowy;
};

export function zapamietajPrzewiniecie() {
  przewiniecia.set(adres(), window.scrollY);
  zapiszWpis({ ...obecny(), przewiniecie: window.scrollY });
}

export function przygotujWejscie(cel: string) {
  const sciezka = new URL(cel, window.location.href).pathname;
  const karta = czyKarta(sciezka);
  ruch = karta ? "otwarcie" : czyPoczatekZakladki(sciezka) ? "zakladka" : "wglab";
  zapamietajPrzewiniecie();
  if (karta) zapamietajPodklad(stan.glebokosc);
  // Do konkretnej pozycji na liście przewija sam router.
  przewinDo = cel.includes("#") ? null : 0;
}

/** Po cofnięciu ekran wraca w to samo miejsce. */
export function przygotujPowrot() {
  przewinDo = odczytajWpis()?.przewiniecie ?? null;
}

/** Zakładka otwiera się na swoim początku, tam, gdzie gość przestał czytać. */
export function przygotujZakladke(cel: IdZakladki) {
  ruch = "zakladka";
  przewinDo = cel === stan.zakladka ? 0 : (przewiniecia.get(stan.ostatnie[cel]) ?? 0);
}

/** Zdejmuje z historii wszystkie otwarte karty, a potem woła `dalej`. Gdy pod kartami nic nie ma, każe zastąpić ostatni wpis. */
export function zamknijKarty(dalej: (zastap: boolean) => void) {
  zapamietajPrzewiniecie();
  const jestPod = stan.glebokosc >= stan.karty;
  const ile = jestPod ? stan.karty : stan.karty - 1;
  const idz = () => {
    zastapienie = !jestPod;
    dalej(!jestPod);
  };
  if (!ile) return idz();
  // Router nie dowiaduje się o tym kroku, więc ekran spod kart nie mignie przed nową zakładką.
  poPowrocie = () => {
    stan = { ...stan, ...odczytajWpis() };
    idz();
  };
  window.history.go(-ile);
}

/** Jeden powrót naraz. Zwraca `false`, gdy poprzedni jeszcze się nie skończył. */
export function zacznijPowrot() {
  if (Date.now() - wraca < 1500) return false;
  wraca = Date.now();
  return true;
}

/** Cofa o podaną liczbę wpisów. Gdy pod spodem nic nie ma, zwraca adres, którym trzeba zastąpić ten ekran. */
export function cofnij(nowyRuch: Ruch, poziomWyzej: string, ile = 1): string | null {
  ruch = nowyRuch;
  if (stan.glebokosc >= ile) {
    wlasnyPowrot = true;
    window.history.go(-ile);
    return null;
  }
  zastapienie = true;
  przewinDo = 0;
  return poziomWyzej;
}

/**
 * Podgląd obrazka i menu mają w historii własny wpis pod tym samym adresem, więc powrót przeglądarki zamyka tylko je.
 * Wpis niesie identyfikator obrazka albo menu. Pola Next.js zostają, dzięki czemu router się nim nie zajmuje.
 */
type Podglad = (wskazany: string | undefined, odrazu: boolean) => void;
let podglad: { reaguj: Podglad; adres: string } | null = null;

export const otwartyPodglad = (): string | undefined => window.history.state?.podglad;
export const dodajWpisPodgladu = (id: string) => window.history.pushState({ ...window.history.state, podglad: id }, "");
export function ustawPodglad(reaguj: Podglad) {
  const moj = { reaguj, adres: window.location.pathname };
  podglad = moj;
  return () => {
    if (podglad === moj) podglad = null;
  };
}

/** Czy powrót dotyczył tylko podglądu na tym samym ekranie. */
export function odbierzPodglad(odrazu: boolean) {
  if (!podglad || wlasnyPowrot || poPowrocie) return false;
  const tenSam = window.location.pathname === podglad.adres && odczytajWpis()?.glebokosc === stan.glebokosc;
  if (tenSam) podglad.reaguj(otwartyPodglad(), odrazu);
  return tenSam;
}

/** Do kogo należy zdarzenie powrotu: do paska zakładek, do przycisku na ekranie czy do przeglądarki. */
export function odbierzPowrot(): "pasek" | "ekran" | "przegladarka" {
  if (poPowrocie) {
    const dalej = poPowrocie;
    poPowrocie = null;
    dalej();
    return "pasek";
  }
  if (!wlasnyPowrot) return "przegladarka";
  wlasnyPowrot = false;
  return "ekran";
}

/** Przeglądarka cofnęła się z karty na ekran pod nią. */
export const zamknietoKarte = () => stan.karty > 0 && odczytajWpis()?.glebokosc === stan.glebokosc - 1;

export const glebokosc = () => stan.glebokosc;

const subskrybuj = (s: () => void) => {
  sluchacze.add(s);
  return () => sluchacze.delete(s);
};

export const useNawigacja = () => useSyncExternalStore(subskrybuj, () => stan, () => POCZATEK);
