/** Nazwy pól są wspólne dla plików przykładowych i przyszłych dokumentów Sanity. */

export type Id = string;
/** Data kalendarzowa w strefie Europe/Warsaw, np. „2027-01-05”. */
export type DataIso = string;
/** Godzina zegarowa, np. „12:15”. */
export type Godzina = string;

/**
 * Daty w plikach przykładowych są liczone od dnia pokazu, więc przykłady się nie starzeją.
 * W Sanity to pole będzie zwykłą datą, czyli wariantem `data`.
 */
export type DzienWpisu = { za: number } | { sobota: number } | { data: DataIso };

export type Zakres = "informacje-dnia" | "sklep" | "gospodarstwo" | "obsada-milongi" | "kuchnia";

/** Rodzaj gramatyczny, potrzebny do „dostępny / dostępna / dostępne”. */
export type Forma = "meska" | "zenska" | "mnoga";

export interface Osoba {
  id: Id;
  imie: string;
  /** Nazwa pliku w `public/zdjecia/osoby`, bez rozszerzenia. Bez zdjęcia awatar pokazuje inicjał. */
  zdjecie?: string;
  zakresy: Zakres[];
  aktywna: boolean;
}

interface Wpis {
  id: Id;
  /** Identyfikator osoby, która dodała wpis. Widzi go zespół, a nie gość. `null`, dopóki nikt nie ma tego zakresu. */
  autor: Id | null;
}

export interface Roslina extends Wpis {
  nazwa: string;
  forma: Forma;
  opis: string;
}

export type StanUprawy = "rosnie" | "gotowe" | "zebrane" | "poza-sezonem";

export interface Uprawa extends Wpis {
  roslina: Id;
  stan: StanUprawy;
  ilosc?: string;
  zbior?: DzienWpisu;
}

export interface WydarzenieGospodarstwa extends Wpis {
  data: DzienWpisu;
  tytul: string;
  tresc: string;
  rosliny?: Id[];
}

export type GrupaProduktu = "z-pieca" | "z-gospodarstwa" | "do-domu";

export interface Produkt extends Wpis {
  nazwa: string;
  forma: Forma;
  opis?: string;
  grupa: GrupaProduktu;
  cena: number;
  /** Za co jest cena, jednym słowem, np. „pęczek”. */
  jednostka: string;
  dostepny: boolean;
  roslina?: Id;
}

export type GrupaDania = "zupy" | "dania" | "slodkie";
export type CechaDania = "jarskie" | "weganskie" | "ostre";

/** 14 grup z załącznika II do rozporządzenia UE nr 1169/2011. */
export type Alergen =
  | "gluten" | "skorupiaki" | "jaja" | "ryby" | "orzeszki-ziemne" | "soja" | "mleko"
  | "orzechy" | "seler" | "gorczyca" | "sezam" | "siarczyny" | "lubin" | "mieczaki";

export interface ZdjecieDania {
  /** Nazwa bez rozmiaru i rozszerzenia, np. „makaron-carbonara”. Pliki leżą w `public/zdjecia/dania`. */
  plik: string;
  alt: string;
  /** „poludnie” to zdjęcie tego dania z lokalu, „pogladowe” jest do podmiany. */
  zrodlo: "poludnie" | "pogladowe";
  /** Kwadratowa miniatura obcina boki. 0 trzyma lewy brzeg zdjęcia, 100 prawy, a bez pola zostaje środek. */
  kadr?: number;
}

/** Cena porcji. Przy dwóch wielkościach obie mają swoją miarę, np. „350 ml”. */
export interface Cennik {
  /** Puste, dopóki kuchnia jej nie poda. */
  cena?: number;
  wielkosc?: string;
  druga?: { wielkosc: string; cena: number };
}

export interface Danie extends Wpis, Cennik {
  nazwa: string;
  /** Krótsza nazwa na listy, tylko ze słów pełnej. Potrzebna, gdy pełna nie mieści się w dwóch wierszach. */
  nazwaNaLiscie?: string;
  zdjecie?: ZdjecieDania;
  skladniki: string[];
  /** W pokazie przykładowe. Przed wersją produkcyjną podaje je kuchnia. */
  alergeny: Alergen[];
  grupa: GrupaDania;
  cechy: CechaDania[];
  rosliny?: Id[];
}

export interface Przepis extends Wpis {
  tytul: string;
  podpis: string;
  porcje: number;
  czas: string;
  skladniki: string[];
  kroki: string[];
  notka: string;
  rosliny: Id[];
}

export type StanPublikacji = "szkic" | "opublikowana";
/** LIMIT to mała liczba porcji albo sztuk, także wtedy, gdy zostały ostatnie. */
export type Oznaczenie = "LIMIT" | "NOWOŚĆ";

export interface PozycjaKarty extends Cennik {
  danie: Id;
  oznaczenie?: Oznaczenie;
  odGodziny?: Godzina;
  stan: "jest" | "wyprzedane" | "zamienione";
}

export interface KartaDnia extends Wpis {
  data: DzienWpisu;
  stan: StanPublikacji;
  ostatniaZmiana: Godzina;
  pozycje: PozycjaKarty[];
  zNaszychUpraw: Id[];
}

/** Kilka zdań od osoby z zespołu na dany dzień. `{zamkniecie}` zamienia się w godzinę zamknięcia kuchni. */
export interface Powitanie extends Wpis {
  autor: Id;
  data: DzienWpisu;
  tresc: string;
  /** Pożegnanie. Stoi w podpisie, nad imieniem. */
  zakonczenie?: string;
}

/** Gotowy obrazek z podpisem w środku. Pliki leżą w `public/zdjecia/memy` w szerokościach 640 i 1024. */
export interface Mem extends Wpis {
  data: DzienWpisu;
  /** `alt` powtarza podpis z obrazka. Wymiary zachowują jego własne proporcje. */
  obraz: { plik: string; alt: string; szerokosc: number; wysokosc: number };
}

/** Jedna oferta na produkt ze sklepu, ważna do końca miesiąca, w którym leży `data`. */
export interface Promocja extends Wpis {
  data: DzienWpisu;
  tytul: string;
  produkt: Id;
  sztuk: number;
  /** Cena za wszystkie sztuki razem. */
  cena: number;
}

export interface Paczka extends Wpis {
  nazwa: string;
  zawartosc: string;
  /** 1 to poniedziałek, 7 to niedziela. */
  dzienOdbioru: number;
  liczbaOdbiorow: number;
  cena: number;
  miejscaRazem: number;
  miejscaWolne: number;
  przykladoweImie: string;
  przyklad: boolean;
  produkty?: Id[];
}

/** Kilka wejść na milongę kupionych z góry. */
export interface Karnet extends Wpis {
  nazwa: string;
  liczbaWejsc: number;
  cena: number;
  /** Cena tylu samo wejść kupowanych osobno. */
  cenaOsobno: number;
  /** Liczona od pierwszego wejścia. */
  waznoscMiesiecy: number;
  przykladoweImie: string;
  przyklad: boolean;
}

export interface Klub extends Wpis {
  nazwa: string;
  cenaRoczna: number;
  korzysci: { tytul: string; opis: string }[];
  przyklad: boolean;
}

export interface ListaWypiekow extends Wpis {
  data: DzienWpisu;
  stan: StanPublikacji;
  ostatniaZmiana: Godzina;
  /** `uwaga` to godzina, np. „od 10:00”. */
  wypieki: { produkt: Id; oznaczenie?: Oznaczenie; uwaga?: string }[];
}

export interface GodzinyPublikacji {
  karta: Godzina;
  wypieki: Godzina;
  mailGlowny: Godzina;
  mailUzupelniajacy: Godzina;
}

export type TrybPublikacji = "dzien-wczesniej" | "ten-sam-dzien";

export interface UstawieniaPublikacji extends Wpis {
  tryb: TrybPublikacji;
  godziny: Record<TrybPublikacji, GodzinyPublikacji>;
}

export interface WaznyKomunikat extends Wpis {
  dzien: DzienWpisu;
  od: Godzina;
  do: Godzina;
  tresc: string;
}

export interface InformacjaPraktyczna extends Wpis {
  temat: string;
  tresc: string;
  potwierdzona: boolean;
}

export type Miejsce = "kuchnia" | "sklep";

export interface Przedzial {
  od: Godzina;
  do: Godzina;
}

export interface Wyjatek {
  dzien: DzienWpisu;
  /** Włącznie z tym dniem. */
  doDnia?: DzienWpisu;
  godziny?: Przedzial;
  przerwa?: Przedzial;
  zamkniete?: boolean;
  powod?: string;
}

export interface Godziny extends Wpis {
  miejsce: Miejsce;
  /** Klucz 1 to poniedziałek. Brak tygodnia oznacza, że godziny nie są znane. */
  tydzien?: Record<number, Przedzial>;
  /** Dni tygodnia, przy których strona dopisuje „do potwierdzenia”. */
  niepotwierdzone?: number[];
  wyjatki: Wyjatek[];
}

export interface Dj extends Wpis {
  pseudonim: string;
  opis?: string;
}

export interface Wieczor extends Wpis {
  data: DzienWpisu;
  od: Godzina;
  do: Godzina;
  stan: "planowany" | "odwolany";
  muzyka?: string;
  cenaWejscia?: number;
  dlaPoczatkujacych?: string;
  /** Wieczór gra jedna osoba. `null`, dopóki nie wiadomo kto. */
  dj: Id | null;
}

export interface Zbior {
  osoby: Osoba[];
  rosliny: Roslina[];
  uprawy: Uprawa[];
  wydarzenia: WydarzenieGospodarstwa[];
  produkty: Produkt[];
  dania: Danie[];
  przepisy: Przepis[];
  karty: KartaDnia[];
  paczki: Paczka[];
  karnety: Karnet[];
  kluby: Klub[];
  listyWypiekow: ListaWypiekow[];
  ustawienia: UstawieniaPublikacji[];
  komunikaty: WaznyKomunikat[];
  informacje: InformacjaPraktyczna[];
  godziny: Godziny[];
  dje: Dj[];
  wieczory: Wieczor[];
  powitania: Powitanie[];
  memy: Mem[];
  promocje: Promocja[];
}

export type TypUlubionego = "danie" | "produkt" | "roslina" | "dj";
export type TrybMaili = "codziennie" | "gdy-wraca";
