#!/usr/bin/env python3
"""Gry „Dwa roboty” (poziom 1, plansze 5 × 5, 7 × 7 i 9 × 9, po 16 gier na 4 strony).

Jeden program steruje dwoma robotami naraz (zasady w narzedzia/dwa_roboty.py). Robi pliki
tresc/plansze-poziom-1-<S>x<S>-roboty.md. Plansze losuje ze stałym ziarnem, a najkrótszy program
(z kart IDŹ, SKRĘĆ, OBRÓĆ SIĘ) znajduje przeszukiwanie wszerz po stanach obu robotów.
Każdy zestaw idzie od najłatwiejszej gry:
  1-3   roboty patrzą w tę samą stronę i idą równo (bez przeszkód),
  4-6   roboty patrzą w różne strony,
  7-10  klocek albo brzeg planszy zatrzymuje jednego robota, a drugi idzie dalej (trzeba z tego skorzystać),
  11-13 lawa na drodze (bez niej program byłby krótszy),
  14-16 uwaga na zderzenie (gdyby roboty mogły się przenikać, program byłby krótszy).
Potem: make online, make test-online, make druk.

    python3 narzedzia/generatory/dwa_roboty.py
"""
import os, random, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
sys.path.insert(0, os.path.join(ROOT, "narzedzia"))
import dwa_roboty as dr  # noqa: E402

PIERWSZY = {5: 129, 7: 129, 9: 65}
# zakres długości najlepszego programu (w kartach) dla grup: równo, różne strony, czekanie, lawa, zderzenie
DLUGOSC = {
    5: [(1, 3), (2, 4), (3, 5), (4, 6), (5, 8)],
    7: [(2, 4), (3, 5), (4, 7), (5, 8), (6, 10)],
    9: [(2, 4), (3, 5), (5, 8), (6, 10), (8, 12)],
}
GRUPY = ["rowno"] * 3 + ["rozne"] * 3 + ["czekanie"] * 4 + ["lawa"] * 3 + ["zderzenie"] * 3

TYTULY = {
    "rowno": ["Bliźniaki", "Ramię w ramię", "Krok w krok", "Dwa na raz", "Równym krokiem", "Para", "Jak w lustrze", "Razem", "Dwie drogi, jeden program"],
    "rozne": ["Plecami do siebie", "Każdy w swoją stronę", "W dwie strony", "Na krzyż", "Kto patrzy gdzie?", "Dwa kierunki", "Góra i dół", "Prawo i lewo", "Rozjazd"],
    "czekanie": ["Klocek czeka", "Stop przy ścianie", "Jeden stoi, drugi idzie", "Doganianie", "Mur pomaga", "Poczekaj na mnie", "Przy brzegu", "Stuk w klocek",
                 "Klocek hamulec", "Dogoń kolegę", "Ściana zatrzyma", "Krok w miejscu"],
    "lawa": ["Lawa po drodze", "Gorąca ścieżka", "Wyspy lawy", "Uwaga, gorąco!", "Most nad lawą", "Lawowy labirynt", "Między lawą", "Ostrożnie!", "Wulkan"],
    "zderzenie": ["Uwaga, zderzenie!", "Mijanka", "Wielki finał", "Nie wpadnij na kolegę", "Ciasno", "Bez stłuczki", "Skrzyżowanie", "Kto pierwszy?", "Wąskie przejście"],
}
OPIS = {
    "rowno": "Roboty patrzą w tę samą stronę.",
    "rozne": "Roboty patrzą w różne strony. Każdy idzie tam, gdzie patrzy.",
    "czekanie": "Robot, który ma przed sobą klocek albo brzeg planszy, stoi i czeka. Drugi idzie dalej. Wykorzystaj to!",
    "lawa": "Żaden robot nie może wejść na lawę.",
    "zderzenie": "Roboty nie mogą wejść na to samo pole ani przejść przez siebie.",
}
WSTEP = ("Dwa roboty, jeden program: każda karta działa na oba roboty naraz. Niebieski robot (kółko) idzie do niebieskiej flagi, "
         "a pomarańczowy (kwadrat) do pomarańczowej. Robot, który ma przed sobą klocek albo brzeg planszy, stoi i czeka. "
         "Na lawę nie wolno wejść, a roboty nie mogą się zderzyć. Rozwiązanie na dole karty można przed grą zagiąć.")


def slowo_kart(n):
    return "karta" if n == 1 else "karty" if n % 10 in (2, 3, 4) and not 12 <= n % 100 <= 14 else "kart"


def tekst(prog):
    return ", ".join(k if n == 1 else f"{k} ×{n}" for k, n in prog)


def losuj_plansze(rnd, n, grupa):
    """Jedna losowa plansza dla grupy (bez sprawdzania długości)."""
    g = [["."] * n for _ in range(n)]
    pola = [(y, x) for y in range(n) for x in range(n)]
    if grupa == "rowno":
        # ten sam kierunek i to samo przesunięcie mety: roboty idą jak bliźniaki
        d = rnd.randrange(4)
        while True:
            (y1, x1), (y2, x2) = rnd.sample(pola, 2)
            dy, dx = rnd.randint(-n + 1, n - 1), rnd.randint(-n + 1, n - 1)
            m1, m2 = (y1 + dy, x1 + dx), (y2 + dy, x2 + dx)
            if all(0 <= a < n for p in (m1, m2) for a in p) and (dy, dx) != (0, 0) and m1 != (y2, x2) and m2 != (y1, x1):
                break
        g[y1][x1], g[y2][x2] = dr.KIER1[d], dr.KIER2[d]
        g[m1[0]][m1[1]], g[m2[0]][m2[1]] = "X", "Y"
        return g
    (y1, x1), (y2, x2), m1, m2 = rnd.sample(pola, 4)
    d1 = rnd.randrange(4)
    d2 = d1 if grupa == "czekanie" and rnd.random() < 0.7 else rnd.randrange(4)
    if grupa == "rozne":
        while d2 == d1: d2 = rnd.randrange(4)
    g[y1][x1], g[y2][x2] = dr.KIER1[d1], dr.KIER2[d2]
    g[m1[0]][m1[1]], g[m2[0]][m2[1]] = "X", "Y"
    wolne = [p for p in pola if g[p[0]][p[1]] == "."]
    rnd.shuffle(wolne)
    klocki = {"rowno": 0, "rozne": 0, "czekanie": rnd.randint(1, n // 2 + 1), "lawa": rnd.randint(0, n // 3),
              "zderzenie": rnd.randint(0, n // 3)}[grupa]
    lawa = {"lawa": rnd.randint(2, n), "zderzenie": rnd.randint(0, n // 2)}.get(grupa, 0)
    for y, x in wolne[:klocki]: g[y][x] = "#"
    for y, x in wolne[klocki:klocki + lawa]: g[y][x] = "L"
    return g


def pasuje(plansza, n, grupa, zakres, maxl):
    """Zwraca najkrótszy program, gdy plansza pasuje do grupy, inaczej None."""
    prog = dr.najkrotszy(plansza, maxl, limit=zakres[1])
    if prog is None or not zakres[0] <= len(prog) <= zakres[1]:
        return None
    if grupa in ("rowno", "rozne"):
        # bez przeszkód: robot nie powinien opierać się o brzeg (to jest dopiero w grupie „czekanie”)
        czek = []
        dr.uruchom(plansza, prog, czek)
        if czek: return None
    if grupa == "czekanie":
        # bez czekania przy klocku (gdyby klocki znikły, a brzeg też by nie zatrzymywał) by się nie dało
        czek = []
        dr.uruchom(plansza, prog, czek)
        if not czek: return None
        if not any(t == "#" for r in plansza for t in r.split()): return None
        bez = [r.replace("#", ".") for r in plansza]
        p2 = dr.najkrotszy(bez, maxl, limit=len(prog))
        if p2 is not None and len(p2) <= len(prog): return None
    if grupa == "lawa":
        bez = [r.replace("L", ".") for r in plansza]
        p2 = dr.najkrotszy(bez, maxl, limit=len(prog) - 1)
        if p2 is None or len(p2) >= len(prog): return None
    if grupa == "zderzenie":
        p2 = dr.najkrotszy(plansza, maxl, zderzenia=False, limit=len(prog) - 1)
        if p2 is None or len(p2) >= len(prog): return None
    return prog


def zestaw(n, ziarno):
    rnd = random.Random(ziarno)
    maxl = max(6, n - 1)
    gry, widziane = [], set()
    for i, grupa in enumerate(GRUPY):
        zakres = DLUGOSC[n][["rowno", "rozne", "czekanie", "lawa", "zderzenie"].index(grupa)]
        # w grupie trudność rośnie: najpierw krótsze programy
        pos = GRUPY[:i].count(grupa)
        ile_w_grupie = GRUPY.count(grupa)
        lo, hi = zakres
        cel = lo + round((hi - lo) * pos / max(1, ile_w_grupie - 1))
        if i == len(GRUPY) - 1: cel = hi
        for proba in range(200000):
            g = losuj_plansze(rnd, n, grupa)
            plansza = [" ".join(r) for r in g]
            klucz = "/".join(plansza)
            if klucz in widziane: continue
            # ±1 karta od celu (szybciej na dużych planszach); w grupie potem sortujemy od najkrótszej
            prog = pasuje(plansza, n, grupa, (max(lo, cel - 1), min(hi, cel + 1)), maxl)
            if proba and proba % 2000 == 0:
                print(f"  ... {n}x{n} gra {i + 1} ({grupa}, {cel} kart): {proba} prób", flush=True)
            if prog:
                widziane.add(klucz)
                gry.append((grupa, plansza, prog))
                break
        else:
            sys.exit(f"{n}x{n}: nie znalazłem planszy dla grupy {grupa} ({cel} kart)")
    # w każdej grupie od najkrótszego programu (grupy są po kolei, więc sortowanie jest stabilne po grupie)
    kolej = {g: i for i, g in enumerate(dict.fromkeys(GRUPY))}
    gry.sort(key=lambda g: (kolej[g[0]], len(g[2])))
    return gry


def plik(n, gry):
    out = []
    uzyte = {k: 0 for k in TYTULY}
    przes = {5: 0, 7: 3, 9: 6}[n]
    for s in range(4):
        out.append(f"# Plansze {n} × {n}, poziom 1: dwa roboty ({s + 1}/4)\n")
        if s == 0:
            out.append(WSTEP + "\n")
        for i, (grupa, plansza, prog) in enumerate(gry[s * 4:(s + 1) * 4]):
            nr = PIERWSZY[n] + s * 4 + i
            lista = TYTULY[grupa]
            tytul = lista[(przes + uzyte[grupa]) % len(lista)]
            uzyte[grupa] += 1
            k = len(prog)
            opis = OPIS[grupa]
            if nr == PIERWSZY[n]:
                opis = "Jedna karta prowadzi oba roboty. " + opis
            opis += f" Najlepsze rozwiązanie: {k} {slowo_kart(k)}. ★★★ za {k}, ★★ za {k + 1}–{k + 2}, ★ za więcej."
            dr.sprawdz(plansza, prog)
            out.append(f"### {nr}. {tytul}\n{opis}")
            out.append("```plansza\n" + "\n".join(plansza) + "\n```")
            out.append("```rozwiazanie\n" + tekst(prog) + "\n```\n")
            print(f"  {n}x{n} {nr:3d} {grupa:9s} {tytul:26s} {k:2d} kart: {tekst(prog)}")
        if s < 3:
            out.append("---\n")
    dst = os.path.join(ROOT, "tresc", f"plansze-poziom-1-{n}x{n}-roboty.md")
    with open(dst, "w", encoding="utf-8") as f:
        f.write("\n".join(out).rstrip() + "\n")


def main():
    # python3 narzedzia/generatory/dwa_roboty.py 9  -> tylko plansze 9 × 9
    rozmiary = [int(a) for a in sys.argv[1:]] or [5, 7, 9]
    for n, ziarno in ((5, 505), (7, 707), (9, 909)):
        if n in rozmiary:
            plik(n, zestaw(n, ziarno))


if __name__ == "__main__":
    main()
