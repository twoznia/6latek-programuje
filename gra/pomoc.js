// Pomoc w grze online: jak działa każda karta, pytanie i pole, z przykładami dla poziomów 1-10 i Free Style.
// Plik pisany ręcznie (nie generowany). Każdy przykład to mała gra: przycisk „Wypróbuj” otwiera ją
// z gotowym programem, a narzedzia/test_online.js sprawdza, że każdy przykład kończy się BRAWO.
// Format przykładu jak gra w gra/gry.js: plansza (kwadrat), program/przepis jako karty [nazwa, liczba|pytanie].
(function () {
  "use strict";
  var R = ["IDŹ", "SKRĘĆ W PRAWO", "SKRĘĆ W LEWO", "OBRÓĆ SIĘ", "SKOCZ"];
  var K2 = R.concat(["POWTÓRZ", "JEŚLI", "ZRÓB A"]);
  var K3 = R.concat(["POWTÓRZ", "DOPÓKI", "JEŚLI"]);
  var K4 = K3.concat(["N =", "N +", "N −"]);
  var K6 = K4.concat(["ZRÓB A"]);
  var K7 = K6.concat(["META"]);
  var K8 = K4.concat(["M =", "M +", "M −"]);
  var K9 = K3.concat(["W PRZECIWNYM RAZIE"]);
  var K10 = K3.concat(["A JEŚLI", "W PRZECIWNYM RAZIE"]);
  var P9 = ["WOLNE?", "WOLNE W LEWO?", "WOLNE W PRAWO?", "KAŁUŻA?", "LAWA?", "KLOCEK?", "NIE ŚCIANA?", "NIE SKARB?"];

  window.POMOC = [
    {
      poziom: 1,
      wstep: "Ułóż karty w rzędzie. Robot robi je po kolei. Potem naciśnij START.",
      rzeczy: [
        { karta: "IDŹ", tekst: "Robot idzie o jedno pole do przodu. Tam, gdzie patrzy.",
          przyklad: { id: "idz", tytul: "Trzy kroki", wynik: "Trzy kroki i skarb!", karty: R,
            plansza: [". * . .", ". . . .", ". . . .", ". ^ . ."], program: [["IDŹ", 3]] } },
        { liczba: true, nazwa: "Liczba", tekst: "Liczba mówi, ile razy. IDŹ ×3 to to samo, co IDŹ, IDŹ, IDŹ." },
        { kursor: true, nazwa: "Wstawianie w środek", tekst: "Nowa karta nie musi iść na koniec. Dotknij miejsca między kartami: pojawi się mrugająca kreska. Następna karta wskoczy właśnie tam. ▶ to miejsce przed pierwszą kartą. Działa też w środku POWTÓRZ i JEŚLI. Dotknij samej karty, żeby zmienić jej liczbę albo ją usunąć ✕. Nowa karta pójdzie wtedy zaraz za nią." },
        { karta: "SKRĘĆ W PRAWO", tekst: "Robot obraca się w prawo. Stoi na tym samym polu.",
          przyklad: { id: "prawo", tytul: "Skręt w prawo", wynik: "Obrót w prawo, potem dwa kroki.", karty: R,
            plansza: [". . .", ". . .", "^ . *"], program: [["SKRĘĆ W PRAWO", 1], ["IDŹ", 2]] } },
        { karta: "SKRĘĆ W LEWO", tekst: "Robot obraca się w lewo. Stoi na tym samym polu.",
          przyklad: { id: "lewo", tytul: "Skręt w lewo", wynik: "Dwa kroki, obrót w lewo, dwa kroki.", karty: R,
            plansza: ["* . .", ". . .", ". . ^"], program: [["IDŹ", 2], ["SKRĘĆ W LEWO", 1], ["IDŹ", 2]] } },
        { karta: "OBRÓĆ SIĘ", tekst: "Robot odwraca się do tyłu.",
          przyklad: { id: "obroc", tytul: "Do tyłu", wynik: "Robot się odwraca i idzie w dół.", karty: R,
            plansza: [". ^ .", ". . .", ". * ."], program: [["OBRÓĆ SIĘ", 1], ["IDŹ", 2]] } },
        { karta: "SKOCZ", tekst: "Robot skacze nad kałużą. Ląduje dwa pola dalej. Skacze tylko nad kałużą!",
          przyklad: { id: "skocz", tytul: "Hop nad kałużą", wynik: "Hop! Robot jest za kałużą.", karty: R,
            plansza: [". * .", ". K .", ". ^ ."], program: [["SKOCZ", 1]] } },
        { pole: "k", nazwa: "Litery", tekst: "Robot zbiera literę, gdy na niej stanie. Litery trzeba zbierać po kolei, tak jak w słowie. Na literę, która teraz nie pasuje, nie wolno wejść. Nad planszą widać, ile liter już jest.",
          przyklad: { id: "litery", tytul: "Słowo KOT", wynik: "K, O, T: robot ułożył słowo KOT!", karty: R, slowo: "KOT",
            plansza: [". . . .", ". o t .", ". k . .", ". ^ . ."], program: [["IDŹ", 2], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1]] } },
        { pole: "3", nazwa: "Monety", tekst: "Robot zbiera monetę, gdy na niej stanie. Dodaj liczby z monet. Razem ma być dokładnie tyle, ile mówi zadanie. Nad planszą widać sumę.",
          przyklad: { id: "monety1", tytul: "Razem 7", wynik: "3 + 4 = 7. Moneta 5 dałaby za dużo!", karty: R, suma: 7,
            plansza: [". 4 5 .", ". . . .", ". 3 . .", ". ^ . ."], program: [["IDŹ", 3]] } },
        { pole: "N", nazwa: "Dwa roboty", tekst: "W zestawie „Dwa roboty” jeden program prowadzi dwa roboty naraz: niebieski (kółko) i pomarańczowy (kwadrat). Każda karta działa na oba. Robot, który ma przed sobą klocek albo brzeg planszy, stoi i czeka. Roboty nie mogą się zderzyć. Na końcu każdy stoi na fladze w swoim kolorze.",
          przyklad: { id: "dwa-roboty", tytul: "Klocek czeka", wynik: "Niebieski doszedł do swojej flagi, a pomarańczowy po jednym kroku czekał przy klocku.", karty: ["IDŹ", "SKRĘĆ W PRAWO", "SKRĘĆ W LEWO", "OBRÓĆ SIĘ"],
            plansza: [". . . .", "X . # .", ". . Y .", "^ . N ."], program: [["IDŹ", 2]] } }
      ],
      pola: [
        { pole: "^", nazwa: "Robot", tekst: "Tu robot zaczyna. Trójkąt pokazuje, gdzie patrzy." },
        { pole: "*", nazwa: "Skarb", tekst: "Tu idzie robot. Zbierz wszystkie gwiazdki." },
        { pole: "L", nazwa: "Lawa", tekst: "Nie wolno wejść ani skakać. Obejdź ją." },
        { pole: "K", nazwa: "Kałuża", tekst: "Przeskocz ją kartą SKOCZ." },
        { pole: "#", nazwa: "Klocek", tekst: "Tu nie wolno wejść." },
        { pole: "X", nazwa: "Meta", tekst: "W grze z dwoma robotami: niebieski robot idzie do niebieskiej flagi, a pomarańczowy do pomarańczowej." }
      ],
      przyciski: true
    },
    {
      poziom: 2,
      wstep: "Nowe karty: pętla, pytanie i przepis. Nowe pola: klucz, drzwi, monety i niespodzianka.",
      rzeczy: [
        { karta: "POWTÓRZ", nazwa: "POWTÓRZ … KONIEC", tekst: "Karty między POWTÓRZ a KONIEC robot robi kilka razy. Liczba mówi, ile razy.",
          przyklad: { id: "powtorz", tytul: "Schodki", wynik: "Jeden schodek to 4 karty. POWTÓRZ ×4 robi cztery schodki.", karty: K2,
            plansza: [". . . . *", ". . . . .", ". . . . .", ". . . . .", "^ . . . ."],
            program: [["POWTÓRZ", 4], ["IDŹ", 1], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["SKRĘĆ W LEWO", 1], ["KONIEC", 1]] } },
        { karta: "JEŚLI", nazwa: "JEŚLI … NIE … KONIEC", tekst: "Robot pyta, co jest przed nim. TAK: robi karty zaraz po pytaniu. NIE: robi karty po karcie NIE.",
          przyklad: { id: "jesli", tytul: "Kałuża czy nie?", wynik: "Raz jest kałuża i robot skacze. Raz jej nie ma i robot idzie.", karty: K2,
            pytania: ["KAŁUŻA?", "LAWA?", "SKARB?"], warianty: ["K", "."],
            plansza: [". * .", ". ? .", ". ^ ."],
            program: [["JEŚLI", "KAŁUŻA?"], ["SKOCZ", 1], ["NIE", 1], ["IDŹ", 2], ["KONIEC", 1]] } },
        { karta: "ZRÓB A", nazwa: "Przepis A i ZRÓB A", tekst: "W górnym rzędzie ułóż przepis A. Karta ZRÓB A w programie znaczy: zrób cały przepis. ZRÓB A ×3 robi go trzy razy.",
          przyklad: { id: "przepis", tytul: "Trzy rogi", wynik: "Przepis: dwa kroki i skręt. Trzy razy przepis to trzy skarby.", karty: K2,
            plansza: ["* . *", ". . .", "^ . *"],
            przepis: [["IDŹ", 2], ["SKRĘĆ W PRAWO", 1]], program: [["ZRÓB A", 3]] } },
        { pole: "@", nazwa: "Klucz i drzwi", tekst: "Wejdź na klucz, żeby go wziąć. Z kluczem drzwi się otworzą. Jeden klucz otwiera jedne drzwi.",
          przyklad: { id: "klucz", tytul: "Klucz do drzwi", wynik: "Robot bierze klucz, otwiera drzwi i ma skarb.", karty: R,
            plansza: [". * . .", ". D . .", ". @ . .", ". ^ . ."], program: [["IDŹ", 3]] } },
        { pole: "3", nazwa: "Monety", tekst: "Wejdź na monetę, żeby ją zebrać. Dodaj liczby. Suma musi być dokładnie taka, jak w zadaniu.",
          przyklad: { id: "monety", tytul: "Razem 5", wynik: "2 + 3 = 5. Dokładnie tyle trzeba!", karty: R, suma: 5,
            plansza: [". 3 .", ". 2 .", ". ^ ."], program: [["IDŹ", 2]] } },
        { pole: "?", nazwa: "Niespodzianka", tekst: "Pole ? przy każdej próbie może być inne. Program musi zadziałać za każdym razem. Pomaga karta JEŚLI." },
        { najlepiej: true, nazwa: "Najlepsze rozwiązanie i gwiazdki", tekst: "„Karty: 5 · najlepiej 4” znaczy: twój program ma 5 kart, a najlepsze rozwiązanie ma 4. Możesz użyć więcej kart. Za 4 karty (albo mniej) są 3 gwiazdki, za 5 lub 6 kart 2 gwiazdki, a za więcej 1. Chcesz krócej? Pomoże POWTÓRZ albo przepis. Gdy podejrzysz rozwiązanie (żarówka po 2 nieudanych próbach), w tej grze jest tylko 1 gwiazdka." }
      ]
    },
    {
      poziom: 3,
      dla: "dla 8-latka",
      wstep: "Pętla w pętli i nowa pętla DOPÓKI. Działa też wszystko z poziomów 1 i 2.",
      rzeczy: [
        { karta: "POWTÓRZ", nazwa: "Pętla w pętli", tekst: "W POWTÓRZ można włożyć drugie POWTÓRZ. Mała pętla robi się cała przy każdym obrocie dużej.",
          przyklad: { id: "petla2", tytul: "Górka", wynik: "Mała pętla robi dwa schodki. Duża pętla: w górę, skręt, w dół.", karty: K3,
            plansza: [". . . . .", ". . . . .", ". . * . .", ". . . . .", "^ . . . *"],
            program: [["POWTÓRZ", 2], ["POWTÓRZ", 2], ["IDŹ", 1], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["SKRĘĆ W LEWO", 1], ["KONIEC", 1], ["SKRĘĆ W PRAWO", 1], ["KONIEC", 1]] } },
        { karta: "DOPÓKI", nazwa: "DOPÓKI … KONIEC", tekst: "Robot powtarza karty tak długo, jak odpowiedź na pytanie brzmi TAK. Gdy NIE, idzie dalej za KONIEC. Nie trzeba liczyć kroków.",
          przyklad: { id: "dopoki", tytul: "Aż do ściany", wynik: "Robot idzie, dopóki przed nim jest wolne. Skarb raz jest bliżej, raz dalej.", karty: K3,
            pytania: ["WOLNE?", "NIE ŚCIANA?", "NIE SKARB?", "KAŁUŻA?"], warianty: ["*.", ".*"],
            plansza: [". . ? . .", ". . . . .", ". . ? . .", ". . . . .", ". . ^ . ."],
            program: [["DOPÓKI", "WOLNE?"], ["IDŹ", 1], ["KONIEC", 1]] } },
        { karta: "JEŚLI", nazwa: "JEŚLI w pętli", tekst: "W pętli robot może pytać przy każdym kroku: kałuża? To SKOCZ. Nie? To IDŹ.",
          przyklad: { id: "jesli-petla", tytul: "Kałuża po drodze", wynik: "Przy kałuży robot skacze, a dalej idzie. Przed skarbem pętla się kończy.", karty: K3,
            pytania: ["NIE SKARB?", "KAŁUŻA?", "WOLNE?"],
            plansza: [". . * . .", ". . . . .", ". . . . .", ". . K . .", ". . ^ . ."],
            program: [["DOPÓKI", "NIE SKARB?"], ["JEŚLI", "KAŁUŻA?"], ["SKOCZ", 1], ["NIE", 1], ["IDŹ", 1], ["KONIEC", 1], ["KONIEC", 1], ["IDŹ", 1]] } }
      ],
      pytania: [
        { q: "WOLNE?", tekst: "Czy na polu przed robotem można stanąć? Nie ma tam lawy, kałuży, klocka, drzwi ani końca planszy." },
        { q: "ŚCIANA?", tekst: "Czy przed robotem kończy się plansza?" },
        { q: "SKARB?", tekst: "Czy przed robotem jest skarb? Tak samo LAWA? i KAŁUŻA?." },
        { q: "NIE ŚCIANA?", tekst: "Słowo NIE odwraca odpowiedź. NIE ŚCIANA? to TAK, gdy przed robotem plansza się nie kończy." }
      ]
    },
    {
      poziom: 4,
      dla: "dla 12-latka",
      wstep: "Zmienna N: robot pamięta jedną liczbę i może ją zmieniać. Licznik N widać nad planszą.",
      rzeczy: [
        { karta: "N =", nazwa: "USTAW N", tekst: "Robot zapamiętuje liczbę. USTAW N 3 znaczy: od teraz N = 3. Na starcie N = 0." },
        { karta: "N +", nazwa: "N + i N −", karty: ["N +", "N −"], tekst: "N + 1 dodaje 1 do N. N − 2 odejmuje 2 od N." },
        { liczba: "N", nazwa: "N w okienku", tekst: "Zamiast liczby w okienku karty połóż N. IDŹ ×N idzie tyle pól, ile teraz wynosi N. Działa też POWTÓRZ ×N.",
          przyklad: { id: "spirala", tytul: "Spirala", wynik: "Za każdym razem N rośnie o 1, więc robot idzie 1, 2, 3, a potem 4 pola.", karty: K4,
            plansza: [". . . . .", ". . . . *", ". . ^ . .", ". . . . .", "* . . . *"],
            program: [["N =", 1], ["POWTÓRZ", 4], ["IDŹ", "N"], ["SKRĘĆ W PRAWO", 1], ["N +", 1], ["KONIEC", 1]] } },
        { pytanie: "N > 0?", nazwa: "Pytania o N", tekst: "N > 0? pyta, czy N jest większe od zera. N = 0? pyta, czy N jest zerem. Tak liczy się w dół.",
          przyklad: { id: "odliczanie", tytul: "Odliczanie", wynik: "N = 3, 2, 1, 0. Przy zerze pętla się kończy: robot zrobił 3 kroki.", karty: K4,
            pytania: ["N > 0?", "N = 0?", "WOLNE?"],
            plansza: [". * . .", ". . . .", ". . . .", ". ^ . ."],
            program: [["N =", 3], ["DOPÓKI", "N > 0?"], ["IDŹ", 1], ["N −", 1], ["KONIEC", 1]] } }
      ]
    },
    {
      poziom: 5,
      dla: "dla początkującego programisty",
      wstep: "Pytania złożone ze słów NIE, I, LUB oraz czujniki z boku robota. Labirynty z polami ? za każdym razem są inne, więc wygrywa ogólny algorytm.",
      rzeczy: [
        { pytanie: "NIE SKARB?", nazwa: "NIE", tekst: "NIE odwraca odpowiedź: TAK zmienia się w NIE, a NIE w TAK. DOPÓKI NIE SKARB? znaczy: idź, aż zobaczysz skarb.",
          przyklad: { id: "nie", tytul: "Gdzie jest skarb?", wynik: "Skarb stoi za każdym razem gdzie indziej, a program jest jeden.", karty: K3,
            pytania: ["NIE SKARB?", "SKARB?", "WOLNE?"], warianty: ["*..", ".*.", "..*"],
            plansza: [". . ? . .", ". . ? . .", ". . ? . .", ". . . . .", ". . ^ . ."],
            program: [["DOPÓKI", "NIE SKARB?"], ["IDŹ", 1], ["KONIEC", 1], ["IDŹ", 1]] } },
        { pytanie: "WOLNE W LEWO?", nazwa: "Czujniki z boku", tekst: "WOLNE W LEWO? i WOLNE W PRAWO? pytają o pole obok robota, a nie przed nim. Robot się przy tym nie obraca." },
        { pytanie: "NIE WOLNE? I WOLNE W LEWO?", nazwa: "I", tekst: "X I Y to TAK tylko wtedy, gdy oba są TAK. Tu: przed robotem zamknięte I w lewo wolne, więc trzeba skręcić w lewo.",
          przyklad: { id: "i", tytul: "Zakręt", wynik: "Robot idzie prosto. Gdy przed nim koniec, a w lewo wolne, skręca.", karty: K3,
            pytania: ["NIE SKARB?", "NIE WOLNE? I WOLNE W LEWO?", "WOLNE?", "WOLNE W LEWO?"],
            plansza: ["* . . .", "L L L .", "L L L .", "L L L ^"],
            program: [["DOPÓKI", "NIE SKARB?"], ["JEŚLI", "NIE WOLNE? I WOLNE W LEWO?"], ["SKRĘĆ W LEWO", 1], ["NIE", 1], ["IDŹ", 1], ["KONIEC", 1], ["KONIEC", 1], ["IDŹ", 1]] } },
        { pytanie: "LAWA? LUB KLOCEK?", nazwa: "LUB", tekst: "X LUB Y to TAK, gdy choć jedno jest TAK. Jedno pytanie łapie i lawę, i klocek.",
          przyklad: { id: "lub", tytul: "Lawa, klocek albo nic", wynik: "Lawa albo klocek: robot obchodzi. Pusto: idzie prosto.", karty: K3,
            pytania: ["LAWA? LUB KLOCEK?", "LAWA?", "KLOCEK?", "WOLNE?"], warianty: ["L", "#", "."],
            plansza: [". * .", "? . .", "^ . ."],
            program: [["JEŚLI", "LAWA? LUB KLOCEK?"], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["SKRĘĆ W LEWO", 1], ["IDŹ", 2], ["NIE", 1], ["IDŹ", 2], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["KONIEC", 1]] } }
      ]
    },
    {
      poziom: 6,
      dla: "dla średniego programisty",
      wstep: "Przepis z parametrem: liczba na karcie ZRÓB A trafia do przepisu jako N.",
      rzeczy: [
        { karta: "ZRÓB A", nazwa: "ZRÓB A z parametrem", tekst: "ZRÓB A N=4 robi przepis A jeden raz, a w środku przepisu N = 4. Po przepisie N wraca do tego, co było przed nim. ZRÓB A ×N przekazuje bieżące N.",
          przyklad: { id: "parametr", tytul: "Długie i krótkie", wynik: "Ten sam przepis raz idzie 4 pola, raz 2 pola.", karty: K6, parametr: true,
            plansza: ["* . . . *", ". . . . .", ". . . . *", ". . . . .", "^ . . . ."],
            przepis: [["IDŹ", "N"], ["SKRĘĆ W PRAWO", 1]], program: [["ZRÓB A", 4], ["ZRÓB A", 4], ["ZRÓB A", 2]] } },
        { pytanie: "N > 0?", nazwa: "Pętla z licznikiem", tekst: "USTAW N, potem DOPÓKI N > 0? i w środku N − 1. Pętla zrobi się tyle razy, ile było N. To samo daje POWTÓRZ ×N." }
      ]
    },
    {
      poziom: 7,
      dla: "trudny",
      wstep: "Rekurencja: przepis woła sam siebie. Do tego META i ogólne algorytmy w jak najmniejszej liczbie kart.",
      rzeczy: [
        { karta: "ZRÓB A", nazwa: "Rekurencja", tekst: "Na tym poziomie kartę ZRÓB A można położyć w samym przepisie A. Wtedy przepis zaczyna się od nowa, a potem wraca i kończy to, co zostało. Potrzebne jest pytanie, które zatrzyma wołanie.",
          przyklad: { id: "rekurencja", tytul: "Tam i z powrotem", wynik: "Każde IDŹ za ZRÓB A czeka na powrót. Robot idzie do ściany, odwraca się i wraca na START.", karty: K7,
            rekurencja: true, wymagaj: "rekurencja", powrot: true, pytania: ["WOLNE?", "NIE WOLNE?", "SKARB?"],
            plansza: [". . . . .", ". . . . .", "> . . . *", ". . . . .", ". . . . ."],
            przepis: [["JEŚLI", "WOLNE?"], ["IDŹ", 1], ["ZRÓB A", 1], ["IDŹ", 1], ["NIE", 1], ["OBRÓĆ SIĘ", 1], ["KONIEC", 1]], program: [["ZRÓB A", 1]] } },
        { karta: "META", tekst: "META w przepisie kończy przepis od razu i wraca tam, skąd go zawołano. META w programie kończy cały program.",
          przyklad: { id: "meta", tytul: "Stop przy skarbie", wynik: "Przepis woła sam siebie krok po kroku. Przy skarbie: IDŹ i META, koniec.", karty: K7,
            rekurencja: true, pytania: ["SKARB?", "NIE SKARB?", "WOLNE?"], warianty: ["*..", ".*.", "..*"],
            plansza: [". . ? . .", ". . ? . .", ". . ? . .", ". . . . .", ". . ^ . ."],
            przepis: [["JEŚLI", "SKARB?"], ["IDŹ", 1], ["META", 1], ["NIE", 1], ["KONIEC", 1], ["IDŹ", 1], ["ZRÓB A", 1]], program: [["ZRÓB A", 1]] } }
      ]
    },
    {
      poziom: 8,
      dla: "dla eksperta",
      wstep: "Dwie zmienne N i M oraz naprawdę złożone pytania: porównania liczb, NIE, I, LUB i nawiasy. Każda gra ma pola ?, więc program musi być ogólny.",
      rzeczy: [
        { karta: "M =", nazwa: "Druga zmienna M", karty: ["M =", "M +", "M −"], tekst: "USTAW M, M + i M − działają tak samo jak karty N, ale na drugiej liczbie. Robot pamięta obie naraz. Na starcie N = 0 i M = 0. M w okienku (IDŹ ×M) znaczy: tyle, ile teraz jest w M.",
          przyklad: { id: "dwie", tytul: "Dwa boki", wynik: "N mówi, ile w górę, a M, ile w prawo.", karty: K8,
            plansza: [". . *", ". . .", "^ . ."],
            program: [["N =", 2], ["M =", 2], ["IDŹ", "N"], ["SKRĘĆ W PRAWO", 1], ["IDŹ", "M"]] } },
        { pytanie: "N < M?", nazwa: "Porównania", tekst: "N = M? pyta, czy obie liczby są równe. N > M? pyta, czy N jest większe, a N < M?, czy mniejsze. M > 0? i M = 0? działają jak pytania o N.",
          przyklad: { id: "porownaj", tytul: "Która większa?", wynik: "N = 1 jest mniejsze od M = 2, więc robot skręca w prawo.", karty: K8,
            pytania: ["N < M?", "N > M?", "N = M?", "WOLNE?"],
            plansza: [". . .", ". ^ *", ". . ."],
            program: [["N =", 1], ["M =", 2], ["JEŚLI", "N < M?"], ["SKRĘĆ W PRAWO", 1], ["NIE", 1], ["SKRĘĆ W LEWO", 1], ["KONIEC", 1], ["IDŹ", 1]] } },
        { pytanie: "(M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)", nazwa: "Nawiasy", tekst: "Najpierw liczy się to, co w nawiasie. Bez nawiasów NIE łączy najmocniej, potem I, a LUB najsłabiej. M jest tu flagą: 0 to „idę w prawo”, 1 to „idę w lewo”. Pytanie znaczy: czy można wejść rząd wyżej?",
          przyklad: { id: "nawiasy", tytul: "Wąż", wynik: "Rząd w prawo, w górę, rząd w lewo. Nad drugim rzędem jest lawa, więc koniec.", karty: K8,
            pytania: ["(M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)", "M = 0?", "WOLNE?"],
            plansza: ["L L L", ". * .", "> . *"],
            program: [["DOPÓKI", "WOLNE?"], ["IDŹ", 1], ["KONIEC", 1],
              ["DOPÓKI", "(M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)"],
              ["JEŚLI", "M = 0?"], ["SKRĘĆ W LEWO", 1], ["IDŹ", 1], ["SKRĘĆ W LEWO", 1], ["M +", 1], ["NIE", 1], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["SKRĘĆ W PRAWO", 1], ["M −", 1], ["KONIEC", 1],
              ["DOPÓKI", "WOLNE?"], ["IDŹ", 1], ["KONIEC", 1], ["KONIEC", 1]] } },
        { pytanie: "NIE (WOLNE? LUB KAŁUŻA?)", nazwa: "NIE przed nawiasem", tekst: "NIE (X LUB Y) to to samo, co NIE X I NIE Y: ani jedno, ani drugie. Tu: przed robotem nie jest wolne i nie ma kałuży, więc trzeba obejść." }
      ]
    },
    {
      poziom: 9,
      dla: "JEŚLI i W PRZECIWNYM RAZIE",
      wstep: "Nowa karta W PRZECIWNYM RAZIE zamiast NIE. Robot zawsze robi jedną z dwóch gałęzi. Pola ? są za każdym razem inne, więc program musi pytać.",
      rzeczy: [
        { karta: "W PRZECIWNYM RAZIE", tekst: "Leży między JEŚLI a KONIEC. Karty przed nią robot robi, gdy odpowiedź to TAK, a karty po niej, gdy odpowiedź to NIE. Gdy przy NIE nie ma nic do zrobienia, tej karty nie trzeba. Karta JEŚLI przychodzi z samym KONIEC, a W PRZECIWNYM RAZIE dokładasz w środek.",
          przyklad: { id: "inaczej", tytul: "Most albo objazd", wynik: "Raz robot idzie prosto, a raz objazdem. Zawsze dochodzi do skarbu.", karty: K9, pytania: P9,
            plansza: [". * .", ". ? .", ". ^ ."], warianty: [".", "L"],
            program: [["JEŚLI", "WOLNE?"], ["IDŹ", 2], ["W PRZECIWNYM RAZIE", 1], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["SKRĘĆ W LEWO", 1], ["IDŹ", 2], ["SKRĘĆ W LEWO", 1], ["IDŹ", 1], ["KONIEC", 1]] } },
        { karta: "JEŚLI", nazwa: "Pytanie w pytaniu", tekst: "W gałęzi W PRZECIWNYM RAZIE może leżeć następne JEŚLI. Każde JEŚLI ma swoją kartę KONIEC. Tu: kałuża? SKOCZ. W przeciwnym razie: wolne? IDŹ, a jak nie, skręć w prawo.",
          przyklad: { id: "wpytaniu", tytul: "Kałuża za rogiem", wynik: "Skok nad kałużą, skręt w prawo i skarb.", karty: K9, pytania: P9,
            plansza: [". . *", "K L .", "^ L L"],
            program: [["DOPÓKI", "NIE SKARB?"], ["JEŚLI", "KAŁUŻA?"], ["SKOCZ", 1], ["W PRZECIWNYM RAZIE", 1], ["JEŚLI", "WOLNE?"], ["IDŹ", 1], ["W PRZECIWNYM RAZIE", 1], ["SKRĘĆ W PRAWO", 1], ["KONIEC", 1], ["KONIEC", 1], ["KONIEC", 1], ["IDŹ", 1]] } }
      ]
    },
    {
      poziom: 10,
      dla: "A JEŚLI",
      wstep: "Kilka pytań w jednym JEŚLI. Robot pyta po kolei i robi tylko pierwszą gałąź z odpowiedzią TAK. Cały łańcuch zamyka jedna karta KONIEC.",
      rzeczy: [
        { karta: "A JEŚLI", tekst: "Kładziemy ją w JEŚLI … KONIEC, przed W PRZECIWNYM RAZIE, i wybieramy pytanie. Robot pyta o nie tylko wtedy, gdy wszystkie wcześniejsze odpowiedzi to NIE. Gdy wszędzie jest NIE, robi karty po W PRZECIWNYM RAZIE.",
          przyklad: { id: "ajesli", tytul: "Kałuża, lawa albo nic", wynik: "Trzy próby: skok, objazd lawy i zwykłe kroki. Za każdym razem skarb.", karty: K10, pytania: P9,
            plansza: [". * .", ". ? .", ". ^ ."], warianty: ["K", "L", "."],
            program: [["JEŚLI", "KAŁUŻA?"], ["SKOCZ", 1], ["A JEŚLI", "LAWA?"], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["SKRĘĆ W LEWO", 1], ["IDŹ", 2], ["SKRĘĆ W LEWO", 1], ["IDŹ", 1],
              ["W PRZECIWNYM RAZIE", 1], ["IDŹ", 2], ["KONIEC", 1]] } },
        { karta: "KONIEC", nazwa: "Kolejność pytań", tekst: "Kolejność ma znaczenie. Kałuża nie jest wolna, więc pytanie o kałużę jest pierwsze. Gdy dwie odpowiedzi byłyby TAK, robot zrobi tylko pierwszą gałąź. Jedno KONIEC zamiast trzech: tak program jest krótszy niż JEŚLI w środku W PRZECIWNYM RAZIE.",
          przyklad: { id: "kolejnosc", tytul: "Trzy drogi", wynik: "Robot przy każdym polu pyta po kolei i sam znajduje krętą drogę do skarbu.", karty: K10, pytania: P9,
            plansza: ["L . *", ". . L", "^ L L"],
            program: [["DOPÓKI", "NIE SKARB?"], ["JEŚLI", "WOLNE?"], ["IDŹ", 1], ["A JEŚLI", "WOLNE W LEWO?"], ["SKRĘĆ W LEWO", 1], ["W PRZECIWNYM RAZIE", 1], ["SKRĘĆ W PRAWO", 1], ["KONIEC", 1], ["KONIEC", 1], ["IDŹ", 1]] } }
      ]
    },
    {
      poziom: 0, nazwa: "Free Style",
      wstep: "Free Style to pusta plansza do rysowania: bez ścian, lawy i skarbów, bez zadania i bez punktów. Robot startuje na środku i zostawia za sobą pomarańczową kreskę. Ułóż dowolny program i zobacz, co narysuje. Nad planszą widać, ile kresek już jest. Wybierz Free Style na stronie startowej.",
      rzeczy: [
        { pole: "^", nazwa: "Plansze i karty", tekst: "Im większa plansza, tym więcej kart. 5 × 5: IDŹ, SKRĘĆ i OBRÓĆ SIĘ. 7 × 7: dochodzi pętla POWTÓRZ. 9 × 9: JEŚLI i przepis A. 11 × 11: pętla DOPÓKI i zmienna N. 13 × 13: druga zmienna M, META, pytania złożone i przepis, który woła sam siebie. Plansze 11 × 11 i 13 × 13 są tylko na komputerze. Brzeg planszy to jedyna przeszkoda: tam robot się zatrzymuje." },
        { karta: "POWTÓRZ", nazwa: "Kwadrat", tekst: "Bok i skręt, cztery razy: tak rysuje się kwadrat. Spróbuj zmienić liczbę kroków albo kierunek skrętu.",
          przyklad: { id: "free-kwadrat", tytul: "Kwadrat", wynik: "Cztery boki po dwa kroki: kwadrat!", karty: K2, freestyle: true,
            plansza: [". . . . .", ". . . . .", ". . ^ . .", ". . . . .", ". . . . ."],
            program: [["POWTÓRZ", 4], ["IDŹ", 2], ["SKRĘĆ W PRAWO", 1], ["KONIEC", 1]] } },
        { karta: "DOPÓKI", nazwa: "Do brzegu", tekst: "DOPÓKI WOLNE? IDŹ prowadzi robota aż do brzegu planszy, na każdej planszy tak samo.",
          przyklad: { id: "free-ramka", tytul: "Ramka", wynik: "Do brzegu i w prawo, cztery razy: robot obszedł całą planszę.", karty: K3, freestyle: true, pytania: ["WOLNE?"],
            plansza: [". . . . .", ". . . . .", ". . ^ . .", ". . . . .", ". . . . ."],
            program: [["POWTÓRZ", 4], ["DOPÓKI", "WOLNE?"], ["IDŹ", 1], ["KONIEC", 1], ["SKRĘĆ W PRAWO", 1], ["KONIEC", 1]] } },
        { karta: "N +", nazwa: "Spirala", tekst: "IDŹ ×N, skręt i N + 1: każdy bok jest o jeden krok dłuższy. Tak powstaje spirala.",
          przyklad: { id: "free-spirala", tytul: "Spirala", wynik: "Boki 1, 2, 3, 4, 5: spirala!", karty: K4, freestyle: true,
            plansza: [". . . . . . .", ". . . . . . .", ". . . . . . .", ". . . ^ . . .", ". . . . . . .", ". . . . . . .", ". . . . . . ."],
            program: [["N =", 1], ["POWTÓRZ", 5], ["IDŹ", "N"], ["SKRĘĆ W PRAWO", 1], ["N +", 1], ["KONIEC", 1]] } }
      ]
    },
    {
      poziom: -1, nazwa: "Moje plansze",
      wstep: "W ramce „Moje plansze” na stronie startowej zbudujesz własną planszę i rzucisz nią wyzwanie komuś innemu. Naciśnij „+ Nowa plansza”, wybierz, co postawić, i dotykaj pól. Plansza zapisuje się sama w tej przeglądarce.",
      rzeczy: [
        { pole: "^", nazwa: "Budowanie", tekst: "Na górze wybierz, co postawić: robota, skarb, klocek, lawę, kałużę, monetę, literę, klucz albo drzwi. Potem dotknij pola. Klocki, lawę i kałuże można malować, przeciągając palcem. Dotknij robota jeszcze raz, a obróci się w prawo. Dotknij monety jeszcze raz, a jej liczba urośnie. Gumka zdejmuje to, co stoi na polu." },
        { pole: "*", nazwa: "Cel robota", tekst: "Robot musi mieć cel: skarby, monety albo litery. Wpisz słowo (np. KOT), a potem kładź jego litery: robot zbierze je po kolei. Gdy na planszy są monety, wpisz, ile mają dać razem. „Wróć na START” znaczy, że na koniec robot musi wrócić tam, skąd wyszedł. „Karta POWTÓRZ” daje graczowi pętlę." },
        { najlepiej: true, nazwa: "Czy da się przejść?", tekst: "Gra sama sprawdza każde możliwe przejście i pisze pod planszą, czy robot da radę, a jeśli tak, ile kart ma najlepsze rozwiązanie. Od tej liczby zależą gwiazdki gracza: tyle samo kart albo mniej to 3 gwiazdki. Przycisk „Pokaż drogę” rysuje najlepszą drogę na planszy. Grać można tylko na planszy, którą da się przejść." },
        { pole: "@", nazwa: "Wyzwanie", tekst: "„Zagraj” otwiera planszę w zwykłej grze. „Wyślij wyzwanie” daje link: cała plansza jest w nim zapisana, więc druga osoba otworzy ją u siebie (albo wklei link w polu „Wklej link do planszy” na stronie startowej). „Drukuj” robi kartę do zabawy na podłodze z miejscem na program i rozwiązaniem na dole." }
      ]
    }
  ];
})();
