/** Twardy łącznik po krótkim członie („tom-ka”) i twarda spacja po jednoliterowych słowach oraz „ze” i „we”, żeby nie zostawały na końcu wiersza. Godzina trzyma się swojego „do”, „od” i „o”. */
export const t = (tekst: string): string =>
  tekst
    .replace(/(^|[\s(„\u00a0])([aiouwzAIOUWZ]|[zwZW]e) (?=\S)/g, "$1$2\u00a0")
    .replace(/(^|[\s(„\u00a0])([aiouwzAIOUWZ]|[zwZW]e) (?=\S)/g, "$1$2\u00a0")
    .replace(/(^|[\s\u00a0])([dD]o|[oO]d) (?=\d{1,2}:\d\d)/g, "$1$2\u00a0")
    .replace(/(^|[\s\u00a0])(\p{L}{2,3})-(?=\p{L})/gu, "$1$2\u2011")
    .replace(/(\d) (zł|ml|g|minut|godzin)(?![a-ząćęłńóśźż])/g, "$1\u00a0$2");

export const zloty = (kwota: number) => `${kwota}\u00a0zł`;
export const zakres = (od: string, doGodziny: string) => `${od}–${doGodziny}`;

