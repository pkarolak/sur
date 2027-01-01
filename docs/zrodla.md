# Źródła rysunków i treści

## Rysunki

| Co | Skąd |
| --- | --- |
| Chleby, wypieki, warzywa, słoiki, torba, kompas, płyta, para w tangu | własne rysunki wektorowe w kodzie strony (`src/komponenty/ilustracje`, `src/komponenty/karnet`, `Plyta.tsx`, `ZnakPoludnia.tsx`) |
| Ikona strony i obrazek linku (`public/og.jpg`) | własne, z tych samych rysunków |
| Ikony przycisków i zakładek | [Phosphor Icons](https://phosphoricons.com), licencja MIT |

Zdjęcia dań pochodzą od Południa i są tu za zgodą lokalu. Wyjątkiem są zupy tom-ka i harira: ich zdjęcia wygenerował komputer i w wersji produkcyjnej zastąpią je zdjęcia z lokalu. Logo na stronie startowej pochodzi ze [zdjęcia profilowego Południa na Facebooku](https://www.facebook.com/poludniekuchnia). Jest tylko przycięte i ma przezroczyste tło. Należy do lokalu. Plik ma małą rozdzielczość, a lepszy wystarczy zapisać w tym samym miejscu: `public/logo/logo-poludnie.png`. Para w tangu nie przedstawia prawdziwych osób. Znak kompasu jest tymczasowy.

Pismo jest systemowe, więc strona nie dołącza plików kroju.

## Treści

Nazwy i składniki dań podało Południe, a ceny pochodzą z jego publicznych wpisów z różnych dni. Ceny dorsza, ryby w bulionie tom-yum, szparagów, placków z cukinii, leniwych i knedli są przykładowe, wzięte z podobnych dań. Składy nie są pełne, a alergeny są przykładowe. W sklepie z wpisów pochodzi tylko cena Tytki dobroci z naszego pola, pozostałe ceny i jednostki są przykładowe. Promocja miesiąca jest przykładowa, a dzisiejszy mem prawdziwy. Sześć starszych memów to przykłady: zdjęcia dań z Południa z dopisanym zdaniem, razem w `src/dane/przyklady/memy.ts` i `public/zdjecia/memy/przyklady`. Przed wersją produkcyjną potwierdza je kuchnia.
