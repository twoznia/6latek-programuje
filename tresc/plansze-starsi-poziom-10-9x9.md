# Plansze 9 × 9, poziom 10 dla starszych (1/4)

Kółko to START, trójkąt pokazuje, gdzie Robot patrzy. Rozwiązanie na dole karty jest zapisane tekstem: wcięcie to wnętrze pętli, pytania albo przepisu. Gwiazdki: „Najlepiej: N kart” to najkrótszy znany program; więcej kart = mniej gwiazdek (liczą się karty poleceń z KONIEC i NIE, bez liczb). Warianty pól ? (od lewej do prawej, z góry na dół): S skarb, · puste, # klocek, L lawa, K kałuża. Program ma zadziałać w każdym wariancie.

### 1. Kałuża, lawa albo nic
Na polach ? jest kałuża, lawa albo nic. JEŚLI KAŁUŻA?, SKOCZ. A JEŚLI LAWA?, obejdź ją z prawej. W PRZECIWNYM RAZIE IDŹ ×2. Robot robi tylko pierwszą pasującą gałąź. Warianty pól ?: 1) K L K ·; 2) · L K ·; 3) K K L K; 4) K K K ·. Najlepiej: 15 kart = ★★★, 16–17 = ★★.
```plansza
L . * . . . L . L
. . ? . . . . # .
. . . . . # L # .
. # ? . . . . L .
. . . . . . # . .
. . ? . . . . L .
. . . . . . . . #
. . ? . . . . . .
. . ^ . . L . . .
```
```kod
POWTÓRZ ×4
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI LAWA?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×2, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO
  W PRZECIWNYM RAZIE
    IDŹ ×2
  KONIEC
KONIEC
```

### 2. Prosto, w lewo albo w prawo
JEŚLI WOLNE?, IDŹ. A JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Jedna karta KONIEC zamyka wszystkie pytania. Warianty pól ?: 1) · S; 2) S ·. Najlepiej: 10 kart = ★★★, 11–12 = ★★.
```plansza
L L L L L L L L L
L L L L L L L L L
L L . . . L L L L
L L . L . L L L L
. . . L ? L L L L
. L L . . L L L L
. . L . L L . . .
L . L . L . . L .
> . L . . . L L ?
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

### 3. Z lewej, z prawej albo wcale
Skarb z lewej, z prawej albo wcale. Tu W PRZECIWNYM RAZIE nie trzeba. Warianty pól ?: 1) L L L S S L L L; 2) S L L S L S L L; 3) L L S L L L L L. Najlepiej: 16 kart = ★★★, 17–18 = ★★.
```plansza
# . . . ? . ? . L
. . . L . . . L .
. . # . ? . ? . .
. L . . . . . . .
L . . . ? . ? . .
. . L # . . . . .
L . . . ? . ? . .
. . L . . . . . L
. . . L . ^ . . .
```
```kod
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

### 4. Kałuża, klocek albo droga
Jak gra 13 z poziomu 9, ale z A JEŚLI. Warianty pól ?: 1) · · # · K · ·; 2) K · K · · # ·; 3) · # · K · · ·. Najlepiej: 15 kart = ★★★, 16–17 = ★★.
```plansza
. L . . . . . . .
# . . . . . . . .
. . . # # . L . .
. . L . . . L . L
. . . . . . L . .
. # . . # . . . .
. . . . . . . . .
. . . . . . . . .
> ? ? ? ? ? ? ? *
```
```kod
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

---

# Plansze 9 × 9, poziom 10 dla starszych (2/4)

### 5. Kręta ścieżka z kałużami
Cztery pytania po kolei: kałuża? SKOCZ. A JEŚLI wolne? IDŹ. A JEŚLI wolne w lewo? Skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Warianty pól ?: 1) · K S ·; 2) S · · K; 3) · K S K; 4) S K · K. Najlepiej: 12 kart = ★★★, 13–14 = ★★.
```plansza
L . . . L L L L L
L . L . . . . L L
? . L L L L . . L
L L L L L L L ? L
L L L L L L L . ?
L L L L L L L L .
L L L L L L L L .
. . . L L L . . .
^ L . . . ? . L L
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

### 6. Ślimak z kałużami
Kałuża? SKOCZ. A JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Warianty pól ?: 1) K K; 2) · ·; 3) K ·; 4) · K. Najlepiej: 10 kart = ★★★, 11–12 = ★★.
```plansza
. . . . . . ? . .
. L L L L L L L .
. L . . . . . L .
. L . L L L . L .
. L . L * . . L .
. L ? L L L L L .
. L . . . . . . .
. L L L L L L L L
. . . . . . . . <
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

### 7. Ślimak w lewo z kałużami
Ślimak kręci się w lewo. Którą kartę trzeba zmienić? Warianty pól ?: 1) K ·; 2) · K; 3) K K; 4) · ·. Najlepiej: 10 kart = ★★★, 11–12 = ★★.
```plansza
. . ? . . . . . <
. L L L L L L L L
. L . . . . . . .
. L . L L L L L .
. L . L * . . L .
. L . L L L ? L .
. L . . . . . L .
. L L L L L L L .
. . . . . . . . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W LEWO
  KONIEC
KONIEC
IDŹ
```

### 8. Długa kręta ścieżka
Dłuższa ścieżka, a program ten sam co w grze 2. Warianty pól ?: 1) S ·; 2) · S. Najlepiej: 10 kart = ★★★, 11–12 = ★★.
```plansza
L . . . . . L L L
. . L L L . L L L
. L L L L . . L L
. L L L L L . . ?
? L L L L L L L .
L L L L . . . L .
L L . . . L . . .
. . . L L L L L L
^ L L L L L L L L
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

---

# Plansze 9 × 9, poziom 10 dla starszych (3/4)

### 9. Skarby nad, pod albo wcale
Idź w prawo. Skarb jest nad tobą, pod tobą albo go nie ma. Warianty pól ?: 1) S L L L L L S L; 2) L L L S S S L L; 3) L S S L L L L S; 4) S L L S L L S L. Najlepiej: 16 kart = ★★★, 17–18 = ★★.
```plansza
. # . . . . # . .
. # . . L L . . .
. . # L # . . . .
. . . . . . . # .
. . ? . ? . ? . ?
> . . . . . . . .
. . ? . ? . ? . ?
. # . . . . . . .
. # . . . . . . .
```
```kod
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

### 10. Pułapki na drodze
Więcej pułapek i więcej prób. Ten sam program co w grze 1. Warianty pól ?: 1) L K K ·; 2) · L · ·; 3) K · L K; 4) · L L K; 5) · K K ·. Najlepiej: 15 kart = ★★★, 16–17 = ★★.
```plansza
* . . . # # L . .
? . . . # # . L .
. . . . . . . . .
? . . . # . . . .
. . . . . . . . #
? . . . . . . L .
. . . . . # # . .
? . . . # L . . L
^ . . . . L . # .
```
```kod
POWTÓRZ ×4
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI LAWA?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×2, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO
  W PRZECIWNYM RAZIE
    IDŹ ×2
  KONIEC
KONIEC
```

### 11. Więcej prób
Skarb leży z lewej, z prawej albo go nie ma. Ten sam program musi zadziałać w każdej próbie. Warianty pól ?: 1) S L L S L L L L; 2) L L L S L L L S; 3) L S L S S L L L; 4) L S L L S L L L; 5) L L S L L L L S. Najlepiej: 16 kart = ★★★, 17–18 = ★★.
```plansza
. . . . ? . ? . #
. . . L . . . # .
L . . . ? . ? . L
. # . . . . . . .
# . . . ? . ? . .
. . . . . . . L #
. . . . ? . ? . .
. L . # . . . . .
# . . L . ^ . . .
```
```kod
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

### 12. Kałuże i klocki
Dłuższy tor przeszkód. Kolejność pytań: najpierw kałuża, potem klocek. Warianty pól ?: 1) · # · · · # ·; 2) · · · · # · ·; 3) K · · · · · ·; 4) · · · · K · K; 5) · · # · # · ·. Najlepiej: 15 kart = ★★★, 16–17 = ★★.
```plansza
L . . . # . . L .
. . . . . . L . .
L . L L . . . . .
# . . . . . . L .
L . L # . . . . .
. . L # . # . . L
. . . . . . . . #
. . . . . . . . .
> ? ? ? ? ? ? ? *
```
```kod
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

---

# Plansze 9 × 9, poziom 10 dla starszych (4/4)

### 13. Labirynt prawej ręki
Prawa ręka na ścianie, cztery pytania po kolei: JEŚLI wolne w prawo? Skręć w prawo i idź. A JEŚLI wolne? Idź prosto. A JEŚLI wolne w lewo? Skręć w lewo i idź. W PRZECIWNYM RAZIE to ślepy zaułek: obróć się. Część ścian (pola ?) za każdym razem stoi inaczej. Warianty pól ?: 1) # # #; 2) # · #. Najlepiej: 14 kart = ★★★, 15–16 = ★★.
```plansza
* . . . . . . . .
# # # # . # # # .
. . . ? . # . . .
. # . # # # . # ?
. # . . . # . . .
. # # # . # ? # .
. . . # . # . . .
# # . # . # . # .
> . . # . . . # .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ
  A JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ
  W PRZECIWNYM RAZIE
    OBRÓĆ SIĘ
  KONIEC
KONIEC
IDŹ
```

### 14. Labirynt lewej ręki
Teraz lewa ręka na ścianie. Zamień strony w pytaniach i skrętach. Warianty pól ?: 1) # # #; 2) # · #. Najlepiej: 14 kart = ★★★, 15–16 = ★★.
```plansza
. # . . . . . # .
. # . # . # . # .
. # . # . # . . .
. # . # . # # # .
. # . # . # . . .
. # . # . # . # #
. . . ? . # . . .
# # ? # . # ? # .
> . . . . # * . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ
  A JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ
  W PRZECIWNYM RAZIE
    OBRÓĆ SIĘ
  KONIEC
KONIEC
IDŹ
```

### 15. Labirynt z drzwiami
Na polach ? są drzwi: raz otwarte, raz zamknięte. Program musi znaleźć skarb w każdym labiryncie. Warianty pól ?: 1) # # # #; 2) # # # ·; 3) # # · #. Najlepiej: 14 kart = ★★★, 15–16 = ★★.
```plansza
. . . # . . . . .
. # . # . # # # .
. # . . . . . # .
. # # # # # # # .
. . . . * ? . . .
# # ? # # # . # ?
. . . . . # . . .
. # # # . # # # .
^ ? . . . . . . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ
  A JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ
  W PRZECIWNYM RAZIE
    OBRÓĆ SIĘ
  KONIEC
KONIEC
IDŹ
```

### 16. Wielka zagadka
Cztery różne labirynty i jeden program. Którą ręką do ściany? Warianty pól ?: 1) # # # · #; 2) # # · # #; 3) # # · # ·; 4) # · # # #. Najlepiej: 14 kart = ★★★, 15–16 = ★★.
```plansza
. . . . . . . # *
. # # # # # . # .
. # . . . # . ? .
. # . # . # . # .
. ? . # . # . . .
. # . # . # # # #
. . . ? . . . . .
? # # # # # ? # .
> . . . . . . . .
```
```kod
DOPÓKI NIE SKARB?
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ
  A JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ
  W PRZECIWNYM RAZIE
    OBRÓĆ SIĘ
  KONIEC
KONIEC
IDŹ
```
