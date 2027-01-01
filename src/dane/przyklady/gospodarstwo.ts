import type { Roslina, Uprawa, WydarzenieGospodarstwa } from "../typy";

export const rosliny: Roslina[] = [
  { id: "rukola", autor: "sly", nazwa: "Rukola", forma: "zenska", opis: "Zrywamy młode liście, tuż przed podaniem." },
  { id: "salata", autor: "sly", nazwa: "Sałata", forma: "zenska", opis: "Idzie do kuchni i do sklepu, całymi główkami." },
  { id: "dymka", autor: "sly", nazwa: "Dymka", forma: "zenska", opis: "Biała część na patelnię, zielona na wierzch dania." },
  { id: "kolendra", autor: "sly", nazwa: "Kolendra", forma: "zenska", opis: "Na wierzch dań z ryżem i makaronem." },
  { id: "szpinak", autor: "sly", nazwa: "Szpinak", forma: "meska", opis: "Do placków i makaronu, a młode liście także na surowo." },
  { id: "cukinia", autor: "sly", nazwa: "Cukinia", forma: "zenska", opis: "Wróci, gdy zrobi się ciepło." },
];

export const uprawy: Uprawa[] = [
  { id: "uprawa-rukola", autor: "sly", roslina: "rukola", stan: "rosnie", ilosc: "4 skrzynki", zbior: { za: 28 } },
  { id: "uprawa-salata", autor: "sly", roslina: "salata", stan: "zebrane", ilosc: "12 główek", zbior: { za: -1 } },
  { id: "uprawa-dymka", autor: "sly", roslina: "dymka", stan: "zebrane", ilosc: "15 pęczków", zbior: { za: 0 } },
  { id: "uprawa-kolendra", autor: "sly", roslina: "kolendra", stan: "rosnie", zbior: { za: 10 } },
  { id: "uprawa-szpinak", autor: "sly", roslina: "szpinak", stan: "gotowe" },
  { id: "uprawa-cukinia", autor: "sly", roslina: "cukinia", stan: "poza-sezonem" },
];

export const wydarzenia: WydarzenieGospodarstwa[] = [
  {
    id: "pierwszy-szpinak",
    autor: "sly",
    data: { za: 0 },
    tytul: "Pierwszy szpinak gotowy do zbioru",
    tresc: "Dziś część trafi do kuchni, do placków.",
    rosliny: ["szpinak"],
  },
];
