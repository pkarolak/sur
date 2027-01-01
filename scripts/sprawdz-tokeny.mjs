import { globSync, readFileSync } from "node:fs";

// Pilnuje dwóch zasad: pary kolorów są czytelne, a komponenty biorą kolory tylko z tokenów.
const css = readFileSync("src/style/tokeny.css", "utf8");
const kolory = Object.fromEntries([...css.matchAll(/--kolor-([\w-]+): (#[0-9a-f]{6})[0-9a-f]{0,2};/g)].map((m) => [m[1], m[2]]));
const alfa = (nazwa) => parseInt(css.match(new RegExp(`--kolor-${nazwa}: #[0-9a-f]{6}([0-9a-f]{2});`))[1], 16) / 255;

const jasnosc = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const k = parseInt(hex.slice(i, i + 2), 16) / 255;
    return k <= 0.04045 ? k / 12.92 : ((k + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const kontrast = (a, b) => {
  const [j, c] = [jasnosc(kolory[a]), jasnosc(kolory[b])].sort((x, y) => y - x);
  return (j + 0.05) / (c + 0.05);
};

/** Kolor, który widać, gdy pod półprzezroczystym paskiem przewija się inne tło. */
const przez = (pasek, pod) =>
  "#" + [1, 3, 5].map((i) => {
    const [g, d] = [kolory[pasek], kolory[pod]].map((h) => parseInt(h.slice(i, i + 2), 16));
    return Math.round(g * alfa(pasek) + d * (1 - alfa(pasek))).toString(16).padStart(2, "0");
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
  ["tekst-na-akcencie", "akcent-podstawowy"],
  ["tekst-drugi", "tlo-otoczenie"],
  ["akcent-na-ciemnym", "nocna-tlo"],
  ...["limit", "jarskie", "zwykla"].map((e) => [`etykieta-${e}-tekst`, `etykieta-${e}-tlo`]),
  ...["ceglana", "zielona", "nocna"].flatMap((t) => [[`${t}-tekst`, `${t}-tlo`], [`${t}-drugi`, `${t}-tlo`]]),
];

const bledy = [];
for (const [tekst, tlo] of PARY) {
  if (!kolory[tekst] || !kolory[tlo]) bledy.push(`brak tokena: ${tekst} albo ${tlo}`);
  else if (kontrast(tekst, tlo) < 4.5) bledy.push(`${tekst} na ${tlo}: ${kontrast(tekst, tlo).toFixed(2)}:1, potrzeba 4,5:1`);
}

// Pod szkłem może przejechać każde zdjęcie, więc liczą się skrajności: czysta biel i czysta czerń.
kolory["zdjecie-jasne"] = "#" + "f".repeat(6);
kolory["zdjecie-ciemne"] = "#" + "0".repeat(6);
const NA_SZKLE = [
  ["szklo-tlo", "tekst-glowny", 4.5],
  ["szklo-tlo", "akcent-wcisniety", 3], // tylko wybrane serce
  ["szklo-geste", "tekst-glowny", 4.5],
  ["szklo-geste", "tekst-drugi", 4.5],
  ["szklo-geste", "akcent-podstawowy", 4.5],
  ["szklo-kropla", "akcent-podstawowy", 4.5],
];
for (const [szklo, tekst, ile] of NA_SZKLE)
  for (const pod of ["zdjecie-jasne", "zdjecie-ciemne"]) {
    kolory["szklo"] = przez(szklo, pod);
    // Tekst na cienkim szkle stoi zawsze na gęstszym środku.
    if (szklo !== "szklo-geste") kolory["szklo"] = przez("szklo-srodek", "szklo");
    const k = kontrast(tekst, "szklo");
    if (k < ile) bledy.push(`${tekst} na ${szklo} nad ${pod}: ${k.toFixed(2)}:1, potrzeba ${ile}:1`);
  }

const uzyte = new Set();
for (const plik of globSync("src/**/*.{css,tsx,ts}")) {
  if (plik.endsWith("tokeny.css")) continue;
  const tresc = readFileSync(plik, "utf8");
  for (const m of tresc.matchAll(/var\(--([\w-]+)(?=[,)])/g)) uzyte.add(m[1]);
  // Ikony systemowe, manifest i pasek przeglądarki wymagają zapisanej wartości.
  if (plik.includes("src/app/")) continue;
  for (const m of tresc.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/g)) bledy.push(`${plik}: kolor poza tokenami „${m[0]}”`);
}
const zdefiniowane = new Set([...css.matchAll(/--([\w-]+):/g)].map((m) => m[1]));
const lokalne = new Set(["ton-tlo", "ton-tekst", "ton-drugi", "skad", "dokad", "kadr", "bok", "kolo", "znacznik", "kolumna", "nr", "dol", "plan", "ile", "szklo-kolor", "szklo-filtr", "proporcje"]);
for (const u of uzyte) if (!zdefiniowane.has(u) && !lokalne.has(u)) bledy.push(`użyty, a niezdefiniowany token --${u}`);

if (bledy.length) {
  console.error(bledy.join("\n"));
  process.exit(1);
}
console.log(`Tokeny w porządku: ${PARY.length} par kolorów, ${uzyte.size} użytych zmiennych.`);
