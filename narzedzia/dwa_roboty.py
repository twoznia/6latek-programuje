#!/usr/bin/env python3
"""Gra „Dwa roboty”: jeden program steruje dwoma robotami naraz.

Plansza: ^ > v < to niebieski robot, N E S W to pomarańczowy robot (patrzy w górę, w prawo, w dół, w lewo),
X to meta niebieskiego, Y to meta pomarańczowego, # klocek, L lawa, . puste pole.

Zasady (te same w gra/gra.js):
- Każda karta działa na oba roboty naraz. SKRĘĆ i OBRÓĆ SIĘ obracają oba.
- IDŹ: każdy robot idzie o pole tam, gdzie patrzy. Robot, który ma przed sobą klocek albo brzeg planszy,
  stoi i czeka (to nie jest błąd), a drugi idzie dalej.
- Lawa to błąd. Roboty nie mogą wejść na to samo pole ani przejść przez siebie (zderzenie).
  Robot może wejść na pole, z którego drugi robot właśnie schodzi.
- Wygrana: na końcu programu niebieski stoi na X, a pomarańczowy na Y.

Program to płaska lista kart [nazwa, liczba], tak jak na poziomie 1 (bez SKOCZ, bo tu nie ma kałuż).
"""
from collections import deque

KIER1 = "^>v<"
KIER2 = "NESW"
DXY = [(-1, 0), (0, 1), (1, 0), (0, -1)]
KARTY = ["IDŹ", "SKRĘĆ W PRAWO", "SKRĘĆ W LEWO", "OBRÓĆ SIĘ"]


class Blad(Exception):
    pass


def czytaj(plansza):
    """plansza: lista wierszy "a b c" -> (pola, start, mety). start = (y1, x1, d1, y2, x2, d2), d = 0..3."""
    rows = [r.split() if isinstance(r, str) else list(r) for r in plansza]
    r1 = r2 = m1 = m2 = None
    for y, r in enumerate(rows):
        for x, t in enumerate(r):
            if t in KIER1: r1 = (y, x, KIER1.index(t))
            elif t in KIER2: r2 = (y, x, KIER2.index(t))
            elif t == "X": m1 = (y, x)
            elif t == "Y": m2 = (y, x)
    if None in (r1, r2, m1, m2):
        raise Blad("plansza musi mieć dwa roboty i dwie mety")
    return rows, r1 + r2, (m1, m2)


def zablokowane(rows, y, x):
    n = len(rows)
    return not (0 <= y < n and 0 <= x < n) or rows[y][x] == "#"


def krok(rows, s):
    """Jeden krok IDŹ obu robotów. Zwraca (nowy stan, (czeka1, czeka2)) albo rzuca Blad."""
    y1, x1, d1, y2, x2, d2 = s
    t1 = (y1 + DXY[d1][0], x1 + DXY[d1][1])
    t2 = (y2 + DXY[d2][0], x2 + DXY[d2][1])
    c1, c2 = zablokowane(rows, *t1), zablokowane(rows, *t2)
    if c1: t1 = (y1, x1)
    if c2: t2 = (y2, x2)
    for t, kto in ((t1, "niebieski"), (t2, "pomarańczowy")):
        if rows[t[0]][t[1]] == "L": raise Blad(f"lawa: {kto} robot w {(t[0] + 1, t[1] + 1)}")
        if rows[t[0]][t[1]] == "K": raise Blad(f"kałuża: {kto} robot w {(t[0] + 1, t[1] + 1)}")
    if t1 == t2: raise Blad(f"zderzenie w {(t1[0] + 1, t1[1] + 1)}")
    if t1 == (y2, x2) and t2 == (y1, x1): raise Blad("zderzenie: roboty przechodzą przez siebie")
    return (t1[0], t1[1], d1, t2[0], t2[1], d2), (c1, c2)


def obrot(s, o):
    y1, x1, d1, y2, x2, d2 = s
    return (y1, x1, (d1 + o) % 4, y2, x2, (d2 + o) % 4)


OBROT = {"SKRĘĆ W PRAWO": 1, "SKRĘĆ W LEWO": 3, "OBRÓĆ SIĘ": 2}


def uruchom(plansza, program, czekania=None):
    """Wykonuje program. Zwraca końcowy stan. czekania (lista) dostaje liczbę kroków, w których któryś robot czekał."""
    rows, s, _ = czytaj(plansza)
    for nazwa, n in program:
        for _ in range(n):
            if nazwa == "IDŹ":
                s, c = krok(rows, s)
                if czekania is not None and any(c): czekania.append(c)
            elif nazwa in OBROT:
                s = obrot(s, OBROT[nazwa])
            else:
                raise Blad(f"karty {nazwa!r} nie ma w grze z dwoma robotami")
    return s


def wygrana(plansza, s):
    _, _, (m1, m2) = czytaj(plansza)
    return (s[0], s[1]) == m1 and (s[3], s[4]) == m2


def sprawdz(plansza, program):
    """Rzuca Blad, gdy program nie prowadzi obu robotów na ich mety."""
    s = uruchom(plansza, program)
    if not wygrana(plansza, s):
        raise Blad(f"koniec: niebieski w {(s[0] + 1, s[1] + 1)}, pomarańczowy w {(s[3] + 1, s[4] + 1)}")


def najkrotszy(plansza, max_liczba=6, zderzenia=True, limit=None):
    """Najmniej kart (IDŹ ×1..max_liczba, SKRĘĆ, OBRÓĆ SIĘ), które prowadzą oba roboty na mety.
    Zwraca program (lista [nazwa, n]) albo None. zderzenia=False: roboty przenikają się (do porównań).
    limit: szukaj tylko programów najwyżej tylu kart (szybciej; dłuższy program -> None)."""
    rows, s0, (m1, m2) = czytaj(plansza)
    poprz = {s0: None}
    gleb = {s0: 0}
    q = deque([s0])
    while q:
        s = q.popleft()
        if (s[0], s[1]) == m1 and (s[3], s[4]) == m2:
            prog = []
            while poprz[s] is not None:
                s, karta = poprz[s]
                prog.append(karta)
            return prog[::-1]
        if limit is not None and gleb[s] >= limit:
            continue
        nast = [(obrot(s, o), [k, 1]) for k, o in OBROT.items()]
        t = s
        for k in range(1, max_liczba + 1):
            try:
                t, _ = krok(rows, t) if zderzenia else krok_bez_zderzen(rows, t)
            except Blad:
                break
            nast.append((t, ["IDŹ", k]))
        for t, karta in nast:
            if t not in poprz:
                poprz[t] = (s, karta)
                gleb[t] = gleb[s] + 1
                q.append(t)
    return None


def krok_bez_zderzen(rows, s):
    y1, x1, d1, y2, x2, d2 = s
    out = []
    for y, x, d in ((y1, x1, d1), (y2, x2, d2)):
        t = (y + DXY[d][0], x + DXY[d][1])
        if zablokowane(rows, *t): t = (y, x)
        if rows[t[0]][t[1]] in "LK": raise Blad("lawa")
        out += [t[0], t[1], d]
    return tuple(out), None
