import StyleDictionary from "style-dictionary";

// Rozmiary pisma wychodzą w rem, a 1 rem to tekst podstawowy (17 pt).
// Dzięki temu cały układ rośnie razem z tekstem powiększonym w systemie lub przeglądarce.
const TEKST_PODSTAWOWY = 17;

const wartosc = (token) => token.$value ?? token.value;
const nazwa = (token) => token.path.join("-");
const semantyczny = (token) => !["paleta", "miara"].includes(token.path[0]);
const px = (w) => (typeof w === "object" ? w.value : parseFloat(w));

function kolorHex(w) {
  const alfa = w.alpha ?? 1;
  const przezroczystosc = alfa < 1 ? Math.round(alfa * 255).toString(16).padStart(2, "0") : "";
  return `${w.hex}${przezroczystosc}`;
}

const kroj = (lista) =>
  [lista].flat().map((k) => (k.includes(" ") ? `"${k}"` : k)).join(", ");

const wielblad = (sciezka) =>
  sciezka.join("-").replace(/-([a-z0-9])/g, (_, z) => z.toUpperCase());

function cssZTokena(token) {
  const w = wartosc(token);
  const n = `--${nazwa(token)}`;
  switch (token.$type) {
    case "color":
      return [`${n}: ${kolorHex(w)};`];
    case "dimension":
      return [`${n}: ${px(w)}px;`];
    case "duration":
      return [`${n}: ${w.value}${w.unit};`];
    case "cubicBezier":
      return [`${n}: cubic-bezier(${w.join(", ")});`];
    case "fontFamily":
      return [`${n}: ${kroj(w)};`];
    case "typography": {
      const rozmiar = (px(w.fontSize) / TEKST_PODSTAWOWY).toFixed(4);
      return [
        `${n}: ${w.fontWeight} ${rozmiar}rem/${w.lineHeight} ${kroj(w.fontFamily)};`,
        `${n}-swiatlo: ${(px(w.letterSpacing) / px(w.fontSize)).toFixed(4)}em;`,
      ];
    }
    default:
      throw new Error(`Nieobsługiwany typ tokena: ${token.$type} (${nazwa(token)})`);
  }
}

function reactNativeZTokena(token) {
  const w = wartosc(token);
  switch (token.$type) {
    case "color":
      return kolorHex(w);
    case "dimension":
      return px(w);
    case "duration":
      return w.value;
    case "typography":
      return {
        fontSize: px(w.fontSize),
        lineHeight: Math.round(px(w.fontSize) * w.lineHeight),
        fontWeight: String(w.fontWeight),
        letterSpacing: px(w.letterSpacing),
      };
    default:
      return w;
  }
}

const naglowek = "Plik wygenerowany z tokens/*.json poleceniem `npm run tokeny`. Nie edytuj ręcznie.";

StyleDictionary.registerFormat({
  name: "poludnie/css",
  format: ({ dictionary }) =>
    `/* ${naglowek} */\n:root {\n${dictionary.allTokens
      .flatMap(cssZTokena)
      .map((l) => `  ${l}`)
      .join("\n")}\n}\n`,
});

StyleDictionary.registerFormat({
  name: "poludnie/react-native",
  format: ({ dictionary }) => {
    const wynik = {};
    for (const token of dictionary.allTokens) wynik[wielblad(token.path)] = reactNativeZTokena(token);
    return `// ${naglowek}\nexport const tokeny = ${JSON.stringify(wynik, null, 2)} as const;\n`;
  },
});

StyleDictionary.registerFormat({
  name: "poludnie/flutter",
  format: ({ dictionary }) => {
    const linie = dictionary.allTokens.flatMap((token) => {
      const n = wielblad(token.path);
      const w = wartosc(token);
      if (token.$type === "color") {
        const alfa = Math.round((w.alpha ?? 1) * 255).toString(16).padStart(2, "0");
        return [`  static const ${n} = Color(0x${(alfa + w.hex.slice(1)).toUpperCase()});`];
      }
      if (token.$type === "dimension") return [`  static const double ${n} = ${px(w).toFixed(1)};`];
      if (token.$type === "duration") return [`  static const ${n} = Duration(milliseconds: ${w.value});`];
      if (token.$type === "cubicBezier") return [`  static const ${n} = Cubic(${w.join(", ")});`];
      if (token.$type === "typography")
        return [
          `  static const ${n} = TextStyle(fontSize: ${px(w.fontSize)}, height: ${w.lineHeight}, fontWeight: FontWeight.w${w.fontWeight}, letterSpacing: ${px(w.letterSpacing)});`,
        ];
      return [];
    });
    return `// ${naglowek}\nimport 'package:flutter/widgets.dart';\n\nabstract final class Tokeny {\n${linie.join("\n")}\n}\n`;
  },
});

const sd = new StyleDictionary({
  source: ["tokens/*.json"],
  usesDtcg: true,
  log: { verbosity: "verbose", warnings: "error" },
  platforms: {
    css: {
      transforms: ["name/kebab"],
      buildPath: "src/style/",
      files: [{ destination: "tokeny.css", format: "poludnie/css", filter: semantyczny }],
    },
    reactNative: {
      transforms: ["name/kebab"],
      buildPath: "eksport/",
      files: [{ destination: "tokeny.react-native.ts", format: "poludnie/react-native", filter: semantyczny }],
    },
    flutter: {
      transforms: ["name/kebab"],
      buildPath: "eksport/",
      files: [{ destination: "tokeny.dart", format: "poludnie/flutter", filter: semantyczny }],
    },
  },
});

await sd.buildAllPlatforms();
