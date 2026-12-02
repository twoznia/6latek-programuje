"""Poziomy 9 i 10 gry online: W PRZECIWNYM RAZIE (else) i A JEŚLI (else if).

Pisze gra/poziom-9.md i gra/poziom-10.md (po 16 gier na plansze 5 × 5, 7 × 7 i 9 × 9).
Każda gra ma pola ?, które w każdej próbie są inne, więc program musi pytać. Rozwiązanie
każdego wariantu sprawdza symulator. Potem: make online && make druk.
    python3 narzedzia/generatory/poziom9_10.py
"""
import os, random, sys
from collections import deque
from budowa import sledz
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import symulator as S
from poziom5 import labirynt

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
WPR = "W PRZECIWNYM RAZIE"
OBROT = {"^": ">", ">": "v", "v": "<", "<": "^"}
LUSTRO = {">": "<", "<": ">"}


# ---------------------------------------------------------------- narzędzia
def ile(prog):
    p, q = S.czytaj_program(prog.strip().splitlines())
    return len(p) + len(q)


def wstaw(g, war):
    """Plansza z polami ? + napis wariantu -> konkretna plansza."""
    h = [r[:] for r in g]
    pyt = [(y, x) for y, r in enumerate(g) for x, t in enumerate(r) if t == "?"]
    assert len(pyt) == len(war), (len(pyt), war)
    for (y, x), t in zip(pyt, war):
        h[y][x] = t
    return h


def dziala(b, prog):
    try:
        p, q = S.czytaj_program(prog.strip().splitlines())
        r = S.Robot([r[:] for r in b], q).uruchom(p)
    except S.Blad:
        return None
    if not r.gwiazdy or r.gwiazdy - r.zebrane:
        return None
    return r


def sprawdz(g, war, prog):
    for w in war:
        if not dziala(wstaw(g, w), prog):
            raise SystemExit(f"nie działa wariant {w}:\n" + "\n".join(" ".join(r) for r in wstaw(g, w)) + "\n" + prog)


def przeksztalc(g, war, f):
    """Obraca albo odbija planszę razem z wariantami (kolejność pól ? się zmienia)."""
    nowe = [f(wstaw(g, w)) for w in war]
    ng = f(g)
    pyt = [(y, x) for y, r in enumerate(ng) for x, t in enumerate(r) if t == "?"]
    return ng, ["".join(b[y][x] for y, x in pyt) for b in nowe]


def obrot(b):  # o 90° w prawo
    n = len(b)
    return [[OBROT.get(b[n - 1 - x][y], b[n - 1 - x][y]) for x in range(n)] for y in range(n)]


def lustro(b):  # lewo <-> prawo
    return [[LUSTRO.get(t, t) for t in r[::-1]] for r in b]


def zamien_strony(prog):
    return prog.replace("PRAWO", "XX").replace("LEWO", "PRAWO").replace("XX", "LEWO")


def dekoruj(g, war, prog, rnd, lawa=0.12, klocki=0.1):
    """Lawa i klocki na polach, których robot nie odwiedza i o które nie pyta."""
    chron = set()
    for w in war:
        _, vis, turns, _ = sledz(wstaw(g, w), prog)
        for y, x in vis + turns:
            for dy, dx in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
                chron.add((y + dy, x + dx))
    n = len(g)
    for y in range(n):
        for x in range(n):
            if g[y][x] in "^><v":
                chron |= {(y + a, x + b) for a, b in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1))}
    for _ in range(50):
        h = [r[:] for r in g]
        for y in range(n):
            for x in range(n):
                if h[y][x] == "." and (y, x) not in chron:
                    v = rnd.random()
                    h[y][x] = "L" if v < lawa else "#" if v < lawa + klocki else "."
        if all(dziala(wstaw(h, w), prog) for w in war):
            return h
    return g


def losuj_warianty(rnd, ile_pol, znaki, ile_war, ok, proby=3000):
    """ile_war różnych napisów z liter `znaki`, dla których ok(napis) jest prawdą."""
    zbior = []
    for _ in range(proby):
        w = "".join(rnd.choice(znaki) for _ in range(ile_pol))
        if w not in zbior and ok(w):
            zbior.append(w)
        if len(zbior) == ile_war:
            return zbior
    raise SystemExit(f"za mało wariantów ({len(zbior)} z {ile_war})")


def rozne_drogi(g, war, prog):
    """Każdy wariant daje inną drogę robota (inaczej pytanie nic nie zmienia)."""
    drogi = {tuple(sledz(wstaw(g, w), prog)[1]) for w in war}
    return len(drogi) == len(war)


# ---------------------------------------------------------------- programy
def P_MOST(n):
    return f"""JEŚLI WOLNE?
  IDŹ ×{n - 1}
{WPR}
  SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×{n - 1}, SKRĘĆ W LEWO, IDŹ
KONIEC"""


P_ROZWIDLENIE = f"""DOPÓKI WOLNE?
  IDŹ
KONIEC
JEŚLI WOLNE W LEWO?
  SKRĘĆ W LEWO
{WPR}
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC"""

P_KALUZE = f"""DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  {WPR}
    IDŹ
  KONIEC
KONIEC"""

OBEJDZ = "SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO"
P_KLOCKI = f"""DOPÓKI NIE ŚCIANA?
  JEŚLI KLOCEK?
    {OBEJDZ}
  {WPR}
    IDŹ
  KONIEC
KONIEC"""

P_PRZESZKODY_9 = f"""DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  {WPR}
    JEŚLI KLOCEK?
      {OBEJDZ}
    {WPR}
      IDŹ
    KONIEC
  KONIEC
KONIEC"""

P_PRZESZKODY_10 = f"""DOPÓKI NIE ŚCIANA?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI KLOCEK?
    {OBEJDZ}
  {WPR}
    IDŹ
  KONIEC
KONIEC"""


def P_KIESZENIE(k, krok, a_jesli=False):
    idz = "IDŹ" if krok == 1 else f"IDŹ ×{krok}"
    druga = ("A JEŚLI WOLNE W PRAWO?" if a_jesli else WPR)
    return f"""POWTÓRZ ×{k}
  {idz}
  JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
  {druga}
    SKRĘĆ W PRAWO, IDŹ, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W PRAWO
  KONIEC
KONIEC"""


P_SLIMAK = f"""DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  {WPR}
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ"""

P_SLIMAK_K9 = f"""DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  {WPR}
    JEŚLI WOLNE?
      IDŹ
    {WPR}
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ"""

P_SLIMAK_K10 = f"""DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI WOLNE?
    IDŹ
  {WPR}
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ"""

P_KRETA_9 = f"""DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  {WPR}
    JEŚLI WOLNE W LEWO?
      SKRĘĆ W LEWO
    {WPR}
      SKRĘĆ W PRAWO
    KONIEC
  KONIEC
KONIEC
IDŹ"""

P_KRETA_K9 = f"""DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  {WPR}
    JEŚLI WOLNE?
      IDŹ
    {WPR}
      JEŚLI WOLNE W LEWO?
        SKRĘĆ W LEWO
      {WPR}
        SKRĘĆ W PRAWO
      KONIEC
    KONIEC
  KONIEC
KONIEC
IDŹ"""

P_KRETA_10 = f"""DOPÓKI NIE SKARB?
  JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO
  {WPR}
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ"""

P_KRETA_K10 = f"""DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO
  {WPR}
    SKRĘĆ W PRAWO
  KONIEC
KONIEC
IDŹ"""


def P_PULAPKI(k):
    return f"""POWTÓRZ ×{k}
  JEŚLI KAŁUŻA?
    SKOCZ
  A JEŚLI LAWA?
    SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO, IDŹ ×2, SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO
  {WPR}
    IDŹ ×2
  KONIEC
KONIEC"""


P_RECZNY_9 = f"""DOPÓKI NIE SKARB?
  IDŹ
  JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO
  {WPR}
    DOPÓKI NIE WOLNE?
      SKRĘĆ W LEWO
    KONIEC
  KONIEC
KONIEC
IDŹ"""

P_RECZNY_10 = f"""DOPÓKI NIE SKARB?
  JEŚLI WOLNE W PRAWO?
    SKRĘĆ W PRAWO, IDŹ
  A JEŚLI WOLNE?
    IDŹ
  A JEŚLI WOLNE W LEWO?
    SKRĘĆ W LEWO, IDŹ
  {WPR}
    OBRÓĆ SIĘ
  KONIEC
KONIEC
IDŹ"""


# ---------------------------------------------------------------- plansze
def most(n, rnd, znaki="L"):
    c = rnd.randrange(0, n - 1)
    r = n - 2  # pole tuż przed robotem
    g = [["." for _ in range(n)] for _ in range(n)]
    g[n - 1][c] = "^"; g[0][c] = "*"; g[r][c] = "?"
    war = ["."] + list(znaki)
    prog = P_MOST(n)
    return dekoruj(g, war, prog, rnd), war, prog


def rozwidlenie(n, rnd):
    c = rnd.randrange(1, n - 1)
    g = [["L" for _ in range(n)] for _ in range(n)]
    for y in range(1, n):
        g[y][c] = "."
    g[n - 1][c] = "^"; g[0][c] = "."
    for x in range(n):
        if x != c:
            g[0][x] = "?"
    lewa = "*" + "." * (c - 1) + "L" * (n - 1 - c)
    prawa = "L" * c + "." * (n - 2 - c) + "*"
    return g, [lewa, prawa], P_ROZWIDLENIE


def rzad(n, rnd, znaki, ile_war, prog, wiersz=None):
    """Robot idzie w prawo rzędem; na polach ? stoją przeszkody (znaki) albo nic."""
    y = n - 1 if wiersz is None else wiersz
    g = [["." for _ in range(n)] for _ in range(n)]
    g[y][0] = ">"; g[y][n - 1] = "*"
    for x in range(1, n - 1):
        g[y][x] = "?"

    def ok(w):
        poz = [i for i, t in enumerate(w) if t != "."]
        if len(poz) < 1 or any(b - a < 2 for a, b in zip(poz, poz[1:])):
            return False
        return dziala(wstaw(g, w), prog) is not None and len(set(w) - {"."}) >= min(len(znaki), 1)
    war = losuj_warianty(rnd, n - 2, "." * 3 + znaki, ile_war, ok)
    # przy kilku rodzajach przeszkód każdy rodzaj ma się pojawić
    if len(znaki) > 1 and set("".join(war)) - {"."} != set(znaki):
        return rzad(n, rnd, znaki, ile_war, prog, wiersz)
    return dekoruj(g, war, prog, rnd), war, prog


def kieszenie(n, rnd, krok, a_jesli, ile_war, poziomo=False):
    c = rnd.randrange(1, n - 1)
    k = (n - 1) // krok
    g = [["." for _ in range(n)] for _ in range(n)]
    g[n - 1][c] = "^"
    rzedy = [n - 1 - krok * (i + 1) for i in range(k)]
    for y in rzedy:
        g[y][c - 1] = g[y][c + 1] = "?"
    opcje = ["*L", "L*"] + (["LL"] if a_jesli else [])

    def ok(w):
        pary = [w[i:i + 2] for i in range(0, len(w), 2)]
        if a_jesli and "LL" not in pary:
            return False
        return "*" in w
    war = []
    for _ in range(2000):
        w = "".join(rnd.choice(opcje) for _ in rzedy)
        if w not in war and ok(w):
            war.append(w)
        if len(war) == ile_war:
            break
    prog = P_KIESZENIE(k, krok, a_jesli)
    g = dekoruj(g, war, prog, rnd)
    if poziomo:
        g, war = przeksztalc(g, war, obrot)
    return g, war, prog


def spirala(n, start_y, start_x):
    """Ślimak w prawo: idzie prosto, a gdy nie może, skręca w prawo. Między zwojami jest lawa."""
    path = [(start_y, start_x)]
    d = 0  # ^ > v <
    DX = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    seen = {path[0]}

    def mozna(y, x, d):
        ny, nx = y + DX[d][0], x + DX[d][1]
        if not (0 <= ny < n and 0 <= nx < n) or (ny, nx) in seen:
            return False
        return all((ny + a, nx + b) not in seen or (ny + a, nx + b) == (y, x) for a, b in DX)
    while True:
        y, x = path[-1]
        if mozna(y, x, d):
            ny, nx = y + DX[d][0], x + DX[d][1]
        elif mozna(y, x, (d + 1) % 4):
            d = (d + 1) % 4
            ny, nx = y + DX[d][0], x + DX[d][1]
        else:
            break
        path.append((ny, nx)); seen.add((ny, nx))
    return path


def proste(path):
    """Indeksy pól ścieżki, nad którymi można przeskoczyć (prosto przed i za)."""
    out = []
    for i in range(1, len(path) - 2):
        a, b, c = path[i - 1], path[i], path[i + 1]
        if (b[0] - a[0], b[1] - a[1]) == (c[0] - b[0], c[1] - b[1]):
            out.append(i)
    return out


def slimak(n, rnd, prog, kaluze, ile_war, w_lewo=False):
    path = spirala(n, n - 1, 0)
    g = [["L" for _ in range(n)] for _ in range(n)]
    for y, x in path:
        g[y][x] = "."
    g[n - 1][0] = "^"
    if kaluze:
        kand = [i for i in proste(path) if i >= 2]
        rnd.shuffle(kand)
        wyb = []
        for i in kand:
            if all(abs(i - j) > 2 for j in wyb):
                wyb.append(i)
            if len(wyb) == kaluze:
                break
        for i in wyb:
            g[path[i][0]][path[i][1]] = "?"
        g[path[-1][0]][path[-1][1]] = "*"
        ile_war = min(ile_war, 2 ** len(wyb))
        war = losuj_warianty(rnd, len(wyb), ".K", ile_war, lambda w: dziala(wstaw(g, w), prog) is not None)
        if "K" not in "".join(war):
            war[0] = "K" * len(wyb)
    else:
        k = rnd.randrange(len(path) // 2, len(path) - 2)
        g[path[k][0]][path[k][1]] = "?"; g[path[-1][0]][path[-1][1]] = "?"
        war = ["*.", ".*"]
    if w_lewo:
        g, war = przeksztalc(g, war, lustro)
        prog = zamien_strony(prog)
    for _ in range(rnd.randrange(4)):
        g, war = przeksztalc(g, war, obrot)
    sprawdz(g, war, prog)
    return g, war, prog


DIRS = {(-1, 0): "^", (1, 0): "v", (0, 1): ">", (0, -1): "<"}


def kreta(n, rnd, dl, prog, kaluze=0, ile_war=2):
    """Kręta ścieżka w lawie (pola ścieżki nie stykają się bokami). Skarb raz w połowie, raz na końcu."""
    for _ in range(6000):
        path = [(n - 1, 0)]
        while len(path) < dl:
            y, x = path[-1]
            opts = []
            for dy, dx in DIRS:
                ny, nx = y + dy, x + dx
                if not (0 <= ny < n and 0 <= nx < n) or (ny, nx) in path:
                    continue
                if any((ny + a, nx + b) in path[:-1] for a, b in DIRS):
                    continue
                opts.append((ny, nx))
            if not opts:
                break
            path.append(rnd.choice(opts))
        if len(path) < dl:
            continue
        # co najmniej 4 skręty, w obie strony
        strony, zakrety = set(), 0
        for i in range(1, len(path) - 1):
            a = (path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1])
            b = (path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1])
            if a != b:
                strony.add(a[0] * b[1] - a[1] * b[0]); zakrety += 1
        if len(strony) < 2 or zakrety < 4:
            continue
        g = [["L"] * n for _ in range(n)]
        for c in path:
            g[c[0]][c[1]] = "."
        g[path[0][0]][path[0][1]] = DIRS[(path[1][0] - path[0][0], path[1][1] - path[0][1])]
        pyt = []
        if kaluze:
            kand = [i for i in proste(path) if 2 <= i <= len(path) - 4]
            rnd.shuffle(kand)
            wyb = []
            for i in kand:
                if all(abs(i - j) > 2 for j in wyb):
                    wyb.append(i)
                if len(wyb) == kaluze:
                    break
            if len(wyb) < kaluze:
                continue
            pyt = wyb
        k = next((i for i in range(len(path) // 2, len(path) - 2) if i not in pyt), None)
        if k is None:
            continue
        for i in pyt:
            g[path[i][0]][path[i][1]] = "?"
        g[path[k][0]][path[k][1]] = "?"; g[path[-1][0]][path[-1][1]] = "?"
        # kolejność pól ? jak w książce: od lewej do prawej, z góry na dół
        pola = sorted([path[i] for i in pyt] + [path[k], path[-1]])
        war = []
        for _ in range(400):
            sk = rnd.choice([path[k], path[-1]])
            kal = {path[i] for i in pyt if rnd.random() < 0.6}
            w = "".join("*" if p == sk else "K" if p in kal else "." for p in pola)
            if w in war or (pyt and "K" not in w):
                continue
            if dziala(wstaw(g, w), prog) and rozne_drogi(g, war + [w], prog):
                war.append(w)
            if len(war) == ile_war:
                break
        if len(war) < ile_war or not any(w[pola.index(path[k])] == "*" for w in war) or not any(w[pola.index(path[-1])] == "*" for w in war):
            continue
        return g, war, prog
    raise SystemExit("kręta: nie znalazłem")


def pulapki(n, rnd, ile_war):
    c = rnd.randrange(0, n - 1)
    k = (n - 1) // 2
    g = [["." for _ in range(n)] for _ in range(n)]
    g[n - 1][c] = "^"
    for i in range(k):
        g[n - 2 - 2 * i][c] = "?"
    g[n - 1 - 2 * k][c] = "*"
    prog = P_PULAPKI(k)
    war = losuj_warianty(rnd, k, "KL.", ile_war, lambda w: dziala(wstaw(g, w), prog) is not None)
    if set("".join(war)) != set("KL."):
        return pulapki(n, rnd, ile_war)
    return dekoruj(g, war, prog, rnd), war, prog


def maze(n, seed, prog, drzwi, ile_war, w_lewo=False):
    if w_lewo:
        prog = zamien_strony(prog)
    g, war = labirynt(n, seed, prog, drzwi, ile_war)
    sprawdz(g, war, prog)
    return g, war, prog


# ---------------------------------------------------------------- zapis
def blok(nr, tytul, opis, gwp, limit=None):
    g, war, prog = gwp
    sprawdz(g, war, prog)
    if len(war) > 1 and not rozne_drogi(g, war, prog):
        raise SystemExit(f"gra {nr} {tytul}: warianty dają tę samą drogę")
    lim = limit or ile(prog)
    pl = "\n".join(" ".join(r) for r in g)
    return (f"#### {nr}. {tytul}\n{opis} Masz tylko {lim} kart.\n```plansza\n{pl}\n```\n"
            f"```ustawienia\nlimit: {lim}\nwarianty: {' '.join(war)}\n```\n```rozwiazanie\n{prog.strip()}\n```\n")


PYT = "pytania: WOLNE?, NIE WOLNE?, WOLNE W LEWO?, WOLNE W PRAWO?, SKARB?, NIE SKARB?, NIE ŚCIANA?, KAŁUŻA?, LAWA?, KLOCEK?"
KARTY9 = f"karty: POWTÓRZ, DOPÓKI, JEŚLI, {WPR}"
KARTY10 = f"karty: POWTÓRZ, DOPÓKI, JEŚLI, A JEŚLI, {WPR}"


def zestaw(litera, nazwa, karty):
    return f"### Zestaw {litera}: {nazwa}\n{karty}\n{PYT}\n"


def poziom9(n):
    rnd = random.Random(900 + n)
    w = {5: 2, 7: 3, 9: 3}[n]
    dl = {5: 11, 7: 19, 9: 29}[n]
    out = [f"## Plansza {n} × {n}\n", zestaw("A", "Albo, albo", KARTY9)]
    out.append(blok(1, "Most albo objazd", "Na polu ? raz jest droga, a raz lawa. JEŚLI przed tobą WOLNE?, idź prosto do skarbu. W PRZECIWNYM RAZIE idź objazdem z prawej.", most(n, rnd)))
    out.append(blok(2, "W lewo czy w prawo?", "Idź do końca korytarza. Skarb raz jest z lewej, a raz z prawej. JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Potem idź do końca.", rozwidlenie(n, rnd)))
    out.append(blok(3, "Kałuża czy droga?", "Na polach ? czasem są kałuże. Przy każdym polu zapytaj: JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE IDŹ. I tak, dopóki nie dojdziesz do ściany.", rzad(n, rnd, "K", w, P_KALUZE, wiersz=rnd.randrange(1, n - 1))))
    out.append(blok(4, "Klocek czy droga?", "Klocek obejdź górą. W PRZECIWNYM RAZIE po prostu IDŹ. Dopóki nie dojdziesz do ściany.", rzad(n, rnd, "#", w, P_KLOCKI)))
    out.append(zestaw("B", "Pętla i wybór", KARTY9))
    out.append(blok(5, "Kałuże w rzędzie", "Ten sam program musi przejść każdy rząd kałuż.", rzad(n, rnd, "K", w + 1, P_KALUZE, wiersz=rnd.randrange(1, n - 1))))
    out.append(blok(6, "Skarby po bokach", "Idź w górę. W każdym rzędzie skarb leży z lewej albo z prawej, a z drugiej strony jest lawa. Weź skarb i wróć na środek.", kieszenie(n, rnd, 1, False, w)))
    out.append(blok(7, "Skarby nad i pod", "Idź w prawo. Skarb leży nad tobą albo pod tobą. Dla robota „nad” to „w lewo”.", kieszenie(n, rnd, 1 if n == 5 else 2, False, w, poziomo=True)))
    out.append(blok(8, "Klocki w rzędzie", "Ile klocków i gdzie? Za każdym razem inaczej.", rzad(n, rnd, "#", w + 1, P_KLOCKI)))
    out.append(zestaw("C", "Ślimaki", KARTY9))
    out.append(blok(9, "Ślimak w prawo", "Ścieżka kręci się jak ślimak. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo. Skarb leży raz w środku drogi, a raz na końcu.", slimak(n, rnd, P_SLIMAK, 0, 2)))
    out.append(blok(10, "Ślimak w lewo", "Ten ślimak kręci się w drugą stronę. Przerób program z poprzedniej gry.", slimak(n, rnd, P_SLIMAK, 0, 2, w_lewo=True)))
    out.append(blok(11, "Ślimak z kałużami", "Najpierw zapytaj o kałużę. W PRZECIWNYM RAZIE zrób to, co w ślimaku: idź albo skręć. To JEŚLI w środku W PRZECIWNYM RAZIE.", slimak(n, rnd, P_SLIMAK_K9, 1 if n == 5 else 2, w)))
    out.append(blok(12, "Kręta ścieżka", "Ścieżka skręca raz w lewo, raz w prawo. JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE zapytaj jeszcze raz: wolne w lewo? To skręć w lewo, a jak nie, w prawo.", kreta(n, rnd, dl, P_KRETA_9)))
    out.append(zestaw("D", "Pytanie w pytaniu", KARTY9))
    out.append(blok(13, "Kałuża, klocek albo droga", "Trzy możliwości. JEŚLI KAŁUŻA?, SKOCZ. W PRZECIWNYM RAZIE zapytaj: klocek? Obejdź go. A jak nie, IDŹ.", rzad(n, rnd, "K#", w + 1, P_PRZESZKODY_9)))
    out.append(blok(14, "Długa kręta ścieżka", "Dłuższa ścieżka i więcej prób. Program z gry 12 wystarczy?", kreta(n, rnd, dl + 2, P_KRETA_9, ile_war=2)))
    out.append(blok(15, "Kręta ścieżka z kałużami", "Kałuża? SKOCZ. W PRZECIWNYM RAZIE: wolne? IDŹ. W PRZECIWNYM RAZIE: wolne w lewo? Skręć w lewo, a jak nie, w prawo. Ile kart KONIEC trzeba? Na poziomie 10 będzie krócej.", kreta(n, rnd, dl, P_KRETA_K9, kaluze=1 if n == 5 else 2, ile_war=w)))
    out.append(blok(16, "Labirynt prawej ręki", "Trzymaj prawą rękę na ścianie: po każdym kroku, JEŚLI w prawo jest wolne, skręć w prawo. W PRZECIWNYM RAZIE kręć się w lewo, dopóki przed tobą nie jest wolne. Część ścian (pola ?) za każdym razem stoi inaczej.", maze(n, 9000 + n, P_RECZNY_9, {5: 1, 7: 2, 9: 3}[n], 2)))
    return out


def poziom10(n):
    rnd = random.Random(1000 + n)
    w = {5: 3, 7: 3, 9: 4}[n]
    dl = {5: 11, 7: 19, 9: 29}[n]
    out = [f"## Plansza {n} × {n}\n", zestaw("A", "Trzy drogi", KARTY10)]
    out.append(blok(1, "Kałuża, lawa albo nic", "Na polach ? jest kałuża, lawa albo nic. JEŚLI KAŁUŻA?, SKOCZ. A JEŚLI LAWA?, obejdź ją z prawej. W PRZECIWNYM RAZIE IDŹ ×2. Robot robi tylko pierwszą pasującą gałąź.", pulapki(n, rnd, w)))
    out.append(blok(2, "Prosto, w lewo albo w prawo", "JEŚLI WOLNE?, IDŹ. A JEŚLI WOLNE W LEWO?, skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo. Jedna karta KONIEC zamyka wszystkie pytania.", kreta(n, rnd, dl, P_KRETA_10)))
    out.append(blok(3, "Z lewej, z prawej albo wcale", "Czasem skarbu nie ma. JEŚLI w lewo wolne, weź skarb z lewej. A JEŚLI w prawo, z prawej.", kieszenie(n, rnd, 1 if n == 5 else 2, True, 3)))
    out.append(blok(4, "Kałuża, klocek albo droga", "Jak gra 13 z poziomu 9, ale z A JEŚLI. Ile kart KONIEC oszczędzasz?", rzad(n, rnd, "K#", 3, P_PRZESZKODY_10)))
    out.append(zestaw("B", "Ścieżki", KARTY10))
    out.append(blok(5, "Kręta ścieżka z kałużami", "Cztery pytania po kolei: kałuża? SKOCZ. A JEŚLI wolne? IDŹ. A JEŚLI wolne w lewo? Skręć w lewo. W PRZECIWNYM RAZIE skręć w prawo.", kreta(n, rnd, dl, P_KRETA_K10, kaluze=1 if n == 5 else 2, ile_war=2 if n == 5 else w)))
    out.append(blok(6, "Ślimak z kałużami", "Kałuża? SKOCZ. A JEŚLI WOLNE?, IDŹ. W PRZECIWNYM RAZIE skręć w prawo.", slimak(n, rnd, P_SLIMAK_K10, 1 if n == 5 else 2, w)))
    out.append(blok(7, "Ślimak w lewo z kałużami", "Ślimak kręci się w lewo. Którą kartę trzeba zmienić?", slimak(n, rnd, P_SLIMAK_K10, 1 if n == 5 else 2, w, w_lewo=True)))
    out.append(blok(8, "Długa kręta ścieżka", "Dłuższa ścieżka, a program ten sam co w grze 2.", kreta(n, rnd, dl + 2, P_KRETA_10, ile_war=2)))
    out.append(zestaw("C", "Skarby i pułapki", KARTY10))
    out.append(blok(9, "Skarby nad, pod albo wcale", "Idź w prawo. Skarb jest nad tobą, pod tobą albo go nie ma.", kieszenie(n, rnd, 1 if n == 5 else 2, True, w, poziomo=True)))
    out.append(blok(10, "Pułapki na drodze", "Więcej pułapek i więcej prób. Ten sam program co w grze 1.", pulapki(n, rnd, w + 1)))
    out.append(blok(11, "Więcej prób", "Skarb leży z lewej, z prawej albo go nie ma. Ten sam program musi zadziałać w każdej próbie.", kieszenie(n, rnd, 2 if n > 5 else 1, True, w + (0 if n == 5 else 1))))
    out.append(blok(12, "Kałuże i klocki", "Dłuższy tor przeszkód. Kolejność pytań: najpierw kałuża, potem klocek.", rzad(n, rnd, "K#", w + 1, P_PRZESZKODY_10)))
    out.append(zestaw("D", "Labirynty", KARTY10))
    opis_m = "Prawa ręka na ścianie, cztery pytania po kolei: JEŚLI wolne w prawo? Skręć w prawo i idź. A JEŚLI wolne? Idź prosto. A JEŚLI wolne w lewo? Skręć w lewo i idź. W PRZECIWNYM RAZIE to ślepy zaułek: obróć się. Część ścian (pola ?) za każdym razem stoi inaczej."
    out.append(blok(13, "Labirynt prawej ręki", opis_m, maze(n, 10000 + n, P_RECZNY_10, {5: 1, 7: 2, 9: 3}[n], 2)))
    out.append(blok(14, "Labirynt lewej ręki", "Teraz lewa ręka na ścianie. Zamień strony w pytaniach i skrętach.", maze(n, 10100 + n, P_RECZNY_10, {5: 1, 7: 2, 9: 3}[n], 2, w_lewo=True)))
    out.append(blok(15, "Labirynt z drzwiami", "Na polach ? są drzwi: raz otwarte, raz zamknięte. Program musi znaleźć skarb w każdym labiryncie.", maze(n, 10200 + n, P_RECZNY_10, {5: 2, 7: 3, 9: 4}[n], 3)))
    out.append(blok(16, "Wielka zagadka", "Cztery różne labirynty i jeden program. Którą ręką do ściany?", maze(n, 10300 + n, P_RECZNY_10, {5: 2, 7: 4, 9: 5}[n], 4, w_lewo=True)))
    return out


NAGLOWEK9 = f"""# Gra online, poziom 9 (JEŚLI i W PRZECIWNYM RAZIE)

Źródło gier poziomu 9 w grze online i w druku (`plansze-starsi-poziom-9-*`). Plik robi `narzedzia/generatory/poziom9_10.py`.

Nowe na tym poziomie: karta **W PRZECIWNYM RAZIE** (po angielsku *else*). Leży między JEŚLI a KONIEC. Karty przed nią robot robi, gdy odpowiedź na pytanie to TAK, a karty po niej, gdy odpowiedź to NIE. Zastępuje kartę NIE z niższych poziomów. W PRZECIWNYM RAZIE można pominąć, gdy przy NIE robot nie ma nic robić. Każda gra ma pola ?, które w każdej próbie są inne, więc program musi pytać.
"""

NAGLOWEK10 = f"""# Gra online, poziom 10 (A JEŚLI)

Źródło gier poziomu 10 w grze online i w druku (`plansze-starsi-poziom-10-*`). Plik robi `narzedzia/generatory/poziom9_10.py`.

Nowe na tym poziomie: karta **A JEŚLI** z pytaniem (po angielsku *else if*). Kładziemy ją w JEŚLI … KONIEC, przed W PRZECIWNYM RAZIE. Robot pyta po kolei: JEŚLI, potem każde A JEŚLI. Robi karty tylko pierwszej gałęzi z odpowiedzią TAK, a gdy wszędzie jest NIE, karty po W PRZECIWNYM RAZIE. Cały łańcuch zamyka jedna karta KONIEC, więc program jest krótszy niż JEŚLI w środku W PRZECIWNYM RAZIE. Kolejność pytań ma znaczenie.
"""


def main():
    for nr, nag, f in ((9, NAGLOWEK9, poziom9), (10, NAGLOWEK10, poziom10)):
        out = [nag]
        for n in (5, 7, 9):
            out += f(n)
        dst = os.path.join(ROOT, "gra", f"poziom-{nr}.md")
        open(dst, "w", encoding="utf-8").write("\n".join(out))
        print("zapisano", os.path.relpath(dst, ROOT))


if __name__ == "__main__":
    main()
