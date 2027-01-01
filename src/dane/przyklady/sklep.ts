import type { ListaWypiekow, Paczka, Produkt } from "../typy";

export const produkty: Produkt[] = [
  { id: "chleb-poludniowy", autor: "szymi", nazwa: "Chleb południowy", forma: "meska", opis: "bochenek", grupa: "z-pieca", dostepny: true },
  { id: "chleb-zytni", autor: "szymi", nazwa: "Chleb żytni", forma: "meska", opis: "bochenek", grupa: "z-pieca", dostepny: true },
  { id: "cynamonki", autor: "szymi", nazwa: "Cynamonki", forma: "mnoga", opis: "drożdżowe, z cynamonem", grupa: "z-pieca", dostepny: true },
  { id: "fokaccia", autor: "szymi", nazwa: "Fokaccia", forma: "zenska", opis: "na oliwie", grupa: "z-pieca", dostepny: true },
  { id: "chachalki", autor: "szymi", nazwa: "Chachałki", forma: "mnoga", opis: "drożdżowe", grupa: "z-pieca", dostepny: false },
  { id: "rukola-peczek", autor: "szymi", nazwa: "Rukola", forma: "zenska", opis: "pęczek", grupa: "z-gospodarstwa", dostepny: false, roslina: "rukola" },
  { id: "salata-glowka", autor: "szymi", nazwa: "Sałata", forma: "zenska", opis: "cała główka", grupa: "z-gospodarstwa", dostepny: true, roslina: "salata" },
  { id: "tytka-z-pola", autor: "szymi", nazwa: "Tytka dobroci z naszego pola", forma: "zenska", opis: "torba tego, co akurat zebraliśmy", grupa: "z-gospodarstwa", cena: 15, dostepny: true },
  { id: "hummus", autor: "szymi", nazwa: "Hummus", forma: "meska", grupa: "do-domu", dostepny: true },
  { id: "sloiki", autor: "szymi", nazwa: "Zupy i sosy w słoikach", forma: "mnoga", opis: "do podgrzania", grupa: "do-domu", dostepny: true },
  { id: "empanady-mrozone", autor: "szymi", nazwa: "Mrożone empanady", forma: "mnoga", opis: "do upieczenia w domu", grupa: "do-domu", dostepny: true },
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
      { produkt: "cynamonki", uwaga: "ostatnie sztuki" },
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
