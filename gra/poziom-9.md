# Gra online, poziom 9 (JEŚLI i W PRZECIWNYM RAZIE)

Źródło gier poziomu 9 w grze online i w druku (`plansze-starsi-poziom-9-*`). Plik robi `narzedzia/generatory/poziom9_10.py`.

Nowe na tym poziomie: karta **W PRZECIWNYM RAZIE** (po angielsku *else*). Leży między JEŚLI a KONIEC. Karty przed nią robot robi, gdy odpowiedź na pytanie to TAK, a karty po niej, gdy odpowiedź to NIE. Zastępuje kartę NIE z niższych poziomów. W PRZECIWNYM RAZIE można pominąć, gdy przy NIE robot nie ma nic robić. Każda gra ma pola ?, które w każdej próbie są inne, więc program musi pytać.

## Plansza 5 × 5

### Zestaw A: Albo, albo
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 1. Most albo objazd
Na polu ? raz jest droga, a raz lawa. JEŚLI przed tobą WOLNE?, idź prosto do skarbu. W PRZECIWNYM RAZIE idź objazdem z prawej. Masz tylko 10 kart.
```plansza
. . * . .
. . . . .
. . . . .
# . ? . .
# . ^ . .
```
```ustawienia
limit: 10
warianty: . L
```
```rozwiazanie
JEŚLI WOLNE?
  IDŹ ×4
W PRZECIWNYM RAZIE
  SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×4, SKRĘĆ W LEWO, IDŹ
KONIEC
```

#### 2. W lewo czy w prawo?
Idź do końca korytarza. Skarb raz jest z lewej, a raz z prawej. JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Potem idź do końca. Masz tylko 11 kart.
```plansza
? ? ? . ?
L L L . L
L L L . L
L L L . L
L L L ^ L
```
```ustawienia
limit: 11
warianty: *..L LLL*
```
```rozwiazanie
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

#### 3. Kałuża czy droga?
Na polach ? czasem są kałuże. Przy każdym polu zapytaj: JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE IDŹ. I tak, dopóki nie dojdziesz do ściany. Masz tylko 7 kart.
```plansza
. . . . .
> ? ? ? *
. . . . .
L L L . #
. . . . L
```
```ustawienia
limit: 7
warianty: K.K ..K
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

#### 4. Klocek czy droga?
Klocek obejdź górą. W PRZECIWNYM RAZIE po prostu IDŹ. Dopóki nie dojdziesz do ściany. Masz tylko 13 kart.
```plansza
. L . . .
. . . . .
. . . . .
. . . . .
> ? ? ? *
```
```ustawienia
limit: 13
warianty: ..# .#.
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### Zestaw B: Pętla i wybór
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 5. Kałuże w rzędzie
Ten sam program musi przejść każdy rząd kałuż. Masz tylko 7 kart.
```plansza
. . . . .
> ? ? ? *
. . . . .
. . . . .
. . . . .
```
```ustawienia
limit: 7
warianty: ..K .K. K.K
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

#### 6. Skarby po bokach
Idź w górę. W każdym rzędzie skarb leży z lewej albo z prawej, a z drugiej strony jest lawa. Weź skarb i wróć na środek. Masz tylko 16 kart.
```plansza
. . ? . ?
. # ? . ?
L . ? . ?
. . ? . ?
# . . ^ .
```
```ustawienia
limit: 16
warianty: L*L**LL* L*L**L*L
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 7. Skarby nad i pod
Idź w prawo. Skarb leży nad tobą albo pod tobą. Dla robota „nad” to „w lewo”. Masz tylko 16 kart.
```plansza
. . . # .
. ? ? ? ?
> . . . .
. ? ? ? ?
. . . . .
```
```ustawienia
limit: 16
warianty: *LLLL*** **LLLL**
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 8. Klocki w rzędzie
Ile klocków i gdzie? Za każdym razem inaczej. Masz tylko 13 kart.
```plansza
. . L . .
L # . . .
. . . . .
. . . . .
> ? ? ? *
```
```ustawienia
limit: 13
warianty: ..# #.. .#.
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### Zestaw C: Ślimaki
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 9. Ślimak w prawo
Ścieżka kręci się jak ślimak. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Skarb leży raz w środku drogi, a raz na końcu. Masz tylko 8 kart.
```plansza
. . . . ?
. L L L .
. L ? L .
. L . L .
^ L . . .
```
```ustawienia
limit: 8
warianty: *. .*
```
```rozwiazanie
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

#### 10. Ślimak w lewo
Ten ślimak kręci się w drugą stronę. Przerób program z poprzedniej gry. Masz tylko 8 kart.
```plansza
. . . . .
. L L L .
. L ? L .
. L . L .
. ? . L ^
```
```ustawienia
limit: 8
warianty: *. .*
```
```rozwiazanie
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W LEWO
  KONIEC
KONIEC
IDŹ
```

#### 11. Ślimak z kałużami
Najpierw zapytaj o kałużę. W PRZECIWNYM RAZIE zrób to, co w ślimaku: idź albo skręć. To JEŚLI w środku W PRZECIWNYM RAZIE. Masz tylko 12 kart.
```plansza
. . ? . .
. L L L .
. L * L .
. L . L .
^ L . . .
```
```ustawienia
limit: 12
warianty: . K
```
```rozwiazanie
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

#### 12. Kręta ścieżka
Ścieżka skręca raz w lewo, raz w prawo. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE zapytaj jeszcze raz: wolne w lewo? To skręć w lewo, a jak nie, w prawo. Masz tylko 12 kart.
```plansza
L L L L L
L L L ? L
L L L . .
. . . L .
^ L . ? .
```
```ustawienia
limit: 12
warianty: *. .*
```
```rozwiazanie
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

### Zestaw D: Pytanie w pytaniu
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 13. Kałuża, klocek albo droga
Trzy możliwości. JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE zapytaj: klocek? Obejdź go. A jak nie, IDŹ. Masz tylko 17 kart.
```plansza
. . . . .
. L L . L
. . . . .
. . . . .
> ? ? ? *
```
```ustawienia
limit: 17
warianty: K.K .#. .K.
```
```rozwiazanie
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

#### 14. Długa kręta ścieżka
Dłuższa ścieżka i więcej prób. Program z gry 12 wystarczy? Masz tylko 12 kart.
```plansza
? . . L ?
. L . . .
. . L L L
L . L L L
> . L L L
```
```ustawienia
limit: 12
warianty: .* *.
```
```rozwiazanie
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

#### 15. Kręta ścieżka z kałużami
Kałuża? SKOCZ. W PRZECIWNYM RAZIE: wolne? IDŹ. W PRZECIWNYM RAZIE: wolne w lewo? Skręć w lewo, a jak nie, w prawo. Ile kart KONIEC trzeba? Na poziomie 10 będzie krócej. Masz tylko 16 kart.
```plansza
. ? . L L
? L . . L
. L L . L
. L L ? L
^ L L L L
```
```ustawienia
limit: 16
warianty: .K* *K.
```
```rozwiazanie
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

#### 16. Labirynt prawej ręki
Trzymaj prawą rękę na ścianie: po każdym kroku, JEŚLI w prawo jest wolne, skręć w prawo. W PRZECIWNYM RAZIE kręć się w lewo, dopóki przed tobą nie jest wolne. Część ścian (pola ?) za każdym razem stoi inaczej. Masz tylko 11 kart.
```plansza
. . . . .
. # . # ?
* # . . .
# # # # .
> . . . .
```
```ustawienia
limit: 11
warianty: # .
```
```rozwiazanie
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

## Plansza 7 × 7

### Zestaw A: Albo, albo
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 1. Most albo objazd
Na polu ? raz jest droga, a raz lawa. JEŚLI przed tobą WOLNE?, idź prosto do skarbu. W PRZECIWNYM RAZIE idź objazdem z prawej. Masz tylko 10 kart.
```plansza
. . . . . * .
# . # L . . .
. . . . . . .
. . . # . . .
. . . . . . .
. . # . . ? .
. . . . . ^ .
```
```ustawienia
limit: 10
warianty: . L
```
```rozwiazanie
JEŚLI WOLNE?
  IDŹ ×6
W PRZECIWNYM RAZIE
  SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×6, SKRĘĆ W LEWO, IDŹ
KONIEC
```

#### 2. W lewo czy w prawo?
Idź do końca korytarza. Skarb raz jest z lewej, a raz z prawej. JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Potem idź do końca. Masz tylko 11 kart.
```plansza
? ? . ? ? ? ?
L L . L L L L
L L . L L L L
L L . L L L L
L L . L L L L
L L . L L L L
L L ^ L L L L
```
```ustawienia
limit: 11
warianty: *.LLLL LL...*
```
```rozwiazanie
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

#### 3. Kałuża czy droga?
Na polach ? czasem są kałuże. Przy każdym polu zapytaj: JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE IDŹ. I tak, dopóki nie dojdziesz do ściany. Masz tylko 7 kart.
```plansza
. . . . . . #
. . . . . . .
> ? ? ? ? ? *
. . . . . . .
. . . . # . .
L . . . . L .
L . . # # # .
```
```ustawienia
limit: 7
warianty: ....K .K... ...K.
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

#### 4. Klocek czy droga?
Klocek obejdź górą. W PRZECIWNYM RAZIE po prostu IDŹ. Dopóki nie dojdziesz do ściany. Masz tylko 13 kart.
```plansza
. # . . . . .
. . . . . . .
. . . . . # .
. . # . . . .
. . . . . . .
. . . . . . .
> ? ? ? ? ? *
```
```ustawienia
limit: 13
warianty: #.... .#... ...#.
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### Zestaw B: Pętla i wybór
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 5. Kałuże w rzędzie
Ten sam program musi przejść każdy rząd kałuż. Masz tylko 7 kart.
```plansza
. . . # . L .
. . L . . . .
. . . . . . .
. . L . . . .
. . . . . . .
> ? ? ? ? ? *
. . . . . . .
```
```ustawienia
limit: 7
warianty: ....K ..K.K .K..K ..K..
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

#### 6. Skarby po bokach
Idź w górę. W każdym rzędzie skarb leży z lewej albo z prawej, a z drugiej strony jest lawa. Weź skarb i wróć na środek. Masz tylko 16 kart.
```plansza
. ? . ? . . .
. ? . ? . L .
. ? . ? . . .
. ? . ? . . L
. ? . ? . L .
L ? . ? . . .
. . ^ . . . .
```
```ustawienia
limit: 16
warianty: L**L*LL*L*L* L**L*L*LL*L* *LL**LL**LL*
```
```rozwiazanie
POWTÓRZ ×6
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 7. Skarby nad i pod
Idź w prawo. Skarb leży nad tobą albo pod tobą. Dla robota „nad” to „w lewo”. Masz tylko 16 kart.
```plansza
. . . . # . .
. . . . . . .
. . ? . ? . ?
> . . . . . .
. . ? . ? . ?
. . . . . . .
. . . . . . .
```
```ustawienia
limit: 16
warianty: *LLL** **LLL* L***LL
```
```rozwiazanie
POWTÓRZ ×3
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 8. Klocki w rzędzie
Ile klocków i gdzie? Za każdym razem inaczej. Masz tylko 13 kart.
```plansza
. . . . # . .
L . . . . # .
. . . . . . L
L . L . . L .
. . . . . . .
. . . . . . .
> ? ? ? ? ? *
```
```ustawienia
limit: 13
warianty: #.#.# #...# ..#.. #....
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### Zestaw C: Ślimaki
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 9. Ślimak w prawo
Ścieżka kręci się jak ślimak. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Skarb leży raz w środku drogi, a raz na końcu. Masz tylko 8 kart.
```plansza
. . . . . . .
. L L L L L .
. L . . ? L .
. L . L L L .
. L . . ? . .
. L L L L L L
. . . . . . <
```
```ustawienia
limit: 8
warianty: .* *.
```
```rozwiazanie
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

#### 10. Ślimak w lewo
Ten ślimak kręci się w drugą stronę. Przerób program z poprzedniej gry. Masz tylko 8 kart.
```plansza
. . . . . . .
. L L L L L .
? L ? . . L .
. L L L . L .
. . . . . L .
L L L L L L .
> . . . . . .
```
```ustawienia
limit: 8
warianty: .* *.
```
```rozwiazanie
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W LEWO
  KONIEC
KONIEC
IDŹ
```

#### 11. Ślimak z kałużami
Najpierw zapytaj o kałużę. W PRZECIWNYM RAZIE zrób to, co w ślimaku: idź albo skręć. To JEŚLI w środku W PRZECIWNYM RAZIE. Masz tylko 12 kart.
```plansza
> . . . . . .
L L L L L L .
. . . ? . L .
. L L L . L .
. L * . . L .
? L L L L L .
. . . . . . .
```
```ustawienia
limit: 12
warianty: .. KK .K
```
```rozwiazanie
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

#### 12. Kręta ścieżka
Ścieżka skręca raz w lewo, raz w prawo. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE zapytaj jeszcze raz: wolne w lewo? To skręć w lewo, a jak nie, w prawo. Masz tylko 12 kart.
```plansza
L L L L ? . .
L L L L L L .
L L L L L L .
L L L L L L .
. . . . . L .
. L L L . L .
^ L L L . ? .
```
```ustawienia
limit: 12
warianty: .* *.
```
```rozwiazanie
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

### Zestaw D: Pytanie w pytaniu
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 13. Kałuża, klocek albo droga
Trzy możliwości. JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE zapytaj: klocek? Obejdź go. A jak nie, IDŹ. Masz tylko 17 kart.
```plansza
. . . . . . L
. . . . . . .
. L . . . . .
. . # . . . .
. . . . . . .
. . . . . . .
> ? ? ? ? ? *
```
```ustawienia
limit: 17
warianty: .K... ....# ...#. #.#.#
```
```rozwiazanie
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

#### 14. Długa kręta ścieżka
Dłuższa ścieżka i więcej prób. Program z gry 12 wystarczy? Masz tylko 12 kart.
```plansza
L L L L L L L
L L L ? . . L
L L L L L . .
L L . . . L .
L L . L . L .
. . . L . L .
^ L L L ? . .
```
```ustawienia
limit: 12
warianty: .* *.
```
```rozwiazanie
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

#### 15. Kręta ścieżka z kałużami
Kałuża? SKOCZ. W PRZECIWNYM RAZIE: wolne? IDŹ. W PRZECIWNYM RAZIE: wolne w lewo? Skręć w lewo, a jak nie, w prawo. Ile kart KONIEC trzeba? Na poziomie 10 będzie krócej. Masz tylko 16 kart.
```plansza
L . . . . L L
L ? L L . ? .
L L L L L L .
L L . . . . ?
L L . L L L L
. ? . L L L L
^ L L L L L L
```
```ustawienia
limit: 16
warianty: .K*. .K*K *..K
```
```rozwiazanie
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

#### 16. Labirynt prawej ręki
Trzymaj prawą rękę na ścianie: po każdym kroku, JEŚLI w prawo jest wolne, skręć w prawo. W PRZECIWNYM RAZIE kręć się w lewo, dopóki przed tobą nie jest wolne. Część ścian (pola ?) za każdym razem stoi inaczej. Masz tylko 11 kart.
```plansza
. . . . . . .
. # # # . # .
. ? . . . # .
. # . # # # .
. # . ? . . .
# # . # . # #
> . . # . . *
```
```ustawienia
limit: 11
warianty: ## #.
```
```rozwiazanie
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

## Plansza 9 × 9

### Zestaw A: Albo, albo
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 1. Most albo objazd
Na polu ? raz jest droga, a raz lawa. JEŚLI przed tobą WOLNE?, idź prosto do skarbu. W PRZECIWNYM RAZIE idź objazdem z prawej. Masz tylko 10 kart.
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
```ustawienia
limit: 10
warianty: . L
```
```rozwiazanie
JEŚLI WOLNE?
  IDŹ ×8
W PRZECIWNYM RAZIE
  SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×8, SKRĘĆ W LEWO, IDŹ
KONIEC
```

#### 2. W lewo czy w prawo?
Idź do końca korytarza. Skarb raz jest z lewej, a raz z prawej. JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Potem idź do końca. Masz tylko 11 kart.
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
```ustawienia
limit: 11
warianty: *LLLLLLL L......*
```
```rozwiazanie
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

#### 3. Kałuża czy droga?
Na polach ? czasem są kałuże. Przy każdym polu zapytaj: JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE IDŹ. I tak, dopóki nie dojdziesz do ściany. Masz tylko 7 kart.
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
```ustawienia
limit: 7
warianty: ..K.... .K..K.. ......K
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

#### 4. Klocek czy droga?
Klocek obejdź górą. W PRZECIWNYM RAZIE po prostu IDŹ. Dopóki nie dojdziesz do ściany. Masz tylko 13 kart.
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
```ustawienia
limit: 13
warianty: .#..#.. ...#... .....#.
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### Zestaw B: Pętla i wybór
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 5. Kałuże w rzędzie
Ten sam program musi przejść każdy rząd kałuż. Masz tylko 7 kart.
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
```ustawienia
limit: 7
warianty: .....K. K.....K K...... K...K..
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

#### 6. Skarby po bokach
Idź w górę. W każdym rzędzie skarb leży z lewej albo z prawej, a z drugiej strony jest lawa. Weź skarb i wróć na środek. Masz tylko 16 kart.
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
```ustawienia
limit: 16
warianty: *L*LL**L*LL*L**L L*L*L*L*L*L**L*L *LL*L*L*L*L*L**L
```
```rozwiazanie
POWTÓRZ ×8
  IDŹ
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 7. Skarby nad i pod
Idź w prawo. Skarb leży nad tobą albo pod tobą. Dla robota „nad” to „w lewo”. Masz tylko 16 kart.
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
```ustawienia
limit: 16
warianty: *LLLL*** **L*LL*L *L*LL*L*
```
```rozwiazanie
POWTÓRZ ×4
  IDŹ ×2
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC
```

#### 8. Klocki w rzędzie
Ile klocków i gdzie? Za każdym razem inaczej. Masz tylko 13 kart.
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
```ustawienia
limit: 13
warianty: ..#.... ....#.. .#..... #.#...#
```
```rozwiazanie
DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO
  W PRZECIWNYM RAZIE
    IDŹ
  KONIEC
KONIEC
```

### Zestaw C: Ślimaki
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 9. Ślimak w prawo
Ścieżka kręci się jak ślimak. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Skarb leży raz w środku drogi, a raz na końcu. Masz tylko 8 kart.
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
```ustawienia
limit: 8
warianty: *. .*
```
```rozwiazanie
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ
```

#### 10. Ślimak w lewo
Ten ślimak kręci się w drugą stronę. Przerób program z poprzedniej gry. Masz tylko 8 kart.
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
```ustawienia
limit: 8
warianty: .* *.
```
```rozwiazanie
DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  W PRZECIWNYM RAZIE
    SKRĘĆ W LEWO
  KONIEC
KONIEC
IDŹ
```

#### 11. Ślimak z kałużami
Najpierw zapytaj o kałużę. W PRZECIWNYM RAZIE zrób to, co w ślimaku: idź albo skręć. To JEŚLI w środku W PRZECIWNYM RAZIE. Masz tylko 12 kart.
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
```ustawienia
limit: 12
warianty: KK .. .K
```
```rozwiazanie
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

#### 12. Kręta ścieżka
Ścieżka skręca raz w lewo, raz w prawo. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE zapytaj jeszcze raz: wolne w lewo? To skręć w lewo, a jak nie, w prawo. Masz tylko 12 kart.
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
```ustawienia
limit: 12
warianty: *. .*
```
```rozwiazanie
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

### Zestaw D: Pytanie w pytaniu
karty: POWTÓRZ, DOPÓKI, JEŚLI, W PRZECIWNYM RAZIE
pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?

#### 13. Kałuża, klocek albo droga
Trzy możliwości. JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE zapytaj: klocek? Obejdź go. A jak nie, IDŹ. Masz tylko 17 kart.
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
```ustawienia
limit: 17
warianty: ......K #.#..K. ..K.... .K.....
```
```rozwiazanie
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

#### 14. Długa kręta ścieżka
Dłuższa ścieżka i więcej prób. Program z gry 12 wystarczy? Masz tylko 12 kart.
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
```ustawienia
limit: 12
warianty: *. .*
```
```rozwiazanie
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

#### 15. Kręta ścieżka z kałużami
Kałuża? SKOCZ. W PRZECIWNYM RAZIE: wolne? IDŹ. W PRZECIWNYM RAZIE: wolne w lewo? Skręć w lewo, a jak nie, w prawo. Ile kart KONIEC trzeba? Na poziomie 10 będzie krócej. Masz tylko 16 kart.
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
```ustawienia
limit: 16
warianty: *..K *K.K .K*K
```
```rozwiazanie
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

#### 16. Labirynt prawej ręki
Trzymaj prawą rękę na ścianie: po każdym kroku, JEŚLI w prawo jest wolne, skręć w prawo. W PRZECIWNYM RAZIE kręć się w lewo, dopóki przed tobą nie jest wolne. Część ścian (pola ?) za każdym razem stoi inaczej. Masz tylko 11 kart.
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
```ustawienia
limit: 11
warianty: ### #.#
```
```rozwiazanie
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
