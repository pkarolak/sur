# Ekrany i pola

Nazwy pól są w `src/dane/typy.ts`. Każda zakładka kończy się adresem, telefonem i godzinami kuchni (`tydzien`, `niepotwierdzone`, `wyjatki`). Z informacji praktycznych (`temat`, `tresc`) strona bierze te potwierdzone, każdą w jednym miejscu.

| Ekran | Adres | Pola |
| --- | --- | --- |
| Południe | `/` | powitanie: `data`, `tresc`, `zakonczenie`, `autor`; karta na dziś albo na jutro: zdjęcia dań; oferty: paczka i karnet (`nazwa`, `cena`), promocja (`tytul`, `cena`); mem: `obraz`; godziny kuchni |
| Memy dnia | `/mem-dnia` | memy od najnowszego: `data`, `obraz` (`plik`, `alt`, wymiary), `autor` |
| Promocja miesiąca | `/promocja-miesiaca` | promocja: `data` (ważna do końca tego miesiąca), `tytul`, `produkt`, `sztuk`, `cena`, `autor` |
| Restauracja | `/restauracja` | karta dnia: `data`, `stan`, `ostatniaZmiana`, `zNaszychUpraw`; pozycja: `cena`, `wielkosc`, `druga`, `oznaczenie`, `odGodziny`, `stan`; danie: `nazwa`, `zdjecie`, `grupa`, `cechy`, `rosliny`; godziny kuchni; godzina publikacji karty |
| Danie | `/restauracja/[danie]` | danie: `nazwa`, `zdjecie`, `skladniki`, `alergeny`, `cechy`, `cena`, `rosliny`; pozycja w karcie na dziś i jutro: `cena`, `wielkosc`, `druga`, `oznaczenie`, `odGodziny`, `stan` |
| Sklep | `/sklep` | produkt: `nazwa`, `opis`, `grupa`, `cena`, `jednostka`, `dostepny`; lista wypieków: `data`, `stan`, `ostatniaZmiana`, `wypieki` (`oznaczenie`, `uwaga`); paczka: `nazwa`, `zawartosc`, `cena`, `przyklad`; godziny sklepu: `wyjatki` |
| Produkt | `/sklep/[produkt]` | pola produktu, `roslina`, najbliższy `zbior` uprawy |
| Tytka na piątek | `/sklep/tytka-na-piatek` | paczka: `cena`, `liczbaOdbiorow`, `dzienOdbioru`, `miejscaRazem`, `miejscaWolne`, `przykladoweImie`, `przyklad`, `produkty` |
| Gospodarstwo | `/gospodarstwo` | uprawa: `stan`, `ilosc`, `zbior`; roślina: `nazwa`; wydarzenie: `data`, `tytul`, `tresc`, `rosliny` |
| Roślina | `/gospodarstwo/[roslina]` | roślina: `nazwa`, `opis`; uprawa; przepisy i produkty z tą rośliną; dania z dzisiejszej karty, gdy roślina jest na liście `zNaszychUpraw` |
| Przepis | `/gospodarstwo/przepisy/[przepis]` | `tytul`, `podpis`, `porcje`, `czas`, `skladniki`, `kroki`, `notka`, `rosliny` |
| Milonga | `/milonga` | wieczór: `data`, `od`, `do`, `stan`, `muzyka`, `cenaWejscia`, `dj` (jeden albo `null`); karnet: `nazwa`, `cena`, `liczbaWejsc`, `przyklad` |
| Wieczór | `/milonga/[data]` | pola wieczoru, `dlaPoczatkujacych`; DJ: `pseudonim`, `opis`; godziny kuchni tego dnia |
| Karnet na milongę | `/milonga/karnet` | karnet: `liczbaWejsc`, `cena`, `cenaOsobno`, `waznoscMiesiecy`, `przykladoweImie`, `przyklad` |
| Klub Południa | `/klub` | `nazwa`, `cenaRoczna`, `korzysci`, `przyklad` |
| Ulubione | `/ulubione` | typ i identyfikator wpisu oraz tryb maili z pamięci przeglądarki; stan wpisu z warstwy danych |
| Wieczorny mail | `/ulubione/przykladowy-mail` | stała treść pokazu, godzina `mailGlowny` z ustawień publikacji |
| Ustawienia | `/ustawienia` | wybór z pamięci przeglądarki: wygląd i domyślny tryb maili; wyczyszczenie zapisu |
| Polityka prywatności | `/prywatnosc` | stała treść: co zapisuje przeglądarka i co wychodzi poza urządzenie |
| Zespół | `/zespol` | osoba: `imie`, `zakresy`, `aktywna`; po jednym wpisie z każdego zakresu; DJ: `pseudonim` |

Porę dnia na stronie Południe, w Restauracji i w Sklepie zmienia dopisek `?stan=` w adresie: `wieczor` (jest już jutro), `zamkniete` (dzień wolny), a na stronie Południe i w Restauracji także `rano` (przed publikacją menu).

Pole `autor` ma każdy wpis. Wartość `null` oznacza, że nikt nie ma jeszcze danego zakresu. Pokazuje je tylko ekran zespołu. Gość widzi podpis wyłącznie przy powitaniu i przepisie.

Pole `forma` (rodzaj gramatyczny) nie jest treścią. Służy do odmiany: „dostępny”, „dostępna”, „dostępne”.

## Teksty

- Powitanie pisze konkretna osoba o swoim dniu. Nie wylicza dań, od tego jest karta. Pole `autor` wskazuje osobę z zespołu, a imię i awatar strona bierze od niej.
- Awatar to `osoba.zdjecie`: kwadrat 192 × 192 px w WebP, bez metadanych, w `public/zdjecia/osoby`. Większy oryginał zostaje poza repozytorium. Bez zdjęcia awatar pokazuje inicjał.
- Danie nie ma opisu. Na jego stronie stoją same `skladniki`, małą literą, po przecinku. W menu ich nie ma.
- `nazwaNaLiscie` skraca nazwę, która nie mieści się w dwóch liniach na telefonie o szerokości 360. Ma tylko słowa z pełnej nazwy, a pełna zostaje na stronie dania.
- Przy dwóch porcjach `wielkosc` i `druga.wielkosc` są w mililitrach, np. `350 ml`. Lista sama wybiera cenę największej porcji, a strona dania pokazuje obie.
- Opis produktu i rośliny to też krótki rzeczowy wiersz. Gdy nie ma czego podać, zostaje pusty.
- LIMIT oznacza i małą liczbę porcji, i ostatnie porcje. Osobnego oznaczenia na ostatnie porcje nie ma.
- JARSKIE, LIMIT i pozostałe oznaczenia są pisane tak jak we wpisach Południa. W menu, na stronie dania i w Ulubionych to te same kolorowe etykiety.

## Zdjęcie dania

Zdjęcie należy do dania, więc podmiana pliku albo pola `zdjecie` nie wymaga zmian w kodzie ekranów:

- `plik`: nazwa bez rozmiaru i rozszerzenia, najlepiej taka sama jak `id` dania, np. `makaron-carbonara`,
- `alt`: krótki opis po polsku, co widać na zdjęciu,
- `zrodlo`: `poludnie` (to danie, sfotografowane w lokalu) albo `pogladowe`, które czeka na zdjęcie z lokalu.
- `kadr`: miniatura na liście jest kwadratem i obcina boki zdjęcia. 0 trzyma lewy brzeg, 100 prawy, a bez tego pola zostaje środek.

Każde zdjęcie ma kadr 4:3 i trzy szerokości: 320, 480 i 960 px, w WebP, w `public/zdjecia/dania`. Pliki robi skrypt, który usuwa też metadane. Oryginał powinien mieć co najmniej 960 px szerokości i zostaje poza repozytorium.

```bash
npm run zdjecia -- ~/Zdjecia/ryz.jpg kao-pad --srodek 0.5,0.6 --zblizenie 1.2
```

## Skład i alergeny dania

Strona dania pokazuje `skladniki` w jednej linii i `alergeny` jako zwykłą listę nazw. Oba pola są wymagane. Alergeny to grupy z załącznika II do rozporządzenia UE nr 1169/2011. W pokazie są przykładowe, raczej za dużo niż za mało, i mówi o tym tylko arkusz „Wersja pokazowa”. Przed wersją produkcyjną skład i alergeny potwierdza kuchnia. Strona nigdy nie pisze, że danie czegoś nie zawiera.
