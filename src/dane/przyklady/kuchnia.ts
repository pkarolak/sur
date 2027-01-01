import type { Danie, KartaDnia, Przepis } from "../typy";

/**
 * Nazwy i składniki podało Południe. Zdjęcia są z lokalu, a przy zupach poglądowe.
 * Ceny dorsza, ryby w tom-yum, szparagów, placków z cukinii, leniwych i knedli są przykładowe, wzięte z podobnych dań.
 * Pozostałe ceny są z wpisów Południa.
 * Alergeny są przykładowe: raczej za dużo niż za mało. Przed wersją produkcyjną podaje je kuchnia.
 */
export const dania: Danie[] = [
  {
    id: "zupa-tom-ka", autor: "fabri", grupa: "zupy", cechy: [], cena: 22, wielkosc: "350 ml", druga: { wielkosc: "550 ml", cena: 36 },
    nazwa: "Zupa tom-ka z kurczakiem",
    zdjecie: { plik: "zupa-tom-ka", alt: "Jasna zupa kokosowa z kawałkami kurczaka, warzywami i kolendrą", zrodlo: "pogladowe" },
    skladniki: ["warzywa", "mleko kokosowe", "galangal", "kolendra", "trawa cytrynowa"],
    alergeny: ["skorupiaki", "ryby", "soja", "seler"],
    rosliny: ["kolendra"],
  },
  {
    id: "harira", autor: "fabri", grupa: "zupy", cechy: [], cena: 22,
    nazwa: "Marokańska zupa harira",
    zdjecie: { plik: "harira", alt: "Gęsta pomidorowa zupa z soczewicą, łyżką śmietany i kolendrą", zrodlo: "pogladowe" },
    skladniki: ["esencjonalny wywar mięsny", "soczewica", "pomidory", "seler", "kumin", "warzywa", "kwaśna śmietana", "kolendra"],
    alergeny: ["gluten", "mleko", "seler"],
    rosliny: ["kolendra"],
  },
  {
    id: "makaron-carbonara", autor: "fabri", grupa: "dania", cechy: [], cena: 42,
    nazwa: "Nasz makaron a’la carbonara",
    zdjecie: { plik: "makaron-carbonara", alt: "Makaron z boczkiem, tartym serem i natką w misce w niebieski wzór", zrodlo: "poludnie", kadr: 100 },
    skladniki: ["nasz makaron", "cebula", "boczek", "jajko", "śmietana", "grana padano", "natka"],
    alergeny: ["gluten", "jaja", "mleko"],
  },
  {
    id: "kao-pad", autor: "fabri", grupa: "dania", cechy: [], cena: 40,
    nazwa: "Kao Pad, smażony ryż po tajsku",
    zdjecie: { plik: "kao-pad", alt: "Smażony ryż z brokułem, papryką i jajkiem, posypany kolendrą, z ćwiartką cytryny", zrodlo: "poludnie", kadr: 35 },
    skladniki: ["smażony ryż", "sos ostrygowy", "sos sojowy", "jajko", "warzywa", "dymka", "kolendra", "prażony czosnek", "orzechy", "cytryna"],
    alergeny: ["gluten", "skorupiaki", "jaja", "ryby", "orzeszki-ziemne", "soja", "orzechy", "sezam", "mieczaki"],
    rosliny: ["dymka", "kolendra"],
  },
  {
    id: "dorsz-w-pesto", autor: "fabri", grupa: "dania", cechy: [], cena: 42,
    nazwa: "Polędwica z dorsza w zielonym pesto",
    zdjecie: { plik: "dorsz-w-pesto", alt: "Kawałek dorsza w zielonym pesto na czerwonym sosie z warzyw, obok sałata i ćwiartka cytryny", zrodlo: "poludnie", kadr: 75 },
    skladniki: ["polędwica z dorsza", "zielone pesto", "cebula", "marchew", "papryka", "seler naciowy", "kolendra", "ryż jaśminowy", "sałata z winegretem"],
    alergeny: ["gluten", "ryby", "mleko", "orzechy", "seler", "gorczyca", "siarczyny"],
    rosliny: ["salata", "kolendra"],
  },
  {
    id: "empanady-z-wolowina", autor: "fabri", grupa: "dania", cechy: [], cena: 40,
    nazwa: "Argentyńskie empanady z wołowiną",
    nazwaNaLiscie: "Empanady z wołowiną",
    zdjecie: { plik: "empanady-z-wolowina", alt: "Upieczone na złoto empanady z zaplecionym brzegiem na blasze", zrodlo: "poludnie" },
    skladniki: ["wołowina", "oliwki", "papryka", "mozzarella", "oregano", "salsa pomidorowa"],
    alergeny: ["gluten", "jaja", "mleko"],
  },
  {
    id: "placki-ziemniaczane", autor: "fabri", grupa: "dania", cechy: ["jarskie"], cena: 38,
    nazwa: "Placki ziemniaczane z kiszoną kapustą",
    zdjecie: { plik: "placki-ziemniaczane", alt: "Ciemno upieczony placek ze szpinakiem, pieczonymi korzeniami, burakiem i białym kleksem na wierzchu", zrodlo: "poludnie" },
    skladniki: ["ziemniaki", "kiszona kapusta", "mąka z ciecierzycy", "szpinak na mleku kokosowym", "pieczone warzywa okopowe"],
    alergeny: ["gluten", "jaja", "mleko"],
    rosliny: ["szpinak"],
  },
  {
    id: "szparagi", autor: "fabri", grupa: "dania", cechy: [], cena: 40,
    nazwa: "Szparagi z ziemniakami dauphinoise i mizerią",
    nazwaNaLiscie: "Szparagi z ziemniakami",
    zdjecie: { plik: "szparagi", alt: "Zielone szparagi, chutney z rabarbaru, kawałek zapiekanych ziemniaków i miseczka mizerii", zrodlo: "poludnie" },
    skladniki: ["szparagi", "chutney z rabarbaru", "ziemniaki dauphinoise", "mizeria z ogórków i rzodkiewek"],
    alergeny: ["mleko", "gorczyca", "siarczyny"],
  },
  {
    id: "makaron-kastylijski", autor: "fabri", grupa: "dania", cechy: [], cena: 46,
    nazwa: "Nasz makaron kastylijski z polędwiczką wieprzową",
    nazwaNaLiscie: "Makaron kastylijski z polędwiczką",
    zdjecie: { plik: "makaron-kastylijski", alt: "Makaron w pomarańczowym sosie z plastrami mięsa, oliwkami, serem w słupkach i natką", zrodlo: "poludnie" },
    skladniki: ["nasz makaron", "polędwiczka wieprzowa", "sos śmietanowo-pomidorowy", "pieczarki", "borowik", "tymianek", "owczy ser Manchego", "oliwki hiszpańskie", "natka"],
    alergeny: ["gluten", "jaja", "mleko", "seler", "siarczyny"],
  },
  {
    id: "placki-z-cukinii", autor: "fabri", grupa: "dania", cechy: [], cena: 38,
    nazwa: "Placki z cukinii i ziemniaków",
    zdjecie: { plik: "placki-z-cukinii", alt: "Rumiany placek z cukinii i ziemniaków, miseczka pomidorów z dymką i biały sos", zrodlo: "poludnie", kadr: 78 },
    skladniki: ["cukinia", "ziemniaki", "sos tzatziki", "sałatka z pomidorów"],
    alergeny: ["gluten", "jaja", "mleko"],
    rosliny: ["cukinia"],
  },
  {
    id: "ryba-tom-yum", autor: "fabri", grupa: "dania", cechy: [], cena: 58,
    nazwa: "Ryba w bulionie tom-yum z pieczonymi warzywami",
    nazwaNaLiscie: "Ryba w bulionie tom-yum",
    zdjecie: { plik: "ryba-tom-yum", alt: "Ryż z kawałkiem ryby, jarmużem, burakiem i pieczonymi warzywami w żółtym bulionie", zrodlo: "poludnie", kadr: 64 },
    skladniki: ["ryba", "pieczone warzywa", "bulion tom-yum", "jarmuż", "burak", "ryż jaśminowy"],
    alergeny: ["skorupiaki", "ryby", "soja", "seler", "mieczaki"],
  },
  {
    id: "leniwe-pierogi", autor: "fabri", grupa: "slodkie", cechy: [], cena: 38,
    nazwa: "Leniwe pierogi z czarną porzeczką",
    zdjecie: { plik: "leniwe-pierogi", alt: "Leniwe pierogi polane masłem, z jogurtem i czarną porzeczką na środku", zrodlo: "poludnie" },
    skladniki: ["skórka z pomarańczy", "klarowane masło", "jogurt", "czarna porzeczka"],
    alergeny: ["gluten", "jaja", "mleko"],
  },
  {
    id: "knedle-ze-sliwkami", autor: "fabri", grupa: "slodkie", cechy: [], cena: 38,
    nazwa: "Knedle ze śliwkami",
    zdjecie: { plik: "knedle-ze-sliwkami", alt: "Cztery knedle w jasnym sosie, posypane zrumienioną bułką", zrodlo: "poludnie" },
    skladniki: ["śliwki", "bułka na maśle", "redukcja cynamonowa"],
    alergeny: ["gluten", "jaja", "mleko"],
  },
  {
    id: "ciasto-ze-sliwkami", autor: "fabri", grupa: "slodkie", cechy: [], cena: 20,
    nazwa: "Ciasto orzechowo-migdałowe ze śliwkami",
    nazwaNaLiscie: "Ciasto orzechowo-migdałowe",
    zdjecie: { plik: "ciasto-ze-sliwkami", alt: "Okrągłe ciasto z połówkami śliwek, jeszcze w tortownicy", zrodlo: "poludnie", kadr: 42 },
    skladniki: ["orzechy", "migdały", "śliwki"],
    alergeny: ["gluten", "jaja", "orzeszki-ziemne", "mleko", "orzechy"],
  },
];

export const karty: KartaDnia[] = [
  {
    id: "karta-dzis",
    autor: "kamila",
    data: { za: 0 },
    stan: "opublikowana",
    ostatniaZmiana: "12:40",
    wstep: {
      tresc: "Lecę na śniadanko, a Was zapraszam do Południa do godziny... hmm, Fabri mówi, że do {zamkniecie}. Ale zobaczymy.\nŚciskam Was",
      autor: "kamila",
    },
    pozycje: [
      { danie: "zupa-tom-ka", cena: 22, wielkosc: "350 ml", druga: { wielkosc: "550 ml", cena: 36 }, stan: "jest" },
      { danie: "makaron-carbonara", cena: 42, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "kao-pad", cena: 40, stan: "jest" },
      { danie: "dorsz-w-pesto", cena: 42, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "empanady-z-wolowina", cena: 40, odGodziny: "14:00", stan: "jest" },
      { danie: "placki-ziemniaczane", cena: 38, stan: "jest" },
      { danie: "leniwe-pierogi", cena: 38, stan: "jest" },
      { danie: "ciasto-ze-sliwkami", cena: 20, stan: "jest" },
    ],
    zNaszychUpraw: ["salata", "dymka", "szpinak"],
  },
  {
    id: "karta-jutro",
    autor: "emka",
    data: { za: 1 },
    stan: "opublikowana",
    ostatniaZmiana: "20:30",
    pozycje: [
      { danie: "harira", cena: 22, stan: "jest" },
      { danie: "szparagi", cena: 40, stan: "jest" },
      { danie: "makaron-kastylijski", cena: 46, stan: "jest" },
      { danie: "placki-z-cukinii", cena: 38, stan: "jest" },
      { danie: "ryba-tom-yum", cena: 58, stan: "jest" },
      { danie: "kao-pad", cena: 40, stan: "jest" },
      { danie: "knedle-ze-sliwkami", cena: 38, oznaczenie: "LIMIT", stan: "jest" },
      { danie: "ciasto-ze-sliwkami", cena: 20, stan: "jest" },
    ],
    zNaszychUpraw: ["dymka"],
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
    notka: "Podaj od razu.",
    rosliny: ["rukola"],
  },
];
