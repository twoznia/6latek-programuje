#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Zamienia pliki tresc/*.md na strony do druku (HTML, a jeśli jest Chrome, to też PDF).

Użycie:
    python3 narzedzia/drukuj.py                      # wszystkie pliki
    python3 narzedzia/drukuj.py tresc/instrukcja.md
    python3 narzedzia/drukuj.py --bez-pdf    # tylko HTML (wydrukuj z przeglądarki: Ctrl+P)

Wymaga tylko Pythona 3 (bez dodatkowych pakietów). PDF powstaje, jeśli na komputerze
jest Chrome, Chromium albo Edge. Wyniki trafiają do katalogu druk/.

Specjalne bloki w plikach .md (w ```):
    karty      lista kart do wycięcia, np. "IDŹ ×6", "LICZBY 1-6 ×2", "LAWA ×4"
    legenda    "NAZWA: opis" - legenda poleceń z ikonami
    plansza    siatka pól: . puste, ^ > v < robot, * skarb, # klocek, L lawa, K kałuża, ? niewiadoma,
               małe litery a-z (bez v) to litery do zebrania, cyfry 1-9 to monety,
               N E S W drugi (pomarańczowy) robot, X i Y mety niebieskiego i pomarańczowego robota
    ustawienia ustawienia gry (slowo: KOT, suma: 7, ukryte: tak) - nie drukuje się, czyta je sprawdz.py i gra online
    program    program; wcięcie 2 spacje = wnętrze POWTÓRZ/JEŚLI; "A, B, C" w jednej linii = karty w rzędzie
    rozwiazanie  jak program, ale rysowane na dole karty gry jako rozwiązanie ("```rozwiazanie tekst": tekstem)
Linia "---" zaczyna nową stronę. Strona z tytułem "Plansze..." (albo "Misje...") układa sekcje ### w karty gier.
Na karcie gry wszystko od bloku "rozwiazanie" albo akapitu "**Rozwiązanie:** ..." trafia na dół karty.
"""
import html, math, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ------------------------------------------------------------------ karty i ikony
COL = {"idz":"#2e9e4f","lewo":"#2b6fd6","prawo":"#f08a1c","obroc":"#8a4fd1","skocz":"#0c8599",
       "powtorz":"#d6336c","koniec":"#495057","jesli":"#b08900","stop":"#e03131","meta":"#212529",
       "przepis_a":"#364fc7","zrob_a":"#364fc7","przepis_b":"#8d5524","zrob_b":"#8d5524",
       "dopoki":"#0b7285","ustawn":"#6741d9","nplus":"#6741d9","nminus":"#6741d9",
       "ustawm":"#c2255c","mplus":"#c2255c","mminus":"#c2255c","inaczej":"#e03131","ajesli":"#d9480f"}
LABEL = {"idz":("IDŹ",""),"prawo":("SKRĘĆ","W PRAWO"),"lewo":("SKRĘĆ","W LEWO"),"obroc":("OBRÓĆ","SIĘ"),
         "skocz":("SKOCZ",""),"powtorz":("POWTÓRZ",""),"koniec":("KONIEC",""),"jesli":("JEŚLI",""),
         "stop":("STOP",""),"meta":("META",""),
         "przepis_a":("PRZEPIS","A"),"zrob_a":("ZRÓB","A"),"przepis_b":("PRZEPIS","B"),"zrob_b":("ZRÓB","B"),
         "dopoki":("DOPÓKI",""),"ustawn":("USTAW","N"),"nplus":("N +",""),"nminus":("N −",""),
         "ustawm":("USTAW","M"),"mplus":("M +",""),"mminus":("M −",""),
         "inaczej":("W PRZECIWNYM","RAZIE"),"ajesli":("A JEŚLI","")}
CMD = {" ".join(x for x in v if x): k for k, v in LABEL.items()}
SLOT = {"koniec":None, "stop":None, "meta":None, "jesli":"?", "dopoki":"?", "inaczej":None, "ajesli":"?", "przepis_a":None, "przepis_b":None}
COND = {"lawa":("LAWA?","#e03131"),"kaluza":("KAŁUŻA?","#1c7ed6"),"skarb":("SKARB?","#b88f00"),"sciana":("ŚCIANA?","#a0522d")}
COND_BY_NAME = {v[0]: k for k, v in COND.items()}

ICON = {
 "idz":'<path d="M50 8 L84 46 L61 46 L61 92 L39 92 L39 46 L16 46 Z" fill="currentColor"/>',
 "prawo":'<path d="M34 92 L34 52 Q34 30 56 30 L64 30" stroke="currentColor" stroke-width="17" fill="none"/><path d="M60 8 L92 30 L60 52 Z" fill="currentColor"/>',
 "obroc":'<path d="M70 92 L70 42 Q70 14 47 14 Q24 14 24 42 L24 56" stroke="currentColor" stroke-width="16" fill="none"/><path d="M6 54 L42 54 L24 86 Z" fill="currentColor"/>',
 "skocz":'<circle cx="45" cy="84" r="9" fill="currentColor" opacity=".35"/><path d="M10 88 C 16 16, 72 8, 80 64" stroke="currentColor" stroke-width="13" fill="none"/><polygon points="64,60 96,60 80,94" fill="currentColor"/>',
 "powtorz":'<path d="M80 52 A30 30 0 1 1 66 26" stroke="currentColor" stroke-width="13" fill="none"/><path d="M52 6 L84 26 L54 44 Z" fill="currentColor"/>',
 "koniec":'<path d="M28 12 L68 12 L68 88 L28 88" stroke="currentColor" stroke-width="14" fill="none" stroke-linejoin="round"/>',
 "jesli":'<text x="50" y="84" text-anchor="middle" font-size="96" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">?</text>',
 "przepis":'<rect x="18" y="6" width="64" height="88" rx="9" fill="none" stroke="currentColor" stroke-width="9"/><path d="M33 30 H67 M33 48 H67 M33 66 H55" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
 "zrob":'<rect x="18" y="6" width="64" height="88" rx="9" fill="none" stroke="currentColor" stroke-width="9"/><polygon points="38,28 72,50 38,72" fill="currentColor"/>',
 "dopoki":'<path d="M80 52 A30 30 0 1 1 66 26" stroke="currentColor" stroke-width="13" fill="none"/><path d="M52 6 L84 26 L54 44 Z" fill="currentColor"/><text x="50" y="66" text-anchor="middle" font-size="40" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">?</text>',
 "ustawn":'<rect x="10" y="14" width="80" height="72" rx="14" fill="none" stroke="currentColor" stroke-width="9"/><text x="50" y="70" text-anchor="middle" font-size="54" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">N</text>',
 "nplus":'<text x="34" y="70" text-anchor="middle" font-size="56" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">N</text><path d="M66 34 V72 M47 53 H85" stroke="currentColor" stroke-width="11"/>',
 "nminus":'<text x="34" y="70" text-anchor="middle" font-size="56" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">N</text><path d="M47 53 H85" stroke="currentColor" stroke-width="11"/>',
 "ustawm":'<rect x="10" y="14" width="80" height="72" rx="14" fill="none" stroke="currentColor" stroke-width="9"/><text x="50" y="70" text-anchor="middle" font-size="54" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">M</text>',
 "mplus":'<text x="34" y="70" text-anchor="middle" font-size="52" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">M</text><path d="M70 34 V72 M51 53 H89" stroke="currentColor" stroke-width="11"/>',
 "mminus":'<text x="34" y="70" text-anchor="middle" font-size="52" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">M</text><path d="M51 53 H89" stroke="currentColor" stroke-width="11"/>',
 "inaczej":'<circle cx="50" cy="50" r="44" fill="currentColor"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="13" stroke-linecap="round"/>',
 "ajesli":'<circle cx="26" cy="26" r="22" fill="currentColor"/><path d="M17 17 L35 35 M35 17 L17 35" stroke="#fff" stroke-width="7" stroke-linecap="round"/><text x="64" y="90" text-anchor="middle" font-size="80" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="currentColor">?</text>',
 "stop":'<polygon points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30" fill="currentColor"/><rect x="24" y="44" width="52" height="12" rx="3" fill="#fff"/>',
 "meta":'<rect x="14" y="6" width="7" height="90" fill="currentColor"/>' + "".join(
     f'<rect x="{21+c*17}" y="{8+r*14}" width="17" height="14" fill="{"currentColor" if (r+c)%2==0 else "#fff"}" stroke="currentColor" stroke-width="1.5"/>'
     for r in range(4) for c in range(4)),
}

def icon(kind, size):
    body = ICON["prawo" if kind == "lewo" else kind.split("_")[0]]
    tr = ' transform="translate(100,0) scale(-1,1)"' if kind == "lewo" else ''
    return f'<svg viewBox="0 0 100 100" width="{size}" height="{size}" style="color:{COL[kind]}"><g{tr}>{body}</g></svg>'

def lab(k):
    return " ".join(x for x in LABEL[k] if x)

def cmd_card(k):
    a, b = LABEL[k]; c = COL[k]; slot = SLOT.get(k, "×")
    if slot == "×" and k != "powtorz":
        # domyślnie karta liczby 1 (taka sama jak do wycięcia): bez innej liczby polecenie wykonuje się raz
        inner = num_card(1)
    else:
        inner = f'<span style="color:{c}">{slot}</span>'
    s = (f'<div class="slot" style="border-color:{c};background:{c}14">{inner}</div>' if slot else '')
    return (f'<div class="card cmd2{" noslot" if not slot else ""}" style="border-color:{c}">'
            f'<div class="op">{icon(k,"50mm")}<div class="lbl" style="color:{c}">{a}<br>{b or "&nbsp;"}</div></div>{s}</div>')

DOTS = {1:[(50,50)],2:[(28,28),(72,72)],3:[(25,25),(50,50),(75,75)],4:[(28,28),(72,28),(28,72),(72,72)],
        5:[(26,26),(74,26),(50,50),(26,74),(74,74)],6:[(28,22),(72,22),(28,50),(72,50),(28,78),(72,78)]}
WORD = {0:"ZERO",1:"JEDEN",2:"DWA",3:"TRZY",4:"CZTERY",5:"PIĘĆ",6:"SZEŚĆ",7:"SIEDEM",8:"OSIEM",9:"DZIEWIĘĆ",10:"DZIESIĘĆ",11:"JEDENAŚCIE",12:"DWANAŚCIE"}

def small(inner, word, border="#444", top=""):
    wc = border if border != "#444" else "#222"
    return f'<div class="num2" style="border-color:{border}">{top}{inner}<div class="word" style="color:{wc}">{word}</div></div>'

def num_card(n):
    if n in DOTS:
        d = "".join(f'<circle cx="{x}" cy="{y}" r="10" fill="#e23b3b"/>' for x, y in DOTS[n])
        inner = f'<svg viewBox="0 0 100 100" width="22mm" height="22mm"><rect x="3" y="3" width="94" height="94" rx="14" fill="none" stroke="#ccc" stroke-width="3"/>{d}</svg>'
    else:
        inner = ''
    return small(inner, WORD.get(n, ""), top=f'<div class="big">{n}</div>')

def coin_card(n):
    return small(f'<svg viewBox="0 0 100 100" width="34mm" height="34mm">{coin(50, 50, 44, n)}</svg>', "", border="#e8a400")

def letter_card(l):
    return small("", "", border="#2f9e44", top=f'<div class="big" style="font-size:80pt;color:#1b5e20">{l}</div>')

def inf_card():
    return small('', "ZAWSZE", top='<div class="big" style="font-size:64pt">∞</div>')

def waves(color, ys, sw=5):
    return "".join(f'<path d="M8 {y} q10 -8 20 0 t20 0 t20 0 t20 0" stroke="{color}" stroke-width="{sw}" fill="none"/>' for y in ys)

def coin(cx, cy, r, n):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#ffd43b" stroke="#e8a400" stroke-width="{r*0.16:.2f}"/>'
            f'<text x="{cx}" y="{cy+r*0.5:.1f}" text-anchor="middle" font-size="{r*1.4:.1f}" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="#5c3d00">{n}</text>')

def star(cx, cy, r):
    pts = " ".join(f"{cx+(r if i%2==0 else r*0.45)*math.sin(i*math.pi/5):.1f},{cy-(r if i%2==0 else r*0.45)*math.cos(i*math.pi/5):.1f}" for i in range(10))
    return f'<polygon fill="#f5c400" stroke="#b88f00" stroke-width="1.5" points="{pts}"/>'

def tile_svg(kind):
    if kind == "lawa":
        return '<rect x="2" y="2" width="96" height="96" rx="10" fill="#e03131"/>' + waves("#ffa94d", (30,52,74))
    if kind == "kaluza":
        return '<rect x="2" y="2" width="96" height="96" rx="10" fill="#a5d8ff"/>' + waves("#1c7ed6", (30,52,74))
    if kind == "skarb":
        return star(50, 52, 44)
    rows = "".join(f'<rect x="{x}" y="{y}" width="28" height="18" rx="2" fill="#c0603a"/>'
                   for i, y in enumerate((8,30,52,74)) for x in ((4,36,68) if i%2==0 else (-12,20,52,84)))
    return f'<clipPath id="cw"><rect x="2" y="2" width="96" height="96" rx="8"/></clipPath><g clip-path="url(#cw)"><rect width="100" height="100" fill="#f1d3c3"/>{rows}</g>'

def cond_card(k):
    w, c = COND[k]
    return small(f'<svg viewBox="0 0 100 100" width="28mm" height="28mm">{tile_svg(k)}</svg>', w, border=c)

def yesno_card(yes):
    c = "#2e9e4f" if yes else "#e03131"
    mark = ('<path d="M26 52 L44 70 L76 32" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' if yes
            else '<path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="12" stroke-linecap="round"/>')
    return small(f'<svg viewBox="0 0 100 100" width="28mm" height="28mm"><circle cx="50" cy="50" r="46" fill="{c}"/>{mark}</svg>', "TAK" if yes else "NIE", border=c)

def robot(cx, cy, r, dirn):
    ang = {"^":0, ">":90, "v":180, "<":270}[dirn]
    return (f'<g transform="rotate({ang} {cx} {cy})"><circle cx="{cx}" cy="{cy}" r="{r}" fill="#2b6fd6"/>'
            f'<polygon points="{cx},{cy-r*0.75} {cx+r*0.5},{cy+r*0.35} {cx-r*0.5},{cy+r*0.35}" fill="#fff"/></g>')

ROBOT2 = "#e8590c"
METY = {"X": "#2b6fd6", "Y": ROBOT2}

def robot2(cx, cy, r, dirn):
    """Drugi robot (gra „Dwa roboty”): pomarańczowy kwadrat, żeby na czarno-białym wydruku też się różnił."""
    ang = {"N":0, "E":90, "S":180, "W":270}[dirn]
    return (f'<g transform="rotate({ang} {cx} {cy})"><rect x="{cx-r}" y="{cy-r}" width="{2*r}" height="{2*r}" rx="{r*0.35:.1f}" fill="{ROBOT2}"/>'
            f'<polygon points="{cx},{cy-r*0.75} {cx+r*0.5},{cy+r*0.35} {cx-r*0.5},{cy+r*0.35}" fill="#fff"/></g>')

def flaga(x, y, s, t):
    """Meta robota: flaga w jego kolorze, z kółkiem (niebieski) albo kwadratem (pomarańczowy)."""
    k = METY[t]
    znak = (f'<circle cx="{x+12.2}" cy="{y+7.2}" r="2" fill="#fff"/>' if t == "X"
            else f'<rect x="{x+10.2}" y="{y+5.2}" width="4" height="4" fill="#fff"/>')
    return (f'<rect x="{x+1.5}" y="{y+1.5}" width="{s-3}" height="{s-3}" rx="3" fill="{k}" fill-opacity=".16" stroke="{k}" stroke-width="1"/>'
            f'<path d="M{x+6} {y+17} V{y+3}" stroke="#495057" stroke-width="1.4"/>'
            f'<path d="M{x+6.7} {y+3} L{x+17} {y+7.2} L{x+6.7} {y+11.4} Z" fill="{k}"/>' + znak)

def big_tile(kind):
    if kind == "start":
        return f'<div class="card tile"><svg viewBox="0 0 100 90" width="70mm" height="63mm">{robot(50,45,32,"^")}</svg><div class="lbl" style="color:#2b6fd6">START</div></div>'
    if kind == "start2":
        return f'<div class="card tile"><svg viewBox="0 0 100 90" width="70mm" height="63mm">{robot2(50,45,30,"N")}</svg><div class="lbl" style="color:{ROBOT2}">START</div></div>'
    if kind in ("meta1", "meta2"):
        t = "X" if kind == "meta1" else "Y"
        return (f'<div class="card tile"><svg viewBox="0 0 20 20" width="63mm" height="63mm">{flaga(0, 0, 20, t)}</svg>'
                f'<div class="lbl" style="color:{METY[t]}">META</div></div>')
    if kind == "skarb":
        return f'<div class="card tile"><svg viewBox="0 0 100 90" width="70mm" height="63mm">{star(50,45,36)}</svg><div class="lbl" style="color:#b88f00">SKARB</div></div>'
    if kind == "robot":
        face = ('<rect x="47" y="4" width="6" height="12" fill="#2b6fd6"/><circle cx="50" cy="5" r="5" fill="#e03131"/>'
                '<rect x="14" y="16" width="72" height="56" rx="12" fill="#2b6fd6"/>'
                '<circle cx="35" cy="40" r="9" fill="#fff"/><circle cx="65" cy="40" r="9" fill="#fff"/>'
                '<circle cx="35" cy="40" r="4" fill="#222"/><circle cx="65" cy="40" r="4" fill="#222"/>'
                '<rect x="32" y="56" width="36" height="7" rx="3" fill="#fff"/>'
                '<rect x="4" y="34" width="10" height="20" rx="3" fill="#2b6fd6"/><rect x="86" y="34" width="10" height="20" rx="3" fill="#2b6fd6"/>')
        return f'<div class="card tile role"><svg viewBox="0 0 100 76" width="80mm" height="61mm">{face}</svg><div class="lbl" style="color:#2b6fd6">ROBOT</div><div class="motto">Robię dokładnie to, co jest na kartach.</div></div>'
    if kind == "programista":
        cards = "".join(f'<rect x="{10+i*4}" y="{8+i*22}" width="80" height="18" rx="4" fill="#fff" stroke="{c}" stroke-width="3"/>'
                        f'<path d="M{20+i*4} {17+i*22} h14" stroke="{c}" stroke-width="5"/><rect x="{70+i*4}" y="{11+i*22}" width="14" height="12" rx="2" fill="none" stroke="{c}" stroke-width="1.5" stroke-dasharray="3 2"/>'
                        for i, c in enumerate(("#2e9e4f", "#f08a1c", "#2b6fd6")))
        return f'<div class="card tile role"><svg viewBox="0 0 100 76" width="80mm" height="61mm">{cards}</svg><div class="lbl" style="color:#2e9e4f">PROGRAMISTA</div><div class="motto">Układam program. Gdy robot rusza, milczę.</div></div>'
    bg, fg, wc, word = (("#e03131","#fff","#ffa94d","LAWA") if kind == "lawa" else ("#a5d8ff","#0b4f8a","#1c7ed6","KAŁUŻA"))
    w = "".join(f'<path d="M5 {y} q11 -9 22.5 0 t22.5 0 t22.5 0 t22.5 0" stroke="{wc}" stroke-width="4" fill="none"/>' for y in (15,40,65,90))
    return (f'<div class="card tile" style="background:{bg};border-color:{bg}"><svg viewBox="0 0 100 100" width="76mm" height="76mm">{w}</svg>'
            f'<div class="lbl" style="color:{fg}">{word}</div></div>')

# ------------------------------------------------------------------ bloki specjalne
COUNT_RE = re.compile(r'^(.*?)\s*[×x]\s*(\d+|∞|N)\s*$')

def split_count(t):
    m = COUNT_RE.match(t.strip())
    return (m.group(1).strip(), m.group(2)) if m else (t.strip(), None)

TILES = {"START POMARAŃCZOWY":"start2","META NIEBIESKA":"meta1","META POMARAŃCZOWA":"meta2","START":"start","SKARB":"skarb","LAWA":"lawa","KAŁUŻA":"kaluza","ROBOT":"robot","PROGRAMISTA":"programista"}

def block_karty(lines):
    cmds, smalls, tiles = [], [], []
    for line in lines:
        if not line.strip():
            continue
        name, n = split_count(line)
        n = int(n) if n and n != "∞" else 1
        m = re.match(r'^LICZBY\s+(\d+)\s*-\s*(\d+)$', name)
        mm = re.match(r'^MONETY\s+(\d+)\s*-\s*(\d+)$', name)
        ml = re.match(r'^LITERY\s+([A-ZĄĆĘŁŃÓŚŹŻ ]+)$', name)
        if mm:
            smalls += [coin_card(i) for i in range(int(mm.group(1)), int(mm.group(2)) + 1)] * n
        elif ml:
            smalls += [letter_card(l) for l in ml.group(1).split()] * n
        elif m:
            smalls += [num_card(i) for i in range(int(m.group(1)), int(m.group(2)) + 1)] * n
        elif name in CMD:
            cmds += [cmd_card(CMD[name])] * n
        elif name in COND_BY_NAME:
            smalls += [cond_card(COND_BY_NAME[name])] * n
        elif name in ("TAK", "NIE"):
            smalls += [yesno_card(name == "TAK")] * n
        elif name == "N":
            smalls += [small("", "", border="#6741d9", top='<div class="big" style="color:#6741d9">N</div>')] * n
        elif name == "M":
            smalls += [small("", "", border="#c2255c", top='<div class="big" style="color:#c2255c">M</div>')] * n
        elif name in ("I", "LUB", "(", ")"):
            smalls += [small("", "", border=QCOL, top=f'<div class="big" style="font-size:48pt;color:{QCOL}">{name}</div>')] * n
        elif name.endswith("?"):
            smalls += [small("", "", border=QCOL, top=f'<div class="big" style="font-size:{14 if len(name) > 7 else 19}pt;line-height:1.1;color:{QCOL};text-align:center">{html.escape(name)}</div>')] * n
        elif name in ("ZAWSZE", "∞"):
            smalls += [inf_card()] * n
        elif name in TILES:
            tiles += [big_tile(TILES[name])] * n
        else:
            sys.exit(f"Nieznana karta: {name!r}")
    out = []
    out += [f'<section class="page land cards4l">{"".join(cmds[i:i+4])}</section>' for i in range(0, len(cmds), 4)]
    out += [f'<section class="page land nums">{"".join(smalls[i:i+12])}</section>' for i in range(0, len(smalls), 12)]
    out += [f'<section class="page cards4">{"".join(tiles[i:i+4])}</section>' for i in range(0, len(tiles), 4)]
    return out

def block_legenda(lines):
    items = []
    for line in lines:
        if ":" not in line:
            continue
        name, desc = line.split(":", 1)
        k = CMD[name.strip()]
        items.append(f'<div class="leg">{icon(k,"12mm")}<div><b style="color:{COL[k]}">{lab(k)}</b><br>{inline(desc.strip())}</div></div>')
    return f'<div class="legs">{"".join(items)}</div>'

def block_plansza(lines):
    rows = [l.split() for l in lines if l.strip()]
    s, o = 20, 4
    h, w = len(rows), max(len(r) for r in rows)
    cell = 10 if w <= 5 else (8.2 if w <= 7 else 6.2)
    out = [f'<svg class="plansza" viewBox="0 0 {w*s+2*o} {h*s+2*o}" width="{w*cell:.0f}mm" height="{h*cell:.0f}mm">']
    for r in range(h):
        for c in range(w):
            out.append(f'<rect x="{o+c*s}" y="{o+r*s}" width="{s}" height="{s}" fill="#fafafa" stroke="#999" stroke-width="0.8"/>')
    for r, row in enumerate(rows):
        for c, t in enumerate(row):
            x, y = o + c*s, o + r*s
            if t == "#":
                out.append(f'<rect x="{x+2}" y="{y+2}" width="{s-4}" height="{s-4}" rx="3" fill="#a0522d"/><circle cx="{x+7}" cy="{y+7}" r="2" fill="#c97a4a"/><circle cx="{x+13}" cy="{y+7}" r="2" fill="#c97a4a"/>')
            elif t in ("L", "K"):
                fill, wc = ("#e03131","#ffa94d") if t == "L" else ("#a5d8ff","#1c7ed6")
                out.append(f'<rect x="{x+.6}" y="{y+.6}" width="{s-1.2}" height="{s-1.2}" fill="{fill}"/>'
                           + "".join(f'<path d="M{x+3} {y+yy} q3.5 -3 7 0 t7 0" stroke="{wc}" stroke-width="1.6" fill="none"/>' for yy in (7,14)))
            elif t == "?":
                out.append(f'<text x="{x+s/2}" y="{y+s/2+5}" text-anchor="middle" font-size="14" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="#b08900">?</text>')
            elif t == "*":
                out.append(star(x+s/2, y+s/2, 8))
            elif t in "^><v":
                out.append(robot(x+s/2, y+s/2, 7.5, t))
            elif t in ("N", "E", "S", "W"):
                out.append(robot2(x+s/2, y+s/2, 7.2, t))
            elif t in ("X", "Y"):
                out.append(flaga(x, y, s, t))
            elif len(t) == 1 and "a" <= t <= "z":
                out.append(f'<rect x="{x+2}" y="{y+2}" width="{s-4}" height="{s-4}" rx="3" fill="#fff" stroke="#2f9e44" stroke-width="1.4"/>'
                           f'<text x="{x+s/2}" y="{y+s/2+4.6}" text-anchor="middle" font-size="13" font-weight="800" font-family="Inter,DejaVu Sans,Arial" fill="#1b5e20">{t.upper()}</text>')
            elif t in "123456789":
                out.append(coin(x+s/2, y+s/2, 8.2, t))
    out.append('</svg>')
    return "".join(out)

def chip(k, n=None):
    t = f'{icon(k,"6mm")}<span style="color:{COL[k]}">{lab(k)}</span>'
    if n and n != "1":
        t += f'<b class="n">×{n}</b>'
    return f'<span class="chip">{t}</span>'

def cchip(k):
    w, c = COND[k]
    return f'<span class="chip"><svg viewBox="0 0 100 100" width="6mm" height="6mm">{tile_svg(k)}</svg><span style="color:{c}">{w}</span></span>'

QCOL = "#b08900"
def qchip(q):
    q = q.strip()
    if q in COND_BY_NAME:
        return cchip(COND_BY_NAME[q])
    return f'<span class="chip"><span style="color:{QCOL}">{html.escape(q)}</span></span>'

def nchip(k, n):
    znak = {"ustawn": "=", "nplus": "+", "nminus": "−"}[k]
    return f'<span class="chip">{icon(k,"6mm")}<span style="color:{COL[k]}">N {znak}</span><b class="n">{n}</b></span>'

def ynchip(yes):
    return f'<span class="chip yn" style="color:{"#2e9e4f" if yes else "#e03131"}">{"✓ TAK" if yes else "✗ NIE"}</span>'

def item_chip(t):
    m = re.match(r'^N\s*([=+−-])\s*(\d+)$', t.strip())
    if m:
        return nchip({"=": "ustawn", "+": "nplus", "-": "nminus", "−": "nminus"}[m.group(1)], m.group(2))
    name, n = split_count(t)
    if name in CMD:
        return chip(CMD[name], n)
    if name in COND_BY_NAME:
        return cchip(COND_BY_NAME[name])
    sys.exit(f"Nieznane polecenie w programie: {t!r}")

def block_program(lines, title=""):
    rows = []
    for line in lines:
        if not line.strip():
            continue
        ind = (len(line) - len(line.lstrip(" "))) // 2
        t = line.strip()
        if t.startswith("JEŚLI "):
            html_ = chip("jesli") + qchip(t[6:])
        elif t.startswith("A JEŚLI "):
            html_ = chip("ajesli") + qchip(t[8:])
        elif t.startswith("DOPÓKI "):
            html_ = chip("dopoki") + qchip(t[7:])
        elif t == "NIE":
            html_ = ynchip(False)
        elif t[:4] in ("TAK:", "NIE:"):
            html_ = ynchip(t.startswith("TAK")) + "".join(item_chip(x) for x in t[4:].split(",") if x.strip())
        else:
            html_ = "".join(item_chip(x) for x in t.split(","))
        rows.append(f'<div class="pl" style="--ind:{ind}">{html_}</div>')
    head = f'<b class="ptitle">{html.escape(title)}</b>' if title else ""
    cls = "given long" if len(rows) > 5 else "given"
    return f'<div class="{cls}">{head}{"".join(rows)}</div>'

# ------------------------------------------------------------------ prosty Markdown
def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<i>\1</i>', t)
    t = re.sub(r'`(.+?)`', r'<code>\1</code>', t)
    return t

def render_blocks(lines):
    """Zwraca listę (rodzaj, html). Rodzaje: h1,h2,h3,p,ul,ol,tip,special,karty."""
    out, i = [], 0
    while i < len(lines):
        line = lines[i]
        s = line.strip()
        if not s:
            i += 1; continue
        if s.startswith("```"):
            info = s[3:].strip().split(None, 1)
            kind = info[0] if info else ""
            arg = info[1] if len(info) > 1 else ""
            body = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                body.append(lines[i]); i += 1
            i += 1
            if kind == "karty":
                out.append(("karty", block_karty(body)))
            elif kind == "legenda":
                out.append(("special", block_legenda(body)))
            elif kind == "plansza":
                out.append(("plansza", block_plansza(body)))
            elif kind == "program":
                out.append(("program", block_program(body, arg)))
            elif kind == "rozwiazanie" and arg == "tekst":
                # długi program w jednym rzędzie (duże plansze): tekst zajmuje mniej miejsca niż karty
                out.append(("rozw", f'<p class="tekst">{html.escape(" ".join(l.strip() for l in body if l.strip()))}</p>'))
            elif kind == "rozwiazanie":
                out.append(("rozw", block_program(body, arg)))
            elif kind == "ustawienia":
                pass
            elif kind == "kod":
                # rozwiązanie jako tekst (poziomy dla programistów): zwięźlej niż karty
                txt = html.escape("\n".join(l.rstrip() for l in body if l.strip()))
                n = sum(1 for l in body if l.strip())
                out.append(("rozw", f'<pre class="kod{" dlugi" if n > 12 else ""}">{txt}</pre>'))
            else:
                out.append(("special", f'<pre>{html.escape(chr(10).join(body))}</pre>'))
            continue
        m = re.match(r'^(#{1,3})\s+(.*)$', s)
        if m:
            lvl = len(m.group(1))
            out.append((f"h{lvl}", f'<h{lvl}>{inline(m.group(2))}</h{lvl}>')); i += 1; continue
        if s.startswith("> "):
            buf = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                buf.append(lines[i].strip()[1:].strip()); i += 1
            out.append(("tip", f'<div class="tip">{inline(" ".join(buf))}</div>')); continue
        if re.match(r'^(-|\d+\.)\s', s):
            ordered = bool(re.match(r'^\d+\.', s))
            items = []
            while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith(("```", "#", ">")):
                t = lines[i].strip()
                mm = re.match(r'^(-|\d+\.)\s+(.*)$', t)
                if mm:
                    items.append(mm.group(2))
                elif items:
                    items[-1] += " " + t
                i += 1
            tag = "ol" if ordered else "ul"
            out.append((tag, f'<{tag}>' + "".join(f'<li>{inline(x)}</li>' for x in items) + f'</{tag}>')); continue
        buf = []
        while i < len(lines) and lines[i].strip() and not lines[i].strip().startswith(("```", "#", "> ", "- ")) \
                and not re.match(r'^\d+\.\s', lines[i].strip()):
            buf.append(lines[i].strip()); i += 1
        out.append(("p", f'<p>{inline(" ".join(buf))}</p>'))
    return out

BOXES = '<div class="prog">' + '<span class="box"></span>' * 6 + '</div>'

def render_page(lines):
    blocks = render_blocks(lines)
    sections, cur = [], []
    heads = [h for k, h in blocks if k in ("h1", "h2")]
    missions = bool(heads) and re.sub('<[^>]+>', '', heads[0]).startswith(("Misje", "Plansze"))

    def flush():
        if cur:
            sections.append(f'<section class="page">{"".join(cur)}</section>')
            cur.clear()

    if not missions:
        for k, h in blocks:
            if k == "karty":
                flush(); sections += h
            else:
                cur.append(h)
        flush()
        return sections

    # strona z misjami: każde ### to ramka
    pre, boxes, box, post = [], [], None, None
    for k, h in blocks:
        if post is not None or (k in ("h1", "h2") and box is not None):
            post = (post or []) + [h]
        elif k == "h3":
            box = [h]; boxes.append(box)
        elif box is None:
            pre.append(h)
        else:
            box.append((k, h) if k in ("plansza", "program", "rozw") else h)
    html_boxes = []
    for b in boxes:
        parts, progs, rozw, has_plansza = [b[0]], [], None, False
        for x in b[1:]:
            if rozw is not None:
                rozw.append(x[1] if isinstance(x, tuple) else x)
            elif isinstance(x, tuple) and x[0] == "rozw":
                rozw = [x[1]]
            elif not isinstance(x, tuple) and x.startswith("<p><b>Rozwiązanie"):
                rozw = [x.replace("<b>Rozwiązanie:</b> ", "", 1)]
            elif isinstance(x, tuple):
                if x[0] == "program":
                    progs.append(x[1])
                else:
                    has_plansza = True; parts.append(x[1])
            else:
                parts.append(x)
        if len(progs) > 1:
            parts.append(f'<div class="two">{"".join(progs)}</div>')
        elif progs:
            parts.append(progs[0])
        elif has_plansza and rozw is None:
            parts.append(BOXES)
        if rozw is not None:
            parts.append(f'<div class="rozw"><span class="rl">Rozwiązanie</span>{"".join(rozw)}</div>')
        html_boxes.append(f'<div class="mis">{"".join(parts)}</div>')
    sections.append(f'<section class="page">{"".join(pre)}<div class="misgrid">{"".join(html_boxes)}</div>{"".join(post or [])}</section>')
    return sections

def convert(md_path):
    text = open(md_path, encoding="utf-8").read()
    pages, cur = [], []
    for line in text.splitlines():
        if line.strip() == "---":
            pages.append(cur); cur = []
        else:
            cur.append(line)
    pages.append(cur)
    title = next((l[2:].strip() for l in text.splitlines() if l.startswith("# ")), "Robot i Programista")
    css = open(os.path.join(ROOT, "narzedzia", "styl.css"), encoding="utf-8").read()
    body = "".join(s for p in pages if any(l.strip() for l in p) for s in render_page(p))
    # nowe plansze (poziomy 3-7 dla starszych): wcięcia pokazują, co jest w środku pętli i pytania
    cls = ' class="wciecia"' if "starsi" in os.path.basename(md_path) else ""
    return (f'<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>{html.escape(title)}</title>'
            f'<style>{css}</style></head><body{cls}>{body}</body></html>')

def find_chrome():
    for name in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "msedge", "chrome"):
        p = shutil.which(name)
        if p:
            return p
    for p in ("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
              "/Applications/Chromium.app/Contents/MacOS/Chromium",
              r"C:\Program Files\Google\Chrome\Application\chrome.exe",
              r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"):
        if os.path.exists(p):
            return p
    return None

def main(argv):
    want_pdf = "--bez-pdf" not in argv
    files = [a for a in argv if not a.startswith("--")]
    if not files:
        d = os.path.join(ROOT, "tresc")
        files = sorted(os.path.join(d, f) for f in os.listdir(d) if f.endswith(".md"))
    out_dir = os.path.join(ROOT, "druk")
    os.makedirs(out_dir, exist_ok=True)
    chrome = find_chrome() if want_pdf else None
    if want_pdf and not chrome:
        print("Nie znalazłem Chrome ani Chromium, więc robię tylko HTML. Otwórz go w przeglądarce i wydrukuj (Ctrl+P).")
    for f in files:
        name = os.path.splitext(os.path.basename(f))[0]
        html_path = os.path.join(out_dir, name + ".html")
        with open(html_path, "w", encoding="utf-8") as fh:
            fh.write(convert(f))
        print("HTML:", os.path.relpath(html_path, ROOT))
        if chrome:
            pdf_path = os.path.join(out_dir, name + ".pdf")
            subprocess.run([chrome, "--headless", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                            f"--print-to-pdf={pdf_path}", "file://" + os.path.abspath(html_path)],
                           check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            print("PDF: ", os.path.relpath(pdf_path, ROOT))

if __name__ == "__main__":
    main(sys.argv[1:])
