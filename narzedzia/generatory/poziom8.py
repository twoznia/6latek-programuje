"""Poziom 8 gry online (dla eksperta): dwie zmienne N i M oraz naprawdę złożone pytania.

Nowe: karty USTAW M, M +, M −, liczba M w okienku, pytania M > 0?, M = 0?, N = M?, N > M?, N < M?
i nawiasy w pytaniach, np. (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?).
Każda gra ma pola ?, a warianty są losowane tak, żeby każdy dawał inną drogę robota
i żeby pytania z liczbami raz wychodziły TAK, a raz NIE. Wtedy wyuczona droga nie wystarczy.

Robi gra/poziom-8.md (plansze 5, 7, 9: po 16 gier; 11 i 13: po 8 gier), potem:
    python3 narzedzia/generatory/poziom8.py && make online && make druk
"""
import os, random
from budowa import sledz, S

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
KARTY = "karty: POWTÓRZ, DOPÓKI, JEŚLI, N =, N +, N −, M =, M +, M −"
DIRS = {"^": (-1, 0), ">": (0, 1), "v": (1, 0), "<": (0, -1)}


def ile(prog):
    p, q = S.czytaj_program(prog.strip().splitlines())
    return len(p) + len(q)


def pytania_z(*progi):
    """pytania gry: te z rozwiązań i kilka podobnych, żeby był wybór"""
    baza = ["WOLNE?", "NIE WOLNE?", "SKARB?", "NIE SKARB?", "KAŁUŻA?", "WOLNE W LEWO?", "WOLNE W PRAWO?",
            "N > 0?", "N = 0?", "M > 0?", "M = 0?", "N = M?", "N > M?", "N < M?"]
    uzyte = []
    for p in progi:
        for l in p.splitlines():
            l = l.strip()
            for k in ("JEŚLI ", "DOPÓKI "):
                if l.startswith(k) and l[len(k):] not in uzyte + baza:
                    uzyte.append(l[len(k):])
    return "pytania: " + ", ".join(baza + uzyte)


def gra(nr, tytul, opis, n, prog, buduj, ile_war=3, seed=1, koniec=True, gw_fn=None, klucz=None,
        min_kluczy=2, swiezy=True):
    """buduj(rnd) -> plansza (lista list) albo None. Program jest uruchamiany na wielu losowych planszach.
    koniec=True: skarb leży tam, gdzie robot staje (swiezy=True: robot nie był tam wcześniej).
    klucz(robot) -> wartość (np. czy N > M); warianty muszą dać co najmniej min_kluczy różnych wartości."""
    rnd = random.Random(seed * 7919 + nr * 31 + n)
    powrot = "wróć na start" in opis.lower()
    kand, drogi = [], set()
    for _ in range(20000):
        b = buduj(rnd)
        if b is None:
            continue
        start = next((y, x) for y in range(n) for x in range(n) if b[y][x] in DIRS)
        try:
            r, vis, turns, _ = sledz(b, prog)
        except S.Blad:
            continue
        k = klucz(r) if klucz else None
        dodaj = []
        if koniec:
            end = (r.y, r.x)
            if end == start or b[end[0]][end[1]] != "." or (swiezy and end in vis[:-1]):
                continue
            dodaj.append(end)
        if gw_fn:
            dodaj += gw_fn(r, vis, turns)
        if any(b[yy][xx] not in ".*" for (yy, xx) in dodaj):
            continue
        for (yy, xx) in dodaj:
            b[yy][xx] = "*"
        try:
            r, vis, turns, _ = sledz(b, prog)
        except S.Blad:
            continue
        if r.gwiazdy - r.zebrane or not r.gwiazdy:
            continue
        if powrot and (r.y, r.x) != start:
            continue
        key = (tuple(vis), r.N, r.M)
        if key in drogi:
            continue
        drogi.add(key)
        kand.append((k, b))
        if len(kand) >= 25:
            break
    # najpierw po jednym wariancie z każdą wartością klucza, potem reszta
    wybrane, klucze = [], []
    for k, b in kand:
        if k not in klucze:
            klucze.append(k); wybrane.append(b)
        if len(wybrane) == ile_war:
            break
    for k, b in kand:
        if len(wybrane) == ile_war:
            break
        if not any(b is w for w in wybrane):
            wybrane.append(b)
    if len(wybrane) < ile_war or (klucz and len(klucze) < min_kluczy):
        print(f"BRAK {n}x{n} {nr}. {tytul}: za mało wariantów ({len(wybrane)}, klucze {klucze})", flush=True)
        return ""
    wybrane = uprosc(wybrane, prog, powrot)
    print(f"  {n}x{n} {nr}. {tytul}: {len(kand)} kandydatów, klucze {klucze}", flush=True)
    pyt = [(yy, xx) for yy in range(n) for xx in range(n) if len({w[yy][xx] for w in wybrane}) > 1]
    plansza = [r[:] for r in wybrane[0]]
    for (yy, xx) in pyt:
        plansza[yy][xx] = "?"
    war = ["".join(w[yy][xx] for (yy, xx) in pyt) for w in wybrane]
    lim = ile(prog)
    pl = "\n".join(" ".join(r) for r in plansza)
    return (f"#### {nr}. {tytul}\n{opis} Masz tylko {lim} kart.\n```plansza\n{pl}\n```\n"
            f"```ustawienia\nlimit: {lim}\nwarianty: {' '.join(war)}\n```\n```rozwiazanie\n{prog.strip()}\n```\n")


def wynik(b, prog):
    try:
        r, vis, _, _ = sledz(b, prog)
    except S.Blad:
        return None
    if r.gwiazdy - r.zebrane or not r.gwiazdy:
        return None
    return (tuple(vis), r.y, r.x, r.N, r.M)


def uprosc(wybrane, prog, powrot):
    """Pola, które różnią się w wariantach, ale nie zmieniają drogi robota, dostają jedną wartość
    (najczęstszą). Wtedy na planszy zostaje mniej pól ? i tylko te, które coś znaczą."""
    n = len(wybrane[0])
    wybrane = [[r[:] for r in w] for w in wybrane]
    cel = [wynik(w, prog) for w in wybrane]
    for yy in range(n):
        for xx in range(n):
            wart = [w[yy][xx] for w in wybrane]
            if len(set(wart)) < 2 or "*" in wart or any(t in DIRS for t in wart):
                continue
            for t in sorted(set(wart), key=lambda t: (-wart.count(t), t != ".")):
                proba = [[r[:] for r in w] for w in wybrane]
                for w in proba:
                    w[yy][xx] = t
                if all(wynik(w, prog) == c for w, c in zip(proba, cel)):
                    wybrane = proba
                    break
    return wybrane


def pusta(n, tlo="."):
    return [[tlo] * n for _ in range(n)]


def ustaw(z, k):
    """USTAW z k (liczby na kartach tylko 0-6)"""
    return f"{z} = {k}" if k <= 6 else f"{z} = 6\n{z} + {k - 6}"


# ---------------------------------------------------------------- programy
POLOWA = """DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI N > M?
  IDŹ, N − {krok}, M + 1
KONIEC"""

PROSTOKAT = """DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
SKRĘĆ W PRAWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
SKRĘĆ W PRAWO, IDŹ ×N, SKRĘĆ W PRAWO, IDŹ ×M"""

ULICA = """M = {m}
DOPÓKI NIE N = M?
  IDŹ
  JEŚLI WOLNE W {strona}?
    N + 1
  NIE
  KONIEC
KONIEC
SKRĘĆ W {strona}
DOPÓKI WOLNE?
  IDŹ
KONIEC"""

ROZNICA_PRAWO = """DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W PRAWO
DOPÓKI N < M?
  IDŹ, M − 1
KONIEC"""

ROZNICA_GORA = """DOPÓKI WOLNE?
  IDŹ, N + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×N, SKRĘĆ W LEWO
DOPÓKI WOLNE?
  IDŹ, M + 1
KONIEC
OBRÓĆ SIĘ, IDŹ ×M, OBRÓĆ SIĘ, IDŹ, SKRĘĆ W LEWO
DOPÓKI N > M?
  IDŹ, N − 1
KONIEC"""

GLOSOWANIE = """DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
IDŹ"""

GLOSOWANIE3 = """DOPÓKI WOLNE?
  IDŹ
  JEŚLI WOLNE W LEWO? I NIE WOLNE W PRAWO?
    N + 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO? I NIE WOLNE W LEWO?
    M + 1
  NIE
  KONIEC
KONIEC
JEŚLI N > M?
  SKRĘĆ W LEWO, IDŹ
NIE
  JEŚLI N < M?
    SKRĘĆ W PRAWO, IDŹ
  NIE
    OBRÓĆ SIĘ, IDŹ
  KONIEC
KONIEC"""

ZERO = """N = {n}, M = {m}
DOPÓKI N > 0? I M > 0?
  IDŹ
  JEŚLI WOLNE W LEWO?
    N − 1
  NIE
  KONIEC
  JEŚLI WOLNE W PRAWO?
    M − 1
  NIE
  KONIEC
KONIEC
JEŚLI N = 0?
  SKRĘĆ W LEWO
NIE
  SKRĘĆ W PRAWO
KONIEC
DOPÓKI WOLNE?
  IDŹ
KONIEC"""

OBEJSCIE = "SKRĘĆ W LEWO, IDŹ, SKRĘĆ W PRAWO, IDŹ ×2, SKRĘĆ W PRAWO, IDŹ, SKRĘĆ W LEWO"
SKOKI = """M = {m}
DOPÓKI NIE SKARB?
  JEŚLI KAŁUŻA? I M > 0?
    SKOCZ, M − 1
  NIE
    JEŚLI WOLNE?
      IDŹ
    NIE
      """ + OBEJSCIE + """
    KONIEC
  KONIEC
KONIEC
IDŹ"""

SKOKI2 = """M = {m}
DOPÓKI NIE SKARB?
  JEŚLI NIE (WOLNE? LUB KAŁUŻA? I M > 0?)
    """ + OBEJSCIE + """
  NIE
    JEŚLI KAŁUŻA?
      SKOCZ, M − 1
    NIE
      IDŹ
    KONIEC
  KONIEC
KONIEC
IDŹ"""

WAZ = """DOPÓKI WOLNE?
  IDŹ
KONIEC
DOPÓKI (M = 0? I WOLNE W {a}?) LUB (M > 0? I WOLNE W {b}?)
  JEŚLI M = 0?
    SKRĘĆ W {a}, IDŹ, SKRĘĆ W {a}, M + 1
  NIE
    SKRĘĆ W {b}, IDŹ, SKRĘĆ W {b}, M − 1
  KONIEC
  DOPÓKI WOLNE?
    IDŹ
  KONIEC
KONIEC"""


# ---------------------------------------------------------------- plansze
def b_wieza(n, lawa=False):
    """robot w lewym dolnym rogu patrzy w górę; klocek w kolumnie 0 i trochę klocków lub lawy w tle"""
    def buduj(rnd):
        b = pusta(n)
        b[n - 1][0] = "^"
        h = rnd.randrange(0, n - 2)
        b[h][0] = "#"
        for _ in range(n // 2):
            y, x = rnd.randrange(n), rnd.randrange(1, n)
            if (y, x) != (n - 1, 0):
                b[y][x] = "L" if lawa else "#"
        return b
    return buduj


def b_dwa_klocki(n, lawa=False, tlo=0):
    """klocek nad robotem (kolumna 0) i klocek na prawo (dolny rząd)"""
    def buduj(rnd):
        b = pusta(n)
        b[n - 1][0] = "^"
        b[rnd.randrange(0, n - 2)][0] = "L" if lawa else "#"
        b[n - 1][rnd.randrange(2, n)] = "L" if lawa else "#"
        for _ in range(tlo):
            y, x = rnd.randrange(n - 1), rnd.randrange(1, n)
            b[y][x] = "L" if lawa else "#"
        return b
    return buduj


def b_prostokat(n, lawa=False):
    """klocek nad robotem na wysokości N + 1, a w rzędzie na tej wysokości klocek na prawo (albo ściana)"""
    def buduj(rnd):
        b = pusta(n)
        z = "L" if lawa else "#"
        b[n - 1][0] = "^"
        N = rnd.randint(1, n - 2)
        b[n - 2 - N][0] = z
        y = n - 1 - N
        x = rnd.randint(2, n)
        if x < n:
            b[y][x] = z
        for _ in range(n // 2):
            yy, xx = rnd.randrange(n), rnd.randrange(n)
            if yy < y or xx > x:
                b[yy][xx] = z
        return b
    return buduj


def b_ulice(n, gora=True, ile=(2, 4)):
    """główna ulica wzdłuż dolnego (albo górnego) rzędu, a od niej odchodzą boczne uliczki"""
    def buduj(rnd):
        b = pusta(n, "L")
        y0 = n - 1 if gora else 0
        for x in range(n):
            b[y0][x] = "."
        b[y0][0] = ">"
        k = rnd.randint(*ile)
        mozliwe = list(range(1, n))
        rnd.shuffle(mozliwe)
        kol = []
        for x in mozliwe:
            if all(abs(x - c) > 1 for c in kol):
                kol.append(x)
            if len(kol) == k:
                break
        for x in kol:
            h = rnd.randint(1, n - 1)
            for i in range(1, h + 1):
                b[y0 - i if gora else y0 + i][x] = "."
        return b
    return buduj


def b_srodek(n, puste=0.5):
    """środkowy rząd wolny, a pola nad nim i pod nim raz puste, raz z lawą"""
    def buduj(rnd):
        b = pusta(n, "L")
        c = n // 2
        for x in range(n):
            b[c][x] = "."
        b[c][0] = ">"
        for x in range(1, n):
            for y in (c - 1, c + 1):
                b[y][x] = "." if rnd.random() < puste else "L"
        return b
    return buduj


def b_skrzyzowania(n):
    """środkowa ulica, uliczki w górę i w dół różnej długości"""
    def buduj(rnd):
        b = pusta(n, "L")
        c = n // 2
        for x in range(n):
            b[c][x] = "."
        b[c][0] = ">"
        for x in range(1, n):
            for kier in (-1, 1):
                if rnd.random() < 0.45:
                    h = rnd.randint(1, c)
                    if any(b[c + kier][xx] == "." for xx in (x - 1, x + 1) if 0 < xx < n):
                        continue
                    for i in range(1, h + 1):
                        b[c + kier * i][x] = "."
        return b
    return buduj


def b_przeszkody(n, rodzaje="KL#"):
    """rząd n-2 z przeszkodami co najmniej co 2 pola, rząd wyżej wolny na obejście"""
    def buduj(rnd):
        b = pusta(n)
        y = n - 2
        b[y][0] = ">"
        b[y][n - 1] = "*"
        i = 1
        while i < n - 2:
            if rnd.random() < 0.55:
                b[y][i] = rnd.choice(rodzaje); i += 3 if i + 3 < n - 1 else 2
            else:
                i += 1
        for yy in range(n):
            for xx in range(n):
                if yy not in (y, y - 1) and rnd.random() < 0.3:
                    b[yy][xx] = "L"
        return b
    return buduj


def b_pokoj(n, gora=True):
    """pokój o losowej wysokości (lub szerokości), nad nim lawa; skarby w pokoju"""
    def buduj(rnd):
        b = pusta(n, "L")
        h = rnd.randint(2, n)
        if gora:
            for y in range(n - h, n):
                for x in range(n):
                    b[y][x] = "."
            b[n - 1][0] = ">"
        else:
            for y in range(n):
                for x in range(h):
                    b[y][x] = "."
            b[n - 1][0] = "^"
        wolne = [(y, x) for y in range(n) for x in range(n) if b[y][x] == "."]
        for (y, x) in rnd.sample(wolne, min(len(wolne) - 1, rnd.randint(2, 4))):
            b[y][x] = "*"
        return b
    return buduj


def rogi(r, vis, turns):
    return sorted(set(turns))


# ---------------------------------------------------------------- zestawy
def zestawy(n, duza=False):
    c = n // 2
    w = 3 if n > 5 else 2
    out = []
    pa = POLOWA.format(krok=1)
    pb = PROSTOKAT
    pc = ULICA.format(m=2, strona="LEWO")
    pd = ROZNICA_PRAWO
    out.append(f"### Zestaw A: Dwie zmienne\n{KARTY}\n{pytania_z(pa, pb, pc, pd)}\n")
    out.append(gra(1, "Pół wieży w bok", "Idź w górę do klocka i licz kroki w N. Potem skręć w prawo i idź, dopóki N > M: przy każdym kroku N − 1 i M + 1. Gdzie się spotkają?", n, pa,
                   b_wieza(n), ile_war=3, seed=1, klucz=lambda r: r.M))
    out.append(gra(2, "Prostokąt z pomiaru", "Zmierz bok w górę (N) i bok w prawo (M). Potem wróć na START, robiąc IDŹ ×N i IDŹ ×M. Skarby leżą w rogach.", n, pb,
                   b_prostokat(n), ile_war=3, seed=2, koniec=False, gw_fn=rogi, klucz=lambda r: (r.N, r.M), min_kluczy=3))
    out.append(gra(3, "Druga ulica w lewo", "M = 2 to adres. Idź główną ulicą i licz w N uliczki po lewej. Gdy N = M, skręć w lewo i idź do końca uliczki.", n, pc,
                   b_ulice(n, ile=(2, 4)), ile_war=w, seed=3))
    out.append(gra(4, "Różnica", "Zmierz wieżę w górę (N) i rząd w prawo (M), za każdym razem wracając na START. Potem rząd wyżej idź w prawo, dopóki N < M. Ile pól przejdzie robot?", n, pd,
                   b_dwa_klocki(n, tlo=1), ile_war=w, seed=4, klucz=lambda r: r.N))
    pe = GLOSOWANIE
    pf = ZERO.format(n=2, m=2)
    pg = SKOKI.format(m=1 if n == 5 else 2)
    ph = WAZ.format(a="LEWO", b="PRAWO")
    out.append(f"### Zestaw B: Złożone pytania\n{KARTY}\n{pytania_z(pe, pf, pg, ph)}\n")
    out.append(gra(5, "Głosowanie", "Idź środkową ulicą. Wolne w lewo: N + 1. Wolne w prawo: M + 1. Na końcu: jeśli N > M, skręć w lewo, a jeśli nie, w prawo. Zrób krok.", n, pe,
                   b_srodek(n), ile_war=w, seed=5, klucz=lambda r: r.N > r.M))
    out.append(gra(6, "Kto pierwszy do zera", "N = 2 to uliczki po lewej, M = 2 po prawej. Idź, dopóki N > 0 I M > 0. Kto pierwszy dojdzie do zera? W tę stronę skręć i idź do końca.", n, pf,
                   b_skrzyzowania(n), ile_war=w, seed=6, klucz=lambda r: r.N == 0))
    out.append(gra(7, "Zapas skoków", f"Robot ma siłę tylko na {1 if n == 5 else 2} {'skok' if n == 5 else 'skoki'} (M). Kałuża I M > 0: SKOCZ i M − 1. Gdy siły brak, każdą przeszkodę obchodzi górą.", n, pg,
                   b_przeszkody(n, "KKL#"), ile_war=w, seed=7, koniec=False, klucz=lambda r: r.M == 0, min_kluczy=1))
    out.append(gra(8, "Wąż z flagą", "M to flaga: 0 znaczy „idę w prawo”, 1 znaczy „idę w lewo”. Pokój ma za każdym razem inną wysokość. Zbierz wszystkie skarby, rząd po rzędzie.", n, ph,
                   b_pokoj(n), ile_war=w, seed=8, koniec=False, klucz=lambda r: r.y, min_kluczy=w))
    if duza:
        return out
    pi = POLOWA.format(krok=2)
    pk = ULICA.format(m=3 if n > 5 else 2, strona="PRAWO")
    pl = ROZNICA_GORA
    out.append(f"### Zestaw C: Nowe plansze\n{KARTY}\n{pytania_z(pi, pb, pk, pl)}\n")
    out.append(gra(9, "Jedna trzecia", "Jak w grze „Pół wieży w bok”, ale przy każdym kroku N − 2 i M + 1. Robot zatrzyma się w jednej trzeciej drogi.", n, pi,
                   b_wieza(n, lawa=True), ile_war=w, seed=9, klucz=lambda r: r.M, min_kluczy=2 if n > 5 else 1))
    out.append(gra(10, "Prostokąt nad lawą", "Ten sam pomiar co w grze „Prostokąt z pomiaru”, ale zamiast klocków jest lawa. Wróć na START.", n, pb,
                   b_prostokat(n, lawa=True), ile_war=3, seed=10, koniec=False, gw_fn=rogi, klucz=lambda r: (r.N, r.M), min_kluczy=3))
    m3 = 3 if n > 5 else 2
    out.append(gra(11, f"{'Trzecia' if m3 == 3 else 'Druga'} ulica w prawo", f"Główna ulica idzie górą, a uliczki w dół. M = {m3}. Licz uliczki po prawej w N, a gdy N = M, skręć w prawo.", n, pk,
                   b_ulice(n, gora=False, ile=(m3, m3 + 1)), ile_war=w, seed=11))
    out.append(gra(12, "Różnica w górę", "Teraz wieża jest wyższa niż rząd. Po pomiarach zrób krok w prawo i idź w górę, dopóki N > M.", n, pl,
                   b_dwa_klocki(n, tlo=1), ile_war=w, seed=12, klucz=lambda r: r.M))
    pm = GLOSOWANIE3
    pn = ZERO.format(n=1, m=2 if n <= 7 else 3)
    po = SKOKI2.format(m=1 if n == 5 else 2)
    pp = WAZ.format(a="PRAWO", b="LEWO")
    out.append(f"### Zestaw D: Mistrz warunków\n{KARTY}\n{pytania_z(pm, pn, po, pp)}\n")
    out.append(gra(13, "Remis", "Liczą się tylko uliczki bez pary: wolne w lewo I NIE wolne w prawo to N + 1, i na odwrót M + 1. Na końcu w lewo, w prawo albo, przy remisie, krok w tył.", n, pm,
                   b_srodek(n, 0.45), ile_war=3, seed=13, klucz=lambda r: (r.N > r.M) - (r.N < r.M), min_kluczy=3, swiezy=False))
    out.append(gra(14, "Nierówne liczniki", f"N = 1, M = {2 if n <= 7 else 3}. Kto pierwszy do zera? Gdy N = 0, skręć w lewo, a jeśli nie, w prawo.", n, pn,
                   b_skrzyzowania(n), ile_war=w, seed=14, klucz=lambda r: r.N == 0))
    out.append(gra(15, "NIE (wolne LUB kałuża i siła)", "Jedno pytanie mówi, kiedy obejść: NIE (WOLNE? LUB KAŁUŻA? I M > 0?). W każdym innym razie kałuża to SKOCZ, a wolne pole to IDŹ.", n, po,
                   b_przeszkody(n, "KKL#"), ile_war=w, seed=15, koniec=False))
    out.append(gra(16, "Wąż w kolumnach", "Pokój ma za każdym razem inną szerokość. Robot idzie w górę, potem w dół, kolumna po kolumnie. Flaga M mówi, w którą stronę skręcić.", n, pp,
                   b_pokoj(n, gora=False), ile_war=w, seed=16, koniec=False, klucz=lambda r: r.x, min_kluczy=w))
    return out


def main():
    out = ["""# Gra online, poziom 8 (dla eksperta)

Źródło gier poziomu 8 w grze online i w druku (`plansze-starsi-poziom-8-*`). Format jak w `gra/poziom-3.md`. Plik robi `narzedzia/generatory/poziom8.py`.

Nowe na tym poziomie: **druga zmienna M** i **naprawdę złożone pytania**. Karty USTAW M, `M + 1` i `M − 1` działają jak karty N, a M w okienku znaczy „tyle, ile teraz jest w M”. Pytania porównują liczby: `M > 0?`, `M = 0?`, `N = M?`, `N > M?`, `N < M?`, i łączą się słowami NIE, I, LUB oraz nawiasami: `(M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?)`. NIE łączy najmocniej, potem I, a LUB najsłabiej. Każda gra ma pola ?, więc program musi być ogólny.
"""]
    for n in (5, 7, 9, 11, 13):
        out.append(f"## Plansza {n} × {n}\n")
        out += zestawy(n, duza=n > 9)
    path = os.path.join(ROOT, "gra", "poziom-8.md")
    open(path, "w", encoding="utf-8").write("\n".join(out))
    print("zapisano gra/poziom-8.md")


if __name__ == "__main__":
    main()
