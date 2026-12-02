# Plansze 9 × 9 dla starszych, poziom 8 (dla eksperta) (1/4)

Kółko to START, a trójkąt pokazuje, gdzie Robot patrzy. Rozwiązanie (na dole karty) jest zapisane tekstem: wcięcie to wnętrze pętli, pytania albo przepisu. Pola ? i warianty: S skarb, · puste, # klocek, L lawa, K kałuża, pola ? czytamy od lewej do prawej, z góry na dół. Program ma zadziałać w każdym wariancie. „Najlepsze rozwiązanie: N kart” to najkrótszy znany program (liczą się karty poleceń z KONIEC i NIE, bez liczb): ★★★ za N kart, ★★ za 1–2 więcej, ★ za więcej.

### 1. Pół wieży w bok
Idź w górę do klocka i licz kroki w N. Potem skręć w prawo i idź, dopóki N > M: przy każdym kroku N − 1 i M + 1. Gdzie się spotkają? Warianty pól ?: 1) S · · · ·; 2) · # S · ·; 3) · · # # S. Najlepsze rozwiązanie: 10 kart. ★★★ za 10, ★★ za 11–12, ★ za więcej.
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
```kod
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 1, M + 1
KONIEC
```

### 2. Prostokąt z pomiaru
Zmierz bok w górę (N) i bok w prawo (M). Potem wróć na START, robiąc IDŹ ×N i IDŹ ×M. Skarby leżą w rogach. Warianty pól ?: 1) S S · · · · · · S ·; 2) · · # S S · · · · S; 3) · · · · · # S S S ·. Najlepsze rozwiązanie: 13 kart. ★★★ za 13, ★★ za 14–15, ★ za więcej.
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
```kod
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

### 3. Druga ulica w lewo
M = 2 to adres. Idź główną ulicą i licz w N uliczki po lewej. Gdy N = M, skręć w lewo i idź do końca uliczki. Warianty pól ?: 1) L L S · L L L; 2) S L L · L · ·; 3) L S L L · L ·. Najlepsze rozwiązanie: 12 kart. ★★★ za 12, ★★ za 13–14, ★ za więcej.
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
```kod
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

### 4. Różnica
Zmierz wieżę w górę (N) i rząd w prawo (M), za każdym razem wracając na START. Potem rząd wyżej idź w prawo, dopóki N < M. Ile pól przejdzie robot? Warianty pól ?: 1) # · · · S ·; 2) · # S · · #; 3) · · · S · ·. Najlepsze rozwiązanie: 20 kart. ★★★ za 20, ★★ za 21–22, ★ za więcej.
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
```kod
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

---

# Plansze 9 × 9 dla starszych, poziom 8 (dla eksperta) (2/4)

### 5. Głosowanie
Idź środkową ulicą. Wolne w lewo: N + 1. Wolne w prawo: M + 1. Na końcu: jeśli N > M, skręć w lewo, a jeśli nie, w prawo. Zrób krok. Warianty pól ?: 1) L L · L · L · L · L L S; 2) · · L · L · S · · L L L; 3) L L L · L L L · L · · S. Najlepsze rozwiązanie: 17 kart. ★★★ za 17, ★★ za 18–19, ★ za więcej.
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
```kod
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

### 6. Kto pierwszy do zera
N = 2 to uliczki po lewej, M = 2 po prawej. Idź, dopóki N > 0 I M > 0. Kto pierwszy dojdzie do zera? W tę stronę skręć i idź do końca. Warianty pól ?: 1) · L L · L · L S; 2) · S L L · L L L; 3) L L · L L L S L. Najlepsze rozwiązanie: 21 kart. ★★★ za 21, ★★ za 22–23, ★ za więcej.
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
```kod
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

### 7. Zapas skoków
Robot ma siłę tylko na 2 skoki (M). Kałuża I M > 0: SKOCZ i M − 1. Gdy siły brak, każdą przeszkodę obchodzi górą. Warianty pól ?: 1) · K · K; 2) · · # ·; 3) L · · ·. Najlepsze rozwiązanie: 20 kart. ★★★ za 20, ★★ za 21–22, ★ za więcej.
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
```kod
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

### 8. Wąż z flagą
M to flaga: 0 znaczy „idę w prawo”, 1 znaczy „idę w lewo”. Pokój ma za każdym razem inną wysokość. Zbierz wszystkie skarby, rząd po rzędzie. Warianty pól ?: 1) L L L · · · S · S · · ·; 2) · · · S · S · S · S · ·; 3) L · S · S · · · · · S S. Najlepsze rozwiązanie: 19 kart. ★★★ za 19, ★★ za 20–21, ★ za więcej.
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
```kod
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

---

# Plansze 9 × 9 dla starszych, poziom 8 (dla eksperta) (3/4)

### 9. Jedna trzecia
Jak w grze „Pół wieży w bok”, ale przy każdym kroku N − 2 i M + 1. Robot zatrzyma się w jednej trzeciej drogi. Warianty pól ?: 1) · · · # S; 2) # · S · ·; 3) · S · · ·. Najlepsze rozwiązanie: 10 kart. ★★★ za 10, ★★ za 11–12, ★ za więcej.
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
```kod
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − 2, M + 1
KONIEC
```

### 10. Prostokąt nad lawą
Ten sam pomiar co w grze „Prostokąt z pomiaru”, ale zamiast klocków jest lawa. Wróć na START. Warianty pól ?: 1) L · L S S · · · S ·; 2) · · · · L L S S · S; 3) S S · · · · · · S ·. Najlepsze rozwiązanie: 13 kart. ★★★ za 13, ★★ za 14–15, ★ za więcej.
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
```kod
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M
```

### 11. Trzecia ulica w prawo
Główna ulica idzie górą, a uliczki w dół. M = 3. Licz uliczki po prawej w N, a gdy N = M, skręć w prawo. Warianty pól ?: 1) L · L · L S L L; 2) · L · · L L L S; 3) · L · L · L S L. Najlepsze rozwiązanie: 12 kart. ★★★ za 12, ★★ za 13–14, ★ za więcej.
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
```kod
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

### 12. Różnica w górę
Teraz wieża jest wyższa niż rząd. Po pomiarach zrób krok w prawo i idź w górę, dopóki N > M. Warianty pól ?: 1) · S · · #; 2) S · · # ·; 3) · · S · ·. Najlepsze rozwiązanie: 20 kart. ★★★ za 20, ★★ za 21–22, ★ za więcej.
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
```kod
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

---

# Plansze 9 × 9 dla starszych, poziom 8 (dla eksperta) (4/4)

### 13. Remis
Liczą się tylko uliczki bez pary: wolne w lewo I NIE wolne w prawo to N + 1, i na odwrót M + 1. Na końcu w lewo, w prawo albo, przy remisie, krok w tył. Warianty pól ?: 1) L · L L L L · L · L · L L · S; 2) · L · · L S · L L L L · · L ·; 3) · L L · · · S · · · · L L · L. Najlepsze rozwiązanie: 23 karty. ★★★ za 23, ★★ za 24–25, ★ za więcej.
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
```kod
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

### 14. Nierówne liczniki
N = 1, M = 3. Kto pierwszy do zera? Gdy N = 0, skręć w lewo, a jeśli nie, w prawo. Warianty pól ?: 1) L L S L ·; 2) L L L · S; 3) S · L L L. Najlepsze rozwiązanie: 21 kart. ★★★ za 21, ★★ za 22–23, ★ za więcej.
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
```kod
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

### 15. NIE (wolne LUB kałuża i siła)
Jedno pytanie mówi, kiedy obejść: NIE (WOLNE? LUB KAŁUŻA? I M > 0?). W każdym innym razie kałuża to SKOCZ, a wolne pole to IDŹ. Warianty pól ?: 1) · K · K; 2) K · K ·; 3) · · K ·. Najlepsze rozwiązanie: 20 kart. ★★★ za 20, ★★ za 21–22, ★ za więcej.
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
```kod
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

### 16. Wąż w kolumnach
Pokój ma za każdym razem inną szerokość. Robot idzie w górę, potem w dół, kolumna po kolumnie. Flaga M mówi, w którą stronę skręcić. Warianty pól ?: 1) S · S · L · S S · L; 2) · L · S L S · L · L; 3) · · · · S · · · S ·. Najlepsze rozwiązanie: 19 kart. ★★★ za 19, ★★ za 20–21, ★ za więcej.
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
```kod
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
