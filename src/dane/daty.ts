import type { DataIso, DzienWpisu } from "./typy";

const MS_DNIA = 86_400_000;

const MIESIACE = [
  "stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca",
  "lipca", "sierpnia", "września", "października", "listopada", "grudnia",
];
const MIESIACE_KROTKO = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];
const DNI = ["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela"];

const naUtc = (data: DataIso) => Date.parse(`${data}T00:00:00Z`);
const zUtc = (ms: number): DataIso => new Date(ms).toISOString().slice(0, 10);

export const dodajDni = (data: DataIso, dni: number): DataIso => zUtc(naUtc(data) + dni * MS_DNIA);
export const roznicaDni = (od: DataIso, doDnia: DataIso): number =>
  Math.round((naUtc(doDnia) - naUtc(od)) / MS_DNIA);

/** 1 to poniedziałek, 7 to niedziela. */
export const dzienTygodnia = (data: DataIso): number => new Date(naUtc(data)).getUTCDay() || 7;

/** Najbliższy taki dzień tygodnia, licząc od podanej daty włącznie. */
export const najblizszy = (data: DataIso, dzien: number): DataIso =>
  dodajDni(data, (dzien - dzienTygodnia(data) + 7) % 7);

export function naDate(dzien: DzienWpisu, dzienPokazu: DataIso): DataIso {
  if ("data" in dzien) return dzien.data;
  if ("za" in dzien) return dodajDni(dzienPokazu, dzien.za);
  return dodajDni(najblizszy(dzienPokazu, 6), dzien.sobota * 7);
}

export const koniecMiesiaca = (data: DataIso): DataIso =>
  zUtc(Date.UTC(Number(data.slice(0, 4)), Number(data.slice(5, 7)), 0));

export const nazwaDnia = (data: DataIso) => DNI[dzienTygodnia(data) - 1];
export const numerDnia = (data: DataIso) => Number(data.slice(8, 10));
export const miesiac = (data: DataIso) => MIESIACE[Number(data.slice(5, 7)) - 1];
export const miesiacKrotko = (data: DataIso) => MIESIACE_KROTKO[Number(data.slice(5, 7)) - 1];
/** „5 stycznia” */
export const dzienMiesiac = (data: DataIso) => `${numerDnia(data)}\u00a0${miesiac(data)}`;
/** „wtorek, 5 stycznia” */
export const pelnaData = (data: DataIso) => `${nazwaDnia(data)}, ${dzienMiesiac(data)}`;

const KIEDY = ["w poniedziałek", "we wtorek", "w środę", "w czwartek", "w piątek", "w sobotę", "w niedzielę"];
/** „w środę, 6 stycznia” */
export const wDniu = (data: DataIso) => `${KIEDY[dzienTygodnia(data) - 1]}, ${dzienMiesiac(data)}`;

export const wielka = (tekst: string) => tekst.charAt(0).toUpperCase() + tekst.slice(1);

/** „dziś”, „jutro”, „za 10 dni”, „za 4 tygodnie”, „wczoraj” */
export function wzglednie(od: DataIso, data: DataIso): string {
  const dni = roznicaDni(od, data);
  if (dni === 0) return "dziś";
  if (dni === 1) return "jutro";
  if (dni === -1) return "wczoraj";
  if (dni < 0) return `${-dni}\u00a0dni temu`;
  if (dni >= 14 && dni % 7 === 0) {
    const tygodnie = dni / 7;
    return `za\u00a0${tygodnie}\u00a0${tygodnie < 5 ? "tygodnie" : "tygodni"}`;
  }
  return `za\u00a0${dni}\u00a0dni`;
}
