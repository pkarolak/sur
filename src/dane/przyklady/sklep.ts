import type { ListaWypiekow, Paczka, Produkt } from "../typy";

export const produkty: Produkt[] = [
  { id: "chleb-poludniowy", autor: "bartek", nazwa: "Chleb południowy", forma: "meska", opis: "Bochenek na co dzień.", grupa: "z-pieca", dostepny: true },
  { id: "chleb-zytni", autor: "bartek", nazwa: "Chleb żytni", forma: "meska", opis: "Dobry też na drugi dzień.", grupa: "z-pieca", dostepny: true },
  { id: "cynamonki", autor: "bartek", nazwa: "Cynamonki", forma: "mnoga", opis: "Drożdżowe, z cynamonem.", grupa: "z-pieca", dostepny: true },
  { id: "fokaccia", autor: "bartek", nazwa: "Fokaccia", forma: "zenska", opis: "Na oliwie.", grupa: "z-pieca", dostepny: true },
  { id: "chachalki", autor: "bartek", nazwa: "Chachałki", forma: "mnoga", opis: "Drożdżowe, z porannej partii.", grupa: "z-pieca", dostepny: false },
  { id: "rukola-peczek", autor: "bartek", nazwa: "Rukola", forma: "zenska", opis: "Pęczek młodych liści.", grupa: "z-gospodarstwa", dostepny: false, roslina: "rukola" },
  { id: "salata-glowka", autor: "bartek", nazwa: "Sałata", forma: "zenska", opis: "Cała główka.", grupa: "z-gospodarstwa", dostepny: true, roslina: "salata" },
  { id: "tytka-z-pola", autor: "bartek", nazwa: "Tytka dobroci z naszego pola", forma: "zenska", opis: "Torba tego, co akurat zebraliśmy.", grupa: "z-gospodarstwa", cena: 15, dostepny: true },
  { id: "hummus", autor: "bartek", nazwa: "Hummus", forma: "meska", opis: "Do chleba i do warzyw.", grupa: "do-domu", dostepny: true },
  { id: "sloiki", autor: "bartek", nazwa: "Zupy i sosy w słoikach", forma: "mnoga", opis: "Do podgrzania.", grupa: "do-domu", dostepny: true },
  { id: "empanady-mrozone", autor: "bartek", nazwa: "Mrożone empanady", forma: "mnoga", opis: "Do upieczenia w domu.", grupa: "do-domu", dostepny: true },
];

export const listyWypiekow: ListaWypiekow[] = [
  {
    id: "wypieki-dzis",
    autor: "bartek",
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
    autor: "bartek",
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
    autor: "bartek",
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
