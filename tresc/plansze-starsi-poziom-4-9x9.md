# Plansze 9 × 9 dla starszych, poziom 4 (dla 12-latka) (1/4)

Kółko to START, a trójkąt pokazuje, gdzie Robot patrzy. Rozwiązanie na dole karty można przed grą zagiąć. „Najlepsze rozwiązanie: N kart” to najkrótszy znany program. Wolno użyć więcej kart, ale za N kart są 3 gwiazdki, za 1–2 karty więcej 2 gwiazdki, a za więcej 1. Liczymy wszystkie karty poleceń, także KONIEC i NIE, ale nie liczby. Pola ?: dorosły przed każdą próbą kładzie na nich to, co podaje jeden z wariantów (pola ? czytamy jak książkę: od lewej do prawej, z góry na dół; S skarb, · puste, # klocek, L lawa, K kałuża). Program ma zadziałać w każdym wariancie.

### 1. Spirala rośnie
Każdy bok spirali jest o 1 dłuższy. Na początku N = 1, a po każdym boku N + 1. Zbierz skarby. Najlepsze rozwiązanie: 8 kart. ★★★ za 8, ★★ za 9–10, ★ za więcej.
```plansza
. . L . L . . L .
. L * . . . . . *
. . . . . L L L .
. . . . * . * . .
. . . L ^ . . . .
. . . L . L . . .
. L * . . . * . .
. L . . L . . L .
* . . . . . . . *
```
```rozwiazanie
N = 1
POWTÓRZ ×2
  POWTÓRZ ×4
    IDŹ ×N, SKRĘĆ W PRAWO, N + 1
  KONIEC
KONIEC
```

### 2. Schody coraz wyższe
Każdy schodek jest o 1 wyższy i o 1 szerszy od poprzedniego. Najlepsze rozwiązanie: 8 kart. ★★★ za 8, ★★ za 9–10, ★ za więcej.
```plansza
. . . L . . . L .
. L . . L . . . L
. . . * . . * . L
. . . . . L L L .
. . . . . . . L .
. * . * L L . L .
. . . . . L . . .
* * L . L L . . .
^ . L L . L L . L
```
```rozwiazanie
N = 1
POWTÓRZ ×3
  IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W LEWO, N + 1
KONIEC
```

### 3. Kwadraty coraz większe
Wszystkie kwadraty zaczynają się w rogu START, a każdy jest o 1 większy. Najlepsze rozwiązanie: 8 kart. ★★★ za 8, ★★ za 9–10, ★ za więcej.
```plansza
. . . . . . . . *
. . . . . . . * .
. . . . . . * . .
. . . . . * . . .
. . . . * . . . .
. . . * . . . . .
. . . . . . . . .
. . . . . . . . .
^ . . . . . . . .
```
```rozwiazanie
N = 3
POWTÓRZ ×6
  POWTÓRZ ×4
    IDŹ ×N, SKRĘĆ W PRAWO
  KONIEC
  N + 1
KONIEC
```

### 4. Licz i wracaj
Robot nie wie, jak daleko jest skarb. Idź do skarbu i licz kroki w N. Potem obróć się i zrób IDŹ ×N, żeby wrócić na START. Warianty pól ?: 1) · · · # S; 2) · # S · ·; 3) S · · · ·. Najlepsze rozwiązanie: 6 kart. ★★★ za 6, ★★ za 7–8, ★ za więcej.
```plansza
. . . . ? . . . .
. . . . ? . . . .
. . L . ? . L . .
. . . . ? . . . .
. . . . ? . . . .
. . . . ^ . . . .
. . L . . . L . .
. . . . . . . . .
. . . . . . . . .
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N
```

---

# Plansze 9 × 9 dla starszych, poziom 4 (dla 12-latka) (2/4)

### 5. Lustro
Drugi skarb jest tak samo daleko za robotem, jak pierwszy przed nim. Policz kroki do pierwszego skarbu, a potem przejdź dwa razy tyle w drugą stronę. Warianty pól ?: 1) · · # S S · · ·; 2) · # S · · S · ·; 3) # S · · · · S ·; 4) S · · · · · · S. Najlepsze rozwiązanie: 7 kart. ★★★ za 7, ★★ za 8–9, ★ za więcej.
```plansza
. . . . ? . . . .
. . . . ? . . . .
. . . . ? . . . .
. . . . ? . . . .
. L . . ^ . . L .
. . . . ? . . . .
. . . . ? . . . .
. . . . ? . . . .
. . . . ? . . . .
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, IDŹ ×N
```

### 6. Policz skarby
Idź do końca rzędu i licz skarby w N. Ostatni skarb leży nad końcem rzędu, dokładnie N pól w górę. Warianty pól ?: 1) · · · · · · S · · · S · · · ·; 2) · · · · S · · · S · · · S · S; 3) · · · S · · · S · S · S · S ·; 4) S · · · · · · S S S · S S S S. Najlepsze rozwiązanie: 9 kart. ★★★ za 9, ★★ za 10–11, ★ za więcej.
```plansza
. . . . . . . . .
. . L . . L . . ?
. L . . L . . . ?
. . . L . . L . ?
. . L . . L . . ?
. L . . L . . . ?
. . . L . . L . ?
. . . . . . . . ?
> ? ? ? ? ? ? ? ?
```
```rozwiazanie
DOPÓKI WOLNE?
  JEŚLI SKARB?
    N + 1
  NIE
  KONIEC
  IDŹ
KONIEC
SKRĘĆ W LEWO, IDŹ ×N
```

### 7. Schody coraz niższe
Pierwszy schodek jest najwyższy, a każdy następny o 1 niższy. Pętla DOPÓKI N > 0? kończy się sama, gdy N spadnie do zera. Najlepsze rozwiązanie: 8 kart. ★★★ za 8, ★★ za 9–10, ★ za więcej.
```plansza
. . . . . . L . L
. . L . . . . L .
. . L . . * * L L
. L . * . * . . .
. L L . . . . . L
* . . * L . . L .
. . L . . . . . .
. . . L L L . . .
^ . . . . . . . .
```
```rozwiazanie
N = 3
DOPÓKI N > 0?
  IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W LEWO, N − 1
KONIEC
```

### 8. Spirala do środka
Dwa boki po N pól, potem N − 1. I tak, dopóki N > 0. Robot kończy w samym środku. Najlepsze rozwiązanie: 8 kart. ★★★ za 8, ★★ za 9–10, ★ za więcej.
```plansza
. . . . . . . . *
. * . . . . . . .
. . . . . . . . .
. . . . . * . . .
. . . . * . . . .
. . . . . . * . .
. . * . . . . . .
. . . . . . . . .
^ . . . . . . . .
```
```rozwiazanie
N = 8
DOPÓKI N > 0?
  POWTÓRZ ×2
    IDŹ ×N, SKRĘĆ W PRAWO
  KONIEC
  N − 1
KONIEC
```

---

# Plansze 9 × 9 dla starszych, poziom 4 (dla 12-latka) (3/4)

### 9. Fale
Każda fala jest o 1 wyższa od poprzedniej. Wysokość fali to N. Najlepsze rozwiązanie: 12 kart. ★★★ za 12, ★★ za 13–14, ★ za więcej.
```plansza
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
L L L L L L * * L
L L L L * * . . L
L L * * . . . . L
* * . . . . . . L
> * * * * * * * *
```
```rozwiazanie
N = 1
POWTÓRZ ×4
  SKRĘĆ W LEWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W LEWO, IDŹ, N + 1
KONIEC
```

### 10. Ślimak
Pierwszy bok ma 8 pól, a każdy następny o 1 mniej. Pętla kończy się sama, gdy N = 0. Najlepsze rozwiązanie: 6 kart. ★★★ za 6, ★★ za 7–8, ★ za więcej.
```plansza
* . . . . . . * .
. . . . . . . . .
. . * . . * . . .
. . . . . . . . .
. . . . * * . . .
. . . . . . . . .
. . * . . . . * .
. . . . . . . . .
^ . . . . . . . .
```
```rozwiazanie
N = 8
DOPÓKI N > 0?
  IDŹ ×N, SKRĘĆ W PRAWO, N − 1
KONIEC
```

### 11. Choinka
Robot idzie w dół zygzakiem, a każdy rząd jest o 1 dłuższy. Wychodzi choinka. Najlepsze rozwiązanie: 13 kart. ★★★ za 13, ★★ za 14–15, ★ za więcej.
```plansza
L L L L > * L L L
L L L * . * L L L
L L L * . . * L L
L L * . . . * L L
L L * . . . . * L
L * . . . . . * L
L * . . . . . . *
* . . . . . . . *
* L L L L L L L L
```
```rozwiazanie
N = 1
POWTÓRZ ×4
  IDŹ ×N, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO, N + 1
  IDŹ ×N, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W LEWO, N + 1
KONIEC
```

### 12. Kwadrat w kwadracie
Kwadrat o boku N, krok w środek po skosie i kwadrat o 2 mniejszy. Najlepsze rozwiązanie: 12 kart. ★★★ za 12, ★★ za 13–14, ★ za więcej.
```plansza
* . . . . . . . *
. * . . . . . * .
. . * . . . * . .
. . . * . * . . .
. . . * * . . . .
. . * * . * . . .
. * * . . . * . .
* * . . . . . * .
^ . . . . . . . *
```
```rozwiazanie
N = 8
DOPÓKI N > 0?
  POWTÓRZ ×4
    IDŹ ×N, SKRĘĆ W PRAWO
  KONIEC
  IDŹ, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, N − 2
KONIEC
```

---

# Plansze 9 × 9 dla starszych, poziom 4 (dla 12-latka) (4/4)

### 13. Zmierz i skręć
Idź do klocka i licz kroki w N. Potem skręć w prawo i zrób IDŹ ×N. Warianty pól ?: 1) · · # S · ·; 2) # S · · · ·; 3) · · · · # S. Najlepsze rozwiązanie: 6 kart. ★★★ za 6, ★★ za 7–8, ★ za więcej.
```plansza
? . . . . . . . .
. . . . . . . ? .
? . . . . . . . .
. . . . . ? . . .
. . . . . . . . .
. . . . . . . . .
? . . . . . . . .
. ? . . . . . . .
^ . . . . . . . .
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
IDŹ ×N
```

### 14. Zejdź po schodach
Wejdź na górę do klocka i licz piętra. Potem zejdź po tylu schodkach, ile było pięter. Warianty pól ?: 1) · # · · S ·; 2) # · · · · S; 3) · · # S · ·. Najlepsze rozwiązanie: 12 kart. ★★★ za 12, ★★ za 13–14, ★ za więcej.
```plansza
. . . . . . . . .
? . . . . . . . .
? . . . . . . . .
. . . . . . . . .
? . . . . . . . .
. . . . . . . . .
. . . . . . . . .
. . . . . . . . .
^ . . ? . ? ? . .
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > 0?
  IDŹ, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, N − 1
KONIEC
```

### 15. Skarb i wieża
Licz kroki do pierwszego skarbu. Drugi skarb leży nad nim, tyle pól w górę, ile było kroków. Warianty pól ?: 1) S · · · · S; 2) · S · · S ·; 3) · · S S · ·. Najlepsze rozwiązanie: 7 kart. ★★★ za 7, ★★ za 8–9, ★ za więcej.
```plansza
. . . . . . . . .
. . . . . . . . .
. . . . . . . ? .
. . . . . . . . .
. . . . . ? . . .
. . . . . . . . .
. . . . . . . . .
. . ? . . . . . .
> . ? . . ? . ? .
```
```rozwiazanie
DOPÓKI NIE SKARB?
  IDŹ, N + 1
KONIEC
IDŹ, SKRĘĆ W LEWO
IDŹ ×N
```

### 16. Połowa drogi
Idź do klocka i licz kroki. Wróć, ale tylko w połowę drogi: za każdy krok odejmij 2. Warianty pól ?: 1) · S · # ·; 2) S · # · ·; 3) · S · · #. Najlepsze rozwiązanie: 9 kart. ★★★ za 9, ★★ za 10–11, ★ za więcej.
```plansza
. . . . . . . . .
. . . . . . . . .
. . . . . . . . .
. . . . . . . . .
> ? . ? ? . . ? ?
. L . L . L . L .
. . . . . . . . .
. . . . . . . . .
. . . . . . . . .
```
```rozwiazanie
DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ
DOPÓKI N > 0?
  IDŹ, N − 2
KONIEC
```
