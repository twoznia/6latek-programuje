# 6latek programuje

**Robot i Programista** to zabawa ruchowa na podłodze, bez komputera, dla dwóch osób. Jedna osoba (**Programista**) układa program z wydrukowanych kart, a druga (**Robot**) chodzi po planszy z taśmy malarskiej i wykonuje polecenia. Potem zamiana ról. Gra uczy 6-latka myślenia jak programista: sekwencji, pętli, warunków (if / then / else), przerywania (break / return) i funkcji (przepisy). Przy okazji dziecko czyta krótkie słowa i liczy.

## Gra online

Otwórz [`index.html`](index.html) w przeglądarce (wystarczy podwójne kliknięcie, internet nie jest potrzebny). To strona startowa gry na ekranie: wybór poziomu (od 1 do 10) i planszy 5 × 5, 7 × 7 albo 9 × 9, lista gier i gra. Dziecko dotyka kart IDŹ, SKRĘĆ W PRAWO, SKRĘĆ W LEWO, OBRÓĆ SIĘ i SKOCZ, dokłada liczbę „ile razy” i naciska START. Program można poprawiać: dotknięcie karty w programie ją zaznacza, nowa karta wstawia się za zaznaczoną (▶ to początek), liczba zmienia się w zaznaczonej karcie, a ✕ ją usuwa. Robot idzie po planszy, a przy błędzie mówi, co się stało (lawa, kałuża, klocek, koniec planszy, skok bez kałuży). Za każdą rozwiązaną grę jest gwiazdka, zapamiętywana w przeglądarce. Karty można też czytać na głos.

**Słowa i liczby na trasie (zestawy G i H na końcu listy, z trudnością dobraną do poziomu):** poziom 1 ma je na planszach 5 × 5 i 7 × 7 (krótkie słowa, sumy do 10), poziom 2 na 9 × 9 (słowa do 8 liter, sumy do 20), a poziom 3 na 11 × 11 i 13 × 13 (słowa do 11 liter, sumy do 40, tylko na komputerze). Pliki to `tresc/plansze-poziom-<N>-<S>x<S>-slowa.md` i `-liczby.md`. w zestawie G „Słowa z liter” robot zbiera litery po kolei i układa słowo (KOT, MAMA, ROBOT, RAKIETA). Na literę, która teraz nie pasuje, nie wolno wejść. Nad planszą widać, ile liter już jest, a w zagadkach słowo jest ukryte („mruczy i mówi miau”). W zestawie H „Liczenie na trasie” monety mają dać razem dokładnie podaną sumę: na 5 × 5 i 7 × 7 do 10, na 9 × 9 do 20, na 11 × 11 do 30, na 13 × 13 do 40. Plansze 9 × 9, 11 × 11 i 13 × 13 losuje generator (ze stałym ziarnem) z listy słów i sum, a 11 × 11 i 13 × 13 widać tylko na komputerze. W pliku z planszami zapisuje to blok `ustawienia` (`slowo: KOT`, `ukryte: tak`, `suma: 7`), a litery na planszy to małe litery (bez v, bo v to robot).

**Dwa roboty (zestaw I na końcu listy poziomu 1, plansze 5 × 5, 7 × 7 i 9 × 9):** jeden program prowadzi dwa roboty naraz, niebieskiego (kółko) i pomarańczowego (kwadrat). Każda karta działa na oba, a każdy robot idzie tam, gdzie sam patrzy. Robot, który ma przed sobą klocek albo brzeg planszy, stoi i czeka (to nie błąd), a drugi idzie dalej. Lawa i zderzenie (to samo pole albo przejście przez siebie) to błąd. Na końcu każdy robot ma stać na fladze w swoim kolorze. Karty: IDŹ, SKRĘĆ i OBRÓĆ SIĘ. Gry robi [`narzedzia/generatory/dwa_roboty.py`](narzedzia/generatory/dwa_roboty.py) (plansze losowane ze stałym ziarnem, od robotów idących równo, przez różne kierunki i czekanie przy klocku, do lawy i zderzeń), a najlepsze rozwiązanie to najkrótszy program znaleziony przeszukiwaniem wszerz po stanach obu robotów. Zasady są w [`narzedzia/dwa_roboty.py`](narzedzia/dwa_roboty.py) i tak samo w `gra/gra.js`. Pliki: `tresc/plansze-poziom-1-<S>x<S>-roboty.md`.

**Poziom 2** ma 26 gier na każdą planszę, w pięciu zestawach. Każdy zestaw uczy jednej nowej rzeczy, od najłatwiejszej gry:

- **A. Pętla POWTÓRZ**: karta POWTÓRZ od razu dokłada KONIEC, a karty między nimi robot robi tyle razy, ile mówi liczba. Każda gra podaje najlepsze rozwiązanie („Karty: 5 · najlepiej 4”). Kart może być więcej, ale za tyle, ile w najlepszym rozwiązaniu, są 3 gwiazdki, za 1–2 więcej 2, a za więcej 1. Pętla daje krótszy program i więcej gwiazdek.
- **B. Klucz i drzwi**: robot bierze klucz, gdy na nim stanie. Drzwi otwiera tylko klucz, a każdy klucz otwiera jedne drzwi.
- **C. Monety i liczenie**: monety mają liczby 1–6. Trzeba zebrać monety, które dają dokładnie podaną sumę. Licznik nad planszą pokazuje sumę i liczbę kart.
- **D. Pytanie JEŚLI**: na polu ? za każdym razem jest coś innego (kałuża, lawa, skarb albo nic). JEŚLI pyta o pole przed robotem (LAWA?, KAŁUŻA?, SKARB?, ŚCIANA?), a karty przed NIE robot robi, gdy odpowiedź to TAK. Po START robot sprawdza program na każdym wariancie pola ?, więc program musi działać za każdym razem.
- **E. Przepis A**: w górnym rzędzie dziecko układa przepis A, a karta ZRÓB A w programie robi cały przepis (ZRÓB A ×3 to trzy razy).

**Poziomy 3–10** są dla starszych dzieci i początkujących programistów. Gry są w plikach `gra/poziom-<N>.md`, a rozwiązania sprawdza symulator [`narzedzia/symulator.py`](narzedzia/symulator.py) (ta sama logika co w grze):

- **Poziom 3 (8 lat)**: pętla w pętli i pętla **DOPÓKI** z pytaniem (WOLNE?, NIE ŚCIANA?, NIE SKARB?, KAŁUŻA?). Pola ? zmieniają się co próbę, więc program musi działać zawsze.
- **Poziom 4 (12 lat)**: **zmienna N**. Karty USTAW N, N +, N −, liczba N w okienku (IDŹ ×N, POWTÓRZ ×N) i pytania N > 0?, N = 0?. Spirale, coraz wyższe schody, liczenie kroków i skarbów, odliczanie.
- **Poziom 5 (początkujący programista)**: pytania złożone (NIE, I, LUB), czujniki WOLNE W LEWO? i WOLNE W PRAWO?, przeszkody z przepisem A i labirynty ze ścianami, które za każdym razem stoją inaczej (algorytm ręki na ścianie). Gry generuje skrypt, a symulator sprawdza każdy wariant.
- **Poziom 6 (średni programista)**: **przepis z parametrem**. ZRÓB A ×3 przekazuje do przepisu N = 3 (zmienna lokalna, po powrocie N wraca). Kwadraty i schody na zamówienie, wieże, diamenty, spirala z przepisu i parametr równy zmierzonej odległości.
- **Poziom 7 (trudny)**: **rekurencja**. ZRÓB A w samym przepisie A, warunek stopu, karty po ZRÓB A wykonywane przy powrocie i META jako wczesny powrót. Tam i z powrotem bez liczenia, dwa korytarze, kwadraty w kwadratach, góra, spirala i drzewo z rekurencji (ustawienie `wymagaj: rekurencja`: bez ZRÓB A w przepisie nie ma BRAWO).
- **Poziom 8 (ekspert)**: **dwie zmienne N i M** i naprawdę złożone pytania. Karty USTAW M, M +, M −, M w okienku, pytania M > 0?, M = 0?, N = M?, N > M?, N < M? oraz nawiasy, np. `(M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)` i `NIE (WOLNE? LUB KAŁUŻA? I M > 0?)`. Pomiar dwóch boków, połowa i różnica odległości, N-ta uliczka, głosowanie uliczek, „kto pierwszy do zera”, zapas skoków i wąż z flagą. Każda gra ma pola ?, a warianty dają raz TAK, raz NIE w pytaniach o liczby. Gry robi [`narzedzia/generatory/poziom8.py`](narzedzia/generatory/poziom8.py) (16 gier na 5 × 5, 7 × 7, 9 × 9 i po 8 na 11 × 11, 13 × 13).
- **Poziom 9 (W PRZECIWNYM RAZIE)**: karta **W PRZECIWNYM RAZIE** (*else*) zamiast NIE: karty przed nią robot robi przy odpowiedzi TAK, a po niej przy NIE. Most albo objazd, rozwidlenie, kałuże i klocki w rzędzie, skarby z lewej albo z prawej, ślimaki, kręte ścieżki (JEŚLI w środku W PRZECIWNYM RAZIE) i labirynt prawej ręki. Każda gra ma pola ?.
- **Poziom 10 (A JEŚLI)**: karta **A JEŚLI** z pytaniem (*else if*): kilka pytań w jednym JEŚLI … KONIEC, robot robi tylko pierwszą gałąź z odpowiedzią TAK, a jedna karta KONIEC zamyka cały łańcuch. Kałuża, lawa albo nic, trzy drogi na krętej ścieżce, skarby z lewej, z prawej albo wcale i labirynty z czterema pytaniami. Gry obu poziomów robi [`narzedzia/generatory/poziom9_10.py`](narzedzia/generatory/poziom9_10.py) (16 gier na 5 × 5, 7 × 7 i 9 × 9).

Tryb debug (krok po kroku, ✓ zostaw albo ✗ usuń kartę), czytanie kart na głos i rozwiązanie dla dorosłego po 2 nieudanych próbach działają na obu poziomach (po podejrzeniu rozwiązania gra daje tylko 1 gwiazdkę). ✕ przy karcie POWTÓRZ, JEŚLI, NIE albo KONIEC zdejmuje całą ramkę (z kartami A JEŚLI i W PRZECIWNYM RAZIE), a karty ze środka zostają. ✕ przy A JEŚLI albo W PRZECIWNYM RAZIE zdejmuje tylko tę kartę.

Gry poziomu 1 pochodzą z plików `tresc/plansze-poziom-1-*.md` (zestawy G „Słowa z liter” i H „Liczenie na trasie” to pliki `-slowa` i `-liczby`, które robi skrypt [`narzedzia/generatory/slowa_liczby.py`](narzedzia/generatory/slowa_liczby.py): plansze są w nim wpisane ręcznie, a najkrótsze rozwiązanie znajduje przeszukiwanie), a gry poziomu 2 z pliku [`gra/poziom-2.md`](gra/poziom-2.md) (opis formatu jest na jego początku). Po zmianie uruchom `make online` (albo `python3 narzedzia/eksport_gry.py`), żeby odświeżyć `gra/gry.js`. Skrypt pomija gry poziomu 1, których nie da się zagrać na ekranie (pola „?”, program podany z góry), a każde rozwiązanie sprawdza symulatorem, przy polach ? na każdym wariancie. `make test-online` (Node i Playwright) gra każde rozwiązanie w prawdziwej grze i sprawdza, czy kończy się BRAWO. Sprawdza też, czy każda liczba z rozwiązania ma swój przycisk: panel liczb ma 1–6, a na większych planszach liczby do rozmiaru − 1 (9 × 9 do 8, 11 × 11 do 10, 13 × 13 do 12). Karty liczb 7–12 do druku są w `karty.md` przy kartach zmiennej N.

**Pomoc w grze:** przycisk „Jak grać?” (znak zapytania na górze, na liście gier i w czasie gry) otwiera opis każdej karty, pytania i pola, osobno dla poziomów 1–10, z przykładami. Przycisk „Wypróbuj” przy przykładzie otwiera go jako małą grę z gotowym programem; „Wróć do pomocy” przywraca grę i program, które dziecko układało. Treść pomocy i przykłady są w [`gra/pomoc.js`](gra/pomoc.js) (pisane ręcznie), a `make test-online` sprawdza, że każdy przykład kończy się BRAWO.

**Free Style:** na stronie startowej (ramka „Free Style: rysuj robotem”) jest pusta plansza do rysowania w każdym rozmiarze (adres `#free-5` … `#free-13`; 11 × 11 i 13 × 13 tylko na komputerze). Nie ma ścian, lawy, skarbów, punktów ani rozwiązania: robot startuje na środku i rysuje swoją trasę pomarańczową kreską, a nad planszą widać liczbę kresek. Karty rosną z planszą: 5 × 5 ruchy (bez SKOCZ), 7 × 7 + POWTÓRZ, 9 × 9 + JEŚLI i przepis A, 11 × 11 + DOPÓKI i zmienna N, 13 × 13 + zmienna M, META, pytania złożone i rekurencja. Ustawienia są w `FREE` w [`gra/gra.js`](gra/gra.js), opis i przykłady w zakładce „Free Style” w pomocy.

**Moje plansze (edytor):** w ramce „Moje plansze” na stronie startowej dziecko buduje własną planszę 5 × 5 do 13 × 13: robot, skarb, klocek, lawa, kałuża, monety (z sumą), litery słowa, klucz i drzwi, opcjonalnie „wróć na START” i karta POWTÓRZ. Przeszukiwanie wszerz w [`gra/edytor.js`](gra/edytor.js) od razu sprawdza, czy planszę da się przejść kartami poziomu 1, i liczy najlepsze rozwiązanie (najmniej kart), od którego zależą gwiazdki; „Pokaż drogę” rysuje je na planszy. Plansze są zapisane w przeglądarce (`localStorage` „rip-moje-plansze”), „Wyślij wyzwanie” daje link `#plansza-<kod>` z całą planszą w adresie (można go też wkleić w polu na stronie startowej), a „Drukuj” robi kartę do zabawy na podłodze z rozwiązaniem na dole. `make test-online` sprawdza, że przeszukiwanie znajduje rozwiązanie każdej gry poziomów 1–2 bez pól ? (na grach z kartami poziomu 1 dokładnie tyle kart, ile „najlepiej”), i przechodzi edytor jak dziecko: budowa, gra z BRAWO, link i usuwanie. Opis jest w zakładce „Moje plansze” w pomocy.

Gry poziomów 3–7 są w `gra/poziom-<N>.md`, po 16 na planszę. Poziom 3 jest pisany ręcznie, a poziomy 4–7 robią skrypty `narzedzia/generatory/poziom<N>.py` (gry 1–8). Gry 9–16 (zestawy C i D) dopisuje do wszystkich tych plików `narzedzia/generatory/druga.py`, więc uruchamiaj go po generatorze poziomu.

## Pliki

Każdy plik ma źródło w Markdown w katalogu [`tresc/`](tresc/) i gotowy wydruk (PDF i HTML) w katalogu [`druk/`](druk/), pod tą samą nazwą.

| Plik | Co zawiera | Strony | Źródło | Do druku |
|---|---|---|---|---|
| instrukcja | zasady gry dla dwojga, poziomy 1–4, rodzaje gier, zabawy bez przygotowania, matematyka, słowa i liczby na trasie, dwa roboty, poziomy dla starszych 3–10 | 13 | [instrukcja.md](tresc/instrukcja.md) | [PDF](druk/instrukcja.pdf) · [HTML](druk/instrukcja.html) |
| karty | wszystkie karty: polecenia, liczby, pola na podłogę, plakietki ról, karty poziomów 2, 3 i 4 oraz dla starszych (z M i nawiasami poziomu 8, W PRZECIWNYM RAZIE i A JEŚLI poziomów 9 i 10), litery i monety do gier ze słowami i liczeniem, START i flagi do gry z dwoma robotami | 35 | [karty.md](tresc/karty.md) | [PDF](druk/karty.pdf) · [HTML](druk/karty.html) |
| plansze-poziom-1-5x5-a | gry 1–16, poziom 1, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-a.md) | [PDF](druk/plansze-poziom-1-5x5-a.pdf) · [HTML](druk/plansze-poziom-1-5x5-a.html) |
| plansze-poziom-1-5x5-b | gry 17–32, poziom 1, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-b.md) | [PDF](druk/plansze-poziom-1-5x5-b.pdf) · [HTML](druk/plansze-poziom-1-5x5-b.html) |
| plansze-poziom-1-5x5-c | gry 33–48, poziom 1, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-c.md) | [PDF](druk/plansze-poziom-1-5x5-c.pdf) · [HTML](druk/plansze-poziom-1-5x5-c.html) |
| plansze-poziom-1-5x5-d | gry 49–64, poziom 1, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-d.md) | [PDF](druk/plansze-poziom-1-5x5-d.pdf) · [HTML](druk/plansze-poziom-1-5x5-d.html) |
| plansze-poziom-1-5x5-e | gry 65–80, poziom 1, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-e.md) | [PDF](druk/plansze-poziom-1-5x5-e.pdf) · [HTML](druk/plansze-poziom-1-5x5-e.html) |
| plansze-poziom-1-5x5-f | gry 81–96, poziom 1, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-f.md) | [PDF](druk/plansze-poziom-1-5x5-f.pdf) · [HTML](druk/plansze-poziom-1-5x5-f.html) |
| plansze-poziom-1-7x7-a | gry 1–16, poziom 1, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-a.md) | [PDF](druk/plansze-poziom-1-7x7-a.pdf) · [HTML](druk/plansze-poziom-1-7x7-a.html) |
| plansze-poziom-1-7x7-b | gry 17–32, poziom 1, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-b.md) | [PDF](druk/plansze-poziom-1-7x7-b.pdf) · [HTML](druk/plansze-poziom-1-7x7-b.html) |
| plansze-poziom-1-7x7-c | gry 33–48, poziom 1, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-c.md) | [PDF](druk/plansze-poziom-1-7x7-c.pdf) · [HTML](druk/plansze-poziom-1-7x7-c.html) |
| plansze-poziom-1-7x7-d | gry 49–64, poziom 1, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-d.md) | [PDF](druk/plansze-poziom-1-7x7-d.pdf) · [HTML](druk/plansze-poziom-1-7x7-d.html) |
| plansze-poziom-1-7x7-e | gry 65–80, poziom 1, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-e.md) | [PDF](druk/plansze-poziom-1-7x7-e.pdf) · [HTML](druk/plansze-poziom-1-7x7-e.html) |
| plansze-poziom-1-7x7-f | gry 81–96, poziom 1, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-f.md) | [PDF](druk/plansze-poziom-1-7x7-f.pdf) · [HTML](druk/plansze-poziom-1-7x7-f.html) |
| plansze-poziom-2-9x9-a | gry 1–16, poziom 1, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-a.md) | [PDF](druk/plansze-poziom-2-9x9-a.pdf) · [HTML](druk/plansze-poziom-2-9x9-a.html) |
| plansze-poziom-2-9x9-b | gry 17–32, poziom 1, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-b.md) | [PDF](druk/plansze-poziom-2-9x9-b.pdf) · [HTML](druk/plansze-poziom-2-9x9-b.html) |
| plansze-poziom-2-9x9-c | gry 33–48, poziom 1, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-c.md) | [PDF](druk/plansze-poziom-2-9x9-c.pdf) · [HTML](druk/plansze-poziom-2-9x9-c.html) |
| plansze-poziom-2-9x9-d | gry 49–64, poziom 1, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-d.md) | [PDF](druk/plansze-poziom-2-9x9-d.pdf) · [HTML](druk/plansze-poziom-2-9x9-d.html) |
| plansze-poziom-1-5x5-slowa | gry 97–112, poziom 1, słowa z liter: robot zbiera litery po kolei i układa słowo, są też zagadki, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-slowa.md) | [PDF](druk/plansze-poziom-1-5x5-slowa.pdf) · [HTML](druk/plansze-poziom-1-5x5-slowa.html) |
| plansze-poziom-1-5x5-liczby | gry 113–128, poziom 1, liczenie na trasie: monety mają dać razem podaną sumę (do 10), plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-liczby.md) | [PDF](druk/plansze-poziom-1-5x5-liczby.pdf) · [HTML](druk/plansze-poziom-1-5x5-liczby.html) |
| plansze-poziom-1-7x7-slowa | gry 97–112, poziom 1, słowa z liter: robot zbiera litery po kolei i układa słowo, są też zagadki, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-slowa.md) | [PDF](druk/plansze-poziom-1-7x7-slowa.pdf) · [HTML](druk/plansze-poziom-1-7x7-slowa.html) |
| plansze-poziom-1-7x7-liczby | gry 113–128, poziom 1, liczenie na trasie: monety mają dać razem podaną sumę (do 10), plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-liczby.md) | [PDF](druk/plansze-poziom-1-7x7-liczby.pdf) · [HTML](druk/plansze-poziom-1-7x7-liczby.html) |
| plansze-poziom-1-5x5-roboty | gry 129–144, poziom 1, dwa roboty: jeden program prowadzi dwa roboty do ich flag, klocek każe czekać, uwaga na lawę i zderzenia, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-1-5x5-roboty.md) | [PDF](druk/plansze-poziom-1-5x5-roboty.pdf) · [HTML](druk/plansze-poziom-1-5x5-roboty.html) |
| plansze-poziom-1-7x7-roboty | gry 129–144, poziom 1, dwa roboty: jeden program prowadzi dwa roboty do ich flag, klocek każe czekać, uwaga na lawę i zderzenia, plansza 7 × 7 | 4 | [md](tresc/plansze-poziom-1-7x7-roboty.md) | [PDF](druk/plansze-poziom-1-7x7-roboty.pdf) · [HTML](druk/plansze-poziom-1-7x7-roboty.html) |
| plansze-poziom-1-9x9-roboty | gry 65–80, poziom 1, dwa roboty: jeden program prowadzi dwa roboty do ich flag, klocek każe czekać, uwaga na lawę i zderzenia, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-1-9x9-roboty.md) | [PDF](druk/plansze-poziom-1-9x9-roboty.pdf) · [HTML](druk/plansze-poziom-1-9x9-roboty.html) |
| plansze-poziom-2-9x9-slowa | gry 65–80, poziom 2, słowa z liter, zagadki, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-slowa.md) | [PDF](druk/plansze-poziom-2-9x9-slowa.pdf) · [HTML](druk/plansze-poziom-2-9x9-slowa.html) |
| plansze-poziom-2-9x9-liczby | gry 81–96, poziom 2, liczenie na trasie, sumy do 20, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-liczby.md) | [PDF](druk/plansze-poziom-2-9x9-liczby.pdf) · [HTML](druk/plansze-poziom-2-9x9-liczby.html) |
| plansze-poziom-3-11x11-slowa | gry 1–8, poziom 3, słowa z liter, zagadki, plansza 11 × 11 | 2 | [md](tresc/plansze-poziom-3-11x11-slowa.md) | [PDF](druk/plansze-poziom-3-11x11-slowa.pdf) · [HTML](druk/plansze-poziom-3-11x11-slowa.html) |
| plansze-poziom-3-11x11-liczby | gry 9–16, poziom 3, liczenie na trasie, sumy do 30, plansza 11 × 11 | 2 | [md](tresc/plansze-poziom-3-11x11-liczby.md) | [PDF](druk/plansze-poziom-3-11x11-liczby.pdf) · [HTML](druk/plansze-poziom-3-11x11-liczby.html) |
| plansze-poziom-3-13x13-slowa | gry 1–8, poziom 3, słowa z liter, zagadki, plansza 13 × 13 | 2 | [md](tresc/plansze-poziom-3-13x13-slowa.md) | [PDF](druk/plansze-poziom-3-13x13-slowa.pdf) · [HTML](druk/plansze-poziom-3-13x13-slowa.html) |
| plansze-poziom-3-13x13-liczby | gry 9–16, poziom 3, liczenie na trasie, sumy do 40, plansza 13 × 13 | 2 | [md](tresc/plansze-poziom-3-13x13-liczby.md) | [PDF](druk/plansze-poziom-3-13x13-liczby.pdf) · [HTML](druk/plansze-poziom-3-13x13-liczby.html) |
| plansze-poziom-2-3-5x5 | gry 1–11 z pętlą POWTÓRZ, gry 12–15 z JEŚLI, STOP i META, gra 16 do wymyślenia | 4 | [md](tresc/plansze-poziom-2-3-5x5.md) | [PDF](druk/plansze-poziom-2-3-5x5.pdf) · [HTML](druk/plansze-poziom-2-3-5x5.html) |
| plansze-poziom-2-5x5-b | gry 17–32, poziom 2 (POWTÓRZ), plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-2-5x5-b.md) | [PDF](druk/plansze-poziom-2-5x5-b.pdf) · [HTML](druk/plansze-poziom-2-5x5-b.html) |
| plansze-poziom-2-5x5-c | gry 33–48, poziom 2, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-2-5x5-c.md) | [PDF](druk/plansze-poziom-2-5x5-c.pdf) · [HTML](druk/plansze-poziom-2-5x5-c.html) |
| plansze-poziom-2-9x9-a | gry 1–16, poziom 2 (POWTÓRZ, pętla w pętli), plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-a.md) | [PDF](druk/plansze-poziom-2-9x9-a.pdf) · [HTML](druk/plansze-poziom-2-9x9-a.html) |
| plansze-poziom-2-9x9-b | gry 17–32, poziom 2, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-b.md) | [PDF](druk/plansze-poziom-2-9x9-b.pdf) · [HTML](druk/plansze-poziom-2-9x9-b.html) |
| plansze-poziom-2-9x9-c | gry 33–48, poziom 2, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-2-9x9-c.md) | [PDF](druk/plansze-poziom-2-9x9-c.pdf) · [HTML](druk/plansze-poziom-2-9x9-c.html) |
| plansze-poziom-3-5x5-a | gry 1–16, poziom 3 (JEŚLI, STOP, META, pola ?), plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-3-5x5-a.md) | [PDF](druk/plansze-poziom-3-5x5-a.pdf) · [HTML](druk/plansze-poziom-3-5x5-a.html) |
| plansze-poziom-3-5x5-b | gry 17–32, poziom 3, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-3-5x5-b.md) | [PDF](druk/plansze-poziom-3-5x5-b.pdf) · [HTML](druk/plansze-poziom-3-5x5-b.html) |
| plansze-poziom-3-5x5-c | gry 33–48, poziom 3, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-3-5x5-c.md) | [PDF](druk/plansze-poziom-3-5x5-c.pdf) · [HTML](druk/plansze-poziom-3-5x5-c.html) |
| plansze-poziom-3-9x9-a | gry 1–16, poziom 3, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-3-9x9-a.md) | [PDF](druk/plansze-poziom-3-9x9-a.pdf) · [HTML](druk/plansze-poziom-3-9x9-a.html) |
| plansze-poziom-3-9x9-b | gry 17–32, poziom 3, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-3-9x9-b.md) | [PDF](druk/plansze-poziom-3-9x9-b.pdf) · [HTML](druk/plansze-poziom-3-9x9-b.html) |
| plansze-poziom-3-9x9-c | gry 33–48, poziom 3, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-3-9x9-c.md) | [PDF](druk/plansze-poziom-3-9x9-c.pdf) · [HTML](druk/plansze-poziom-3-9x9-c.html) |
| plansze-poziom-4-5x5-a | gry 1–16, poziom 4 (PRZEPIS i ZRÓB), plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-4-5x5-a.md) | [PDF](druk/plansze-poziom-4-5x5-a.pdf) · [HTML](druk/plansze-poziom-4-5x5-a.html) |
| plansze-poziom-4-5x5-b | gry 17–32, poziom 4, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-4-5x5-b.md) | [PDF](druk/plansze-poziom-4-5x5-b.pdf) · [HTML](druk/plansze-poziom-4-5x5-b.html) |
| plansze-poziom-4-5x5-c | gry 33–48, poziom 4, plansza 5 × 5 | 4 | [md](tresc/plansze-poziom-4-5x5-c.md) | [PDF](druk/plansze-poziom-4-5x5-c.pdf) · [HTML](druk/plansze-poziom-4-5x5-c.html) |
| plansze-poziom-4-9x9-a | gry 1–16, poziom 4, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-4-9x9-a.md) | [PDF](druk/plansze-poziom-4-9x9-a.pdf) · [HTML](druk/plansze-poziom-4-9x9-a.html) |
| plansze-poziom-4-9x9-b | gry 17–32, poziom 4, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-4-9x9-b.md) | [PDF](druk/plansze-poziom-4-9x9-b.pdf) · [HTML](druk/plansze-poziom-4-9x9-b.html) |
| plansze-poziom-4-9x9-c | gry 33–48, poziom 4, plansza 9 × 9 | 4 | [md](tresc/plansze-poziom-4-9x9-c.md) | [PDF](druk/plansze-poziom-4-9x9-c.pdf) · [HTML](druk/plansze-poziom-4-9x9-c.html) |

| plansze-starsi-poziom-3-5x5 | gry 1–16, poziom 3 dla starszych (8 lat: pętla w pętli, DOPÓKI), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-3-5x5.md) | [PDF](druk/plansze-starsi-poziom-3-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-3-5x5.html) |
| plansze-starsi-poziom-3-7x7 | gry 1–16, poziom 3 dla starszych (8 lat: pętla w pętli, DOPÓKI), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-3-7x7.md) | [PDF](druk/plansze-starsi-poziom-3-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-3-7x7.html) |
| plansze-starsi-poziom-3-9x9 | gry 1–16, poziom 3 dla starszych (8 lat: pętla w pętli, DOPÓKI), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-3-9x9.md) | [PDF](druk/plansze-starsi-poziom-3-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-3-9x9.html) |
| plansze-starsi-poziom-4-5x5 | gry 1–16, poziom 4 dla starszych (12 lat: zmienna N), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-4-5x5.md) | [PDF](druk/plansze-starsi-poziom-4-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-4-5x5.html) |
| plansze-starsi-poziom-4-7x7 | gry 1–16, poziom 4 dla starszych (12 lat: zmienna N), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-4-7x7.md) | [PDF](druk/plansze-starsi-poziom-4-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-4-7x7.html) |
| plansze-starsi-poziom-4-9x9 | gry 1–16, poziom 4 dla starszych (12 lat: zmienna N), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-4-9x9.md) | [PDF](druk/plansze-starsi-poziom-4-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-4-9x9.html) |
| plansze-starsi-poziom-5-5x5 | gry 1–16, poziom 5 dla starszych (początkujący programista: pytania złożone, labirynty), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-5-5x5.md) | [PDF](druk/plansze-starsi-poziom-5-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-5-5x5.html) |
| plansze-starsi-poziom-5-7x7 | gry 1–16, poziom 5 dla starszych (początkujący programista: pytania złożone, labirynty), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-5-7x7.md) | [PDF](druk/plansze-starsi-poziom-5-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-5-7x7.html) |
| plansze-starsi-poziom-5-9x9 | gry 1–16, poziom 5 dla starszych (początkujący programista: pytania złożone, labirynty), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-5-9x9.md) | [PDF](druk/plansze-starsi-poziom-5-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-5-9x9.html) |
| plansze-starsi-poziom-6-5x5 | gry 1–16, poziom 6 dla starszych (średni programista: przepis z parametrem), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-6-5x5.md) | [PDF](druk/plansze-starsi-poziom-6-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-6-5x5.html) |
| plansze-starsi-poziom-6-7x7 | gry 1–16, poziom 6 dla starszych (średni programista: przepis z parametrem), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-6-7x7.md) | [PDF](druk/plansze-starsi-poziom-6-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-6-7x7.html) |
| plansze-starsi-poziom-6-9x9 | gry 1–16, poziom 6 dla starszych (średni programista: przepis z parametrem), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-6-9x9.md) | [PDF](druk/plansze-starsi-poziom-6-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-6-9x9.html) |
| plansze-starsi-poziom-7-5x5 | gry 1–16, poziom 7 dla starszych (trudny: rekurencja), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-7-5x5.md) | [PDF](druk/plansze-starsi-poziom-7-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-7-5x5.html) |
| plansze-starsi-poziom-7-7x7 | gry 1–16, poziom 7 dla starszych (trudny: rekurencja), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-7-7x7.md) | [PDF](druk/plansze-starsi-poziom-7-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-7-7x7.html) |
| plansze-starsi-poziom-7-9x9 | gry 1–16, poziom 7 dla starszych (trudny: rekurencja), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-7-9x9.md) | [PDF](druk/plansze-starsi-poziom-7-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-7-9x9.html) |
| plansze-starsi-poziom-5-11x11 | gry 1–8, poziom 5 dla starszych (początkujący programista: pytania złożone, labirynty), plansza 11 × 11; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-5-11x11.md) | [PDF](druk/plansze-starsi-poziom-5-11x11.pdf) · [HTML](druk/plansze-starsi-poziom-5-11x11.html) |
| plansze-starsi-poziom-5-13x13 | gry 1–8, poziom 5 dla starszych (początkujący programista: pytania złożone, labirynty), plansza 13 × 13; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-5-13x13.md) | [PDF](druk/plansze-starsi-poziom-5-13x13.pdf) · [HTML](druk/plansze-starsi-poziom-5-13x13.html) |
| plansze-starsi-poziom-6-11x11 | gry 1–8, poziom 6 dla starszych (średni programista: przepis z parametrem), plansza 11 × 11; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-6-11x11.md) | [PDF](druk/plansze-starsi-poziom-6-11x11.pdf) · [HTML](druk/plansze-starsi-poziom-6-11x11.html) |
| plansze-starsi-poziom-6-13x13 | gry 1–8, poziom 6 dla starszych (średni programista: przepis z parametrem), plansza 13 × 13; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-6-13x13.md) | [PDF](druk/plansze-starsi-poziom-6-13x13.pdf) · [HTML](druk/plansze-starsi-poziom-6-13x13.html) |
| plansze-starsi-poziom-7-11x11 | gry 1–8, poziom 7 dla starszych (trudny: rekurencja), plansza 11 × 11; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-7-11x11.md) | [PDF](druk/plansze-starsi-poziom-7-11x11.pdf) · [HTML](druk/plansze-starsi-poziom-7-11x11.html) |
| plansze-starsi-poziom-7-13x13 | gry 1–8, poziom 7 dla starszych (trudny: rekurencja), plansza 13 × 13; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-7-13x13.md) | [PDF](druk/plansze-starsi-poziom-7-13x13.pdf) · [HTML](druk/plansze-starsi-poziom-7-13x13.html) |
| plansze-starsi-poziom-8-5x5 | gry 1–16, poziom 8 dla starszych (ekspert: dwie zmienne N i M, złożone pytania z nawiasami), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-8-5x5.md) | [PDF](druk/plansze-starsi-poziom-8-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-8-5x5.html) |
| plansze-starsi-poziom-8-7x7 | gry 1–16, poziom 8 dla starszych (ekspert: dwie zmienne N i M, złożone pytania z nawiasami), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-8-7x7.md) | [PDF](druk/plansze-starsi-poziom-8-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-8-7x7.html) |
| plansze-starsi-poziom-8-9x9 | gry 1–16, poziom 8 dla starszych (ekspert: dwie zmienne N i M, złożone pytania z nawiasami), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-8-9x9.md) | [PDF](druk/plansze-starsi-poziom-8-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-8-9x9.html) |
| plansze-starsi-poziom-8-11x11 | gry 1–8, poziom 8 dla starszych (ekspert: dwie zmienne N i M, złożone pytania z nawiasami), plansza 11 × 11; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-8-11x11.md) | [PDF](druk/plansze-starsi-poziom-8-11x11.pdf) · [HTML](druk/plansze-starsi-poziom-8-11x11.html) |
| plansze-starsi-poziom-8-13x13 | gry 1–8, poziom 8 dla starszych (ekspert: dwie zmienne N i M, złożone pytania z nawiasami), plansza 13 × 13; online tylko na komputerze | 2 | [md](tresc/plansze-starsi-poziom-8-13x13.md) | [PDF](druk/plansze-starsi-poziom-8-13x13.pdf) · [HTML](druk/plansze-starsi-poziom-8-13x13.html) |
| plansze-starsi-poziom-9-5x5 | gry 1–16, poziom 9 dla starszych (JEŚLI i W PRZECIWNYM RAZIE), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-9-5x5.md) | [PDF](druk/plansze-starsi-poziom-9-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-9-5x5.html) |
| plansze-starsi-poziom-9-7x7 | gry 1–16, poziom 9 dla starszych (JEŚLI i W PRZECIWNYM RAZIE), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-9-7x7.md) | [PDF](druk/plansze-starsi-poziom-9-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-9-7x7.html) |
| plansze-starsi-poziom-9-9x9 | gry 1–16, poziom 9 dla starszych (JEŚLI i W PRZECIWNYM RAZIE), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-9-9x9.md) | [PDF](druk/plansze-starsi-poziom-9-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-9-9x9.html) |
| plansze-starsi-poziom-10-5x5 | gry 1–16, poziom 10 dla starszych (A JEŚLI: kilka pytań w jednym JEŚLI), plansza 5 × 5 | 4 | [md](tresc/plansze-starsi-poziom-10-5x5.md) | [PDF](druk/plansze-starsi-poziom-10-5x5.pdf) · [HTML](druk/plansze-starsi-poziom-10-5x5.html) |
| plansze-starsi-poziom-10-7x7 | gry 1–16, poziom 10 dla starszych (A JEŚLI: kilka pytań w jednym JEŚLI), plansza 7 × 7 | 4 | [md](tresc/plansze-starsi-poziom-10-7x7.md) | [PDF](druk/plansze-starsi-poziom-10-7x7.pdf) · [HTML](druk/plansze-starsi-poziom-10-7x7.html) |
| plansze-starsi-poziom-10-9x9 | gry 1–16, poziom 10 dla starszych (A JEŚLI: kilka pytań w jednym JEŚLI), plansza 9 × 9 | 4 | [md](tresc/plansze-starsi-poziom-10-9x9.md) | [PDF](druk/plansze-starsi-poziom-10-9x9.pdf) · [HTML](druk/plansze-starsi-poziom-10-9x9.html) |

Pliki `plansze-starsi-*` to druk poziomów 3–10 dla starszych z gry online. Powstają same z `gra/poziom-<N>.md` (`python3 narzedzia/druk_starsi.py`, robi to też `make druk`), więc zmieniaj tamte pliki, a nie `tresc/plansze-starsi-*`. Plansze 11 × 11 i 13 × 13 (poziomy 5–7, po 8 gier) robi `narzedzia/generatory/duze.py` (poziomu 8 sam `poziom8.py`); w grze online widać je tylko na komputerze (szeroki ekran i mysz), na telefonie są ukryte. To inne poziomy niż poziomy 3 i 4 dla 6-latka.

Pliki z planszami mają zawsze 4 strony po 4 gry. W każdym zestawie gry idą od najłatwiejszej. Na dole każdej karty gry jest rozwiązanie dla dorosłego (przed grą można je zagiąć). Rozwiązania gier poziomu 1 zostały sprawdzone programem, który symuluje robota.

Konwencja nazw: `instrukcja`, `karty` i `plansze-poziom-<poziom>-<plansza>[-<zestaw>]`, małymi literami, bez polskich znaków.

W katalogu [`archiwum/`](archiwum/) leżą pierwsze wersje kart.

## Drukowanie

Otwórz PDF albo HTML z katalogu `druk/` i wydrukuj (w HTML: Ctrl+P, marginesy: brak). Strony z kartami poleceń są poziome. W oknie drukowania wybierz „dopasuj automatycznie” albo „orientacja automatyczna”.

## Zmiana treści i ponowne wygenerowanie

Po zmianie pliku w `tresc/` uruchom:

```sh
python3 narzedzia/drukuj.py                       # wszystkie pliki
python3 narzedzia/drukuj.py tresc/instrukcja.md   # jeden plik
python3 narzedzia/drukuj.py --bez-pdf             # tylko HTML
```

albo po prostu `make`.

Wystarczy Python 3, bez żadnych dodatkowych pakietów. Jeśli na komputerze jest Chrome, Chromium albo Edge, skrypt od razu zrobi PDF. Jeśli nie, zrobi tylko HTML.

### Sprawdzanie rozwiązań

`make sprawdz` (albo `python3 narzedzia/sprawdz.py tresc/plansze-*.md`) przepuszcza każde rozwiązanie z bloku `rozwiazanie` przez symulator robota. Symulator zgłasza wejście na lawę, kałużę, klocek albo poza planszę, skok bez kałuży pod spodem (skakać można tylko przez kałużę) i niezebrane skarby. Gry z polami `?` i zadania bez bloku `rozwiazanie` trzeba sprawdzić ręcznie.

### Skille do tworzenia kolejnych gier

W katalogu `.claude/skills/` są dwa skille dla Claude: `nowa-gra-offline` (jak projektować nowe gry i poziomy) oraz `robot-programista-plansze` (jak dodać plansze i karty do repo, sprawdzić je i wydrukować).

### Specjalne bloki w plikach .md

W blokach kodu z odpowiednią nazwą można opisać karty, plansze i programy. Skrypt narysuje je jako obrazki.

````md
```karty
IDŹ ×6
LICZBY 1-6 ×2
LAWA ×4
```

```plansza
. . * . .
. . L . .
. . ^ . .
```

```program
POWTÓRZ ×3
  IDŹ
  SKRĘĆ W PRAWO
KONIEC
```
````

- **karty**: lista kart do wycięcia. Dostępne są polecenia (IDŹ, SKRĘĆ W PRAWO, SKRĘĆ W LEWO, OBRÓĆ SIĘ, SKOCZ, POWTÓRZ, KONIEC, JEŚLI, STOP, META, PRZEPIS A/B, ZRÓB A/B), karty liczb `LICZBY a-b`, pytania (LAWA?, KAŁUŻA?, SKARB?, ŚCIANA?), TAK, NIE i ZAWSZE oraz pola na podłogę (START, SKARB, LAWA, KAŁUŻA) i plakietki ról (ROBOT, PROGRAMISTA).
- **plansza**: `.` to puste pole, `^ > v <` to robot patrzący w daną stronę, `*` to skarb, `#` to klocek, `L` to lawa, `K` to kałuża, a `?` to pole z niespodzianką.
- **program**: wcięcie o 2 spacje oznacza wnętrze POWTÓRZ, JEŚLI albo PRZEPIS. `PRZEPIS A` … `KONIEC` definiuje przepis, a `ZRÓB A ×2` go uruchamia (META w przepisie kończy tylko przepis). Kilka rzędów `TAK:` pod jednym JEŚLI robot wykonuje po kolei. Linie `TAK: …` i `NIE: …` to rzędy pod JEŚLI. Kilka kart w jednej linii oddziela się przecinkami. Po słowie `program` można dodać podpis, np. `program A`.
- **legenda**: linie `NAZWA: opis` dają legendę z ikonami.
- **rozwiazanie**: tak samo jak `program`, ale rysuje się na dole karty gry jako rozwiązanie dla dorosłego. Rozwiązanie bez programu zapisuje się akapitem `**Rozwiązanie:** …`.
- Linia `---` zaczyna nową stronę. Na stronie, której tytuł zaczyna się od „Plansze”, każda sekcja `###` staje się osobną kartą gry (4 karty na stronę).
