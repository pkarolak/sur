/**
 * Przygotowuje zdjęcie dania: kadr 4:3, trzy szerokości, WebP bez metadanych.
 *   npm run zdjecia -- ~/Zdjecia/ryz.jpg kao-pad --srodek 0.5,0.6 --zblizenie 1.2
 * `--srodek` to środek kadru w ułamkach szerokości i wysokości, `--zblizenie` 1 bierze największy możliwy kadr,
 * a `--jasnosc` lekko poprawia ekspozycję. Oryginał zostaje poza repozytorium.
 */
import { mkdirSync } from "node:fs";
import { parseArgs } from "node:util";
import sharp from "sharp";

const SZEROKOSCI = [320, 480, 960];
const KATALOG = "public/zdjecia/dania";

const { positionals: [zrodlo, nazwa], values } = parseArgs({
  allowPositionals: true,
  options: {
    srodek: { type: "string", default: "0.5,0.5" },
    zblizenie: { type: "string", default: "1" },
    jasnosc: { type: "string", default: "1" },
  },
});

if (!zrodlo || !/^[a-z0-9-]+$/.test(nazwa ?? "")) {
  console.error("Użycie: npm run zdjecia -- <plik> <nazwa-bez-polskich-znakow> [--srodek x,y] [--zblizenie n] [--jasnosc n]");
  process.exit(1);
}

const { data, info } = await sharp(zrodlo).rotate().toBuffer({ resolveWithObject: true });
const [x, y] = values.srodek.split(",").map(Number);
const width = Math.round(Math.min(info.width, (info.height * 4) / 3) / Number(values.zblizenie));
const height = Math.round((width * 3) / 4);
const wZakresie = (srodek, bok, calosc) => Math.round(Math.min(Math.max(srodek * calosc - bok / 2, 0), calosc - bok));
const kadr = { left: wZakresie(x, width, info.width), top: wZakresie(y, height, info.height), width, height };

mkdirSync(KATALOG, { recursive: true });
for (const szerokosc of SZEROKOSCI) {
  const plik = `${KATALOG}/${nazwa}-${szerokosc}.webp`;
  const { size } = await sharp(data)
    .extract(kadr)
    .resize(szerokosc, (szerokosc * 3) / 4)
    .modulate({ brightness: Number(values.jasnosc) })
    .webp({ quality: 76 })
    .toFile(plik);
  console.log(plik, `${Math.round(size / 1024)} KB`);
}
if (width < SZEROKOSCI.at(-1)) console.warn(`Kadr ma tylko ${width} px szerokości. Przydałby się większy oryginał.`);
