# Plansze 13 × 13 dla starszych, poziom 6 (dla średniego programisty) (1/2)

Kółko to START, trójkąt pokazuje, gdzie Robot patrzy. Rozwiązanie na dole karty jest zapisane tekstem: wcięcie to wnętrze pętli, pytania albo przepisu. Gwiazdki: „Najlepiej: N kart” to najkrótszy znany program; więcej kart = mniej gwiazdek (liczą się karty poleceń z KONIEC i NIE, bez liczb). Warianty pól ? (od lewej do prawej, z góry na dół): S skarb, · puste, # klocek, L lawa, K kałuża. Program ma zadziałać w każdym wariancie.

### 1. Cztery kwadraty
Przepis A to kwadrat o boku N i skręt w prawo. Cztery kwadraty różnej wielkości wokół START, jak w oknie z poziomu 3. Wróć na START. Najlepiej: 9 kart = ★★★, 10–11 = ★★.
```plansza
L L L L L L * . . . . . *
L L L L L L . L L L L L .
L L L L L L . L L L L L .
L L L L L L . L L L L L .
L L L L * . * L L L L L .
L L L L . L . L L L L L .
L * . . * . ^ . . * . . *
L . L L L L . L L . L L L
L . L L L L . L L . L L L
L . L L L L * . . * L L L
L . L L L L . L L L L L L
L * . . . . * L L L L L L
L L L L L L L L L L L L L
```
```kod
PRZEPIS A
  POWTÓRZ ×4
    IDŹ ×N, SKRĘĆ W PRAWO
  KONIEC
  SKRĘĆ W PRAWO
KONIEC
ZRÓB A ×6
ZRÓB A ×3
ZRÓB A ×5
ZRÓB A ×2
```

### 2. Wykres słupkowy
Przepis A to słupek o wysokości N i krok w prawo. Na szczycie każdego słupka leży skarb. Najlepiej: 14 kart = ★★★, 15–16 = ★★.
```plansza
L L L L L L L L L L L L L
L L L * L L L L L L L L L
L L L . L * L L L L L L L
L * L . L . L L L L L L L
L . L . L . L L L L L L L
L . L . L . L * L L L L L
L . L . * . L . L L L L L
L . L . . . L . L L L L L
* . L . . . L . L L L L L
. . L . . . * . L L L L L
. . * . . . . . L L L L L
. . . . . . . . L L L L L
> . . . . . . . . L L L L
```
```kod
PRZEPIS A
  SKRĘĆ W LEWO, IDŹ ×N, OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO, IDŹ
KONIEC
ZRÓB A ×4
ZRÓB A ×9
ZRÓB A ×2
ZRÓB A ×11
ZRÓB A ×6
ZRÓB A ×10
ZRÓB A ×3
ZRÓB A ×7
```

### 3. Grzebień z zębami
Przepis A to ząb o wysokości N: w górę, krok w prawo, w dół i krok w prawo. Skarby na czubkach zębów. Najlepiej: 14 kart = ★★★, 15–16 = ★★.
```plansza
L L L L L L L L L L L L L
L L L L * * L L L L L L L
L L L L . . L L * * L L L
L L L L . . L L . . L L L
* * L L . . L L . . L L L
. . L L . . L L . . L L L
. . L L . . L L . . * * L
. . * * . . L L . . . . L
. . . . . . L L . . . . L
. . . . . . * * . . . . L
. . . . . . . . . . . . L
. . . . . . . . . . . . L
^ . . . . . . . . . . . .
```
```kod
PRZEPIS A
  IDŹ ×N, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO
KONIEC
ZRÓB A ×8
ZRÓB A ×5
ZRÓB A ×11
ZRÓB A ×3
ZRÓB A ×10
ZRÓB A ×6
```

### 4. Ramki
Przepis A rysuje ramkę o boku N i robi krok po skosie do środka. Każda następna ramka jest o 2 mniejsza. Najlepiej: 14 kart = ★★★, 15–16 = ★★.
```plansza
* . . . . . . . . . . . *
. * . . . . . . . . . * .
. . * . . . . . . . * . .
. . . * . . . . . * . . .
. . . . * . . . * . . . .
. . . . . * . * . . . . .
. . . . . * * . . . . . .
. . . . * * . * . . . . .
. . . * * . . . * . . . .
. . * * . . . . . * . . .
. * * . . . . . . . * . .
* * . . . . . . . . . * .
^ . . . . . . . . . . . *
```
```kod
PRZEPIS A
  POWTÓRZ ×4
    IDŹ ×N, SKRĘĆ W PRAWO
  KONIEC
  IDŹ, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
KONIEC
ZRÓB A ×12
ZRÓB A ×10
ZRÓB A ×8
ZRÓB A ×6
ZRÓB A ×4
ZRÓB A ×2
```

---

# Plansze 13 × 13 dla starszych, poziom 6 (dla średniego programisty) (2/2)

### 5. Róg jak odległość
Zmierz drogę do klocka. Obróć się i przekaż N do przepisu A: dwa boki po N pól. Warianty pól ?: 1) · # · · S ·; 2) # · · · · S; 3) · · # S · ·. Najlepiej: 10 kart = ★★★, 11–12 = ★★.
```plansza
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . . . . . . .
^ ? . . . ? . . ? . . . .
```
```kod
PRZEPIS A
  POWTÓRZ ×2
    IDŹ ×N, SKRĘĆ W LEWO
  KONIEC
KONIEC
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ
ZRÓB A ×N
```

### 6. Schody jak odległość
Idź do klocka i licz. Potem skręć w lewo i zrób tyle schodków, ile było kroków. Warianty pól ?: 1) · · S # · ·; 2) S · · · · #; 3) · S · · # ·. Najlepiej: 13 kart = ★★★, 14–15 = ★★.
```plansza
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . ? . .
. . . . . . . . ? . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . ? . . . . . . . . . .
> . ? . . ? ? . . . . . .
```
```kod
PRZEPIS A
  DOPÓKI N > 0?
    IDŹ, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, N − 1
  KONIEC
KONIEC
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W LEWO
ZRÓB A ×N
```

### 7. Ile skarbów, taki kwadrat
Policz skarby w dolnym rzędzie. Potem obejdź kwadrat o boku N w lewo do góry. Ostatni skarb leży w lewym górnym rogu kwadratu. Warianty pól ?: 1) · S S S S · ·; 2) · · · · · S S; 3) S S · · S · ·. Najlepiej: 13 kart = ★★★, 14–15 = ★★.
```plansza
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
> . . . ? ? . ? ? ? ? ? .
```
```kod
PRZEPIS A
  POWTÓRZ ×4
    IDŹ ×N, SKRĘĆ W LEWO
  KONIEC
KONIEC
DOPÓKI NIE ŚCIANA?
  JEŚLI SKARB?
    N + 1
  NIE
  KONIEC
  IDŹ
KONIEC
SKRĘĆ W LEWO
ZRÓB A ×N
```

### 8. Ślimak jak odległość
Zmierz drogę do klocka. Przepis A to ślimak: bok N, potem N − 1 i tak do zera. Warianty pól ?: 1) · · # · S; 2) # · · S ·; 3) · # · S ·. Najlepiej: 11 kart = ★★★, 12–13 = ★★.
```plansza
? . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . . . . . . .
? . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . ? . . . . . .
. . . . ? . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
. . . . . . . . . . . . .
^ . . . . . . . . . . . .
```
```kod
PRZEPIS A
  DOPÓKI N > 0?
    IDŹ ×N, SKRĘĆ W PRAWO, N − 1
  KONIEC
KONIEC
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
ZRÓB A ×N
```
