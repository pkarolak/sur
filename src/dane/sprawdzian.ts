import type { Cennik, Id, Zakres, Zbior } from "./typy";

const ZAKRES_TYPU = {
  rosliny: "gospodarstwo",
  uprawy: "gospodarstwo",
  wydarzenia: "gospodarstwo",
  produkty: "sklep",
  listyWypiekow: "sklep",
  paczki: "sklep",
  dania: "kuchnia",
  przepisy: "kuchnia",
  karty: "informacje-dnia",
  powitania: "informacje-dnia",
  memy: "informacje-dnia",
  promocje: "sklep",
  kluby: "informacje-dnia",
  ustawienia: "informacje-dnia",
  komunikaty: "informacje-dnia",
  informacje: "informacje-dnia",
  dje: "obsada-milongi",
  wieczory: "obsada-milongi",
  karnety: "obsada-milongi",
} as const satisfies Partial<Record<keyof Zbior, Zakres>>;

/** Zwraca listę błędów. Pusta lista oznacza, że dane są spójne. */
export function sprawdzZbior(zbior: Zbior): string[] {
  const bledy: string[] = [];
  const zbiorId = (lista: { id: Id }[]) => new Set(lista.map((w) => w.id));
  const id = {
    rosliny: zbiorId(zbior.rosliny),
    produkty: zbiorId(zbior.produkty),
    dania: zbiorId(zbior.dania),
    dje: zbiorId(zbior.dje),
  };
  const wskazuje = (skad: string, dokad: keyof typeof id, cele: Id[] | undefined) => {
    for (const cel of cele ?? []) if (!id[dokad].has(cel)) bledy.push(`${skad}: nie ma wpisu „${cel}” w ${dokad}`);
  };

  for (const [nazwa, lista] of Object.entries(zbior) as [keyof Zbior, { id: Id }[]][]) {
    if (zbiorId(lista).size !== lista.length) bledy.push(`${nazwa}: powtórzony identyfikator`);
    for (const wpis of lista)
      for (const [pole, wartosc] of Object.entries(wpis))
        if (typeof wartosc === "string" && !wartosc.trim()) bledy.push(`${nazwa}/${wpis.id}: puste pole „${pole}”`);
  }

  const sprawdzAutora = (gdzie: string, autor: Id | null, zakres: Zakres) => {
    if (autor === null) {
      if (zbior.osoby.some((o) => o.aktywna && o.zakresy.includes(zakres))) bledy.push(`${gdzie}: brak autora, a zakres „${zakres}” ma kto uzupełniać`);
      return;
    }
    const osoba = zbior.osoby.find((o) => o.id === autor);
    if (!osoba) bledy.push(`${gdzie}: nie ma autora „${autor}”`);
    else if (!osoba.zakresy.includes(zakres)) bledy.push(`${gdzie}: ${osoba.imie} nie ma zakresu „${zakres}”`);
  };
  for (const [nazwa, zakres] of Object.entries(ZAKRES_TYPU) as [keyof typeof ZAKRES_TYPU, Zakres][])
    for (const wpis of zbior[nazwa]) sprawdzAutora(`${nazwa}/${wpis.id}`, wpis.autor, zakres);
  for (const g of zbior.godziny)
    sprawdzAutora(`godziny/${g.id}`, g.autor, g.miejsce === "sklep" ? "sklep" : "informacje-dnia");

  for (const o of zbior.osoby) if (!o.zakresy.length) bledy.push(`osoby/${o.id}: brak zakresu`);
  for (const u of zbior.uprawy) wskazuje(`uprawy/${u.id}`, "rosliny", [u.roslina]);
  for (const w of zbior.wydarzenia) wskazuje(`wydarzenia/${w.id}`, "rosliny", w.rosliny);
  for (const p of zbior.produkty) wskazuje(`produkty/${p.id}`, "rosliny", p.roslina ? [p.roslina] : []);
  for (const p of zbior.produkty) if (!(p.cena > 0)) bledy.push(`produkty/${p.id}: brak ceny`);
  const sprawdzPorcje = (gdzie: string, { cena, wielkosc, druga }: Cennik) => {
    if (druga && (cena === undefined || ![wielkosc, druga.wielkosc].every((w) => /^\d+ ml$/.test(w ?? "")))) bledy.push(`${gdzie}: dwie ceny bez wielkości w ml albo bez pierwszej ceny`);
  };
  const slowa = (nazwa: string) => nazwa.toLowerCase().split(/[\s,]+/);
  for (const d of zbior.dania) {
    sprawdzPorcje(`dania/${d.id}`, d);
    if (d.nazwaNaLiscie && !slowa(d.nazwaNaLiscie).every((w) => slowa(d.nazwa).includes(w))) bledy.push(`dania/${d.id}: nazwa na liście ma słowo spoza pełnej nazwy`);
    wskazuje(`dania/${d.id}`, "rosliny", d.rosliny);
    if (d.zdjecie && !d.zdjecie.alt.trim()) bledy.push(`dania/${d.id}: zdjęcie bez opisu`);
    if (!d.skladniki.length || !d.alergeny.length) bledy.push(`dania/${d.id}: brak składników albo alergenów`);
  }
  for (const p of zbior.przepisy) {
    if (!p.rosliny.length || !p.skladniki.length || !p.kroki.length) bledy.push(`przepisy/${p.id}: brak rośliny, składników albo kroków`);
    wskazuje(`przepisy/${p.id}`, "rosliny", p.rosliny);
  }
  for (const k of zbior.karty) {
    wskazuje(`karty/${k.id}`, "dania", k.pozycje.map((p) => p.danie));
    wskazuje(`karty/${k.id}`, "rosliny", k.zNaszychUpraw);
    for (const p of k.pozycje) sprawdzPorcje(`karty/${k.id}/${p.danie}`, p);
  }
  for (const l of zbior.listyWypiekow) wskazuje(`listyWypiekow/${l.id}`, "produkty", l.wypieki.map((w) => w.produkt));
  for (const p of zbior.paczki) {
    wskazuje(`paczki/${p.id}`, "produkty", p.produkty);
    if (p.miejscaWolne > p.miejscaRazem) bledy.push(`paczki/${p.id}: więcej miejsc wolnych niż wszystkich`);
  }
  for (const m of zbior.memy) {
    wskazuje(`memy/${m.id}`, "dania", [m.danie]);
    if (zbior.dania.some((d) => d.id === m.danie && d.zdjecie?.zrodlo !== "poludnie")) bledy.push(`memy/${m.id}: danie bez zdjęcia z lokalu`);
  }
  for (const p of zbior.promocje) {
    wskazuje(`promocje/${p.id}`, "produkty", [p.produkt]);
    if (zbior.produkty.some((x) => x.id === p.produkt && p.cena >= p.sztuk * x.cena)) bledy.push(`promocje/${p.id}: nie jest taniej niż osobno`);
  }
  for (const k of zbior.karnety) if (k.cena >= k.cenaOsobno) bledy.push(`karnety/${k.id}: karnet nie jest tańszy od osobnych wejść`);
  for (const w of zbior.wieczory) wskazuje(`wieczory/${w.id}`, "dje", w.dj === null ? [] : [w.dj]);
  if (new Set(zbior.wieczory.map((w) => JSON.stringify(w.data))).size !== zbior.wieczory.length) bledy.push("wieczory: dwa wpisy na ten sam dzień");
  return bledy;
}
