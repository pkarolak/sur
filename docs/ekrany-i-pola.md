# Ekrany i pola

Nazwy pól są w `src/dane/typy.ts`. Ważny komunikat (`dzien`, `od`, `do`, `tresc`) jest tylko w Restauracji, pod statusem przerwy. Każda zakładka kończy się adresem, telefonem i godzinami kuchni (`tydzien`, `niepotwierdzone`, `wyjatki`). Z informacji praktycznych (`temat`, `tresc`) strona bierze te potwierdzone, każdą w jednym miejscu.

| Ekran | Adres | Pola |
| --- | --- | --- |
| Restauracja | `/restauracja` | karta dnia: `data`, `stan`, `ostatniaZmiana`, `wstep`, `zNaszychUpraw`; pozycja: `cena`, `wielkosc`, `druga`, `oznaczenie`, `odGodziny`, `stan`; danie: `nazwa`, `skladniki`, `grupa`, `cechy`, `rosliny`; godziny kuchni; godzina publikacji karty |
| Sklep | `/sklep` | produkt: `nazwa`, `opis`, `grupa`, `cena`, `dostepny`, `uwaga`; lista wypieków: `data`, `stan`, `ostatniaZmiana`, `wypieki`; paczka: `nazwa`, `zawartosc`, `cena`, `przyklad`; godziny sklepu: `wyjatki` |
| Produkt | `/sklep/[produkt]` | pola produktu, `roslina`, najbliższy `zbior` uprawy |
| Tytka na piątek | `/sklep/tytka-na-piatek` | paczka: `cena`, `liczbaOdbiorow`, `dzienOdbioru`, `miejscaRazem`, `miejscaWolne`, `przykladoweImie`, `przyklad`, `produkty` |
| Gospodarstwo | `/gospodarstwo` | uprawa: `stan`, `ilosc`, `zbior`; roślina: `nazwa`; wydarzenie: `data`, `tytul`, `tresc`, `rosliny` |
| Roślina | `/gospodarstwo/[roslina]` | roślina: `nazwa`, `opis`; uprawa; przepisy i produkty z tą rośliną; dania z dzisiejszej karty, gdy roślina jest na liście `zNaszychUpraw` |
| Przepis | `/gospodarstwo/przepisy/[przepis]` | `tytul`, `podpis`, `porcje`, `czas`, `skladniki`, `kroki`, `notka`, `rosliny` |
| Milonga | `/milonga` | wieczór: `data`, `od`, `do`, `stan`, `muzyka`, `cenaWejscia`, `dj` (jeden albo `null`); karnet: `nazwa`, `cena`, `liczbaWejsc`, `przyklad` |
| Wieczór | `/milonga/[data]` | pola wieczoru, `dlaPoczatkujacych`; DJ: `pseudonim`, `opis`; godziny kuchni tego dnia |
| Karnet milongowy | `/milonga/karnet` | karnet: `liczbaWejsc`, `cena`, `cenaOsobno`, `waznoscMiesiecy`, `przykladoweImie`, `przyklad` |
| Klub Południa | `/klub` | `nazwa`, `cenaRoczna`, `korzysci`, `przyklad` |
| Ulubione | `/ulubione` | typ i identyfikator wpisu oraz tryb maili z pamięci przeglądarki; stan wpisu z warstwy danych |
| Wieczorny mail | `/ulubione/przykladowy-mail` | stała treść pokazu, godzina `mailGlowny` z ustawień publikacji |
| Zespół | `/zespol` | osoba: `imie`, `zakresy`, `aktywna`; po jednym wpisie z każdego zakresu; DJ: `pseudonim` |

Porę dnia na Restauracji i w Sklepie zmienia dopisek `?stan=` w adresie: `wieczor` (jest już jutro), `zamkniete` (dzień wolny), a na Restauracji także `rano` (przed publikacją menu).

Pole `autor` ma każdy wpis. Wartość `null` oznacza, że nikt nie ma jeszcze danego zakresu. Pokazuje je tylko ekran zespołu. Gość widzi podpis wyłącznie przy wstępie dnia i przepisie.

Pole `forma` (rodzaj gramatyczny) nie jest treścią. Służy do odmiany: „dostępny”, „dostępna”, „dostępne”.
