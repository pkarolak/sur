import { globSync, readFileSync } from "node:fs";

// Pilnuje dwóch zasad: pary kolorów są czytelne, a komponenty biorą kolory tylko z tokenów.
const css = readFileSync("src/style/tokeny.css", "utf8");
const cssCiemny = readFileSync("src/style/tokeny-ciemne.css", "utf8");
const wczytaj = (zrodlo) => Object.fromEntries([...zrodlo.matchAll(/--kolor-([\w-]+): (#[0-9a-f]{6})([0-9a-f]{2})?;/g)].map((m) => [m[1], { hex: m[2], alfa: m[3] ? parseInt(m[3], 16) / 255 : 1 }]));
const jasny = wczytaj(css);
const MOTYWY = { jasny, ciemny: { ...jasny, ...wczytaj(cssCiemny) } };

const jasnosc = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const k = parseInt(hex.slice(i, i + 2), 16) / 255;
    return k <= 0.04045 ? k / 12.92 : ((k + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const kontrast = (a, b) => {
  const [j, c] = [jasnosc(a), jasnosc(b)].sort((x, y) => y - x);
  return (j + 0.05) / (c + 0.05);
};

/** Kolor, który widać, gdy pod półprzezroczystym szkłem jest inne tło. */
const przez = (szyba, pod) =>
  "#" + [1, 3, 5].map((i) => {
    const [g, d] = [szyba.hex, pod].map((h) => parseInt(h.slice(i, i + 2), 16));
    return Math.round(g * szyba.alfa + d * (1 - szyba.alfa)).toString(16).padStart(2, "0");
  }).join("");

const TLA = ["tlo-ekran", "tlo-karta", "tlo-zaglebienie"];
const PARY = [
  ...["tekst-glowny", "tekst-drugi", "akcent-podstawowy", "stan-dostepny", "stan-niedostepny"].flatMap((t) => TLA.map((tlo) => [t, tlo])),
  ["akcent-podstawowy", "akcent-tlo"],
  ["akcent-wcisniety", "akcent-tlo"],
  ["tekst-glowny", "powitanie-tlo"],
  ["tekst-drugi", "powitanie-tlo"],
  ["podglad-tekst", "podglad-tlo"],
  ["stan-dostepny", "stan-dostepny-tlo"],
  ["stan-niedostepny", "stan-niedostepny-tlo"],
  ["tekst-glowny", "tlo-wybor"],
  ["tekst-na-akcencie", "akcent-wypelnienie"],
  ["tekst-na-akcencie", "akcent-wypelnienie-wcisniete"],
  ["tekst-drugi", "tlo-otoczenie"],
  ["akcent-na-ciemnym", "nocna-tlo"],
  ...["limit", "jarskie", "zwykla"].map((e) => [`etykieta-${e}-tekst`, `etykieta-${e}-tlo`]),
  ...["ceglana", "zielona", "nocna"].flatMap((t) => [[`${t}-tekst`, `${t}-tlo`], [`${t}-drugi`, `${t}-tlo`]]),
];

// Pod szkłem może przejechać każde zdjęcie, więc liczą się skrajności: czysta biel i czysta czerń.
const SKRAJNOSCI = ["f", "0"].map((c) => "#" + c.repeat(6));
const NA_SZKLE = [
  ["szklo-tlo", "tekst-glowny", 4.5],
  ["szklo-tlo", "akcent-wcisniety", 3], // tylko wybrane serce
  ["szklo-geste", "tekst-glowny", 4.5],
  ["szklo-geste", "tekst-drugi", 4.5],
  ["szklo-geste", "akcent-podstawowy", 4.5],
  ["szklo-kropla", "akcent-podstawowy", 4.5],
];

const bledy = [];
for (const [motyw, kolory] of Object.entries(MOTYWY)) {
  for (const [tekst, tlo] of PARY) {
    if (!kolory[tekst] || !kolory[tlo]) bledy.push(`brak tokena: ${tekst} albo ${tlo}`);
    else {
      const k = kontrast(kolory[tekst].hex, kolory[tlo].hex);
      if (k < 4.5) bledy.push(`${motyw}: ${tekst} na ${tlo}: ${k.toFixed(2)}:1, potrzeba 4,5:1`);
    }
  }
  for (const [szklo, tekst, ile] of NA_SZKLE)
    for (const pod of SKRAJNOSCI) {
      let widac = przez(kolory[szklo], pod);
      // Tekst na cienkim szkle stoi zawsze na gęstszym środku.
      if (szklo !== "szklo-geste") widac = przez(kolory["szklo-srodek"], widac);
      const k = kontrast(kolory[tekst].hex, widac);
      if (k < ile) bledy.push(`${motyw}: ${tekst} na ${szklo} nad ${pod}: ${k.toFixed(2)}:1, potrzeba ${ile}:1`);
    }
}

const uzyte = new Set();
for (const plik of globSync("src/**/*.{css,tsx,ts}")) {
  if (/style\/(tokeny(-ciemne)?\.css|tlo-ekranu\.ts)$/.test(plik)) continue;
  const tresc = readFileSync(plik, "utf8");
  for (const m of tresc.matchAll(/var\(--([\w-]+)(?=[,)])/g)) uzyte.add(m[1]);
  // Ikony systemowe, manifest i pasek przeglądarki wymagają zapisanej wartości.
  if (plik.includes("src/app/")) continue;
  for (const m of tresc.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g)) bledy.push(`${plik}: kolor poza tokenami „${m[0]}”`);
}
const zdefiniowane = new Set([...css.matchAll(/--([\w-]+):/g)].map((m) => m[1]));
const lokalne = new Set(["ton-tlo", "ton-tekst", "ton-drugi", "skad", "dokad", "kadr", "bok", "kolo", "znacznik", "kolumna", "nr", "dol", "plan", "ile", "ktora", "zjazd", "obok-przyciskow", "szklo-kolor", "szklo-filtr", "proporcje"]);
for (const u of uzyte) if (!zdefiniowane.has(u) && !lokalne.has(u)) bledy.push(`użyty, a niezdefiniowany token --${u}`);

if (bledy.length) {
  console.error(bledy.join("\n"));
  process.exit(1);
}
console.log(`Tokeny w porządku: ${PARY.length} par kolorów w dwóch trybach, ${uzyte.size} użytych zmiennych.`);
