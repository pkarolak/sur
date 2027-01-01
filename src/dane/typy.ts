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
  opis: string;
  grupa: GrupaProduktu;
  cena?: number;
  dostepny: boolean;
  uwaga?: string;
  roslina?: Id;
}

export type GrupaDania = "zupy" | "dania" | "ciasta";
export type CechaDania = "jarskie" | "weganskie" | "ostre";

export interface Danie extends Wpis {
  nazwa: string;
  /** Puste, gdy we wpisach lokalu nie ma składników tego dania. */
  skladniki?: string;
  grupa: GrupaDania;
  cechy: CechaDania[];
  cena: number;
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
export type Oznaczenie = "LIMIT" | "OSTATNI" | "NOWOŚĆ";

export interface PozycjaKarty {
  danie: Id;
  cena: number;
  wielkosc?: string;
  druga?: { wielkosc: string; cena: number };
  oznaczenie?: Oznaczenie;
  odGodziny?: Godzina;
  stan: "jest" | "wyprzedane" | "zamienione";
}

export interface KartaDnia extends Wpis {
  data: DzienWpisu;
  stan: StanPublikacji;
  ostatniaZmiana: Godzina;
  wstep?: { tresc: string; podpis: string };
  pozycje: PozycjaKarty[];
  zNaszychUpraw: Id[];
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
  wypieki: { produkt: Id; uwaga?: string }[];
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
}

export type TypUlubionego = "danie" | "produkt" | "roslina" | "dj";
export type TrybMaili = "codziennie" | "gdy-wraca";
