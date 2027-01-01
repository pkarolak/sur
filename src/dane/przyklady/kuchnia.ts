import type { Alergen, AlergenyDania, Danie, KartaDnia, Przepis } from "../typy";

const wstepne = (...pary: [Alergen, string][]): AlergenyDania => ({
  stan: "wstepne",
  lista: pary.map(([alergen, skladnik]) => ({ alergen, skladnik })),
});

/**
 * Nazwy i składniki podało Południe. Zdjęcia są z lokalu, a przy zupach poglądowe.
 * Ceny dorsza, ryby w tom-yum, szparagów, placków z cukinii, leniwych i knedli są przykładowe, wzięte z podobnych dań.
 * Pozostałe ceny są z wpisów Południa.
 * Alergeny wynikają tylko z podanych składników. `brakuje` mówi, czego w tym składzie nie ma.
 */
export const dania: Danie[] = [
  {
    id: "zupa-tom-ka", autor: "fabri", grupa: "zupy", cechy: [], cena: 22,
    nazwa: "Zupa tom-ka z kurczakiem",
    opis: "Zupa z kurczakiem na mleku kokosowym, z galangalem i trawą cytrynową. Są dwie wielkości.",
    zdjecie: { plik: "zupa-tom-ka", alt: "Jasna zupa kokosowa z kawałkami kurczaka, warzywami i kolendrą", zrodlo: "pogladowe" },
    skladniki: ["kurczak", "warzywa", "mleko kokosowe", "galangal", "kolendra", "trawa cytrynowa"],
    brakuje: "wywaru",
    rosliny: ["kolendra"],
  },
  {
    id: "harira", autor: "fabri", grupa: "zupy", cechy: [], cena: 22,
    nazwa: "Marokańska zupa harira",
    opis: "Zupa na mięsnym wywarze, z soczewicą i pomidorami. Do tego kwaśna śmietana i kolendra.",
    zdjecie: { plik: "harira", alt: "Gęsta pomidorowa zupa z soczewicą, łyżką śmietany i kolendrą", zrodlo: "pogladowe" },
    skladniki: ["esencjonalny wywar mięsny", "soczewica", "pomidory", "seler", "kumin", "warzywa", "kwaśna śmietana", "kolendra"],
    brakuje: "składu wywaru",
    alergeny: wstepne(["seler", "seler"], ["mleko", "kwaśna śmietana"]),
    rosliny: ["kolendra"],
  },
  {
    id: "makaron-carbonara", autor: "fabri", grupa: "dania", cechy: [], cena: 42,
    nazwa: "Nasz makaron a’la carbonara",
    opis: "Nasz makaron z boczkiem, cebulą, jajkiem i śmietaną. Na wierzchu grana padano i natka.",
    zdjecie: { plik: "makaron-carbonara", alt: "Makaron z boczkiem, tartym serem i natką w misce w niebieski wzór", zrodlo: "poludnie" },
    skladniki: ["nasz makaron", "cebula", "boczek", "jajko", "śmietana", "grana padano", "natka"],
    alergeny: wstepne(["gluten", "nasz makaron"], ["jaja", "jajko"], ["mleko", "śmietana"], ["mleko", "grana padano"]),
  },
  {
    id: "kao-pad", autor: "fabri", grupa: "dania", cechy: [], cena: 40,
    nazwa: "Kao Pad, smażony ryż po tajsku",
    opis: "Smażony ryż z jajkiem i warzywami. Na wierzchu kolendra, prażony czosnek i cytryna.",
    zdjecie: { plik: "kao-pad", alt: "Smażony ryż z brokułem, papryką i jajkiem, posypany kolendrą, z ćwiartką cytryny", zrodlo: "poludnie" },
    skladniki: ["smażony ryż", "sos ostrygowy", "sos sojowy", "jajko", "warzywa", "dymka", "kolendra", "prażony czosnek", "cytryna"],
    brakuje: "składu obu sosów",
    alergeny: wstepne(["jaja", "jajko"], ["soja", "sos sojowy"], ["mieczaki", "sos ostrygowy"]),
    rosliny: ["dymka", "kolendra"],
  },
  {
    id: "dorsz-w-pesto", autor: "fabri", grupa: "dania", cechy: [], cena: 42,
    nazwa: "Polędwica z dorsza w zielonym pesto",
    opis: "Dorsz marynowany w zielonym pesto, na warzywnym estofado. Do tego ryż jaśminowy i sałata z winegretem.",
    zdjecie: { plik: "dorsz-w-pesto", alt: "Kawałek dorsza w zielonym pesto na czerwonym sosie z warzyw, obok sałata i ćwiartka cytryny", zrodlo: "poludnie" },
    skladniki: ["polędwica z dorsza", "zielone pesto", "cebula", "marchew", "papryka", "seler naciowy", "kolendra", "ryż jaśminowy", "sałata z winegretem"],
    brakuje: "składu pesto i winegretu",
    alergeny: wstepne(["ryby", "polędwica z dorsza"], ["seler", "seler naciowy"]),
    rosliny: ["salata", "kolendra"],
  },
  {
    id: "empanady-z-wolowina", autor: "fabri", grupa: "dania", cechy: [], cena: 40,
    nazwa: "Argentyńskie empanady z wołowiną",
    opis: "Pieczone empanady z wołowiną, oliwkami i papryką. Do tego salsa pomidorowa.",
    zdjecie: { plik: "empanady-z-wolowina", alt: "Upieczone na złoto empanady z zaplecionym brzegiem na blasze", zrodlo: "poludnie" },
    skladniki: ["wołowina", "oliwki", "papryka", "oregano", "salsa pomidorowa"],
    brakuje: "ciasta",
  },
  {
    id: "placki-ziemniaczane", autor: "fabri", grupa: "dania", cechy: ["jarskie"], cena: 38,
    nazwa: "Placki ziemniaczane z kiszoną kapustą",
    opis: "Placki na mące z ciecierzycy. Do tego szpinak na mleku kokosowym i pieczone warzywa okopowe.",
    zdjecie: { plik: "placki-ziemniaczane", alt: "Ciemno upieczony placek ze szpinakiem, pieczonymi korzeniami, burakiem i białym kleksem na wierzchu", zrodlo: "poludnie" },
    skladniki: ["ziemniaki", "kiszona kapusta", "mąka z ciecierzycy", "szpinak na mleku kokosowym", "pieczone warzywa okopowe"],
    brakuje: "białego dodatku, który widać na zdjęciu",
    rosliny: ["szpinak"],
  },
  {
    id: "szparagi", autor: "fabri", grupa: "dania", cechy: [], cena: 40,
    nazwa: "Szparagi z ziemniakami dauphinoise i mizerią",
    opis: "Szparagi z chutneyem z rabarbaru. Do tego ziemniaki dauphinoise i mizeria z ogórków i rzodkiewek.",
    zdjecie: { plik: "szparagi", alt: "Zielone szparagi, chutney z rabarbaru, kawałek zapiekanych ziemniaków i miseczka mizerii", zrodlo: "poludnie" },
    skladniki: ["szparagi", "chutney z rabarbaru", "ziemniaki dauphinoise", "mizeria z ogórków i rzodkiewek"],
    brakuje: "składu ziemniaków dauphinoise i mizerii",
  },
  {
    id: "placki-z-cukinii", autor: "fabri", grupa: "dania", cechy: [], cena: 38,
    nazwa: "Placki z cukinii i ziemniaków",
    opis: "Placki z cukinii i ziemniaków, z sosem tzatziki i sałatką z pomidorów.",
    zdjecie: { plik: "placki-z-cukinii", alt: "Rumiany placek z cukinii i ziemniaków, miseczka pomidorów z dymką i biały sos", zrodlo: "poludnie" },
    skladniki: ["cukinia", "ziemniaki", "sos tzatziki", "sałatka z pomidorów"],
    brakuje: "reszty składników placków i sosu",
    alergeny: wstepne(["mleko", "sos tzatziki"]),
    rosliny: ["cukinia"],
  },
  {
    id: "ryba-tom-yum", autor: "fabri", grupa: "dania", cechy: [], cena: 58,
    nazwa: "Ryba w bulionie tom-yum z pieczonymi warzywami",
    opis: "Ryba z pieczonymi warzywami, jarmużem i burakiem w bulionie tom-yum. Do tego ryż jaśminowy.",
    zdjecie: { plik: "ryba-tom-yum", alt: "Ryż z kawałkiem ryby, jarmużem, burakiem i pieczonymi warzywami w żółtym bulionie", zrodlo: "poludnie" },
    skladniki: ["ryba", "pieczone warzywa", "bulion tom-yum", "jarmuż", "burak", "ryż jaśminowy"],
    brakuje: "składu bulionu",
    alergeny: wstepne(["ryby", "ryba"]),
  },
  {
    id: "leniwe-pierogi", autor: "fabri", grupa: "slodkie", cechy: [], cena: 38,
    nazwa: "Leniwe pierogi z czarną porzeczką",
    opis: "Leniwe z klarowanym masłem, jogurtem i czarną porzeczką. Ze skórką z pomarańczy.",
    zdjecie: { plik: "leniwe-pierogi", alt: "Leniwe pierogi polane masłem, z jogurtem i czarną porzeczką na środku", zrodlo: "poludnie" },
    skladniki: ["skórka z pomarańczy", "klarowane masło", "jogurt", "czarna porzeczka"],
    brakuje: "składników samych pierogów",
    alergeny: wstepne(["mleko", "klarowane masło"], ["mleko", "jogurt"]),
  },
  {
    id: "knedle-ze-sliwkami", autor: "fabri", grupa: "slodkie", cechy: [], cena: 38,
    nazwa: "Knedle ze śliwkami",
    opis: "Knedle ze śliwkami, z bułką na maśle i redukcją cynamonową.",
    zdjecie: { plik: "knedle-ze-sliwkami", alt: "Cztery knedle w jasnym sosie, posypane zrumienioną bułką", zrodlo: "poludnie" },
    skladniki: ["śliwki", "bułka na maśle", "redukcja cynamonowa"],
    brakuje: "ciasta na knedle i składu redukcji",
    alergeny: wstepne(["gluten", "bułka na maśle"], ["mleko", "bułka na maśle"]),
  },
  {
    id: "ciasto-ze-sliwkami", autor: "fabri", grupa: "slodkie", cechy: [], cena: 20,
    nazwa: "Ciasto orzechowo-migdałowe ze śliwkami",
    opis: "Ciasto z orzechami i migdałami, ze śliwkami na wierzchu.",
    zdjecie: { plik: "ciasto-ze-sliwkami", alt: "Okrągłe ciasto z połówkami śliwek, jeszcze w tortownicy", zrodlo: "poludnie" },
    skladniki: ["orzechy", "migdały", "śliwki"],
    brakuje: "reszty składników ciasta",
    alergeny: wstepne(["orzechy", "orzechy"], ["orzechy", "migdały"]),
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
      tresc: "Ryż już skwierczy, makaron jest nasz, a ciasto ze śliwkami właśnie stygnie.",
      podpis: "Kamila",
    },
    pozycje: [
      { danie: "zupa-tom-ka", cena: 22, wielkosc: "350 ml", druga: { wielkosc: "550 ml", cena: 36 }, stan: "jest" },
      { danie: "makaron-carbonara", cena: 42, oznaczenie: "OSTATNI", stan: "jest" },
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
    notka: "Podaj od razu, z kromką chleba południowego.",
    rosliny: ["rukola"],
  },
];
