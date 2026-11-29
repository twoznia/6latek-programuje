# Gra online, poziom 8 (dla eksperta)

Źródło gier poziomu 8 w grze online i w druku (`plansze-starsi-poziom-8-*`). Format jak w `gra/poziom-3.md`. Plik robi `narzedzia/generatory/poziom8.py`.

Nowe na tym poziomie: **druga zmienna M** i **naprawdę złożone pytania**. Karty USTAW M, `M + 1` i `M − 1` działają jak karty N, a M w okienku znaczy „tyle, ile teraz jest w M”. Pytania porównują liczby: `M > 0?`, `M = 0?`, `N = M?`, `N > M?`, `N < M?`, i łączą się słowami NIE, I, LUB oraz nawiasami: `(M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)`. NIE łączy najmocniej, potem I, a LUB najsłabiej. Każda gra ma pola ?, więc program musi być ogólny.

## Plansza 5 × 5

### Zestaw A: Dwie zmienne
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 1. Pół wieży w bok
Idź w górę do klocka i licz kroki w N. Potem skręć w prawo i idź, dopóki N > M: przy każdym kroku N − 1 i M + 1. Gdzie się spotkają? Masz tylko 10 kart.
```plansza
# . . . .
? . ? . .
? ? . . .
. ? . . .
^ . . . .
```
```ustawienia
limit: 10
warianty: ..#.* .*..# #..*#
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 1, M + 1
KONIEC
```

#### 2. Prostokąt z pomiaru
Zmierz bok w górę (N) i bok w prawo (M). Potem wróć na START, robiąc IDŹ ×N i IDŹ ×M. Skarby leżą w rogach. Masz tylko 13 kart.
```plansza
# . . . .
? . ? # .
? . ? # .
? . ? # .
^ . * . .
```
```ustawienia
limit: 13
warianty: **.... #.**.. ..#.**
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 3. Druga ulica w lewo
M = 2 to adres. Idź główną ulicą i licz w N uliczki po lewej. Gdy N = M, skręć w lewo i idź do końca uliczki. Masz tylko 12 kart.
```plansza
L L L L L
L L L L ?
L L L L ?
L L . L .
> . . . .
```
```ustawienia
limit: 12
warianty: L* *.
```
```rozwiazanie
M = 2
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 4. Różnica
Zmierz wieżę w górę (N) i rząd w prawo (M), za każdym razem wracając na START. Potem rząd wyżej idź w prawo, dopóki N < M. Ile pól przejdzie robot? Masz tylko 20 kart.
```plansza
. . . . .
# . . . .
? . . . .
. * . . .
^ . . ? #
```
```ustawienia
limit: 20
warianty: ## ..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO
DOPÓKI N < M?
  IDŹ, M − 1
KONIEC
```

### Zestaw B: Złożone pytania
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, N > 0? I M > 0?, KAŁUŻA? I M > 0?, (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)

#### 5. Głosowanie
Idź środkową ulicą. Wolne w lewo: N + 1. Wolne w prawo: M + 1. Na końcu: jeśli N > M, skręć w lewo, a jeśli nie, w prawo. Zrób krok. Masz tylko 17 kart.
```plansza
L L L L L
L ? ? ? ?
> . . . .
L ? ? . ?
L L L L L
```
```ustawienia
limit: 17
warianty: .L.*.LL L.L.L.*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
IDŹ
```

#### 6. Kto pierwszy do zera
N = 2 to uliczki po lewej, M = 2 po prawej. Idź, dopóki N > 0 I M > 0. Kto pierwszy dojdzie do zera? W tę stronę skręć i idź do końca. Masz tylko 21 kart.
```plansza
L L L L L
L ? ? L ?
> . . . .
L ? L ? L
L L L ? L
```
```ustawienia
limit: 21
warianty: L....* .L*LLL
```
```rozwiazanie
N = 2, M = 2
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 7. Zapas skoków
Robot ma siłę tylko na 1 skok (M). Kałuża I M > 0: SKOCZ i M − 1. Gdy siły brak, każdą przeszkodę obchodzi górą. Masz tylko 20 kart.
```plansza
. L . . .
. . . . .
. . . . .
> ? . . *
. . . . L
```
```ustawienia
limit: 20
warianty: . K
```
```rozwiazanie
M = 1
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA? I M > 0?
    SKOCZ, M − 1
  NIE
    JEŚLI WOLNE?
      IDŹ
    NIE
      SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 8. Wąż z flagą
M to flaga: 0 znaczy „idę w prawo”, 1 znaczy „idę w lewo”. Pokój ma za każdym razem inną wysokość. Zbierz wszystkie skarby, rząd po rzędzie. Masz tylko 19 kart.
```plansza
L L L L L
? . ? . ?
? . . . .
. . . . .
> ? ? ? .
```
```ustawienia
limit: 19
warianty: LLL.*.* **.*.*.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)
  JEŚLI M = 0?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M + 1
  NIE
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```

### Zestaw C: Nowe plansze
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 9. Jedna trzecia
Jak w grze „Pół wieży w bok”, ale przy każdym kroku N − 2 i M + 1. Robot zatrzyma się w jednej trzeciej drogi. Masz tylko 10 kart.
```plansza
# . . . .
? ? . . .
. ? . . .
. . . . .
^ . . . .
```
```ustawienia
limit: 10
warianty: #.* .*.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 2, M + 1
KONIEC
```

#### 10. Prostokąt nad lawą
Ten sam pomiar co w grze „Prostokąt z pomiaru”, ale zamiast klocków jest lawa. Wróć na START. Masz tylko 13 kart.
```plansza
L . . . .
? . . ? L
? . . ? ?
. . . . .
^ . . ? ?
```
```ustawienia
limit: 13
warianty: L.**L*. LL*.*.* **...*.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 11. Druga ulica w prawo
Główna ulica idzie górą, a uliczki w dół. M = 2. Licz uliczki po prawej w N, a gdy N = M, skręć w prawo. Masz tylko 12 kart.
```plansza
> . . . .
L . L L .
L L L L ?
L L L L ?
L L L L ?
```
```ustawienia
limit: 12
warianty: *LL ..*
```
```rozwiazanie
M = 2
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W PRAWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 12. Różnica w górę
Teraz wieża jest wyższa niż rząd. Po pomiarach zrób krok w prawo i idź w górę, dopóki N > M. Masz tylko 20 kart.
```plansza
# . . . .
. . . . .
. ? . . .
. ? . . .
^ . ? # .
```
```ustawienia
limit: 20
warianty: .*. *.#
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
DOPÓKI N > M?
  IDŹ, N − 1
KONIEC
```

### Zestaw D: Mistrz warunków
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, WOLNE W LEWO? I NIE WOLNE W PRAWO?, WOLNE W PRAWO? I NIE WOLNE W LEWO?, N > 0? I M > 0?, NIE (WOLNE? LUB KAŁUŻA? I M > 0?), (M = 0? I WOLNE W PRAWO?) LUB (M > 0? I WOLNE W LEWO?)

#### 13. Remis
Liczą się tylko uliczki bez pary: wolne w lewo I NIE wolne w prawo to N + 1, i na odwrót M + 1. Na końcu w lewo, w prawo albo, przy remisie, krok w tył. Masz tylko 23 kart.
```plansza
L L L L L
L ? ? ? ?
> . . ? .
L L ? ? ?
L L L L L
```
```ustawienia
limit: 23
warianty: .L.*.LLL .LLL...* L.L.*L..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO? I NIE WOLNE W PRAWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO? I NIE WOLNE W LEWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO, IDŹ
NIE
  JEŚLI N < M?
    SKRĘĆ W PRAWO, IDŹ
  NIE
    OBRÓĆ SIĘ, IDŹ
  KONIEC
KONIEC
```

#### 14. Nierówne liczniki
N = 1, M = 2. Kto pierwszy do zera? Gdy N = 0, skręć w lewo, a jeśli nie, w prawo. Masz tylko 21 kart.
```plansza
L L L L L
L L ? L L
> . . . .
L ? ? L ?
L . L L L
```
```ustawienia
limit: 21
warianty: L.L* *L..
```
```rozwiazanie
N = 1, M = 2
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 15. NIE (wolne LUB kałuża i siła)
Jedno pytanie mówi, kiedy obejść: NIE (WOLNE? LUB KAŁUŻA? I M > 0?). W każdym innym razie kałuża to SKOCZ, a wolne pole to IDŹ. Masz tylko 20 kart.
```plansza
. . . . .
. . L . L
. . . . .
> ? . . *
L . . . .
```
```ustawienia
limit: 20
warianty: . L
```
```rozwiazanie
M = 1
DOPÓKI NIE SKARB?
  JEŚLI NIE (WOLNE? LUB KAŁUŻA? I M > 0?)
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  NIE
    JEŚLI KAŁUŻA?
      SKOCZ, M − 1
    NIE
      IDŹ
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 16. Wąż w kolumnach
Pokój ma za każdym razem inną szerokość. Robot idzie w górę, potem w dół, kolumna po kolumnie. Flaga M mówi, w którą stronę skręcić. Masz tylko 19 kart.
```plansza
. ? ? ? .
. . ? . .
. . . . ?
. . . . .
^ ? ? . .
```
```ustawienia
limit: 19
warianty: .*.**.* *.L.L*.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W PRAWO?) LUB (M > 0? I WOLNE W LEWO?)
  JEŚLI M = 0?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M + 1
  NIE
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```

## Plansza 7 × 7

### Zestaw A: Dwie zmienne
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 1. Pół wieży w bok
Idź w górę do klocka i licz kroki w N. Potem skręć w prawo i idź, dopóki N > M: przy każdym kroku N − 1 i M + 1. Gdzie się spotkają? Masz tylko 10 kart.
```plansza
# . . . . . .
. . . ? . . .
? . . . . . .
? . ? . . . .
. ? . . . . .
. . . . . . .
^ . . . . . .
```
```ustawienia
limit: 10
warianty: .#.*. ..#.* *...#
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 1, M + 1
KONIEC
```

#### 2. Prostokąt z pomiaru
Zmierz bok w górę (N) i bok w prawo (M). Potem wróć na START, robiąc IDŹ ×N i IDŹ ×M. Skarby leżą w rogach. Masz tylko 13 kart.
```plansza
# . . . . . .
? ? # . . . .
. . . . . . .
? . . . . . .
? . . . ? # .
? ? # . . . .
^ ? . . ? . .
```
```ustawienia
limit: 13
warianty: ..#**...* **.....*. ...#.***.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 3. Druga ulica w lewo
M = 2 to adres. Idź główną ulicą i licz w N uliczki po lewej. Gdy N = M, skręć w lewo i idź do końca uliczki. Masz tylko 12 kart.
```plansza
L L L L L L L
L L L L ? L L
L L L L . L L
L L L L . L L
L . L L . ? L
L ? L ? ? . L
> . . . . . .
```
```ustawienia
limit: 12
warianty: L..*L L*L.L *L.L.
```
```rozwiazanie
M = 2
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 4. Różnica
Zmierz wieżę w górę (N) i rząd w prawo (M), za każdym razem wracając na START. Potem rząd wyżej idź w prawo, dopóki N < M. Ile pól przejdzie robot? Masz tylko 20 kart.
```plansza
. . . . . . .
. . . . . . .
# . . . . . .
? . . . . . .
? . . . . . .
. * . . . . .
^ . . ? ? # .
```
```ustawienia
limit: 20
warianty: .##. .... #..#
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO
DOPÓKI N < M?
  IDŹ, M − 1
KONIEC
```

### Zestaw B: Złożone pytania
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, N > 0? I M > 0?, KAŁUŻA? I M > 0?, (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)

#### 5. Głosowanie
Idź środkową ulicą. Wolne w lewo: N + 1. Wolne w prawo: M + 1. Na końcu: jeśli N > M, skręć w lewo, a jeśli nie, w prawo. Zrób krok. Masz tylko 17 kart.
```plansza
L L L L L L L
L L L L L L L
L ? . ? ? ? ?
> . . . . . .
L ? L . ? ? ?
L L L L L L L
L L L L L L L
```
```ustawienia
limit: 17
warianty: LLLLL...* .L..*.L.L L..L*L.L.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
IDŹ
```

#### 6. Kto pierwszy do zera
N = 2 to uliczki po lewej, M = 2 po prawej. Idź, dopóki N > 0 I M > 0. Kto pierwszy dojdzie do zera? W tę stronę skręć i idź do końca. Masz tylko 21 kart.
```plansza
L L L L L L L
L L L L L L L
L ? ? ? ? L L
> . . . . . .
L ? L ? L L .
L . L L L L L
L . L L L L L
```
```ustawienia
limit: 21
warianty: .L*L.. .LLL.* L.L*L.
```
```rozwiazanie
N = 2, M = 2
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 7. Zapas skoków
Robot ma siłę tylko na 2 skoki (M). Kałuża I M > 0: SKOCZ i M − 1. Gdy siły brak, każdą przeszkodę obchodzi górą. Masz tylko 20 kart.
```plansza
. . . . . . .
. . . L . . .
L . . . . . .
. L . . . . .
. . . . . . .
> ? ? . ? . *
L . . . . . L
```
```ustawienia
limit: 20
warianty: .#. K.K L.#
```
```rozwiazanie
M = 2
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA? I M > 0?
    SKOCZ, M − 1
  NIE
    JEŚLI WOLNE?
      IDŹ
    NIE
      SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 8. Wąż z flagą
M to flaga: 0 znaczy „idę w prawo”, 1 znaczy „idę w lewo”. Pokój ma za każdym razem inną wysokość. Zbierz wszystkie skarby, rząd po rzędzie. Masz tylko 19 kart.
```plansza
L L L L L L L
. . . . ? . ?
. . . . . . .
. . ? . . . ?
? . . . . . .
. . . . ? ? .
> ? . . . ? .
```
```ustawienia
limit: 19
warianty: LL*....*. *..*..... LLLLL**.*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)
  JEŚLI M = 0?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M + 1
  NIE
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```

### Zestaw C: Nowe plansze
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 9. Jedna trzecia
Jak w grze „Pół wieży w bok”, ale przy każdym kroku N − 2 i M + 1. Robot zatrzyma się w jednej trzeciej drogi. Masz tylko 10 kart.
```plansza
# . . . . . .
. . ? . . . .
? . . . L . .
? ? . . . . .
. ? . . . . .
. . . . . . .
^ . . . . . .
```
```ustawienia
limit: 10
warianty: *.... .#.*. ..#.*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 2, M + 1
KONIEC
```

#### 10. Prostokąt nad lawą
Ten sam pomiar co w grze „Prostokąt z pomiaru”, ale zamiast klocków jest lawa. Wróć na START. Masz tylko 13 kart.
```plansza
L . . . . . .
? ? L . . . .
? . . . . . .
? . ? L . . .
? . . . . . .
? . . . . ? L
^ ? ? . . ? L
```
```ustawienia
limit: 13
warianty: ..L**....*L ...L.L**..* **......*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 11. Trzecia ulica w prawo
Główna ulica idzie górą, a uliczki w dół. M = 3. Licz uliczki po prawej w N, a gdy N = M, skręć w prawo. Masz tylko 12 kart.
```plansza
> . . . . . .
L ? ? ? ? ? .
L . L L . . .
L . L L . . ?
L . L L L ? ?
L . L L L L ?
L L L L L L L
```
```ustawienia
limit: 12
warianty: L.L.L*LLL .LL.L.L.* .L.L.L*LL
```
```rozwiazanie
M = 3
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W PRAWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 12. Różnica w górę
Teraz wieża jest wyższa niż rząd. Po pomiarach zrób krok w prawo i idź w górę, dopóki N > M. Masz tylko 20 kart.
```plansza
# . . . . . .
? . . . . . .
. ? . . . . .
. . . . . . .
. ? . . . . .
. ? . . . . .
^ . ? ? # . .
```
```ustawienia
limit: 20
warianty: #.*..# .*..#. ##.*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
DOPÓKI N > M?
  IDŹ, N − 1
KONIEC
```

### Zestaw D: Mistrz warunków
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, WOLNE W LEWO? I NIE WOLNE W PRAWO?, WOLNE W PRAWO? I NIE WOLNE W LEWO?, N > 0? I M > 0?, NIE (WOLNE? LUB KAŁUŻA? I M > 0?), (M = 0? I WOLNE W PRAWO?) LUB (M > 0? I WOLNE W LEWO?)

#### 13. Remis
Liczą się tylko uliczki bez pary: wolne w lewo I NIE wolne w prawo to N + 1, i na odwrót M + 1. Na końcu w lewo, w prawo albo, przy remisie, krok w tył. Masz tylko 23 kart.
```plansza
L L L L L L L
L L L L L L L
L ? L ? ? L ?
> . . . . ? .
L L ? ? L ? ?
L L L L L L L
L L L L L L L
```
```ustawienia
limit: 23
warianty: L..*.LLL. LLLL..L.* .L.L*L..L
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO? I NIE WOLNE W PRAWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO? I NIE WOLNE W LEWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO, IDŹ
NIE
  JEŚLI N < M?
    SKRĘĆ W PRAWO, IDŹ
  NIE
    OBRÓĆ SIĘ, IDŹ
  KONIEC
KONIEC
```

#### 14. Nierówne liczniki
N = 1, M = 2. Kto pierwszy do zera? Gdy N = 0, skręć w lewo, a jeśli nie, w prawo. Masz tylko 21 kart.
```plansza
L L L L L L L
L L L ? L L L
L ? L ? L L L
> . . . . . .
L ? ? L ? L L
L L L L L L L
L L L L L L L
```
```ustawienia
limit: 21
warianty: L*..LL LLLL.* *L..L.
```
```rozwiazanie
N = 1, M = 2
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 15. NIE (wolne LUB kałuża i siła)
Jedno pytanie mówi, kiedy obejść: NIE (WOLNE? LUB KAŁUŻA? I M > 0?). W każdym innym razie kałuża to SKOCZ, a wolne pole to IDŹ. Masz tylko 20 kart.
```plansza
L . . . . . .
. L . . L . .
. L . . . . L
L . L L . . .
. . . . . . .
> # . . ? . *
. . . . . . .
```
```ustawienia
limit: 20
warianty: L . K
```
```rozwiazanie
M = 2
DOPÓKI NIE SKARB?
  JEŚLI NIE (WOLNE? LUB KAŁUŻA? I M > 0?)
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  NIE
    JEŚLI KAŁUŻA?
      SKOCZ, M − 1
    NIE
      IDŹ
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 16. Wąż w kolumnach
Pokój ma za każdym razem inną szerokość. Robot idzie w górę, potem w dół, kolumna po kolumnie. Flaga M mówi, w którą stronę skręcić. Masz tylko 19 kart.
```plansza
? . . . . ? L
. . . . . . L
. ? . . ? . L
. ? . ? . . L
? . . . ? . L
. . ? ? . . L
^ . ? ? . . L
```
```ustawienia
limit: 19
warianty: ...*....**.* .L...***...* *L*L*L.LLLLL
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W PRAWO?) LUB (M > 0? I WOLNE W LEWO?)
  JEŚLI M = 0?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M + 1
  NIE
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```

## Plansza 9 × 9

### Zestaw A: Dwie zmienne
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 1. Pół wieży w bok
Idź w górę do klocka i licz kroki w N. Potem skręć w prawo i idź, dopóki N > M: przy każdym kroku N − 1 i M + 1. Gdzie się spotkają? Masz tylko 10 kart.
```plansza
. . . . . . . . .
# . . . . . . . .
. . . ? . . . . .
? . . . . . . . .
. . ? . . . . . #
. . . . . . . . .
? . . . . . . . .
. ? . . . . . . .
^ . . . . . . . .
```
```ustawienia
limit: 10
warianty: *.... .#*.. ..##*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 1, M + 1
KONIEC
```

#### 2. Prostokąt z pomiaru
Zmierz bok w górę (N) i bok w prawo (M). Potem wróć na START, robiąc IDŹ ×N i IDŹ ×M. Skarby leżą w rogach. Masz tylko 13 kart.
```plansza
. . . . . . . . .
# . . . . . . . .
? . . . ? # . . .
. . . . . . . . .
? . . . . . . . .
? . . . . . . . ?
? . . . . . . . .
? . . . ? # . . .
^ . . . ? . . . ?
```
```ustawienia
limit: 13
warianty: **......*. ..#**....* .....#***.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 3. Druga ulica w lewo
M = 2 to adres. Idź główną ulicą i licz w N uliczki po lewej. Gdy N = M, skręć w lewo i idź do końca uliczki. Masz tylko 12 kart.
```plansza
L L L ? L L L L L
L L L . L L L L L
L . L . L ? ? L L
L . L . L . . L L
L . L . L . . L L
L . L . L . . L L
L . L . L . . L L
L ? ? ? L ? . . L
> . . . . . . . .
```
```ustawienia
limit: 12
warianty: LL*.LLL *LL.L.. L*LL.L.
```
```rozwiazanie
M = 2
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 4. Różnica
Zmierz wieżę w górę (N) i rząd w prawo (M), za każdym razem wracając na START. Potem rząd wyżej idź w prawo, dopóki N < M. Ile pól przejdzie robot? Masz tylko 20 kart.
```plansza
. . . . . . . . .
. . . . . . . . .
# . . . . . . . .
? . . . . . . . .
? . . . . . . . .
. . . . . . . . .
. . . . . . . . .
. ? ? ? . . . . .
^ . . . . ? . . #
```
```ustawienia
limit: 20
warianty: #...*. .#*..# ...*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO
DOPÓKI N < M?
  IDŹ, M − 1
KONIEC
```

### Zestaw B: Złożone pytania
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, N > 0? I M > 0?, KAŁUŻA? I M > 0?, (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)

#### 5. Głosowanie
Idź środkową ulicą. Wolne w lewo: N + 1. Wolne w prawo: M + 1. Na końcu: jeśli N > M, skręć w lewo, a jeśli nie, w prawo. Zrób krok. Masz tylko 17 kart.
```plansza
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
L ? L ? ? ? ? ? ?
> . . . . . . . .
L ? L ? . ? L ? ?
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
```
```ustawienia
limit: 17
warianty: LL.L.L.L.LL* ..L.L.*..LLL LLL.LLL.L..*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
IDŹ
```

#### 6. Kto pierwszy do zera
N = 2 to uliczki po lewej, M = 2 po prawej. Idź, dopóki N > 0 I M > 0. Kto pierwszy dojdzie do zera? W tę stronę skręć i idź do końca. Masz tylko 21 kart.
```plansza
L L L L L L L L L
L L L L L L L L L
L . L L L L L L .
L ? L L ? L L L .
> . . . . . . . .
L ? ? ? L ? L L .
L L L L L . L L ?
L L L L L ? L L L
L L L L L L L L L
```
```ustawienia
limit: 21
warianty: .LL.L.L* .*LL.LLL LL.LLL*L
```
```rozwiazanie
N = 2, M = 2
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 7. Zapas skoków
Robot ma siłę tylko na 2 skoki (M). Kałuża I M > 0: SKOCZ i M − 1. Gdy siły brak, każdą przeszkodę obchodzi górą. Masz tylko 20 kart.
```plansza
. . . . L L . . .
. . . . . . . L .
. . . . L . L . L
. . . . . L . . .
. . . . . . . . .
. . . . . . . . L
. . . . . . . . .
> ? ? . . ? ? . *
L . . . . . . . L
```
```ustawienia
limit: 20
warianty: .K.K ..#. L...
```
```rozwiazanie
M = 2
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA? I M > 0?
    SKOCZ, M − 1
  NIE
    JEŚLI WOLNE?
      IDŹ
    NIE
      SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 8. Wąż z flagą
M to flaga: 0 znaczy „idę w prawo”, 1 znaczy „idę w lewo”. Pokój ma za każdym razem inną wysokość. Zbierz wszystkie skarby, rząd po rzędzie. Masz tylko 19 kart.
```plansza
L L L L L L L L L
. . . . . . . . ?
? . . . . ? . . .
. ? . . ? . . ? .
. . . . . ? . . ?
. . . . . . . ? .
. . . . . . . . .
. ? . ? . ? . . .
> . . . . . . . .
```
```ustawienia
limit: 19
warianty: LLL...*.*... ...*.*.*.*.. L.*.*.....**
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)
  JEŚLI M = 0?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M + 1
  NIE
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```

### Zestaw C: Nowe plansze
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 9. Jedna trzecia
Jak w grze „Pół wieży w bok”, ale przy każdym kroku N − 2 i M + 1. Robot zatrzyma się w jednej trzeciej drogi. Masz tylko 10 kart.
```plansza
# . . . . . . . .
? . . ? . . . . .
. . ? . . . . . .
. . . . . . . . .
. . . . . . . . .
. . . . . . . . .
? . . . . . . . .
. ? . . . . . . .
^ . . . . . . . .
```
```ustawienia
limit: 10
warianty: ...#* #.*.. .*...
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 2, M + 1
KONIEC
```

#### 10. Prostokąt nad lawą
Ten sam pomiar co w grze „Prostokąt z pomiaru”, ale zamiast klocków jest lawa. Wróć na START. Masz tylko 13 kart.
```plansza
L . . . . . . . .
? . ? L . . . . .
? . . . . . . . .
? . ? L . . . . .
. . . . . . . . .
. . . . . . . . .
? . . . . . . . .
? . . . . . . ? L
^ . ? . . . . ? .
```
```ustawienia
limit: 13
warianty: L.L**...*. ....LL**.* **......*.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 11. Trzecia ulica w prawo
Główna ulica idzie górą, a uliczki w dół. M = 3. Licz uliczki po prawej w N, a gdy N = M, skręć w prawo. Masz tylko 12 kart.
```plansza
> . . . . . . . .
L ? ? ? L ? ? . L
L . L . L . . . L
L L L L L . . . L
L L L L L . . . L
L L L L L . . ? L
L L L L L . . L L
L L L L L . ? L L
L L L L L ? L L L
```
```ustawienia
limit: 12
warianty: L.L.L*LL .L..LLL* .L.L.L*L
```
```rozwiazanie
M = 3
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W PRAWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 12. Różnica w górę
Teraz wieża jest wyższa niż rząd. Po pomiarach zrób krok w prawo i idź w górę, dopóki N > M. Masz tylko 20 kart.
```plansza
# . . . . . . . .
. . . . . . . . .
. . . . . . . . .
. ? . . . . . . .
. ? . . . . . . .
. . . . . . . . .
. . . . . . . . .
. ? . . . . . . .
^ . . ? ? . . # .
```
```ustawienia
limit: 20
warianty: .*..# *..#. ..*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
DOPÓKI N > M?
  IDŹ, N − 1
KONIEC
```

### Zestaw D: Mistrz warunków
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, WOLNE W LEWO? I NIE WOLNE W PRAWO?, WOLNE W PRAWO? I NIE WOLNE W LEWO?, N > 0? I M > 0?, NIE (WOLNE? LUB KAŁUŻA? I M > 0?), (M = 0? I WOLNE W PRAWO?) LUB (M > 0? I WOLNE W LEWO?)

#### 13. Remis
Liczą się tylko uliczki bez pary: wolne w lewo I NIE wolne w prawo to N + 1, i na odwrót M + 1. Na końcu w lewo, w prawo albo, przy remisie, krok w tył. Masz tylko 23 kart.
```plansza
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
L ? ? ? . L ? ? ?
> . . . . . . ? .
L ? ? ? ? ? ? ? ?
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
```
```ustawienia
limit: 23
warianty: L.LLLL.L.L.LL.* .L..L*.LLLL..L. .LL...*....LL.L
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO? I NIE WOLNE W PRAWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO? I NIE WOLNE W LEWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO, IDŹ
NIE
  JEŚLI N < M?
    SKRĘĆ W PRAWO, IDŹ
  NIE
    OBRÓĆ SIĘ, IDŹ
  KONIEC
KONIEC
```

#### 14. Nierówne liczniki
N = 1, M = 3. Kto pierwszy do zera? Gdy N = 0, skręć w lewo, a jeśli nie, w prawo. Masz tylko 21 kart.
```plansza
L L L L L L L L L
L ? L L L L L L L
L . L L L L L L .
L ? ? L L L L L .
> . . . . . . . .
L ? L . L ? L L L
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
```
```ustawienia
limit: 21
warianty: LL*L. LLL.* *.LLL
```
```rozwiazanie
N = 1, M = 3
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 15. NIE (wolne LUB kałuża i siła)
Jedno pytanie mówi, kiedy obejść: NIE (WOLNE? LUB KAŁUŻA? I M > 0?). W każdym innym razie kałuża to SKOCZ, a wolne pole to IDŹ. Masz tylko 20 kart.
```plansza
. . L . L . . . .
. . . . L L L . L
. . . L L . . . .
. . . . . L L L L
. . . . . . . . .
. . L L . . . . .
. . . . . . . . .
> ? ? . ? ? . . *
. . L . . . L L .
```
```ustawienia
limit: 20
warianty: .K.K K.K. ..K.
```
```rozwiazanie
M = 2
DOPÓKI NIE SKARB?
  JEŚLI NIE (WOLNE? LUB KAŁUŻA? I M > 0?)
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  NIE
    JEŚLI KAŁUŻA?
      SKOCZ, M − 1
    NIE
      IDŹ
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 16. Wąż w kolumnach
Pokój ma za każdym razem inną szerokość. Robot idzie w górę, potem w dół, kolumna po kolumnie. Flaga M mówi, w którą stronę skręcić. Masz tylko 19 kart.
```plansza
. ? . ? . L L L L
? ? . . ? L L L L
. ? . . . L L L L
. . . . . L L L L
. . ? ? . L L L L
. . . . . L L L L
. . . . . L L L L
. . ? . . L L L L
^ . . . ? L L L L
```
```ustawienia
limit: 19
warianty: *.*.L.**.L .L.*L*.L.L ....*...*.
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W PRAWO?) LUB (M > 0? I WOLNE W LEWO?)
  JEŚLI M = 0?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M + 1
  NIE
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```

## Plansza 11 × 11

### Zestaw A: Dwie zmienne
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 1. Pół wieży w bok
Idź w górę do klocka i licz kroki w N. Potem skręć w prawo i idź, dopóki N > M: przy każdym kroku N − 1 i M + 1. Gdzie się spotkają? Masz tylko 10 kart.
```plansza
. . . . . . . . . . .
# . . . . . . . . . .
. . . . ? . . . . . .
. . . . . . . . . . .
? . . . . . . . . . .
. . . ? . . . . . . .
. . . . . . . . . . .
. . . . . . . . . . .
? . . . . . . . . . .
. ? . . . . . . . . .
^ . . . . . . . . . .
```
```ustawienia
limit: 10
warianty: ...#* *.... .#*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 1, M + 1
KONIEC
```

#### 2. Prostokąt z pomiaru
Zmierz bok w górę (N) i bok w prawo (M). Potem wróć na START, robiąc IDŹ ×N i IDŹ ×M. Skarby leżą w rogach. Masz tylko 13 kart.
```plansza
. . . . . . . . . . .
. . . . . . . . . . .
. . . . . . . . . . .
# . . . . . . . . . .
? . . ? # . . . . . .
? . . . . . . . . . .
? ? # . . . . . . . .
. . . . . . . . . . .
? . . . . . . . . . .
? . ? ? . . . . . . .
^ ? ? ? . . . . . . .
```
```ustawienia
limit: 13
warianty: ..#..#**#.*. **.........* ..#**....*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 3. Druga ulica w lewo
M = 2 to adres. Idź główną ulicą i licz w N uliczki po lewej. Gdy N = M, skręć w lewo i idź do końca uliczki. Masz tylko 12 kart.
```plansza
L L L L L L L L L L L
L L L L L L L L L L L
L L L L ? L L L L L L
L L L L ? L L L L L L
L L L L ? L L L L L L
L L L L . L L L L L L
L L L L . L L L L L L
L L L L . L L L L L .
L L . L . L L L L L .
L ? ? L . L L L L L .
> . . . . . . . . . .
```
```ustawienia
limit: 12
warianty: L*.L. LL*L. *...L
```
```rozwiazanie
M = 2
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 4. Różnica
Zmierz wieżę w górę (N) i rząd w prawo (M), za każdym razem wracając na START. Potem rząd wyżej idź w prawo, dopóki N < M. Ile pól przejdzie robot? Masz tylko 20 kart.
```plansza
. . . . . . . . . . .
. . . . . . . . . . .
. . . . . . . . . . .
. . . . . . . # . . .
. . . . . . . . . . .
# . . . . . . . . . .
. . . . . . . . . . .
? . . . . . . . . . .
? . . . . . . . . . .
. ? ? ? . . . . . . .
^ . . . ? . # . . . .
```
```ustawienia
limit: 20
warianty: #...*. ..*... .#.*.#
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO
DOPÓKI N < M?
  IDŹ, M − 1
KONIEC
```

### Zestaw B: Złożone pytania
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, N > 0? I M > 0?, KAŁUŻA? I M > 0?, (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)

#### 5. Głosowanie
Idź środkową ulicą. Wolne w lewo: N + 1. Wolne w prawo: M + 1. Na końcu: jeśli N > M, skręć w lewo, a jeśli nie, w prawo. Zrób krok. Masz tylko 17 kart.
```plansza
L L L L L L L L L L L
L L L L L L L L L L L
L L L L L L L L L L L
L L L L L L L L L L L
L . ? ? ? ? ? ? ? L ?
> . . . . . . . . . .
L ? . L ? . L ? ? ? ?
L L L L L L L L L L L
L L L L L L L L L L L
L L L L L L L L L L L
L L L L L L L L L L L
```
```ustawienia
limit: 17
warianty: .LLLL.....L..* LL...L.*L..LLL L...LLL..L.LL*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
IDŹ
```

#### 6. Kto pierwszy do zera
N = 2 to uliczki po lewej, M = 2 po prawej. Idź, dopóki N > 0 I M > 0. Kto pierwszy dojdzie do zera? W tę stronę skręć i idź do końca. Masz tylko 21 kart.
```plansza
L L L L L L L L L L L
L . L L L L L L L L L
L . L L L L L L L L L
L . L L ? L L L L L L
L . L ? ? L L L L L L
> . . . . . . . . . .
L . L L ? L L L L L .
L . L L . L L L L L .
L L L L ? L L L L L .
L L L L L L L L L L .
L L L L L L L L L L L
```
```ustawienia
limit: 21
warianty: L*L.L LLL.* *L.LL
```
```rozwiazanie
N = 2, M = 2
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 7. Zapas skoków
Robot ma siłę tylko na 2 skoki (M). Kałuża I M > 0: SKOCZ i M − 1. Gdy siły brak, każdą przeszkodę obchodzi górą. Masz tylko 20 kart.
```plansza
. . . L L . . . . . .
. . L . . . . . . . L
. L . L L . . . . . .
. . . . . . . . . . .
L . . . . . . L . L .
. . . L . . L L L . .
. . . . . . L . . L .
. L . . . . . L L . .
. . . . . . . . . . .
> ? ? ? ? ? . ? ? . *
L . . . . . . L . . .
```
```ustawienia
limit: 20
warianty: .#..K.# K..K.L. ..#....
```
```rozwiazanie
M = 2
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA? I M > 0?
    SKOCZ, M − 1
  NIE
    JEŚLI WOLNE?
      IDŹ
    NIE
      SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 8. Wąż z flagą
M to flaga: 0 znaczy „idę w prawo”, 1 znaczy „idę w lewo”. Pokój ma za każdym razem inną wysokość. Zbierz wszystkie skarby, rząd po rzędzie. Masz tylko 19 kart.
```plansza
L L L L L L L L L L L
. . . . . . . . . . ?
. . . . . . . . . . .
. . . . . ? . . . . .
. . . . . . . . . . .
. . ? . . . . . . . .
. ? . . ? . . . ? . .
. . . . . . . . . . .
? . . . . . . . . . .
. . . . . . . ? ? . ?
> . . . . ? . . . ? .
```
```ustawienia
limit: 19
warianty: .*.*.......* LLLLLLL*.**. L.*.**..*...
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)
  JEŚLI M = 0?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M + 1
  NIE
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```

## Plansza 13 × 13

### Zestaw A: Dwie zmienne
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, NIE N = M?

#### 1. Pół wieży w bok
Idź w górę do klocka i licz kroki w N. Potem skręć w prawo i idź, dopóki N > M: przy każdym kroku N − 1 i M + 1. Gdzie się spotkają? Masz tylko 10 kart.
```plansza
. . . . . . . . . . . . .
# . . . . . . . . . . . .
. . . . . ? . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . ? . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. ? . . . . . . . . . . .
^ . . . . . . . . . . . .
```
```ustawienia
limit: 10
warianty: *.... ..##* .#*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 1, M + 1
KONIEC
```

#### 2. Prostokąt z pomiaru
Zmierz bok w górę (N) i bok w prawo (M). Potem wróć na START, robiąc IDŹ ×N i IDŹ ×M. Skarby leżą w rogach. Masz tylko 13 kart.
```plansza
# . . . . . . . . . . . .
? . ? ? . . . . . . . . ?
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
? . . . . . . . . . ? # .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
^ . ? . . . . . . . ? . ?
```
```ustawienia
limit: 13
warianty: *..*.....* ....#**.*. **#....*..
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

#### 3. Druga ulica w lewo
M = 2 to adres. Idź główną ulicą i licz w N uliczki po lewej. Gdy N = M, skręć w lewo i idź do końca uliczki. Masz tylko 12 kart.
```plansza
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L ? L L L L
L L L L L L L L . L L L L
L L L L L L L L . L L L L
L L L L L L L L . L L L L
L L L L L L L L . L L L L
L L L L L L L L . L L L L
L L L L L L L ? . L L L L
L L L L L L ? . . L L . L
L L L ? ? ? ? ? . L L . L
> . . . . . . . . . . . .
```
```ustawienia
limit: 12
warianty: LL*.LL.L *LLLL.LL L*LL.LL.
```
```rozwiazanie
M = 2
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 4. Różnica
Zmierz wieżę w górę (N) i rząd w prawo (M), za każdym razem wracając na START. Potem rząd wyżej idź w prawo, dopóki N < M. Ile pól przejdzie robot? Masz tylko 20 kart.
```plansza
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
# . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. ? ? . . . . . . . . . .
^ . . . ? . ? . . . # . .
```
```ustawienia
limit: 20
warianty: .#.*#. #..*.# ..*...
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO
DOPÓKI N < M?
  IDŹ, M − 1
KONIEC
```

### Zestaw B: Złożone pytania
karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −
pytania: WOLNE?, NIE WOLNE?, SKARB?, NIE SKARB?, KAŁUŻA?, WOLNE W LEWO?, WOLNE W PRAWO?, N > 0?, N = 0?, M > 0?, M = 0?, N = M?, N > M?, N < M?, N > 0? I M > 0?, KAŁUŻA? I M > 0?, (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)

#### 5. Głosowanie
Idź środkową ulicą. Wolne w lewo: N + 1. Wolne w prawo: M + 1. Na końcu: jeśli N > M, skręć w lewo, a jeśli nie, w prawo. Zrób krok. Masz tylko 17 kart.
```plansza
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L . ? ? ? ? L ? ? . ? ? ?
> . . . . . . . . . . . .
L ? ? ? . . ? ? ? ? . ? ?
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
```
```ustawienia
limit: 17
warianty: .L..LL..*L.L.LL.LL L.LL...L.......L.* .L.LL.LLLLLLLLLL.*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
IDŹ
```

#### 6. Kto pierwszy do zera
N = 2 to uliczki po lewej, M = 2 po prawej. Idź, dopóki N > 0 I M > 0. Kto pierwszy dojdzie do zera? W tę stronę skręć i idź do końca. Masz tylko 21 kart.
```plansza
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L ? L L L L L L L L L
L ? L ? L L L L . L L L L
> . . . . . . . . . . . .
L ? ? ? L L . L L L L L L
L . L . L L . L L L L L L
L . L . L L L L L L L L L
L L L . L L L L L L L L L
L L L . L L L L L L L L L
L L L ? L L L L L L L L L
```
```ustawienia
limit: 21
warianty: L.*.L.L LLL.L.* *..L.LL
```
```rozwiazanie
N = 2, M = 2
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

#### 7. Zapas skoków
Robot ma siłę tylko na 2 skoki (M). Kałuża I M > 0: SKOCZ i M − 1. Gdy siły brak, każdą przeszkodę obchodzi górą. Masz tylko 20 kart.
```plansza
. L . . . L L . . . L L .
. L . . . . . . . . . L .
. . L L L . . L . . . . .
L . L . L L . . . . . . .
. . . L . . L . . . L . L
L . L . L . . . L . L L .
. . . . L . . . . . L . .
. . . . . . . . . . . . L
L L . L . . L . . . . . .
. . . . . L . . . . . . .
. . . . . . . . . . . . .
> ? . . ? ? . . ? ? . . *
. L L L . . . . . . . . .
```
```ustawienia
limit: 20
warianty: L#.K. KK..L #.LL.
```
```rozwiazanie
M = 2
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA? I M > 0?
    SKOCZ, M − 1
  NIE
    JEŚLI WOLNE?
      IDŹ
    NIE
      SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

#### 8. Wąż z flagą
M to flaga: 0 znaczy „idę w prawo”, 1 znaczy „idę w lewo”. Pokój ma za każdym razem inną wysokość. Zbierz wszystkie skarby, rząd po rzędzie. Masz tylko 19 kart.
```plansza
. . . . ? . . . . . . . .
. . . . . . . . . . . . ?
. . . . ? . . . . . . . ?
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . ? . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . ? . . .
. . . . . . . . . . ? . .
. . . . ? . . ? . . . . .
> . . . . . . . . . . . .
```
```ustawienia
limit: 19
warianty: *..*...... LL*..*..*. LLLLL.**.*
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)
  JEŚLI M = 0?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, M + 1
  NIE
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC
```
