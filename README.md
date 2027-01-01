# Południe, wersja pokazowa

Strona pokazuje jeden pomysł: kuchnia, sklep z piekarnią, gospodarstwo i sobotnie milongi poznańskiego Południa w jednym miejscu. Działa w przeglądarce telefonu. Menu na dany dzień, stany sklepu, uprawy i terminy DJ-ów są przykładowe. Imiona zespołu i DJ-ów są prawdziwe. Strona niczego nie sprzedaje i niczego nie wysyła.

Główne repozytorium: <https://github.com/pkarolak/sur> (gałąź `main`).

## Uruchomienie

Potrzebny jest Node 22 lub nowszy.

```bash
npm ci
npm run build
npm start        # http://127.0.0.1:4173
```

| Polecenie | Co robi |
| --- | --- |
| `npm run dev` | strona do pracy, odświeża się po zmianach |
| `npm run sprawdz` | tokeny, kontrast, typy, lint i testy danych |
| `npm run e2e` | przejście pokazu i skan dostępności w Chrome, na zbudowanej stronie |
| `npm run tokeny` | zmienne CSS oraz próbne pliki dla React Native i Fluttera z `tokens/` |

## Dzień pokazu

„Dziś” na stronie to dzień zbudowania, ale nie wcześniej niż 5 stycznia 2027. Inny dzień ustawia zmienna:

```bash
DZIEN_POKAZU=2027-01-04 npm run build
```

Daty w przykładach są liczone od tego dnia, więc po ponownym zbudowaniu przykłady są aktualne.

## Gdzie co jest

| Miejsce | Zawartość |
| --- | --- |
| `tokens/` | kolory, odstępy, pismo i ruch: jedyne miejsce, w którym się je zmienia; ciemny wygląd w `tokens/ciemny/` |
| `src/dane/przyklady/` | wszystkie treści |
| `src/dane/warstwa.ts` | funkcje, z których czytają ekrany |
| `src/dane/index.ts` | miejsce na przyszłe podłączenie Sanity |
| `src/ekrany/`, `src/komponenty/` | ekrany i ich części |
| `src/pamiec/` | wybory zapisane w przeglądarce: wygląd, konto pokazowe, maile |
| `src/nawigacja/` | historia zakładek i przejścia między ekranami |
| `src/app/` | adresy |

## Dokumenty

- [Opis komponentów](docs/komponenty.md)
- [Ekrany i pola](docs/ekrany-i-pola.md)
- [Źródła rysunków i treści](docs/zrodla.md)
