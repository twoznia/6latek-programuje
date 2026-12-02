# Plansze 13 × 13 dla starszych, poziom 7 (trudny) (1/2)

Kółko to START, a trójkąt pokazuje, gdzie Robot patrzy. Rozwiązanie (na dole karty) jest zapisane tekstem: wcięcie to wnętrze pętli, pytania albo przepisu. Pola ? i warianty: S skarb, · puste, # klocek, L lawa, K kałuża, pola ? czytamy od lewej do prawej, z góry na dół. Program ma zadziałać w każdym wariancie. „Najlepsze rozwiązanie: N kart” to najkrótszy znany program (liczą się karty poleceń z KONIEC i NIE, bez liczb): ★★★ za N kart, ★★ za 1–2 więcej, ★ za więcej.

### 1. Ślimak z rekurencji
Bok o długości N, skręt i wywołanie z N − 1. Kończy się, gdy N = 0. Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 8 kart. ★★★ za 8, ★★ za 9–10, ★ za więcej.
```plansza
* . . . . . . . . . . * .
. . . . . . . . . . . . .
. . * . . . . . . * . . .
. . . . . . . . . . . . .
. . . . * . . * . . . . .
. . . . . . . . . . . . .
. . . . . . * * . . . . .
. . . . . . . . . . . . .
. . . . * . . . . * . . .
. . . . . . . . . . . . .
. . * . . . . . . . . * .
. . . . . . . . . . . . .
^ . . . . . . . . . . . .
```
```kod
PRZEPIS A
  JEŚLI N > 0?
    IDŹ ×N, SKRĘĆ W PRAWO, N − 1, ZRÓB A ×N
  NIE
  KONIEC
KONIEC
ZRÓB A ×12
```

### 2. Płatek śniegu
Plus, a na końcu każdego ramienia mniejszy plus. Robot wraca do środka. Wróć na START. Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 13 kart. ★★★ za 13, ★★ za 14–15, ★ za więcej.
```plansza
L L L L L L * L L L L L L
L L L L L L . L L L L L L
L L L L L L . L L L L L L
L L L * . . * . . * L L L
L L L . L L . L L . L L L
L L L . L L . L L . L L L
* . . * . . ^ . . * . . *
L L L . L L . L L . L L L
L L L . L L . L L . L L L
L L L * . . * . . * L L L
L L L L L L . L L L L L L
L L L L L L . L L L L L L
L L L L L L * L L L L L L
```
```kod
PRZEPIS A
  JEŚLI N > 0?
    POWTÓRZ ×4
      IDŹ ×3, N − 1, ZRÓB A ×N, N + 1, OBRÓĆ SIĘ, IDŹ ×3, SKRĘĆ W LEWO
    KONIEC
  NIE
  KONIEC
KONIEC
ZRÓB A ×2
```

### 3. Słupki rosną
Przepis najpierw woła sam siebie z N − 1, a dopiero potem stawia słupek o wysokości N. Dlatego słupki rosną: 1, 2, 3… Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 13 kart. ★★★ za 13, ★★ za 14–15, ★ za więcej.
```plansza
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L * L L L L L
L L L L L L * . L L L L L
L L L L L * . . L L L L L
L L L L * . . . L L L L L
L L L * . . . . L L L L L
L L * . . . . . L L L L L
L * . . . . . . L L L L L
* . . . . . . . L L L L L
> . . . . . . . . L L L L
```
```kod
PRZEPIS A
  JEŚLI N > 0?
    N − 1, ZRÓB A ×N, N + 1
    SKRĘĆ W LEWO, IDŹ ×N, OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO, IDŹ
  NIE
  KONIEC
KONIEC
ZRÓB A ×8
```

### 4. Dolina
Te same karty przed wywołaniem i po nim: słupki maleją w drodze w dół rekurencji i rosną w drodze powrotnej. Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 19 kart. ★★★ za 19, ★★ za 20–21, ★ za więcej.
```plansza
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
L L L L L L L L L L L L L
* L L L L L L L L L L * L
. * L L L L L L L L * . L
. . * L L L L L L * . . L
. . . * L L L L * . . . L
. . . . * L L * . . . . L
. . . . . * * . . . . . L
> . . . . . . . . . . . .
```
```kod
PRZEPIS A
  JEŚLI N > 0?
    SKRĘĆ W LEWO, IDŹ ×N, OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO, IDŹ
    N − 1, ZRÓB A ×N, N + 1
    SKRĘĆ W LEWO, IDŹ ×N, OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO, IDŹ
  NIE
  KONIEC
KONIEC
ZRÓB A ×6
```

---

# Plansze 13 × 13 dla starszych, poziom 7 (trudny) (2/2)

### 5. Za róg tyle samo
Idź do klocka. Tam strażnik skręca w prawo i robi META. Każde IDŹ po ZRÓB A czeka na powrót, więc robot idzie w prawo tyle pól, ile przeszedł w górę. Warianty pól ?: 1) · · # S · ·; 2) # S · · · ·; 3) · · · · # S. Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 9 kart. ★★★ za 9, ★★ za 10–11, ★ za więcej.
```plansza
? . . . . . . . . . . . .
. . . . . . . . . . . ? .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . ? . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . ? . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
^ . . . . . . . . . . . .
```
```kod
PRZEPIS A
  JEŚLI NIE WOLNE?
    SKRĘĆ W PRAWO, META
  NIE
  KONIEC
  IDŹ, ZRÓB A, IDŹ
KONIEC
ZRÓB A
```

### 6. Schody i z powrotem
Schodkami w górę, aż nad robotem stanie klocek. Karty po ZRÓB A sprowadzają robota tą samą drogą. Wróć na START. Warianty pól ?: 1) · · · · # S; 2) · · # S · ·; 3) # S · · · ·. Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 14 kart. ★★★ za 14, ★★ za 15–16, ★ za więcej.
```plansza
. . . . . . . . . . . . .
. . . . . . . . . . ? . .
. . . . . . . . . . ? . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . ? . . . . . .
. . . . . . ? . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. ? . . . . . . . . . . .
. ? . . . . . . . . . . .
^ . . . . . . . . . . . .
```
```kod
PRZEPIS A
  JEŚLI WOLNE?
    IDŹ, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, ZRÓB A, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ
  NIE
    OBRÓĆ SIĘ
  KONIEC
KONIEC
ZRÓB A
```

### 7. Powrót po śladach
Przepis zapamiętuje drogę: każde IDŹ i każdy skręt czeka na powrót. Za skarbem robot zawraca i idzie tą samą drogą. Wróć na START. Warianty pól ?: 1) · S ·; 2) S · ·; 3) · · S. Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 16 kart. ★★★ za 16, ★★ za 17–18, ★ za więcej.
```plansza
L L L L L L L L L L L L L
. . . . . . . . . . ? L L
. L L L L L L L L L . L L
. L L . . . . . . L . L L
. L L . L L L L . L . L L
. L L . L L L L . L . L L
. L L . L L L L . L ? L L
. L L . L L L L L L . L L
. L L . L L L L L L . L L
. L L . . . . . . ? . L L
. L L L L L L L L L L L L
. L L L L L L L L L L L L
^ L L L L L L L L L L L L
```
```kod
PRZEPIS A
  JEŚLI SKARB?
    IDŹ, OBRÓĆ SIĘ, IDŹ
  NIE
    JEŚLI WOLNE?
      IDŹ, ZRÓB A, IDŹ
    NIE
      SKRĘĆ W PRAWO, ZRÓB A, SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
ZRÓB A
```

### 8. Ślady w lewo
Ta sama sztuczka, ale ścieżka skręca w lewo. Zmień w przepisie strony skrętów. Wróć na START. Warianty pól ?: 1) S · ·; 2) · S ·; 3) · · S. Przepis A musi wołać sam siebie. Najlepsze rozwiązanie: 16 kart. ★★★ za 16, ★★ za 17–18, ★ za więcej.
```plansza
L L . . . . . . . . . . .
L L . L L L L L L L L L .
L L ? L L L L L L L L L .
L L ? L . . . . . . L L .
L L ? L . L L L L . L L .
L L . L . L L L L . L L .
L L . L . L L L L . L L .
L L . L L L L L L . L L .
L L . L L L L L L . L L .
L L . . . . . . . . L L .
L L L L L L L L L L L L .
L L L L L L L L L L L L .
L L L L L L L L L L L L ^
```
```kod
PRZEPIS A
  JEŚLI SKARB?
    IDŹ, OBRÓĆ SIĘ, IDŹ
  NIE
    JEŚLI WOLNE?
      IDŹ, ZRÓB A, IDŹ
    NIE
      SKRĘĆ W LEWO, ZRÓB A, SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
ZRÓB A
```
