import type { Roslina, Uprawa, WydarzenieGospodarstwa } from "../typy";

export const rosliny: Roslina[] = [
  { id: "rukola", autor: "celina", nazwa: "Rukola", forma: "zenska", opis: "Zrywamy młode liście, tuż przed podaniem." },
  { id: "salata", autor: "celina", nazwa: "Sałata", forma: "zenska", opis: "Idzie do kuchni i do sklepu, całymi główkami." },
  { id: "dymka", autor: "celina", nazwa: "Dymka", forma: "zenska", opis: "Biała część na patelnię, zielona na wierzch dania." },
  { id: "kolendra", autor: "celina", nazwa: "Kolendra", forma: "zenska", opis: "Do zup i makaronów." },
  { id: "szpinak", autor: "celina", nazwa: "Szpinak", forma: "meska", opis: "Do makaronu, a młode liście także na surowo." },
  { id: "cukinia", autor: "celina", nazwa: "Cukinia", forma: "zenska", opis: "Wróci, gdy zrobi się ciepło." },
];

export const uprawy: Uprawa[] = [
  { id: "uprawa-rukola", autor: "celina", roslina: "rukola", stan: "rosnie", ilosc: "4 skrzynki", zbior: { za: 28 } },
  { id: "uprawa-salata", autor: "celina", roslina: "salata", stan: "zebrane", ilosc: "12 główek", zbior: { za: -1 } },
  { id: "uprawa-dymka", autor: "celina", roslina: "dymka", stan: "zebrane", ilosc: "15 pęczków", zbior: { za: 0 } },
  { id: "uprawa-kolendra", autor: "celina", roslina: "kolendra", stan: "rosnie", zbior: { za: 10 } },
  { id: "uprawa-szpinak", autor: "celina", roslina: "szpinak", stan: "gotowe" },
  { id: "uprawa-cukinia", autor: "celina", roslina: "cukinia", stan: "poza-sezonem" },
];

export const wydarzenia: WydarzenieGospodarstwa[] = [
  {
    id: "pierwszy-szpinak",
    autor: "celina",
    data: { za: 0 },
    tytul: "Pierwszy szpinak gotowy do zbioru",
    tresc: "Jutro część trafi do kuchni.",
    rosliny: ["szpinak"],
  },
];
