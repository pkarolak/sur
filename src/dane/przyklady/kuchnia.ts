import type { Danie, KartaDnia, Przepis } from "../typy";

/**
 * Nazwy, ceny i składniki pochodzą z publicznych wpisów Południa z różnych dni 2025–2027.
 * Gdzie wpisu ze składnikami nie udało się odczytać, pole jest puste.
 */
export const dania: Danie[] = [
  { id: "krem-z-parmezanu", autor: "fabri", nazwa: "Krem z parmezanu", skladniki: "na białym winie i rozmarynie", grupa: "zupy", cechy: [], cena: 25 },
  { id: "mazurska-zupa-grzybowa", autor: "fabri", nazwa: "Mazurska zupa grzybowa z kiszoną kapustą", skladniki: "z naszym makaronem", grupa: "zupy", cechy: [], cena: 20 },
  { id: "zupa-tom-ka", autor: "fabri", nazwa: "Zupa tom-ka z kurczakiem", skladniki: "warzywa, mleko kokosowe, galangal, kolendra, trawa cytrynowa", grupa: "zupy", cechy: [], cena: 22, rosliny: ["kolendra"] },
  { id: "harira", autor: "fabri", nazwa: "Marokańska zupa harira", skladniki: "esencjonalny wywar mięsny, soczewica, pomidory, seler, kumin, warzywa, kwaśna śmietana, kolendra", grupa: "zupy", cechy: [], cena: 22, rosliny: ["kolendra"] },
  { id: "massaman-curry", autor: "fabri", nazwa: "Massaman curry z dynią i brukselką", grupa: "dania", cechy: ["jarskie"], cena: 40 },
  { id: "empanady-z-kurczakiem", autor: "fabri", nazwa: "Argentyńskie empanady z kurczakiem", skladniki: "mozzarella, cheddar, purée z fasoli, troszkę jalapeño, salsa, colesław", grupa: "dania", cechy: [], cena: 40 },
  { id: "rendang", autor: "fabri", nazwa: "Indonezyjski rendang curry z wołowiną", grupa: "dania", cechy: [], cena: 48 },
  { id: "makaron-winno-maslany", autor: "fabri", nazwa: "Nasz makaron winno-maślany z polędwiczką wieprzową", skladniki: "sos winno-maślany, szpinak, suszone pomidory, grana padano, bazylia", grupa: "dania", cechy: [], cena: 46, rosliny: ["szpinak"] },
  { id: "poledwiczka-z-salata", autor: "fabri", nazwa: "Polędwiczka wieprzowa z sosem borowikowym i sałatą", skladniki: "sos borowikowy, pieczone pyry, sałata z winegretem", grupa: "dania", cechy: [], cena: 45, rosliny: ["salata"] },
  { id: "makaron-pad-thai", autor: "fabri", nazwa: "Nasz makaron z kurczakiem z sosem pad thai", skladniki: "słodki sos z tamaryndowca, warzywa, kolendra, dymka, orzechy ziemne, cytryna", grupa: "dania", cechy: [], cena: 44, rosliny: ["kolendra", "dymka"] },
  { id: "risotto-grzybowe", autor: "fabri", nazwa: "Risotto grzybowe z brukselką", skladniki: "białe wino, grzyby, brukselka pieczona, parmezan, masło, pietruszka", grupa: "dania", cechy: ["jarskie"], cena: 46 },
  { id: "makaron-nirwana", autor: "fabri", nazwa: "Nasz makaron nirwana z rwaną wołowiną", skladniki: "warzywa, odrobina chili, nasz sos sojowy, kolendra, dymka, sezam", grupa: "dania", cechy: [], cena: 46, rosliny: ["kolendra", "dymka"] },
  { id: "karkowka-pieczona", autor: "fabri", nazwa: "Karkówka pieczona", skladniki: "sos własny, czyli pieczeniowy, ziemniaki dauphinoise, kapusta zasmażana", grupa: "dania", cechy: [], cena: 42 },
  { id: "ciasto-czekoladowe", autor: "fabri", nazwa: "Ciasto czekoladowe", skladniki: "w stylu brownie z sosem wiśniowym", grupa: "ciasta", cechy: [], cena: 17 },
  { id: "sernik-mango", autor: "fabri", nazwa: "Sernik mango", grupa: "ciasta", cechy: [], cena: 20 },
];

export const karty: KartaDnia[] = [
  {
    id: "karta-dzis",
    autor: "kamila",
    data: { za: 0 },
    stan: "opublikowana",
    ostatniaZmiana: "12:40",
    wstep: {
      tresc: "Curry się pyrka, makaron jest nasz, a ciasto czekoladowe już stygnie.",
      podpis: "Kamila",
    },
    pozycje: [
      { danie: "krem-z-parmezanu", cena: 25, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "mazurska-zupa-grzybowa", cena: 20, stan: "jest" },
      { danie: "zupa-tom-ka", cena: 22, wielkosc: "350 ml", druga: { wielkosc: "550 ml", cena: 36 }, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "massaman-curry", cena: 40, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "empanady-z-kurczakiem", cena: 40, odGodziny: "14:00", stan: "jest" },
      { danie: "rendang", cena: 48, oznaczenie: "OSTATNI", stan: "jest" },
      { danie: "makaron-winno-maslany", cena: 46, stan: "jest" },
      { danie: "poledwiczka-z-salata", cena: 45, stan: "jest" },
      { danie: "ciasto-czekoladowe", cena: 17, stan: "jest" },
      { danie: "sernik-mango", cena: 20, stan: "jest" },
    ],
    zNaszychUpraw: ["salata", "dymka"],
  },
  {
    id: "karta-jutro",
    autor: "emka",
    data: { za: 1 },
    stan: "opublikowana",
    ostatniaZmiana: "20:30",
    pozycje: [
      { danie: "harira", cena: 22, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "mazurska-zupa-grzybowa", cena: 20, stan: "jest" },
      { danie: "makaron-pad-thai", cena: 44, stan: "jest" },
      { danie: "risotto-grzybowe", cena: 46, stan: "jest" },
      { danie: "makaron-nirwana", cena: 46, stan: "jest" },
      { danie: "karkowka-pieczona", cena: 42, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "poledwiczka-z-salata", cena: 45, stan: "jest" },
      { danie: "ciasto-czekoladowe", cena: 17, stan: "jest" },
    ],
    zNaszychUpraw: ["salata", "szpinak"],
  },
];

/** Przepis zmyślony na potrzeby pokazu. */
export const przepisy: Przepis[] = [
  {
    id: "salatka-z-rukola",
    autor: "fabri",
    tytul: "Sałatka z rukolą",
    podpis: "Fabri, kuchnia Południa",
    porcje: 2,
    czas: "15 minut",
    skladniki: [
      "2 duże garście rukoli",
      "1 dojrzała gruszka",
      "garść orzechów włoskich",
      "40 g twardego sera, np. parmezanu",
      "2 łyżki oliwy",
      "1 łyżka soku z cytryny",
      "1 łyżeczka miodu",
      "sól i świeżo mielony pieprz",
    ],
    kroki: [
      "Opłucz rukolę i dobrze osusz.",
      "Upraż orzechy na suchej patelni, przestudź i grubo posiekaj.",
      "Wymieszaj oliwę, sok z cytryny, miód, sól i pieprz.",
      "Pokrój gruszkę w cienkie plasterki i od razu obtocz w sosie.",
      "Dorzuć rukolę, wymieszaj, na wierzch daj orzechy i płatki sera.",
    ],
    notka: "Podaj od razu, z kromką chleba południowego.",
    rosliny: ["rukola"],
  },
];
