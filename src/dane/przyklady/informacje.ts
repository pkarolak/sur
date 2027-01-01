import type { Godziny, InformacjaPraktyczna, Klub, UstawieniaPublikacji, WaznyKomunikat } from "../typy";

export const komunikaty: WaznyKomunikat[] = [
  {
    id: "przerwa-dzis",
    autor: "kamila",
    dzien: { za: 0 },
    od: "00:00",
    do: "18:00",
    tresc: "Od 15:00 do 18:00 gotujemy dla dużej rezerwacji. Na wynos też wtedy nie wydajemy.",
  },
];

export const informacje: InformacjaPraktyczna[] = [
  { id: "wynos", autor: "kamila", temat: "Na wynos", tresc: "Opakowanie na wynos do każdego dania 2 zł", potwierdzona: true },
  { id: "rezerwacje", autor: "kamila", temat: "Rezerwacje", tresc: "Rezerwacje. W ruchu możemy nie odebrać.", potwierdzona: true },
  { id: "platnosc", autor: "kamila", temat: "Płatność", tresc: "Sposób płatności: do uzupełnienia.", potwierdzona: false },
  { id: "wejscie", autor: "kamila", temat: "Wejście", tresc: "Schody i dostęp z wózkiem: do uzupełnienia.", potwierdzona: false },
];

const dzienPowszedni = { od: "12:15", do: "20:00" };

export const godziny: Godziny[] = [
  {
    id: "godziny-kuchnia",
    autor: "kamila",
    miejsce: "kuchnia",
    tydzien: {
      1: dzienPowszedni,
      2: dzienPowszedni,
      3: dzienPowszedni,
      4: dzienPowszedni,
      5: dzienPowszedni,
      6: { od: "12:15", do: "20:30" },
      7: { od: "12:15", do: "19:30" },
    },
    niepotwierdzone: [5],
    wyjatki: [
      { dzien: { za: 0 }, przerwa: { od: "15:00", do: "18:00" }, powod: "duża rezerwacja" },
      { dzien: { data: "2027-01-01" }, godziny: { od: "12:15", do: "19:30" }, powod: "Nowy Rok" },
      { dzien: { data: "2027-01-06" }, godziny: { od: "12:15", do: "19:30" }, powod: "Trzech Króli" },
    ],
  },
  {
    id: "godziny-sklep",
    autor: "szymi",
    miejsce: "sklep",
    wyjatki: [
      { dzien: { data: "2027-01-01" }, doDnia: { data: "2027-01-04" }, zamkniete: true, powod: "przerwa po Nowym Roku" },
    ],
  },
];

export const kluby: Klub[] = [
  {
    id: "klub-poludnia",
    autor: "kamila",
    nazwa: "Klub Południa",
    cenaRoczna: 99,
    korzysci: [
      { tytul: "Ciasto na powitanie i w urodziny", opis: "Dwa kawałki w roku, z karty dnia." },
      { tytul: "Głos na danie miesiąca", opis: "Klub wybiera, co wraca do karty." },
      { tytul: "Spotkanie klubowe", opis: "Raz w roku, z poczęstunkiem." },
      { tytul: "Imienna karta", opis: "Do portfela." },
    ],
    przyklad: true,
  },
];

export const ustawienia: UstawieniaPublikacji[] = [
  {
    id: "publikacja",
    autor: "kamila",
    tryb: "dzien-wczesniej",
    godziny: {
      "dzien-wczesniej": { karta: "20:30", wypieki: "20:30", mailGlowny: "21:00", mailUzupelniajacy: "08:00" },
      "ten-sam-dzien": { karta: "12:00", wypieki: "08:30", mailGlowny: "12:15", mailUzupelniajacy: "16:00" },
    },
  },
];
