# Gra online, poziom 10 (A JEŚLI)

Źródło gier poziomu 10 w grze online i w druku (`plansze-starsi-poziom-10-*`). Plik robi `narzedzia/generatory/poziom9_10.py`.

Nowe na tym poziomie: karta **A JEŚLI** z pytaniem (po angielsku *else if*). Kładziemy ją w JEŚLI … KONIEC, przed W PRZECIWNYM RAZIE. Robot pyta po kolei: JEŚLI, potem każde A JEŚLI. Robi karty tylko pierwszej gałęzi z odpowiedzią TAK, a gdy wszędzie jest NIE, karty po W PRZECIWNYM RAZIE. Cały łańcuch zamyka jedna karta KONIEC, więc program jest krótszy niż JEŚLI w środku W PRZECIWNYM RAZIE. Kolejność pytań ma znaczenie.

## Plansza 5 × 5

### Zestaw A: Trzy drogi
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 1. Kałuża, lawa albo nic
Na polach ? jest kałuża, lawa albo nic. JEŚLI KAŁUŻA?, SKOCZ. A JEŚLI LAWA?, obejdź ją z prawej. W PRZECIWNYM RAZIE IDŹ ×2. Robot robi tylko pierwszą pasującą gałąź. Masz tylko 15 kart.
```plansza
. . . * .
. . . ? .
. . . . .
. L . ? .
. . . ^ .
```
```ustawienia
limit: 15
warianty: L. .L .K
```
```rozwiazanie
POWTÓRZ ×2
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI LAWA?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×2, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO
  W PRZECIWNYM RAZIE
    IDŹ ×2
  KONIEC
KONIEC
```

#### 2. Prosto, w lewo albo w prawo
JEŚLI WOLNE?, IDŹ. A JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Jedna karta KONIEC zamyka wszystkie pytania. Masz tylko 10 kart.
```plansza
L L . . .
L . ? L .
L . L L ?
. . L L L
^ L L L L
```
```ustawienia
limit: 10
warianty: *. .*
```
```rozwiazanie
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

#### 3. Z lewej, z prawej albo wcale
Czasem skarbu nie ma. JEŚLI w lewo wolne, weź skarb z lewej. A JEŚLI w prawo, z prawej. Masz tylko 16 kart.
```plansza
. . ? . ?
. . ? . ?
. . ? . ?
. . ? . ?
. . . ^ .
```
```ustawienia
limit: 16
warianty: LLL*L*L* L*LLL*LL *L*LL*LL
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 4. Kałuża, klocek albo droga
Jak gra 13 z poziomu 9, ale z A JEŚLI. Ile kart KONIEC oszczędzasz? Masz tylko 15 kart.
```plansza
. . # . .
. . . . .
L . . . .
. . . . .
> ? ? ? *
```
```ustawienia
limit: 15
warianty: ..# .K. K..
```
```rozwiazanie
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

### Zestaw B: Ścieżki
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 5. Kręta ścieżka z kałużami
Cztery pytania po kolei: kałuża? SKOCZ. A JEŚLI wolne? IDŹ. A JEŚLI wolne w lewo? Skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Masz tylko 12 kart.
```plansza
. . ? L L
. L ? L L
? L . L L
L . . L L
> . L L L
```
```ustawienia
limit: 12
warianty: .K* *K.
```
```rozwiazanie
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

#### 6. Ślimak z kałużami
Kałuża? SKOCZ. A JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Masz tylko 10 kart.
```plansza
. . . . .
. L L L .
? L * . .
. L L L L
. . . . <
```
```ustawienia
limit: 10
warianty: K .
```
```rozwiazanie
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

#### 7. Ślimak w lewo z kałużami
Ślimak kręci się w lewo. Którą kartę trzeba zmienić? Masz tylko 10 kart.
```plansza
. . . . <
. L L L L
. L * . .
? L L L .
. . . . .
```
```ustawienia
limit: 10
warianty: K .
```
```rozwiazanie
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

#### 8. Długa kręta ścieżka
Dłuższa ścieżka, a program ten sam co w grze 2. Masz tylko 10 kart.
```plansza
L . . . .
L ? L L .
L L . . ?
L . . L L
> . L L L
```
```ustawienia
limit: 10
warianty: .* *.
```
```rozwiazanie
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

### Zestaw C: Skarby i pułapki
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 9. Skarby nad, pod albo wcale
Idź w prawo. Skarb jest nad tobą, pod tobą albo go nie ma. Masz tylko 16 kart.
```plansza
. . . . #
. ? ? ? ?
> . . . .
. ? ? ? ?
. . . . .
```
```ustawienia
limit: 16
warianty: LLLL*LL* *LLLL**L LL*L**LL
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 10. Pułapki na drodze
Więcej pułapek i więcej prób. Ten sam program co w grze 1. Masz tylko 15 kart.
```plansza
. . * . .
. . ? . .
L . . . .
. . ? . .
. . ^ . .
```
```ustawienia
limit: 15
warianty: LL KK .L ..
```
```rozwiazanie
POWTÓRZ ×2
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI LAWA?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×2, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO
  W PRZECIWNYM RAZIE
    IDŹ ×2
  KONIEC
KONIEC
```

#### 11. Więcej prób
Skarb leży z lewej, z prawej albo go nie ma. Ten sam program musi zadziałać w każdej próbie. Masz tylko 16 kart.
```plansza
. . ? . ?
L . ? . ?
# . ? . ?
. L ? . ?
. . . ^ .
```
```ustawienia
limit: 16
warianty: LLL*LLLL L**LL*LL LLL*L*L*
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 12. Kałuże i klocki
Dłuższy tor przeszkód. Kolejność pytań: najpierw kałuża, potem klocek. Masz tylko 15 kart.
```plansza
. . # . .
. # . # #
. . . . .
. . . . .
> ? ? ? *
```
```ustawienia
limit: 15
warianty: K.# .#. K.K #.#
```
```rozwiazanie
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

### Zestaw D: Labirynty
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 13. Labirynt prawej ręki
Prawa ręka na ścianie, cztery pytania po kolei: JEŚLI wolne w prawo? Skręć w prawo i idź. A JEŚLI wolne? Idź prosto. A JEŚLI wolne w lewo? Skręć w lewo i idź. W PRZECIWNYM RAZIE to ślepy zaułek: obróć się. Część ścian (pola ?) za każdym razem stoi inaczej. Masz tylko 14 kart.
```plansza
. . . . .
. # # # .
. . . # .
# # . # .
> . . ? *
```
```ustawienia
limit: 14
warianty: # .
```
```rozwiazanie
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

#### 14. Labirynt lewej ręki
Teraz lewa ręka na ścianie. Zamień strony w pytaniach i skrętach. Masz tylko 14 kart.
```plansza
. . . . .
? # . # .
. . . # .
. # # # .
^ # * . .
```
```ustawienia
limit: 14
warianty: # .
```
```rozwiazanie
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

#### 15. Labirynt z drzwiami
Na polach ? są drzwi: raz otwarte, raz zamknięte. Program musi znaleźć skarb w każdym labiryncie. Masz tylko 14 kart.
```plansza
. . . . .
. # ? # .
. ? * # .
. # . # .
^ # . . .
```
```ustawienia
limit: 14
warianty: ## #. .#
```
```rozwiazanie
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

#### 16. Wielka zagadka
Cztery różne labirynty i jeden program. Którą ręką do ściany? Masz tylko 14 kart.
```plansza
. . . . .
. # . # #
* ? . . .
# # ? # .
> . . . .
```
```ustawienia
limit: 14
warianty: ## #. .# ..
```
```rozwiazanie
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

## Plansza 7 × 7

### Zestaw A: Trzy drogi
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 1. Kałuża, lawa albo nic
Na polach ? jest kałuża, lawa albo nic. JEŚLI KAŁUŻA?, SKOCZ. A JEŚLI LAWA?, obejdź ją z prawej. W PRZECIWNYM RAZIE IDŹ ×2. Robot robi tylko pierwszą pasującą gałąź. Masz tylko 15 kart.
```plansza
* . . . . . .
? . L . # . .
. . # . . . .
? . . . . L .
. . . L . L .
? . . # . . .
^ . . L . . .
```
```ustawienia
limit: 15
warianty: .KL ..K K.K
```
```rozwiazanie
POWTÓRZ ×3
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI LAWA?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×2, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO
  W PRZECIWNYM RAZIE
    IDŹ ×2
  KONIEC
KONIEC
```

#### 2. Prosto, w lewo albo w prawo
JEŚLI WOLNE?, IDŹ. A JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Jedna karta KONIEC zamyka wszystkie pytania. Masz tylko 10 kart.
```plansza
L L L L . . .
L L L L ? L .
L L L . . L .
. . . . L L .
. L L L L L .
. L L L L L .
^ L L L L L ?
```
```ustawienia
limit: 10
warianty: .* *.
```
```rozwiazanie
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

#### 3. Z lewej, z prawej albo wcale
Czasem skarbu nie ma. JEŚLI w lewo wolne, weź skarb z lewej. A JEŚLI w prawo, z prawej. Masz tylko 16 kart.
```plansza
. . . . ? . ?
. . . . . . .
L . . . ? . ?
# . . . . . .
. . . . ? . ?
. # . . . . .
. . L . . ^ .
```
```ustawienia
limit: 16
warianty: L**LLL *LL*LL LL*LL*
```
```rozwiazanie
POWTÓRZ ×3
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 4. Kałuża, klocek albo droga
Jak gra 13 z poziomu 9, ale z A JEŚLI. Ile kart KONIEC oszczędzasz? Masz tylko 15 kart.
```plansza
. . . . . L .
. . . . . . .
. . L L . . .
. . # . . L .
. . . . . . L
. . . . . . .
> ? ? ? ? ? *
```
```ustawienia
limit: 15
warianty: .#.K. K..#. ..#..
```
```rozwiazanie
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

### Zestaw B: Ścieżki
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 5. Kręta ścieżka z kałużami
Cztery pytania po kolei: kałuża? SKOCZ. A JEŚLI wolne? IDŹ. A JEŚLI wolne w lewo? Skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Masz tylko 12 kart.
```plansza
L L L L . ? .
L L L . . L .
L L ? . L L .
L L L L . . ?
L . ? . . L L
. . L L L L L
^ L L L L L L
```
```ustawienia
limit: 12
warianty: K.*. .*.K ..*K
```
```rozwiazanie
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

#### 6. Ślimak z kałużami
Kałuża? SKOCZ. A JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Masz tylko 10 kart.
```plansza
. . . . . L v
. L L L . L .
. L * L . L .
. L . L . L .
. L . ? . L .
. L L L L L .
. . . ? . . .
```
```ustawienia
limit: 10
warianty: K. .K KK
```
```rozwiazanie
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

#### 7. Ślimak w lewo z kałużami
Ślimak kręci się w lewo. Którą kartę trzeba zmienić? Masz tylko 10 kart.
```plansza
. . . . . . .
. L L L L L .
. L . . . L .
. L . L . L .
? L * L . L .
. L L L . L .
. . ? . . L ^
```
```ustawienia
limit: 10
warianty: KK K. ..
```
```rozwiazanie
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

#### 8. Długa kręta ścieżka
Dłuższa ścieżka, a program ten sam co w grze 2. Masz tylko 10 kart.
```plansza
. . . . . L L
. L L L . . L
? . . . L . ?
L L L . L L L
L L . . L L L
L L . L L L L
> . . L L L L
```
```ustawienia
limit: 10
warianty: .* *.
```
```rozwiazanie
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

### Zestaw C: Skarby i pułapki
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 9. Skarby nad, pod albo wcale
Idź w prawo. Skarb jest nad tobą, pod tobą albo go nie ma. Masz tylko 16 kart.
```plansza
. . ? . ? . ?
> . . . . . .
. . ? . ? . ?
. . . . . . .
. . . . # . .
L # # . . . #
. L . . . . .
```
```ustawienia
limit: 16
warianty: *LLLL* LL*L*L L*LLLL
```
```rozwiazanie
POWTÓRZ ×3
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 10. Pułapki na drodze
Więcej pułapek i więcej prób. Ten sam program co w grze 1. Masz tylko 15 kart.
```plansza
. . . * . . .
. . . ? . L .
. . . . . . .
. . . ? . . L
. . . . . . .
L . . ? . . L
. . . ^ . . L
```
```ustawienia
limit: 15
warianty: .KK KL. ..K .LL
```
```rozwiazanie
POWTÓRZ ×3
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI LAWA?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×2, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO
  W PRZECIWNYM RAZIE
    IDŹ ×2
  KONIEC
KONIEC
```

#### 11. Więcej prób
Skarb leży z lewej, z prawej albo go nie ma. Ten sam program musi zadziałać w każdej próbie. Masz tylko 16 kart.
```plansza
. ? . ? . . .
. . . . . . .
. ? . ? . # .
. . . . L . .
. ? . ? . . .
. . . . . L .
. . ^ . . . .
```
```ustawienia
limit: 16
warianty: L*LLLL L*LLL* LLLLL* L**LLL
```
```rozwiazanie
POWTÓRZ ×3
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 12. Kałuże i klocki
Dłuższy tor przeszkód. Kolejność pytań: najpierw kałuża, potem klocek. Masz tylko 15 kart.
```plansza
# . . . . . #
L L . . . . .
. . . . . . .
L . . . . . .
. . . . . . .
. . . . . . .
> ? ? ? ? ? *
```
```ustawienia
limit: 15
warianty: K..#. K.... ..K.. ...#.
```
```rozwiazanie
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

### Zestaw D: Labirynty
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 13. Labirynt prawej ręki
Prawa ręka na ścianie, cztery pytania po kolei: JEŚLI wolne w prawo? Skręć w prawo i idź. A JEŚLI wolne? Idź prosto. A JEŚLI wolne w lewo? Skręć w lewo i idź. W PRZECIWNYM RAZIE to ślepy zaułek: obróć się. Część ścian (pola ?) za każdym razem stoi inaczej. Masz tylko 14 kart.
```plansza
. . . . . . *
. # # # # # #
. # . . . . .
. # . # ? # .
. . . # . . .
# # # # . # .
> . . . . ? .
```
```ustawienia
limit: 14
warianty: ## #.
```
```rozwiazanie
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

#### 14. Labirynt lewej ręki
Teraz lewa ręka na ścianie. Zamień strony w pytaniach i skrętach. Masz tylko 14 kart.
```plansza
. . . . . . *
. # ? # # # #
. . . . . . .
# # # # # # .
. . . . . ? .
. # # # . # .
^ # . . . . .
```
```ustawienia
limit: 14
warianty: ## #.
```
```rozwiazanie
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

#### 15. Labirynt z drzwiami
Na polach ? są drzwi: raz otwarte, raz zamknięte. Program musi znaleźć skarb w każdym labiryncie. Masz tylko 14 kart.
```plansza
. . . . . . .
. # . # # # .
. # . . . # .
. # ? # . # .
. # . . . ? .
# # . # # # .
> . . ? * . .
```
```ustawienia
limit: 14
warianty: ### ##. #.#
```
```rozwiazanie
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

#### 16. Wielka zagadka
Cztery różne labirynty i jeden program. Którą ręką do ściany? Masz tylko 14 kart.
```plansza
. . . . . . .
. # # # ? # .
* # . . . # .
? # . # . # .
. . . # . ? .
. # # # . # .
^ ? . . . . .
```
```ustawienia
limit: 14
warianty: #### ##.# #.## .###
```
```rozwiazanie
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

## Plansza 9 × 9

### Zestaw A: Trzy drogi
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 1. Kałuża, lawa albo nic
Na polach ? jest kałuża, lawa albo nic. JEŚLI KAŁUŻA?, SKOCZ. A JEŚLI LAWA?, obejdź ją z prawej. W PRZECIWNYM RAZIE IDŹ ×2. Robot robi tylko pierwszą pasującą gałąź. Masz tylko 15 kart.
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
```ustawienia
limit: 15
warianty: KLK. .LK. KKLK KKK.
```
```rozwiazanie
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

#### 2. Prosto, w lewo albo w prawo
JEŚLI WOLNE?, IDŹ. A JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Jedna karta KONIEC zamyka wszystkie pytania. Masz tylko 10 kart.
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
```ustawienia
limit: 10
warianty: .* *.
```
```rozwiazanie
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

#### 3. Z lewej, z prawej albo wcale
Czasem skarbu nie ma. JEŚLI w lewo wolne, weź skarb z lewej. A JEŚLI w prawo, z prawej. Masz tylko 16 kart.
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
```ustawienia
limit: 16
warianty: LLL**LLL *LL*L*LL LL*LLLLL
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 4. Kałuża, klocek albo droga
Jak gra 13 z poziomu 9, ale z A JEŚLI. Ile kart KONIEC oszczędzasz? Masz tylko 15 kart.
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
```ustawienia
limit: 15
warianty: ..#.K.. K.K..#. .#.K...
```
```rozwiazanie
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

### Zestaw B: Ścieżki
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 5. Kręta ścieżka z kałużami
Cztery pytania po kolei: kałuża? SKOCZ. A JEŚLI wolne? IDŹ. A JEŚLI wolne w lewo? Skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Masz tylko 12 kart.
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
```ustawienia
limit: 12
warianty: .K*. *..K .K*K *K.K
```
```rozwiazanie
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

#### 6. Ślimak z kałużami
Kałuża? SKOCZ. A JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Masz tylko 10 kart.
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
```ustawienia
limit: 10
warianty: KK .. K. .K
```
```rozwiazanie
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

#### 7. Ślimak w lewo z kałużami
Ślimak kręci się w lewo. Którą kartę trzeba zmienić? Masz tylko 10 kart.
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
```ustawienia
limit: 10
warianty: K. .K KK ..
```
```rozwiazanie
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

#### 8. Długa kręta ścieżka
Dłuższa ścieżka, a program ten sam co w grze 2. Masz tylko 10 kart.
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
```ustawienia
limit: 10
warianty: *. .*
```
```rozwiazanie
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

### Zestaw C: Skarby i pułapki
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 9. Skarby nad, pod albo wcale
Idź w prawo. Skarb jest nad tobą, pod tobą albo go nie ma. Masz tylko 16 kart.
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
```ustawienia
limit: 16
warianty: *LLLLL*L LLL***LL L**LLLL* *LL*LL*L
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 10. Pułapki na drodze
Więcej pułapek i więcej prób. Ten sam program co w grze 1. Masz tylko 15 kart.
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
```ustawienia
limit: 15
warianty: LKK. .L.. K.LK .LLK .KK.
```
```rozwiazanie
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

#### 11. Więcej prób
Skarb leży z lewej, z prawej albo go nie ma. Ten sam program musi zadziałać w każdej próbie. Masz tylko 16 kart.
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
```ustawienia
limit: 16
warianty: *LL*LLLL LLL*LLL* L*L**LLL L*LL*LLL LL*LLLL*
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  A JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 12. Kałuże i klocki
Dłuższy tor przeszkód. Kolejność pytań: najpierw kałuża, potem klocek. Masz tylko 15 kart.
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
```ustawienia
limit: 15
warianty: .#...#. ....#.. K...... ....K.K ..#.#..
```
```rozwiazanie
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

### Zestaw D: Labirynty
karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 13. Labirynt prawej ręki
Prawa ręka na ścianie, cztery pytania po kolei: JEŚLI wolne w prawo? Skręć w prawo i idź. A JEŚLI wolne? Idź prosto. A JEŚLI wolne w lewo? Skręć w lewo i idź. W PRZECIWNYM RAZIE to ślepy zaułek: obróć się. Część ścian (pola ?) za każdym razem stoi inaczej. Masz tylko 14 kart.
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
```ustawienia
limit: 14
warianty: ### #.#
```
```rozwiazanie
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

#### 14. Labirynt lewej ręki
Teraz lewa ręka na ścianie. Zamień strony w pytaniach i skrętach. Masz tylko 14 kart.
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
```ustawienia
limit: 14
warianty: ### #.#
```
```rozwiazanie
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

#### 15. Labirynt z drzwiami
Na polach ? są drzwi: raz otwarte, raz zamknięte. Program musi znaleźć skarb w każdym labiryncie. Masz tylko 14 kart.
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
```ustawienia
limit: 14
warianty: #### ###. ##.#
```
```rozwiazanie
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

#### 16. Wielka zagadka
Cztery różne labirynty i jeden program. Którą ręką do ściany? Masz tylko 14 kart.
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
```ustawienia
limit: 14
warianty: ###.# ##.## ##.#. #.###
```
```rozwiazanie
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
