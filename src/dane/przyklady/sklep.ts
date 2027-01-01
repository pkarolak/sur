import type { ListaWypiekow, Paczka, Produkt } from "../typy";

/** Z wpisów Południa jest tylko cena Tytki dobroci z pola. Pozostałe ceny i jednostki są przykładowe. */
export const produkty: Produkt[] = [
  { id: "chleb-poludniowy", autor: "szymi", nazwa: "Chleb południowy", forma: "meska", grupa: "z-pieca", cena: 21, jednostka: "bochenek", dostepny: true },
  { id: "chleb-zytni", autor: "szymi", nazwa: "Chleb żytni", forma: "meska", grupa: "z-pieca", cena: 22, jednostka: "bochenek", dostepny: true },
  { id: "cynamonki", autor: "szymi", nazwa: "Cynamonki", forma: "mnoga", opis: "drożdżowe, z cynamonem", grupa: "z-pieca", cena: 14, jednostka: "2 sztuki", dostepny: true },
  { id: "fokaccia", autor: "szymi", nazwa: "Fokaccia", forma: "zenska", opis: "na oliwie", grupa: "z-pieca", cena: 16, jednostka: "sztuka", dostepny: true },
  { id: "chachalki", autor: "szymi", nazwa: "Chachałki", forma: "mnoga", opis: "drożdżowe", grupa: "z-pieca", cena: 9, jednostka: "sztuka", dostepny: false },
  { id: "rukola-peczek", autor: "szymi", nazwa: "Rukola", forma: "zenska", grupa: "z-gospodarstwa", cena: 7, jednostka: "pęczek", dostepny: false, roslina: "rukola" },
  { id: "salata-glowka", autor: "szymi", nazwa: "Sałata", forma: "zenska", grupa: "z-gospodarstwa", cena: 8, jednostka: "główka", dostepny: true, roslina: "salata" },
  { id: "tytka-z-pola", autor: "szymi", nazwa: "Tytka dobroci z naszego pola", forma: "zenska", opis: "torba tego, co akurat zebraliśmy", grupa: "z-gospodarstwa", cena: 15, jednostka: "torba", dostepny: true },
  { id: "hummus", autor: "szymi", nazwa: "Hummus", forma: "meska", grupa: "do-domu", cena: 18, jednostka: "pudełko", dostepny: true },
  { id: "sloiki", autor: "szymi", nazwa: "Zupy i sosy w słoikach", forma: "mnoga", opis: "do podgrzania", grupa: "do-domu", cena: 24, jednostka: "słoik", dostepny: true },
  { id: "empanady-mrozone", autor: "szymi", nazwa: "Mrożone empanady", forma: "mnoga", opis: "do upieczenia w domu", grupa: "do-domu", cena: 32, jednostka: "paczka", dostepny: true },
];

export const listyWypiekow: ListaWypiekow[] = [
  {
    id: "wypieki-dzis",
    autor: "szymi",
    data: { za: 0 },
    stan: "opublikowana",
    ostatniaZmiana: "11:20",
    wypieki: [
      { produkt: "chleb-poludniowy" },
      { produkt: "chleb-zytni" },
      { produkt: "cynamonki", oznaczenie: "LIMIT" },
      { produkt: "fokaccia", uwaga: "od 10:00" },
      { produkt: "chachalki", uwaga: "jutro od 9:00" },
    ],
  },
  {
    id: "wypieki-jutro",
    autor: "szymi",
    data: { za: 1 },
    stan: "opublikowana",
    ostatniaZmiana: "20:30",
    wypieki: [
      { produkt: "chleb-poludniowy" },
      { produkt: "chleb-zytni" },
      { produkt: "cynamonki" },
      { produkt: "chachalki", uwaga: "od 9:00" },
    ],
  },
];

export const paczki: Paczka[] = [
  {
    id: "tytka-na-piatek",
    autor: "szymi",
    nazwa: "Tytka na piątek",
    zawartosc: "Chleb południowy i cynamonki, odłożone na Twoje imię na cztery piątki.",
    dzienOdbioru: 5,
    liczbaOdbiorow: 4,
    cena: 140,
    miejscaRazem: 20,
    miejscaWolne: 6,
    przykladoweImie: "Ola",
    przyklad: true,
    produkty: ["chleb-poludniowy", "cynamonki"],
  },
];
