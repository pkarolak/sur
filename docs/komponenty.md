# Opis komponentów

Ten opis ma wystarczyć do zbudowania tych samych części w React Native albo Flutterze. Wartości są w `tokens/`, a próbny eksport w `eksport/`. Wymiary podane są w punktach.

## Zasady wspólne

- Pole dotyku ma co najmniej 44 × 44, nawet gdy rysunek jest mniejszy.
- Tekst powiększa się razem z ustawieniem systemu. Nic nie jest wtedy ucinane: wiersze się zawijają. Duży tytuł ekranu rośnie wolniej niż reszta.
- Stan zawsze jest zapisany słowem. Kolor tylko go wzmacnia.
- Fokus klawiatury to obrys grubości 3 w kolorze `akcent.podstawowy`, a na ciemnym tle w kolorze tekstu.
- Przy włączonym ograniczeniu ruchu wszystkie zmiany są natychmiastowe.
- Margines boczny 24, między sekcjami 40. Treść leży wprost na tle ekranu, a dzielą ją cienkie linie. Cena, status i godzina stoją przy prawym brzegu.
- Jasny i ciemny wygląd mają te same nazwy tokenów. Ciemne wartości są w `tokens/ciemny/`, a komponent nie sprawdza, który wygląd jest włączony.
- Ceny, godziny i liczniki mają cyfry równej szerokości.
- Wciśnięty przycisk zmniejsza się do 97%, wiersz do 98,5%.
- O tym, że dane są przykładowe, mówi tylko przypis na dole ekranu. O tym, że oferta jest propozycją, mówi jedno słowo na ekran.
- Treść omija wycięcia ekranu i pasek systemowy. Na szerokim ekranie aplikacja jest kolumną szerokości 600.
- Przyciski w nagłówku, pasek zakładek i arkusze są ze szkła: rozmywają to, co pod nimi, mają jasną krawędź i cień. Tekst na szkle jest czytelny nad bielą i nad czernią. Bez rozmycia zostaje pełne tło.

## Pasek zakładek

- **Przeznaczenie:** przełącza pięć głównych działów. Środkowy to „Południe”, strona startowa. Jest na każdym ekranie gościa, nie ma go na stronie zespołu.
- **Tokeny:** `szklo.*`, `akcent.tlo`, `akcent.podstawowy`, `tekst.glowny`, `typografia.zakladka`, `zaokraglenie.pelne`, `sprezyna.zywa`.
- **Wymiary:** kapsuła ze szkła nad dolną bezpieczną krawędzią, ikona 24, pole dotyku co najmniej 44. Pięć równych kolumn, podpisy 10, znacznik zawsze szeroki na 74. Środkowy przycisk jest kołem 56 (na wąskim telefonie 52) z kompasem w połowie jego średnicy, którego igła wskazuje południe. Koło leży nad krawędzią paska.
- **Stany:** wybrana zakładka ma wypełnioną ikonę, a jeden wspólny znacznik przepływa pod nią. Środkowy przycisk nie ma znacznika: niewybrany jest z jasnego szkła, a wybrany cały w kolorze akcentu z białym kompasem. Znacznik wpływa w koło i tam znika. Pasek maleje przy czytaniu w dół i wraca przy ruchu w górę.
- **Zachowanie:** dotknięcie zakładki zamyka otwarte karty. Zakładka otwiera się na swoim początku i pamięta przewinięcie. Ponowne dotknięcie wybranej przewija do góry.
- **Czytnik ekranu:** obszar „Zakładki”; nazwa zakładki i informacja, która jest bieżąca.

## Nagłówek z dużym tytułem

- **Przeznaczenie:** mówi, gdzie jest gość. Zamyka kartę, prowadzi wstecz, a na zakładce otwiera konto i menu.
- **Tokeny:** `typografia.duzy-tytul`, `typografia.drobny` (wiersz nad tytułem), `typografia.naglowek` (mały tytuł), `szklo.*`.
- **Wymiary:** okrągłe przyciski 44, ikona 22. Odstęp od góry, liczony pod bezpiecznym obszarem, jest taki sam jak od boku: 16.
- **Zakładka:** jeden wiersz na wspólnej osi. Przy lewej krawędzi treści stoi tytuł do 28, a na stronie Południe logo wysokości 64. Po prawej są przyciski. Tytuł zawsze mieści się w jednym wierszu, więc na wąskim telefonie maleje. Po przewinięciu wiersz stoi w miejscu, a pod nim pojawia się szkło na całą szerokość, także w bezpiecznym obszarze u góry. Zdjęcie w Restauracji zaczyna się pod tym wierszem.
- **Karta i pełny ekran:** duży tytuł z małym wierszem nad nim jest w treści. Gdy wyjedzie poza ekran, między przyciskami pojawia się mały tytuł na własnym szkle.
- **Zachowanie:** na zakładce po prawej są dwa przyciski, „Zaloguj” i trzy kropki, w odstępie 8, także na stronie Południe. Karta ma po lewej krzyżyk, a po prawej serce wpisu. Ulubione, Klub i inne pełne ekrany mają po lewej „Wstecz”, które wraca tam, skąd gość przyszedł.
- **Czytnik ekranu:** duży tytuł jest nagłówkiem pierwszego poziomu, mały jest pomijany. Przyciski: „Zamknij”, „Wstecz”, „Zaloguj” albo „Konto”, „Więcej”.

Ciemne logo na przezroczystym tle odwraca w ciemnym wyglądzie styl, więc plik jest jeden i można go podmienić.

## Konto

- **Przeznaczenie:** pokazowe logowanie, a po nim konto. Stąd wchodzi się do Ulubionych, także bez logowania.
- **Tokeny:** arkusz jak inne, `akcent.tlo`, `akcent.podstawowy` (kółko z inicjałem), `typografia.tytul`.
- **Stany:** niezalogowany ma pustą ikonę osoby, przycisk „Zaloguj jako Ola” i wiersz Ulubione. Zalogowany ma ikonę wypełnioną, wiersze Ulubione i Klub Południa oraz „Wyloguj”.
- **Zachowanie:** nie ma pól do wpisania i niczego nie wysyła. Ulubione zostają po wylogowaniu.
- **Czytnik ekranu:** po zalogowaniu i wylogowaniu fokus przechodzi na tytuł arkusza.

## Menu pod trzema kropkami

- **Przeznaczenie:** ciemny wygląd, polityka prywatności i ustawienia.
- **Tokeny:** `szklo.geste`, `zaokraglenie.arkusz`, `akcent.wypelnienie` (włączony), `linia-mocna` (wyłączony), `sprezyna.arkusz`.
- **Wymiary:** szerokość 276, wiersz co najmniej 48, suwak 50 × 30.
- **Zachowanie:** wyrasta z przycisku. Zamyka je dotknięcie obok, Escape i powrót przeglądarki. Przełącznik zapisuje wybór od razu i nie zamyka menu. Dopóki gość nic nie wybierze, wygląd jest taki jak w systemie.
- **Czytnik ekranu:** okno „Więcej”, przełącznik „Ciemny wygląd” i dwa odnośniki.

## Karta wpisu

- **Przeznaczenie:** danie, produkt, Tytka, roślina, przepis, wieczór, karnet i promocja miesiąca. Leży na ekranie, z którego ją otwarto.
- **Tokeny:** `zaokraglenie.arkusz`, `glebia.*`, `sprezyna.arkusz`, `ruch.otwarcie`.
- **Zachowanie:** krzyżyk, ściągnięcie w dół, Escape i powrót przeglądarki robią to samo: odsłaniają ekran pod spodem, w tym samym miejscu i stanie. Karta otwarta z karty kładzie się na niej, a zaznaczona zakładka się nie zmienia. Karta otwarta z linku zamyka się do początku swojej zakładki.
- **Ściąganie:** palcem od początku treści, myszą za zdjęcie albo rysunek. Zamyka po 28% wysokości ekranu albo przy szybkim ruchu, inaczej wraca.
- **Czytnik ekranu:** przycisk „Zamknij”; po zamknięciu fokus trafia na treść odsłoniętego ekranu.

## Podgląd obrazka

- **Przeznaczenie:** mem na pełnym ekranie, ze strony Południe i z galerii „Memy dnia”.
- **Tokeny:** `podglad.tlo`, `podglad.tekst`, `ruch.otwarcie`, `sprezyna.arkusz`, `szklo.*`.
- **Wymiary:** obraz na środku, we własnych proporcjach, do 1024 szerokości. Galeria ma trzy kolumny kwadratów z odstępem 2.
- **Zachowanie:** obraz wyrasta z miniatury i wraca do miniatury ostatnio oglądanego. Ruch w bok przechodzi do sąsiada po 40% szerokości albo przy szybkim ruchu, na końcach stawia opór. Zamyka krzyżyk, ściągnięcie w dół, Escape i powrót przeglądarki. Dotknięcie chowa i pokazuje krzyżyk z datą.
- **Klawiatura i czytnik ekranu:** okno „Mem dnia”, strzałki w bok, przyciski „Nowszy mem” i „Starszy mem” widoczne po fokusie. Po zamknięciu fokus wraca na miniaturę.

## Przejścia między ekranami

- **Przeznaczenie:** pokazują, czy gość otworzył kartę, zamknął ją, wszedł na pełny ekran, czy zmienił zakładkę.
- **Tokeny:** `ruch.otwarcie` i `sprezyna.arkusz` (karta), `ruch.ekran` i `krzywa.ekran` (pełny ekran), `ruch.szybki` (zakładka).
- **Zachowanie:** zdjęcie albo rysunek z wiersza rośnie do dużego, treść karty wjeżdża od dołu, a lista cofa się w głąb. Karta bez wspólnego obrazu wjeżdża w całości. Zamknięcie jest odwróceniem otwarcia. Pełny ekran wjeżdża z boku, zakładki tylko się przenikają. Na szerokim ekranie jest samo przenikanie.
- **Bez wsparcia przeglądarki:** animowane jest samo wejście nowego ekranu.

## Kafle strony Południe

- **Przeznaczenie:** strona startowa pokazuje po jednej rzeczy z działów: dzisiejszą kartę, oferty i mem dnia.
- **Tokeny:** `zaokraglenie.arkusz` (karta dnia i mem), `ceglana.tlo` (Tytka), `typografia.naglowek`, `typografia.pomocniczy`.
- **Wymiary:** karta dnia ma jedno duże zdjęcie i dwa małe, oferta 264 w proporcji 4:3. Powitanie (do 336) i mem (do 320) stoją w jednym rzędzie przesuwanym jak oferty, są równej wysokości, a zza powitania widać brzeg mema. Mem jest w całości, we własnych proporcjach, pod nim nagłówek do galerii. Gdy powitania nie ma, mem stoi pod kartą dnia i zajmuje całą szerokość.
- **Stany:** wieczorem kafel pokazuje jutrzejszą kartę. Rano i w dzień wolny zamiast zdjęć jest karta wyróżniona.
- **Zachowanie:** cały kafel jest przyciskiem, a strzałka przy nagłówku mówi, że dokądś prowadzi. Oferty przesuwa się w bok i następna zawsze wystaje.
- **Czytnik ekranu:** najpierw nazwa, potem cena i jedna linia opisu.

## Karta wyróżniona

- **Przeznaczenie:** jedyna karta na liście. W tonie ceglanym, zielonym albo nocnym prowadzi do jednej ważnej rzeczy na zakładce.
- **Tokeny:** `ceglana.*`, `zielona.*`, `nocna.*`, `zaokraglenie.karta`.
- **Wymiary:** odstęp wewnętrzny 16. Rysunek po prawej, obok tekstu. Na wąskim ekranie i przy dużym tekście pod nim.
- **Stany:** zwykła, wciśnięta, jeśli dokądś prowadzi.
- **Zachowanie:** nie ma cienia ani obrysu. Rysunek nigdy nie leży pod tekstem.
- **Czytnik ekranu:** rysunek jest pomijany.

## Wiersz listy

- **Przeznaczenie:** uprawa, wieczór albo DJ. Dania i produkty mają własny wiersz, opisany niżej.
- **Tokeny:** `typografia.naglowek` (nazwa, cena), `typografia.pomocniczy` i `tekst.drugi` (opis), `linia`, `tlo.zaglebienie` (wciśnięcie).
- **Wymiary:** odstęp 12 w pionie, miniatura 56, kreska między wierszami na całą szerokość treści. Serce ma własną kolumnę przy prawym brzegu, a dane stoją przed nią.
- **Stany:** zwykły, wciśnięty, niedostępny (przygaszony rysunek), odwołany (przekreślony dzień i słowo „odwołane”).
- **Zachowanie:** cały wiersz otwiera ekran wpisu, serduszko działa osobno. Przy dużym tekście dane schodzą pod nazwę i zostają po prawej.
- **Czytnik ekranu:** lista z liczbą pozycji; odnośnik ma nazwę wpisu, a potem czytany jest opis i stan.

## Wiersz oferty

- **Przeznaczenie:** danie i produkt na każdej liście: w menu i w sklepie, na dziś i jutro, w Ulubionych i na stronie rośliny. Najpierw widać nazwę, potem cenę, reszta jest cicha.
- **Siatka:** trzy kolumny i dwa rzędy. Każdy element ma jedno miejsce, a puste pole zostaje puste i niczego nie przesuwa.

| | Zdjęcie albo rysunek, 72 | Środek, reszta szerokości | Prawa kolumna, 2,75rem |
|---|---|---|---|
| Góra | zdjęcie | nazwa, najwyżej dwie linie | cena |
| Dół | zdjęcie | etykiety albo krótki dopisek | serce |

- **Tokeny:** `typografia.nazwa-dania` (17, półgruba), `typografia.tekst` (17, cena, cyfry równej szerokości), `typografia.drobny` i `tekst.drugi` (dopisek), `linia`, `zaokraglenie.etykieta` (zdjęcie).
- **Wymiary:** odstęp 12 w pionie i między kolumnami, 4 między nazwą a dopiskiem. Każdy wiersz ma 96 przy zwykłym tekście. Cena stoi na pierwszej linii nazwy i jest wyrównana do prawej. Serce kończy się równo z ceną i ma pole dotyku 44.
- **Stany:** zwykły, wciśnięty, od godziny, wyprzedany (przekreślona nazwa i cena, słowo „wyprzedane”, bez LIMIT), brak produktu (przygaszony rysunek, słowo „brak” i cichsza cena).
- **Dopisek produktu:** tylko jedna rzecz, pierwsza z tej kolejności: „brak” albo LIMIT, godzina, jednostka. Opis, stan i kolejna dostawa są na stronie produktu.
- **Zachowanie:** cena dania dotyczy największej porcji. Pozostałe wielkości, pełna nazwa i uprawy są na stronie dania. Większy tekst może podnieść wiersz, ale nie zmienia kolejności ani wyrównania. Gdy środek robi się za wąski, zdjęcie dostaje własny rząd, a nazwa z ceną i dopisek z sercem stoją pod nim. Cena i pierwsza linia nazwy mają zawsze wspólną linię pisma. Po dotknięciu zdjęcie rośnie do dużego 4:3, bez rozciągania.
- **Czytnik ekranu:** nazwa, etykiety, dopisek, cena, przełącznik „Ulubione” z pełną nazwą dania.

## Etykieta dania

- **Przeznaczenie:** LIMIT (mało porcji albo ostatnie), JARSKIE i pozostałe oznaczenia. Na jednym daniu każda stoi raz. Wszędzie wygląda tak samo: w menu, na stronie dania i w Ulubionych.
- **Tokeny:** `etykieta.limit-*` (czerwona), `etykieta.jarskie-*` (zielona), `etykieta.zwykla-*` (NOWOŚĆ i OSTRE); `typografia.zakladka` pogrubiona, `zaokraglenie.pelne`.
- **Wymiary:** wnętrze 2 × 8, odstęp między etykietami 6. Liść przy JARSKIE i WEGAŃSKIE rośnie z tekstem.
- **Stany:** brak. Najpierw stoi oznaczenie dnia, potem cechy dania.
- **Zachowanie:** nie reaguje na dotyk, etykiety się zawijają.
- **Czytnik ekranu:** lista słów, liść jest pomijany.

## Stan

- **Przeznaczenie:** dostępność jednym słowem, np. „dostępny”, „brak”, „rośnie”.
- **Tokeny:** kropka `stan.dostepny` albo `stan.niedostepny`, słowo `tekst.drugi`, `typografia.pomocniczy`.
- **Wymiary:** kropka 7, odstęp 6. Bez tła i obrysu.
- **Stany:** jest (pełna kropka), nie ma (pusta kropka).
- **Zachowanie:** nie reaguje na dotyk.
- **Czytnik ekranu:** czytane jest samo słowo.

## Odnośnik do powiązania

- **Przeznaczenie:** łączy danie, produkt, roślinę i przepis.
- **Tokeny:** w tekście `stan.dostepny` i podkreślenie; jako wiersz `typografia.naglowek` ze strzałką.
- **Wymiary:** pole dotyku 44 także w środku zdania.
- **Stany:** zwykły, wciśnięty. Powiązanie, którego nie ma, nie zostawia pustego miejsca.
- **Zachowanie:** otwiera kartę na bieżącym ekranie; zamknięcie wraca w to samo miejsce.
- **Czytnik ekranu:** nagłówek nad wierszem mówi, dokąd prowadzi, np. „W sklepie”.

## Lista kroków przepisu

- **Przeznaczenie:** kolejne czynności.
- **Tokeny:** `typografia.tekst`, numer w kolorze `akcent.podstawowy`.
- **Wymiary:** numer w osobnej kolumnie, odstęp między krokami 16.
- **Stany:** brak.
- **Zachowanie:** tylko do czytania.
- **Czytnik ekranu:** lista numerowana.

## Serduszko

- **Przeznaczenie:** dodaje danie, produkt, roślinę albo DJ-a do Ulubionych.
- **Tokeny:** puste `tekst.drugi`, wypełnione `akcent.podstawowy`, na ciemnym tle `akcent.na-ciemnym`.
- **Wymiary:** pole 44, ikona 22.
- **Stany:** puste, wypełnione.
- **Zachowanie:** działa od razu, bez otwierania wpisu. Po zmianie pojawia się potwierdzenie.
- **Czytnik ekranu:** przełącznik „Ulubione: [nazwa]”, wciśnięty albo nie.

## Przełącznik

- **Przeznaczenie:** dwie albo trzy możliwości obok siebie: kiedy pisać o ulubionym daniu i jaki ma być wygląd.
- **Tokeny:** `tlo.zaglebienie`, zaznaczone `tlo.wybor`, `typografia.drobny`.
- **Wymiary:** równe pola, wysokość co najmniej 44.
- **Stany:** „Mail, gdy jest” (domyślny) i „Mail, gdy wraca”; „Systemowy” (domyślny), „Jasny” i „Ciemny”.
- **Zachowanie:** zawsze wybrana jest jedna możliwość; wybór zapisuje się od razu.
- **Czytnik ekranu:** grupa opcji z nazwą, np. „Mail o daniu: [nazwa]”.

## Przycisk główny

- **Przeznaczenie:** jedno najważniejsze działanie na ekranie. Odmiana druga, jaśniejsza, służy prowadzącemu na karnecie.
- **Tokeny:** `akcent.wypelnienie`, `tekst.na-akcencie`, wciśnięty `akcent.wypelnienie-wcisniete`; odmiana druga `akcent.tlo`.
- **Wymiary:** pełna szerokość, wysokość co najmniej 50, kształt kapsuły.
- **Stany:** zwykły, wciśnięty, wyłączony (`tlo.zaglebienie`, `tekst.drugi`).
- **Zachowanie:** nie pokazuje ładowania, bo niczego nie wysyła.
- **Czytnik ekranu:** nazwa jest czasownikiem: „Odłóż dla mnie”, „Odbij wejście”.

## Potwierdzenie

- **Przeznaczenie:** krótka odpowiedź po dotknięciu serduszka. Potwierdzenie tytki zastępuje przycisk na tym samym ekranie i nie znika.
- **Tokeny:** `nocna.tlo`, `nocna.tekst`, `akcent.na-ciemnym` (działanie), `zaokraglenie.arkusz`.
- **Wymiary:** wysokość co najmniej 44, odstęp 24 nad paskiem zakładek.
- **Stany:** sam tekst (2,2 s), tekst z „Cofnij” (6 s).
- **Zachowanie:** nie znika, gdy jest na nim palec, kursor albo fokus. Nowe zastępuje poprzednie.
- **Czytnik ekranu:** czytane bez przenoszenia fokusu.

## Stan pusty

- **Przeznaczenie:** wyjaśnia brak treści i mówi, kiedy się pojawi albo co zrobić.
- **Tokeny:** ikona `akcent.podstawowy`, `typografia.tytul`, `tekst.drugi`. Bez karty i tła.
- **Wymiary:** ikona 32, tekst wyśrodkowany.
- **Stany:** puste Ulubione, karta przed publikacją, dzień wolny, adres, którego nie ma.
- **Zachowanie:** może zawierać jeden odnośnik.
- **Czytnik ekranu:** tytuł jest nagłówkiem, ikona jest pomijana.

## Wiadomość dnia

- **Przeznaczenie:** kilka zdań od osoby z zespołu na stronie Południe. To najmocniejszy tekst na tym ekranie.
- **Tokeny:** `powitanie.tlo`, `tekst.glowny`, `tekst.drugi` (pożegnanie), `zaokraglenie.arkusz`; inicjał `tlo.karta` i `akcent.podstawowy`.
- **Wymiary:** wnętrze i odstęp między treścią a podpisem 24. Treść 22/30. W podpisie awatar 64, odstęp 16, pożegnanie 15/20 i imię 20/24, wyśrodkowane do awatara.
- **Stany:** ze zdjęciem albo z inicjałem, z pożegnaniem albo bez. Dymek rośnie z tekstem.
- **Zachowanie:** nie jest przyciskiem i nie ma animacji.
- **Czytnik ekranu:** najpierw treść, potem imię. Awatar jest pomijany.

## Adres i godziny

- **Przeznaczenie:** dół każdej zakładki: adres, telefon, godziny kuchni i klub.
- **Tokeny:** jak wiersz listy; „Mapa” i „Zadzwoń” w kolorze `akcent.podstawowy`.
- **Wymiary:** wiersz co najmniej 60.
- **Stany:** godziny niepotwierdzone mają dopisek „do potwierdzenia”.
- **Zachowanie:** adres otwiera mapę, numer zaczyna połączenie, „Kuchnia dziś” rozwija cały tydzień.
- **Czytnik ekranu:** przy adresie słychać, że mapa otwiera nową kartę.

## Przypis o wersji pokazowej

- **Przeznaczenie:** jedyne miejsce na ekranie, które mówi, że dane są przykładowe. W pełnej wersji znika.
- **Tokeny:** `tekst.drugi`, `typografia.drobny`; arkusz `szklo.*`, `zaokraglenie.arkusz`, `tlo.zaslona`.
- **Wymiary:** jeden wiersz na końcu treści, pole dotyku 44.
- **Stany:** arkusz zamknięty, arkusz otwarty.
- **Zachowanie:** otwiera arkusz od dołu: wybór pory dnia (Południe, Restauracja i Sklep), co jest prawdziwe, co przykładowe, a co jest propozycją. Zamyka go „Gotowe”, ściągnięcie w dół, dotknięcie tła albo klawisz Escape.
- **Czytnik ekranu:** okno „Wersja pokazowa”; fokus zostaje w środku, a po zamknięciu wraca na przypis.

## Karnet z polami

- **Przeznaczenie:** liczy wejścia. Obrazek u góry i pola pod tytułem to dwie osobne części, nic nie leży na rysunku.
- **Tokeny:** pole `ilustracja.papier` (obrys), odbite `akcent.tlo` i `akcent.podstawowy`; `ruch.odsloniecie`, `krzywa.odsloniecie`.
- **Wymiary:** pięć równych pól wysokości 60 w jednym rzędzie. Obrazek ma od 210 do 400 i maleje na niskim ekranie, żeby obrazek, pola i przycisk było widać naraz.
- **Stany pola:** wolne (numer), odbite (kompas, lekko obrócony).
- **Zachowanie:** stempel siada krótką sprężyną (420 ms), a na obrazku przybywa kolejno: lampki, światła w oknach, druga girlanda, gwiazdy, bandoneon ze światłem na parkiecie. Po piątym wejściu przycisk jest wyłączony, a „Od nowa” przywraca początek. Nic nie jest zapisywane.
- **Czytnik ekranu:** po odbiciu czytany jest licznik i to, co doszło na obrazku.

## Ilustracje

- Płaskie kształty bez konturu, światło z lewej, cień jako drugi kształt, najwyżej jeden drobny szczegół.
- Kolory tylko z `ilustracja.*` i tonów kart. Ten sam rysunek służy jako miniatura 56 i jako duży obraz.
- Tekst nigdy nie leży na rysunku.
