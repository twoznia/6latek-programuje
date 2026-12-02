# Plansze 9 × 9 dla starszych, poziom 9 (W PRZECIWNYM RAZIE) (1/4)

Kółko to START, a trójkąt pokazuje, gdzie Robot patrzy. Rozwiązanie (na dole karty) jest zapisane tekstem: wcięcie to wnętrze pętli, pytania albo przepisu. Pola ? i warianty: S skarb, · puste, # klocek, L lawa, K kałuża, pola ? czytamy od lewej do prawej, z góry na dół. Program ma zadziałać w każdym wariancie.

### 1. Most albo objazd
Na polu ? raz jest droga, a raz lawa. JEŚLI przed tobą WOLNE?, idź prosto do skarbu. W PRZECIWNYM RAZIE idź objazdem z prawej. Masz tylko 10 kart. Warianty pól ?: 1) ·; 2) L.
```plansza
. . . * . . # L .
. . . . . . . . .
. . . . . . . . .
. # . . . . # . L
L . . . . . . L .
. L . . . . # L .
. . . . . . . . #
. . . ? . . # L .
. . . ^ . . . . .
```
```kod
JEŚLI WOLNE?
  IDŹ ×8
W PRZECIWNYM RAZIE
  SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×8, SKRĘĆ W LEWO, IDŹ
KONIEC
```

### 2. W lewo czy w prawo?
Idź do końca korytarza. Skarb raz jest z lewej, a raz z prawej. JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Potem idź do końca. Masz tylko 11 kart. Warianty pól ?: 1) S L L L L L L L; 2) L · · · · · · S.
```plansza
? . ? ? ? ? ? ? ?
L . L L L L L L L
L . L L L L L L L
L . L L L L L L L
L . L L L L L L L
L . L L L L L L L
L . L L L L L L L
L . L L L L L L L
L ^ L L L L L L L
```
```kod
DOPÓKI WOLNE?
  IDŹ
KONIEC
JEŚLI WOLNE W LEWO?
  SKRĘĆ W LEWO
W PRZECIWNYM RAZIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC
```

### 3. Kałuża czy droga?
Na polach ? czasem są kałuże. Przy każdym polu zapytaj: JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE IDŹ. I tak, dopóki nie dojdziesz do ściany. Masz tylko 7 kart. Warianty pól ?: 1) · · K · · · ·; 2) · K · · K · ·; 3) · · · · · · K.
```plansza
. . . L . L . . .
. . . # . . L . .
. . . . . . . . .
> ? ? ? ? ? ? ? *
. . . . . . . . .
. . . . . . . # .
L . L . . . . . L
. . . . . . . L .
. . . . . # . . .
```
```kod
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### 4. Klocek czy droga?
Klocek obejdź górą. W PRZECIWNYM RAZIE po prostu IDŹ. Dopóki nie dojdziesz do ściany. Masz tylko 13 kart. Warianty pól ?: 1) · # · · # · ·; 2) · · · # · · ·; 3) · · · · · # ·.
```plansza
. . . . . . # . .
L . . . L . . . .
. . . . . . L . .
. . . . . . # # .
. . . . . . . L .
L # L . . . . . .
. . . . . . . . .
. . . . . . . . .
> ? ? ? ? ? ? ? *
```
```kod
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

---

# Plansze 9 × 9 dla starszych, poziom 9 (W PRZECIWNYM RAZIE) (2/4)

### 5. Kałuże w rzędzie
Ten sam program musi przejść każdy rząd kałuż. Masz tylko 7 kart. Warianty pól ?: 1) · · · · · K ·; 2) K · · · · · K; 3) K · · · · · ·; 4) K · · · K · ·.
```plansza
# # L . L . # . .
. . . . . . . . .
> ? ? ? ? ? ? ? *
. . . . . . . . .
. . # . . . . . .
. . . . . . # . .
. # . L . # . . .
. . . L L . . . .
. . . . L L . L L
```
```kod
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### 6. Skarby po bokach
Idź w górę. W każdym rzędzie skarb leży z lewej albo z prawej, a z drugiej strony jest lawa. Weź skarb i wróć na środek. Masz tylko 16 kart. Warianty pól ?: 1) S L S L L S S L S L L S L S S L; 2) L S L S L S L S L S L S S L S L; 3) S L L S L S L S L S L S L S S L.
```plansza
. . ? . ? . # . .
. . ? . ? . . # .
. . ? . ? . . . .
. . ? . ? . L . .
. . ? . ? . . L L
. . ? . ? . . . .
. . ? . ? . . . .
. . ? . ? . . . .
# . . ^ . . . . L
```
```kod
POWTÓRZ ×8
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

### 7. Skarby nad i pod
Idź w prawo. Skarb leży nad tobą albo pod tobą. Dla robota „nad” to „w lewo”. Masz tylko 16 kart. Warianty pól ?: 1) S L L L L S S S; 2) S S L S L L S L; 3) S L S L L S L S.
```plansza
. . . L # L L L .
. . . . . . . L .
. . . . . # . . .
. . ? . ? . ? . ?
> . . . . . . . .
. . ? . ? . ? . ?
. . . . . . . # .
. . L L . . . . .
. # . . # . . . .
```
```kod
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

### 8. Klocki w rzędzie
Ile klocków i gdzie? Za każdym razem inaczej. Masz tylko 13 kart. Warianty pól ?: 1) · · # · · · ·; 2) · · · · # · ·; 3) · # · · · · ·; 4) # · # · · · #.
```plansza
. # . . L . # . L
. . # . . . . . .
. . # . . L . . L
. L . . . . . L .
. # . . . . . . .
L . . . . . . . .
. . . . . . . . .
. . . . . . . . .
> ? ? ? ? ? ? ? *
```
```kod
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

---

# Plansze 9 × 9 dla starszych, poziom 9 (W PRZECIWNYM RAZIE) (3/4)

### 9. Ślimak w prawo
Ścieżka kręci się jak ślimak. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Skarb leży raz w środku drogi, a raz na końcu. Masz tylko 8 kart. Warianty pól ?: 1) S ·; 2) · S.
```plansza
. . . . . . . . .
. L L L L L L L .
. L . . . . . L .
. L . L L L . L .
. L . L ? L . L .
. L . L . L . L .
. L . L . . . L .
. L . L L L L L .
^ L . . . . ? . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

### 10. Ślimak w lewo
Ten ślimak kręci się w drugą stronę. Przerób program z poprzedniej gry. Masz tylko 8 kart. Warianty pól ?: 1) · S; 2) S ·.
```plansza
. . . . . . . . <
. L L L L L L L L
. L . . . . . . .
. L . L L L L L .
. L . L ? . . L .
. L ? L L L . L .
. L . . . . . L .
. L L L L L L L .
. . . . . . . . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W LEWO
  KONIEC
KONIEC
IDŹ
```

### 11. Ślimak z kałużami
Najpierw zapytaj o kałużę. W PRZECIWNYM RAZIE zrób to, co w ślimaku: idź albo skręć. To JEŚLI w środku W PRZECIWNYM RAZIE. Masz tylko 12 kart. Warianty pól ?: 1) K K; 2) · ·; 3) · K.
```plansza
. . . . . . . . .
. L L L L L L L .
. L . . . . . L .
. L . L L L . L .
? L . L * L . L .
. L . L . L . L .
. L . L . ? . L .
. L . L L L L L .
^ L . . . . . . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    JEŚLI WOLNE?
      IDŹ
    W PRZECIWNYM RAZIE
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

### 12. Kręta ścieżka
Ścieżka skręca raz w lewo, raz w prawo. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE zapytaj jeszcze raz: wolne w lewo? To skręć w lewo, a jak nie, w prawo. Masz tylko 12 kart. Warianty pól ?: 1) S ·; 2) · S.
```plansza
L L L . . . . L L
L L L . L L . ? L
L L L . . . L L L
L L L L L . . L L
L L L L L L . L L
L L L L L L . ? .
L L L L L L L L .
L . . . L L L . .
> . L . . . . . L
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    JEŚLI WOLNE W LEWO?
      SKRĘĆ W LEWO
    W PRZECIWNYM RAZIE
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

---

# Plansze 9 × 9 dla starszych, poziom 9 (W PRZECIWNYM RAZIE) (4/4)

### 13. Kałuża, klocek albo droga
Trzy możliwości. JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE zapytaj: klocek? Obejdź go. A jak nie, IDŹ. Masz tylko 17 kart. Warianty pól ?: 1) · · · · · · K; 2) # · # · · K ·; 3) · · K · · · ·; 4) · K · · · · ·.
```plansza
. . . . . . . L .
. # . . # . . . .
. . . . . . L . .
. . . # L . . L .
# . . L . L . . .
. . . . . L . . .
. . . . . . . . .
. . . . . . . . .
> ? ? ? ? ? ? ? *
```
```kod
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    JEŚLI KLOCEK?
      SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
    W PRZECIWNYM RAZIE
      IDŹ
    KONIEC
  KONIEC
KONIEC
```

### 14. Długa kręta ścieżka
Dłuższa ścieżka i więcej prób. Program z gry 12 wystarczy? Masz tylko 12 kart. Warianty pól ?: 1) S ·; 2) · S.
```plansza
? L L L L L L L L
. L L L L L L L L
. . L L L L L L L
L . . L L L L L L
L L . . . . L L L
L L L L L . . . .
. . . L L L L L .
. L . L . . . L ?
^ L . . . L . . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    JEŚLI WOLNE W LEWO?
      SKRĘĆ W LEWO
    W PRZECIWNYM RAZIE
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

### 15. Kręta ścieżka z kałużami
Kałuża? SKOCZ. W PRZECIWNYM RAZIE: wolne? IDŹ. W PRZECIWNYM RAZIE: wolne w lewo? Skręć w lewo, a jak nie, w prawo. Ile kart KONIEC trzeba? Na poziomie 10 będzie krócej. Masz tylko 16 kart. Warianty pól ?: 1) S · · K; 2) S K · K; 3) · K S K.
```plansza
L L L L L L L L L
L L L L L L L L L
L L L L L L L L L
L L . ? L L L L L
. ? . L L . ? . .
. L L . . . L L .
. . . . L L . ? .
L L L L . . . L L
> . . . . L L L L
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    JEŚLI WOLNE?
      IDŹ
    W PRZECIWNYM RAZIE
      JEŚLI WOLNE W LEWO?
        SKRĘĆ W LEWO
      W PRZECIWNYM RAZIE
        SKRĘĆ W PRAWO
      KONIEC
    KONIEC
  KONIEC
KONIEC
IDŹ
```

### 16. Labirynt prawej ręki
Trzymaj prawą rękę na ścianie: po każdym kroku, JEŚLI w prawo jest wolne, skręć w prawo. W PRZECIWNYM RAZIE kręć się w lewo, dopóki przed tobą nie jest wolne. Część ścian (pola ?) za każdym razem stoi inaczej. Masz tylko 11 kart. Warianty pól ?: 1) # # #; 2) # · #.
```plansza
* # . . . . . . .
. # . # . # # # #
. . . ? . . . . .
# # # # # # # # .
. . . . . . . # .
. # ? # # # . # .
. . . # . # . . .
? # . # . # # # .
> . . # . . . . .
```
```kod
DOPÓKI NIE SKARB?
  IDŹ
  JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO
  W PRZECIWNYM RAZIE
    DOPÓKI NIE WOLNE?
      SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```
