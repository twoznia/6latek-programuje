# Plansze 13 × 13 dla starszych, poziom 5 (dla początkującego programisty) (1/2)

Kółko to START, a trójkąt pokazuje, gdzie Robot patrzy. Rozwiązanie (na dole karty) jest zapisane tekstem: wcięcie to wnętrze pętli, pytania albo przepisu. Pola ? i warianty: S skarb, · puste, # klocek, L lawa, K kałuża, pola ? czytamy od lewej do prawej, z góry na dół. Program ma zadziałać w każdym wariancie. „Najlepsze rozwiązanie: N kart” to najkrótszy znany program (liczą się karty poleceń z KONIEC i NIE, bez liczb): ★★★ za N kart, ★★ za 1–2 więcej, ★ za więcej.

### 1. Długa kręta ścieżka
Nowa ścieżka, ten sam pomysł: jeśli przed tobą zamknięte I w lewo wolne, skręć w lewo. Tak samo w prawo. Warianty pól ?: 1) · S; 2) S ·. Najlepsze rozwiązanie: 12 kart. ★★★ za 12, ★★ za 13–14, ★ za więcej.
```plansza
L . . . L L L L L L L L L
. . L . . . L L L L L L L
. L L L L . L L L L L L L
. L L L L . . . . . . L L
. L . . . L L L L L . L L
. L . L . . . L L L . . L
. L . . L L . L L L L ? L
. L L . L . . L L L L L L
. . . ? L . L L L L L L L
L L L L L . L L L L L L L
L . . . L . . L L L L L L
. . L . . L . L L L L L L
^ L L L . . . L L L L L L
```
```kod
DOPÓKI NIE SKARB?
  IDŹ
  JEŚLI NIE WOLNE? I WOLNE W LEWO?
    SKRĘĆ W LEWO
  NIE
  KONIEC
  JEŚLI NIE WOLNE? I WOLNE W PRAWO?
    SKRĘĆ W PRAWO
  NIE
  KONIEC
KONIEC
IDŹ
```

### 2. Idź za ścieżką
Krócej: jeśli wolne, IDŹ. Jeśli nie, a w lewo wolne, skręć w lewo. W każdym innym razie skręć w prawo. Warianty pól ?: 1) S ·; 2) · S. Najlepsze rozwiązanie: 12 kart. ★★★ za 12, ★★ za 13–14, ★ za więcej.
```plansza
L . . . . L L L L L L L L
. . L L . . L L L L L L L
. L L L L . L L L L L L L
. L L L L . . L L L L L L
. . L L L L . L L L L L L
L . . L L . ? L . . . L L
L L . . L . L . . L . . L
L L L . L . L . L L L . L
L L . . L . L . L L . . L
L L . L . . L . L L . L L
L L . L . L L . L ? . L L
L . . L . . . . L L L L L
> . L L L L L L L L L L L
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  NIE
    JEŚLI WOLNE W LEWO?
      SKRĘĆ W LEWO
    NIE
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

### 3. Więcej kałuż
Kręta ścieżka z kałużami. Kałużę przeskocz, a potem pytaj o skręty. Warianty pól ?: 1) · S; 2) S ·. Najlepsze rozwiązanie: 16 kart. ★★★ za 16, ★★ za 17–18, ★ za więcej.
```plansza
L L L . . . K . L L L L L
. . K . L L L . L L L L L
. L L L L . . . L L L L L
. L L L . . L L L L L L L
. L L L . L L L L L . ? L
. L . ? . L L L L L . L L
. L . L L L L L L L . . .
. L . . L L L L L L L L .
. . L . L L L L L L . . .
L . L . L L L L L . . L L
. . L . L L L L L . L L L
. L L . . . L L . . L L L
^ L L L L . . K . L L L L
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  NIE
    IDŹ
  KONIEC
  JEŚLI NIE WOLNE? I WOLNE W LEWO?
    SKRĘĆ W LEWO
  NIE
  KONIEC
  JEŚLI NIE WOLNE? I WOLNE W PRAWO?
    SKRĘĆ W PRAWO
  NIE
  KONIEC
KONIEC
IDŹ
```

### 4. Nowe przeszkody
Cztery różne rzędy przeszkód i jeden program. Kałużę przeskocz, lawę LUB klocek obejdź przepisem A. Warianty pól ?: 1) # · · K · · K · · L ·; 2) # · · L · · · # · · ·; 3) · · · · L · L · L · L; 4) · · L · K · · K · · K. Najlepsze rozwiązanie: 18 kart. ★★★ za 18, ★★ za 19–20, ★ za więcej.
```plansza
. L . . . . . . . . . . L
. . . L . L . L . L . . .
. . L . L . . . . . . . .
. . . . L . . L . . . . .
L . . L . . . . . . . L .
. . . . . . L L . . . . .
L . . . . . . L . . L . .
. . . . . . . . . L . . L
. . . . . . . . L . . . L
. . . . . . . . . L L . .
. . . . . . . . . . . . .
> ? ? ? ? ? ? ? ? ? ? ? *
L L . . L L . . L . . . .
```
```kod
PRZEPIS A
  SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
KONIEC
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  NIE
    JEŚLI LAWA? LUB KLOCEK?
      ZRÓB A
    NIE
      IDŹ
    KONIEC
  KONIEC
KONIEC
```

---

# Plansze 13 × 13 dla starszych, poziom 5 (dla początkującego programisty) (2/2)

### 5. Nowy labirynt
Prawa ręka na ścianie. Część ścian (pola ?) za każdym razem stoi inaczej. Warianty pól ?: 1) # # # # # #; 2) # # # · · ·. Najlepsze rozwiązanie: 11 kart. ★★★ za 11, ★★ za 12–13, ★ za więcej.
```plansza
. . . . . . . . . ? . . *
. # # # . # # # . # . # ?
. # . # . . . # . ? . . .
. # . # # # . # . # . # .
. . . . . ? . # . # . # .
# # . # ? # . # . # # # .
. . . # . . . # . . . # .
. # # # . # # # # # . # .
. # . . . ? . . . . . # .
. # . # # # . # # # # # .
. # . # . # . # . . . . .
# # . # . # . # # # . # .
> . . # . . . . . . . # .
```
```kod
DOPÓKI NIE SKARB?
  IDŹ
  JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO
  NIE
    DOPÓKI NIE WOLNE?
      SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

### 6. Labirynt w lewo
Lewa ręka na ścianie. Napisz program sam, zanim zajrzysz do rozwiązania. Warianty pól ?: 1) # # # # # ·; 2) # # # · # #. Najlepsze rozwiązanie: 11 kart. ★★★ za 11, ★★ za 12–13, ★ za więcej.
```plansza
. . . . . . . . . . . ? .
. # # # # # # # # # . # .
. . . ? * . . . . # . ? .
# # . # # # # # . # . # .
. . . # . . . # . # . . .
. # # # . # . # . # ? # .
. . . . . # . # . # . . .
# # ? # # # . # . # . # #
. . . . . . . # . # . # .
. # # # # # # # . # . # .
. # . . . # . . . # . # .
. # . # ? # . # . # . # .
^ # . . . . . # . . . . .
```
```kod
DOPÓKI NIE SKARB?
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO
  NIE
    DOPÓKI NIE WOLNE?
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

### 7. Więcej drzwi
Więcej pól ? i 3 różne labirynty. Program ten sam. Warianty pól ?: 1) # # # # # # #; 2) # · # # # # #; 3) # · · # · # #. Najlepsze rozwiązanie: 11 kart. ★★★ za 11, ★★ za 12–13, ★ za więcej.
```plansza
. . . . . # . . . . . # .
. # # # . # . # . # . # .
. . . # . . . # . # . . .
? # . # # # # # . # ? # .
. . . # . . . . . # . . .
. # ? # . # # # # # # # #
. # * # . . . . . # . . .
. # . # # # # # . # . # .
. # . ? . . . # . ? . # .
. # . # . # . # . # . # .
. . . ? . # . ? . . . # .
# # # # . # . # # # # # .
> . . . . # . . . . . . .
```
```kod
DOPÓKI NIE SKARB?
  IDŹ
  JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO
  NIE
    DOPÓKI NIE WOLNE?
      SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```

### 8. Największa zagadka
4 labirynty, dużo drzwi i jeden program. Warianty pól ?: 1) # # # # # # # ·; 2) # # # # · # # ·; 3) # # # · # · # #; 4) # # # · · · # #. Najlepsze rozwiązanie: 11 kart. ★★★ za 11, ★★ za 12–13, ★ za więcej.
```plansza
. . . . . . . . . . . ? .
. # # # # # ? # . # . # .
. . . . . . * # . ? . . .
. # # # # # # # . # # # #
. # . . . . . # . . . . .
. # . # # # . # . # # # .
. # . . . # . # . ? . . .
# # ? # . # . # # # . # .
. . . . . ? . . . . . # .
. # # # # # # # # # ? # .
. ? . . . . . # . . . . .
. # . # . # # # . # # # #
^ # . # . . . . . . . . .
```
```kod
DOPÓKI NIE SKARB?
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO
  NIE
    DOPÓKI NIE WOLNE?
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ
```
