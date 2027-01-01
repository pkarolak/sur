/** Twarda spacja po jednoliterowych słowach, żeby nie zostawały na końcu wiersza. */
export const t = (tekst: string): string =>
  tekst
    .replace(/(^|[\s(„\u00a0])([aiouwzAIOUWZ]) (?=\S)/g, "$1$2\u00a0")
    .replace(/(^|[\s(„\u00a0])([aiouwzAIOUWZ]) (?=\S)/g, "$1$2\u00a0")
    .replace(/(\d) (zł|ml|g|minut|godzin)(?![a-ząćęłńóśźż])/g, "$1\u00a0$2");

export const zloty = (kwota: number) => `${kwota}\u00a0zł`;
export const zakres = (od: string, doGodziny: string) => `${od}–${doGodziny}`;
