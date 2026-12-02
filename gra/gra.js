// Robot i Programista - wersja online (poziomy 1-10). Dane gier: gra/gry.js (window.GRY).
// Poziom 2: pętla POWTÓRZ…KONIEC, klucze (@) i drzwi (D), monety 1-6 z sumą, najlepsze rozwiązanie (1-3 gwiazdki),
// pytanie JEŚLI…NIE…KONIEC z polami ? (warianty planszy) i przepis A z kartą ZRÓB A.
// Poziom 3+: DOPÓKI…KONIEC, zmienna N (N =, N +, N −, liczba N w okienku), pytania złożone
// (NIE, I, LUB, czujniki w lewo i w prawo), przepis z parametrem, rekurencja i META.
// Poziom 8: druga zmienna M (M =, M +, M −, M w okienku), pytania N = M?, N > M?, N < M? i nawiasy.
// Poziomy 9 i 10: karta W PRZECIWNYM RAZIE (else, zamiast NIE) i A JEŚLI (else if: JEŚLI … A JEŚLI … KONIEC).
// Dwa roboty (zestaw I poziomu 1): N E S W to drugi, pomarańczowy robot, X i Y to mety obu robotów.
// Każda karta działa na oba roboty; robot przed klockiem albo brzegiem stoi i czeka (narzedzia/dwa_roboty.py).
// Ta sama logika jest w narzedzia/symulator.py (sprawdzanie rozwiązań).
(function () {
  "use strict";
  var GRY = window.GRY || [];
  var KOLOR = {
    "IDŹ": "#2e9e4f", "SKRĘĆ W PRAWO": "#f08a1c", "SKRĘĆ W LEWO": "#2b6fd6", "OBRÓĆ SIĘ": "#8a4fd1", "SKOCZ": "#0c8599",
    "POWTÓRZ": "#d6336c", "KONIEC": "#495057", "JEŚLI": "#b08900", "NIE": "#e03131", "ZRÓB A": "#364fc7",
    "DOPÓKI": "#0b7285", "N =": "#6741d9", "N +": "#6741d9", "N −": "#6741d9", "META": "#1d2a36",
    "M =": "#c2255c", "M +": "#c2255c", "M −": "#c2255c", "W PRZECIWNYM RAZIE": "#e03131", "A JEŚLI": "#d9480f"
  };
  var NAPIS = {
    "IDŹ": ["IDŹ"], "SKRĘĆ W PRAWO": ["SKRĘĆ", "W PRAWO"], "SKRĘĆ W LEWO": ["SKRĘĆ", "W LEWO"], "OBRÓĆ SIĘ": ["OBRÓĆ", "SIĘ"], "SKOCZ": ["SKOCZ"],
    "POWTÓRZ": ["POWTÓRZ"], "JEŚLI": ["JEŚLI"], "ZRÓB A": ["ZRÓB A"],
    "DOPÓKI": ["DOPÓKI"], "N =": ["USTAW N"], "N +": ["N +"], "N −": ["N −"], "META": ["META"],
    "M =": ["USTAW M"], "M +": ["M +"], "M −": ["M −"], "W PRZECIWNYM RAZIE": ["W PRZECIWNYM", "RAZIE"], "A JEŚLI": ["A JEŚLI"]
  };
  var IKONA = {
    "IDŹ": '<path d="M50 8 L84 46 L61 46 L61 92 L39 92 L39 46 L16 46 Z" fill="currentColor"/>',
    "SKRĘĆ W PRAWO": '<path d="M34 92 L34 52 Q34 30 56 30 L64 30" stroke="currentColor" stroke-width="17" fill="none"/><path d="M60 8 L92 30 L60 52 Z" fill="currentColor"/>',
    "SKRĘĆ W LEWO": '<g transform="translate(100,0) scale(-1,1)"><path d="M34 92 L34 52 Q34 30 56 30 L64 30" stroke="currentColor" stroke-width="17" fill="none"/><path d="M60 8 L92 30 L60 52 Z" fill="currentColor"/></g>',
    "OBRÓĆ SIĘ": '<path d="M70 92 L70 42 Q70 14 47 14 Q24 14 24 42 L24 56" stroke="currentColor" stroke-width="16" fill="none"/><path d="M6 54 L42 54 L24 86 Z" fill="currentColor"/>',
    "SKOCZ": '<circle cx="45" cy="84" r="9" fill="currentColor" opacity=".35"/><path d="M10 88 C 16 16, 72 8, 80 64" stroke="currentColor" stroke-width="13" fill="none"/><polygon points="64,60 96,60 80,94" fill="currentColor"/>',
    "POWTÓRZ": '<path d="M80 52 A30 30 0 1 1 66 26" stroke="currentColor" stroke-width="13" fill="none"/><path d="M52 6 L84 26 L54 44 Z" fill="currentColor"/>',
    "KONIEC": '<path d="M28 12 L68 12 L68 88 L28 88" stroke="currentColor" stroke-width="14" fill="none" stroke-linejoin="round"/>',
    "JEŚLI": '<text x="50" y="84" text-anchor="middle" font-size="96" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">?</text>',
    "NIE": '<circle cx="50" cy="50" r="44" fill="currentColor"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="13" stroke-linecap="round"/>',
    "W PRZECIWNYM RAZIE": '<circle cx="50" cy="50" r="44" fill="currentColor"/><path d="M32 32 L68 68 M68 32 L32 68" stroke="#fff" stroke-width="13" stroke-linecap="round"/>',
    "A JEŚLI": '<circle cx="26" cy="26" r="22" fill="currentColor"/><path d="M17 17 L35 35 M35 17 L17 35" stroke="#fff" stroke-width="7" stroke-linecap="round"/><text x="64" y="90" text-anchor="middle" font-size="80" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">?</text>',
    "TAK": '<circle cx="50" cy="50" r="44" fill="currentColor"/><path d="M26 52 L44 70 L76 32" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    "ZRÓB A": '<rect x="18" y="6" width="64" height="88" rx="9" fill="none" stroke="currentColor" stroke-width="9"/><polygon points="38,28 72,50 38,72" fill="currentColor"/>',
    "DOPÓKI": '<path d="M80 52 A30 30 0 1 1 66 26" stroke="currentColor" stroke-width="13" fill="none"/><path d="M52 6 L84 26 L54 44 Z" fill="currentColor"/><text x="50" y="66" text-anchor="middle" font-size="40" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">?</text>',
    "N =": '<rect x="10" y="14" width="80" height="72" rx="14" fill="none" stroke="currentColor" stroke-width="9"/><text x="50" y="70" text-anchor="middle" font-size="54" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">N</text>',
    "N +": '<text x="34" y="70" text-anchor="middle" font-size="56" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">N</text><path d="M66 34 V72 M47 53 H85" stroke="currentColor" stroke-width="11"/>',
    "N −": '<text x="34" y="70" text-anchor="middle" font-size="56" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">N</text><path d="M47 53 H85" stroke="currentColor" stroke-width="11"/>',
    "M =": '<rect x="10" y="14" width="80" height="72" rx="14" fill="none" stroke="currentColor" stroke-width="9"/><text x="50" y="70" text-anchor="middle" font-size="54" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">M</text>',
    "M +": '<text x="34" y="70" text-anchor="middle" font-size="52" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">M</text><path d="M70 34 V72 M51 53 H89" stroke="currentColor" stroke-width="11"/>',
    "M −": '<text x="34" y="70" text-anchor="middle" font-size="52" font-weight="800" font-family="Arial,sans-serif" fill="currentColor">M</text><path d="M51 53 H89" stroke="currentColor" stroke-width="11"/>',
    "META": '<path d="M22 92 V10" stroke="currentColor" stroke-width="9"/><path d="M26 12 H84 V52 H26 Z" fill="currentColor"/><path d="M26 12 H45 V32 H26 Z M45 32 H64 V52 H45 Z M64 12 H84 V32 H64 Z" fill="#fff"/>'
  };
  var RUCH = ["IDŹ", "SKRĘĆ W PRAWO", "SKRĘĆ W LEWO", "OBRÓĆ SIĘ", "SKOCZ"];
  var PYTANIE = { "LAWA?": "L", "KAŁUŻA?": "K", "SKARB?": "*", "ŚCIANA?": "SCIANA" };
  var PYT_SLOWO = { "LAWA?": "lawa", "KAŁUŻA?": "kałuża", "SKARB?": "skarb", "ŚCIANA?": "ściana" };
  var SLOWO = { 1: "raz", 2: "dwa", 3: "trzy", 4: "cztery", 5: "pięć", 6: "sześć", 7: "siedem", 8: "osiem", 9: "dziewięć", 10: "dziesięć", 11: "jedenaście", 12: "dwanaście" };
  // najwyższa liczba w panelu: 6, a na większych planszach rozmiar − 1 (9 × 9 → 8, 13 × 13 → 12)
  function maxLiczba(g) { return Math.max(6, ((g && g.size) || 5) - 1); }
  var KIER = "^>v<", KIER2 = "NESW";
  var KOLOR2 = "#e8590c", KOLOR_METY = { X: "#2b6fd6", Y: "#e8590c" };
  function dwa() { return !!(stan.gra && stan.gra.dwa); }
  function maDwaRoboty(g) { return g.plansza.some(function (r) { return r.split(" ").some(function (t) { return KIER2.indexOf(t) >= 0 && t.length === 1; }); }); }
  var DXY = { "^": [-1, 0], ">": [0, 1], "v": [1, 0], "<": [0, -1] };
  var S = 20, O = 4; // rozmiar pola w SVG i margines
  var MAX = 30, MAX_KROKOW = 600;
  // Free Style: dłuższe programy i więcej kroków, bo rysunek może być duży
  function wolny() { return !!(stan.gra && stan.gra.freestyle); }
  function maxKart() { return wolny() ? 40 : MAX; }
  function maxKrokow() { return wolny() ? 2000 : MAX_KROKOW; }
  var OTWIERA = { "POWTÓRZ": 1, "JEŚLI": 1, "DOPÓKI": 1 };
  var Z_PYTANIEM = { "JEŚLI": 1, "A JEŚLI": 1, "DOPÓKI": 1 };
  var ZMIENNA = { "N =": 1, "N +": 1, "N −": 1, "M =": 1, "M +": 1, "M −": 1 };
  var NIE_WOLNO = { "L": 1, "K": 1, "#": 1, "SCIANA": 1, "D": 1 };
  var OPIS_POZIOMU = {
    1: "Karty IDŹ, SKRĘĆ, OBRÓĆ SIĘ i SKOCZ. Liczba mówi, ile razy. Na końcu listy: G. Słowa z liter (robot układa słowo), H. Liczenie na trasie (monety razem do 10) i I. Dwa roboty (jeden program prowadzi dwa roboty naraz).",
    2: "Nowe karty i pola: pętla POWTÓRZ, klucz i drzwi, monety do liczenia, pytanie JEŚLI i przepis A. W każdym zestawie gry idą od najłatwiejszej. Na planszy 9 × 9 są też dłuższe słowa i sumy do 20.",
    3: "Dla 8-latka: pętla w pętli i nowa pętla DOPÓKI, która kręci się tak długo, jak odpowiedź brzmi TAK. Na planszach 11 × 11 i 13 × 13 (na komputerze) są długie słowa, zagadki i sumy do 40.",
    4: "Dla 12-latka: zmienna N. Robot pamięta liczbę N, może ją zmieniać i używać w okienku karty (IDŹ ×N).",
    5: "Dla początkującego programisty: pytania złożone (NIE, I, LUB), czujniki w lewo i w prawo oraz labirynty, które za każdym razem są inne.",
    6: "Dla średniego programisty: przepis z parametrem (ZRÓB A ×3 daje N = 3 w przepisie) i pętle z licznikiem.",
    7: "Trudny: rekurencja (przepis woła sam siebie), META i ogólne algorytmy w jak najmniejszej liczbie kart.",
    8: "Dla eksperta: dwie zmienne N i M oraz naprawdę złożone pytania, np. (M = 0? I WOLNE W LEWO?) LUB (M > 0? I WOLNE W PRAWO?).",
    9: "JEŚLI i W PRZECIWNYM RAZIE: gdy odpowiedź to TAK, robot robi karty po JEŚLI, a gdy NIE, karty po W PRZECIWNYM RAZIE. Pola ? są za każdym razem inne.",
    10: "A JEŚLI: kilka pytań po kolei w jednym JEŚLI. Robot robi tylko pierwszą gałąź z odpowiedzią TAK, a gdy wszędzie jest NIE, gałąź W PRZECIWNYM RAZIE."
  };

  // ---------- Free Style: pusta plansza do rysowania (bez ścian, lawy, skarbów i punktów) ----------
  // Karty rosną z planszą, tak jak w poziomach: 5 × 5 = ruchy (poziom 1), 7 × 7 + POWTÓRZ (poziom 2),
  // 9 × 9 + JEŚLI i przepis A (poziom 2), 11 × 11 + DOPÓKI i zmienna N (poziomy 3–4),
  // 13 × 13 + druga zmienna M, pytania złożone, META i rekurencja (poziomy 5–8).
  var RUCHY = ["IDŹ", "SKRĘĆ W PRAWO", "SKRĘĆ W LEWO", "OBRÓĆ SIĘ"];
  var FREE = {
    5: { karty: RUCHY, nowe: "Karty: IDŹ, SKRĘĆ i OBRÓĆ SIĘ." },
    7: { karty: RUCHY.concat(["POWTÓRZ"]), nowe: "Nowa karta: pętla POWTÓRZ." },
    9: { karty: RUCHY.concat(["POWTÓRZ", "JEŚLI", "ZRÓB A"]), pytania: ["WOLNE?", "ŚCIANA?"], nowe: "Nowe karty: JEŚLI i przepis A." },
    11: { karty: RUCHY.concat(["POWTÓRZ", "DOPÓKI", "JEŚLI", "ZRÓB A", "N =", "N +", "N −"]),
      pytania: ["WOLNE?", "ŚCIANA?", "WOLNE W LEWO?", "WOLNE W PRAWO?", "N > 0?", "N = 0?"], nowe: "Nowe karty: pętla DOPÓKI i zmienna N." },
    13: { karty: RUCHY.concat(["POWTÓRZ", "DOPÓKI", "JEŚLI", "ZRÓB A", "META", "N =", "N +", "N −", "M =", "M +", "M −"]), rekurencja: true,
      pytania: ["WOLNE?", "ŚCIANA?", "WOLNE W LEWO?", "WOLNE W PRAWO?", "N > 0?", "N = 0?", "M > 0?", "M = 0?", "N = M?", "N > M?", "N < M?", "WOLNE? I N > 0?", "NIE WOLNE? LUB N = 0?"],
      nowe: "Nowe karty: druga zmienna M, META, pytania złożone i przepis A, który może wołać sam siebie." }
  };
  var FREE_KROTKO = { 5: "ruchy", 7: "+ pętla", 9: "+ JEŚLI, przepis", 11: "+ DOPÓKI, N", 13: "+ M, rekurencja" };
  function graFree(r) {
    var f = FREE[r], s = Math.floor(r / 2), rows = [];
    for (var y = 0; y < r; y++) { var w = []; for (var x = 0; x < r; x++) w.push(y === s && x === s ? "^" : "."); rows.push(w.join(" ")); }
    return { id: "free-" + r, freestyle: true, poziom: 0, size: r, nr: 0, tytul: "Free Style", plansza: rows, karty: f.karty, pytania: f.pytania, rekurencja: !!f.rekurencja,
      opis: "Pusta plansza bez ścian i lawy. Ułóż dowolny program, a robot narysuje swoją trasę. " + f.nowe, rozwiazanie: { program: [] } };
  }

  var $ = function (id) { return document.getElementById(id); };
  var stan = {
    przebieg: 0, odpowiedz: null, gra: null, biegnie: false, robot: null, trasa: [], rozmiar: 5, poziom: 1, N: 0,
    obszary: { program: [], przepis: [] }, obszar: "program", wybrana: { program: -1, przepis: -1 }, kursor: { program: null, przepis: null }, nowyId: 1
  };

  // ---------- pamięć w przeglądarce (gwiazdki i wybrany poziom) ----------
  function wczytajGw() { try { return JSON.parse(localStorage.getItem("rip-gwiazdki") || "[]"); } catch (e) { return []; } }
  function zapiszGw(id) {
    var g = wczytajGw(); if (g.indexOf(id) < 0) g.push(id);
    try { localStorage.setItem("rip-gwiazdki", JSON.stringify(g)); } catch (e) { /* bez zapisu */ }
  }
  // Gry z „najlepiej: N”: 3 gwiazdki za N kart (albo mniej), 2 za 1-2 karty więcej, 1 za więcej.
  function punkty(g, n) { return !g.najlepiej ? 0 : n <= g.najlepiej ? 3 : n <= g.najlepiej + 2 ? 2 : 1; }
  function gwiazdki(p) { return "★★★".slice(0, p) + "☆☆☆".slice(0, 3 - p); }
  function wczytajPunkty() { try { return JSON.parse(localStorage.getItem("rip-punkty") || "{}") || {}; } catch (e) { return {}; } }
  function zapiszPunkty(id, p) {
    var m = wczytajPunkty(); if ((m[id] || 0) >= p) return;
    m[id] = p;
    try { localStorage.setItem("rip-punkty", JSON.stringify(m)); } catch (e) { /* bez zapisu */ }
  }
  // ---------- rozmiary plansz (11 × 11 i 13 × 13 tylko na komputerze: szeroki ekran i mysz) ----------
  var ROZMIARY = [5, 7, 9, 11, 13], DUZE = [11, 13];
  var KOMPUTER = window.matchMedia ? window.matchMedia("(min-width: 900px) and (pointer: fine)") : { matches: true };
  function dozwolony(r) { return DUZE.indexOf(r) < 0 || KOMPUTER.matches; }
  function maGry(r) { return GRY.some(function (g) { return g.size === r && g.poziom === stan.poziom; }); }
  function zapiszWybor() { try { localStorage.setItem("rip-wybor", JSON.stringify({ p: stan.poziom, r: stan.rozmiar })); } catch (e) { /* bez zapisu */ } }
  function wczytajWybor() {
    try { var w = JSON.parse(localStorage.getItem("rip-wybor") || "null"); if (w) { stan.poziom = poziomy().indexOf(w.p) >= 0 ? w.p : 1; stan.rozmiar = ROZMIARY.indexOf(w.r) >= 0 ? w.r : 5; } } catch (e) { /* domyślnie */ }
  }

  // ---------- mowa ----------
  // Zwraca obietnicę, która kończy się, gdy robot skończy mówić (albo od razu, gdy mowa jest wyłączona).
  function powiedz(t) {
    return new Promise(function (gotowe) {
      if (!$("glos").checked || !window.speechSynthesis) { gotowe(); return; }
      var koniec = false;
      function zakoncz() { if (!koniec) { koniec = true; gotowe(); } }
      try {
        var u = new SpeechSynthesisUtterance(t.toLowerCase());
        u.lang = "pl-PL"; u.rate = 0.9;
        u.onend = zakoncz; u.onerror = zakoncz;
        window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
        setTimeout(zakoncz, 1500 + 130 * t.length);
      } catch (e) { zakoncz(); }
    });
  }
  function slowoLiczby(n) { return n === "N" || n === "M" ? n : (SLOWO[n] || String(n)); }
  function tekstPytania(q) {
    return q.toLowerCase().replace(/\?/g, "").replace(/ > /g, " większe od ").replace(/ < /g, " mniejsze od ").replace(/\(/g, "nawias, ").replace(/\)/g, ", koniec nawiasu").replace(/ = /g, " równe ").replace(/ 0/g, " zero");
  }
  function tekstKarty(c) {
    if (c.k === "POWTÓRZ") return "powtórz " + slowoLiczby(c.n) + (c.n !== 1 ? " razy" : "");
    if (c.k === "JEŚLI") return "jeśli " + (PYT_SLOWO[c.q] || tekstPytania(c.q));
    if (c.k === "A JEŚLI") return "a jeśli " + (PYT_SLOWO[c.q] || tekstPytania(c.q));
    if (c.k === "W PRZECIWNYM RAZIE") return "w przeciwnym razie";
    if (c.k === "DOPÓKI") return "dopóki " + (PYT_SLOWO[c.q] || tekstPytania(c.q));
    if (c.k === "N =") return "N równa się " + c.n;
    if (c.k === "N +") return "N plus " + c.n;
    if (c.k === "N −") return "N minus " + c.n;
    if (c.k === "M =") return "M równa się " + c.n;
    if (c.k === "M +") return "M plus " + c.n;
    if (c.k === "M −") return "M minus " + c.n;
    if (c.k === "META") return "meta";
    if (c.k === "ZRÓB A" && maParametr()) return "zrób przepis A, N równa się " + slowoLiczby(c.n);
    if (c.k === "ZRÓB A") return "zrób przepis A" + (c.n !== 1 ? " " + slowoLiczby(c.n) + " razy" : "");
    if (c.k === "NIE" || c.k === "KONIEC") return c.k;
    return c.k + (c.n !== 1 ? " " + slowoLiczby(c.n) + " razy" : "");
  }

  // ---------- rysowanie ----------
  function ikona(nazwa) { return '<svg viewBox="0 0 100 100" aria-hidden="true">' + IKONA[nazwa] + "</svg>"; }
  function gwiazda(cx, cy, r) {
    var p = [];
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 === 0 ? r : r * 0.45;
      p.push((cx + rr * Math.sin(i * Math.PI / 5)).toFixed(1) + "," + (cy - rr * Math.cos(i * Math.PI / 5)).toFixed(1));
    }
    return '<polygon fill="#f5c400" stroke="#b88f00" stroke-width="1.2" points="' + p.join(" ") + '"/>';
  }
  function fale(x, y, kolor) {
    return '<path d="M' + (x + 3) + " " + (y + 7) + ' q3.5 -3 7 0 t7 0" stroke="' + kolor + '" stroke-width="1.6" fill="none"/>' +
           '<path d="M' + (x + 3) + " " + (y + 14) + ' q3.5 -3 7 0 t7 0" stroke="' + kolor + '" stroke-width="1.6" fill="none"/>';
  }
  function klucz(px, py) {
    return '<g transform="translate(' + px + "," + py + ')"><circle cx="6.5" cy="10" r="3.6" fill="none" stroke="#c99700" stroke-width="2.2"/>' +
      '<path d="M10 10 H17 M14.5 10 V13.5 M17 10 V13" stroke="#c99700" stroke-width="2.2" stroke-linecap="round" fill="none"/></g>';
  }
  // meta robota w grze z dwoma robotami: flaga w kolorze robota (niebieska z kółkiem, pomarańczowa z kwadratem)
  function meta(px, py, t) {
    var k = KOLOR_METY[t], znak = t === "X" ? '<circle cx="' + (px + 12.2) + '" cy="' + (py + 7.2) + '" r="2" fill="#fff"/>' : '<rect x="' + (px + 10.2) + '" y="' + (py + 5.2) + '" width="4" height="4" fill="#fff"/>';
    return '<rect x="' + (px + 1.5) + '" y="' + (py + 1.5) + '" width="' + (S - 3) + '" height="' + (S - 3) + '" rx="3" fill="' + k + '" fill-opacity=".16" stroke="' + k + '" stroke-width="1"/>' +
      '<path d="M' + (px + 6) + " " + (py + 17) + " V" + (py + 3) + '" stroke="#495057" stroke-width="1.4"/><path d="M' + (px + 6.7) + " " + (py + 3) + " L" + (px + 17) + " " + (py + 7.2) + " L" + (px + 6.7) + " " + (py + 11.4) + ' Z" fill="' + k + '"/>' + znak;
  }
  // drugi robot: pomarańczowy kwadrat (pierwszy jest niebieskim kółkiem), też gdy ktoś drukuje bez kolorów
  function ksztaltRobota2() { return '<rect x="-7.4" y="-7.4" width="14.8" height="14.8" rx="3" fill="' + KOLOR2 + '"/><polygon points="0,-5.7 3.8,2.7 -3.8,2.7" fill="#fff"/>'; }
  // jedno pole planszy (px, py = lewy górny róg)
  function rysujPole(t, px, py) {
    if (t === "L") return '<rect x="' + (px + 1) + '" y="' + (py + 1) + '" width="' + (S - 2) + '" height="' + (S - 2) + '" rx="2" fill="#e03131"/>' + fale(px, py, "#ffa94d");
    if (t === "K") return '<rect x="' + (px + 1) + '" y="' + (py + 1) + '" width="' + (S - 2) + '" height="' + (S - 2) + '" rx="5" fill="#a5d8ff"/>' + fale(px, py, "#1c7ed6");
    if (t === "#") return '<rect x="' + (px + 2) + '" y="' + (py + 2) + '" width="' + (S - 4) + '" height="' + (S - 4) + '" rx="3" fill="#a0522d"/><circle cx="' + (px + 7) + '" cy="' + (py + 7) + '" r="2" fill="#c97a4a"/><circle cx="' + (px + 13) + '" cy="' + (py + 7) + '" r="2" fill="#c97a4a"/>';
    if (t === "*") return gwiazda(px + S / 2, py + S / 2, 8);
    if (t === "@") return klucz(px, py);
    if (t === "D") return '<rect x="' + (px + 3) + '" y="' + (py + 1.5) + '" width="' + (S - 6) + '" height="' + (S - 3) + '" rx="2" fill="#8d5524" stroke="#5c3613" stroke-width="1"/>' +
      '<circle cx="' + (px + 10) + '" cy="' + (py + 9) + '" r="1.9" fill="#ffd43b"/><path d="M' + (px + 10) + " " + (py + 10) + ' v3.5" stroke="#ffd43b" stroke-width="1.6"/>';
    if (t === "_") return '<rect x="' + (px + 3) + '" y="' + (py + 1.5) + '" width="' + (S - 6) + '" height="' + (S - 3) + '" rx="2" fill="none" stroke="#8d5524" stroke-width="1" stroke-dasharray="2 1.5"/>';
    if (t === "?") return '<rect x="' + (px + 1.5) + '" y="' + (py + 1.5) + '" width="' + (S - 3) + '" height="' + (S - 3) + '" rx="4" fill="#e5dbff" stroke="#7048e8" stroke-width="1"/>' +
      '<text x="' + (px + S / 2) + '" y="' + (py + 15) + '" text-anchor="middle" font-size="14" font-weight="800" font-family="Arial,sans-serif" fill="#7048e8">?</text>';
    if (t === "X" || t === "Y") return meta(px, py, t);
    if (/^[a-z]$/.test(t)) return '<rect x="' + (px + 2) + '" y="' + (py + 2) + '" width="' + (S - 4) + '" height="' + (S - 4) + '" rx="3" fill="#fff" stroke="#2f9e44" stroke-width="1.3"/>' +
      '<text x="' + (px + S / 2) + '" y="' + (py + 14.6) + '" text-anchor="middle" font-size="12.5" font-weight="800" font-family="Arial,sans-serif" fill="#1b5e20">' + t.toUpperCase() + "</text>";
    if (/^[1-9]$/.test(t)) return '<circle cx="' + (px + S / 2) + '" cy="' + (py + S / 2) + '" r="8.2" fill="#ffd43b" stroke="#e8a400" stroke-width="1.3"/>' +
      '<text x="' + (px + S / 2) + '" y="' + (py + 14.2) + '" text-anchor="middle" font-size="11.5" font-weight="800" font-family="Arial,sans-serif" fill="#5c3d00">' + t + "</text>";
    return "";
  }
  // rows: aktualne pola (tablica tablic), zebrane: {"y-x": true} dla zebranych skarbów
  function rysujPlansze(svg, rows, zRobotem, zebrane) {
    var n = rows.length, w = n * S + 2 * O;
    var h = ['<rect x="0" y="0" width="' + w + '" height="' + w + '" rx="6" fill="#e9dcc6"/>'];
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if ((i + j) % 2) h.push('<rect x="' + (O + j * S) + '" y="' + (O + i * S) + '" width="' + S + '" height="' + S + '" fill="#e2d3b9"/>');
    var start = null, start2 = null;
    rows.forEach(function (r, y) {
      r.forEach(function (t, x) {
        if (KIER.indexOf(t) >= 0) { start = { y: y, x: x, d: t }; return; }
        if (t.length === 1 && KIER2.indexOf(t) >= 0) { start2 = { y: y, x: x, d: KIER.charAt(KIER2.indexOf(t)) }; return; }
        var zb = t === "*" && zebrane && zebrane[y + "-" + x];
        h.push('<g id="' + (zRobotem ? "p-" + y + "-" + x : "") + '"' + (zb ? ' class="zebrany"' : "") + ">" + rysujPole(t, O + x * S, O + y * S) + "</g>");
      });
    });
    // taśma malarska
    for (var k = 0; k <= n; k++) {
      h.push('<rect x="' + (O + k * S - 0.9) + '" y="' + (O - 0.9) + '" width="1.8" height="' + (n * S + 1.8) + '" fill="#f7e7a8" stroke="#d9c477" stroke-width=".3"/>');
      h.push('<rect x="' + (O - 0.9) + '" y="' + (O + k * S - 0.9) + '" width="' + (n * S + 1.8) + '" height="1.8" fill="#f7e7a8" stroke="#d9c477" stroke-width=".3"/>');
    }
    if (start2) {
      h.push('<rect x="' + (O + start2.x * S + 1.6) + '" y="' + (O + start2.y * S + 1.6) + '" width="' + (S - 3.2) + '" height="' + (S - 3.2) + '" rx="3" fill="none" stroke="' + KOLOR2 + '" stroke-width="1" stroke-dasharray="2 1.6"/>');
      if (!zRobotem) h.push('<g transform="translate(' + (O + start2.x * S + S / 2) + "," + (O + start2.y * S + S / 2) + ') rotate(' + KIER.indexOf(start2.d) * 90 + ')">' + ksztaltRobota2() + "</g>");
    }
    if (start) {
      h.push('<circle cx="' + (O + start.x * S + S / 2) + '" cy="' + (O + start.y * S + S / 2) + '" r="8.6" fill="none" stroke="#2b6fd6" stroke-width="1" stroke-dasharray="2 1.6"/>');
      if (zRobotem) h.push('<g id="trasa" aria-hidden="true"></g>' + (start2 ? '<g id="robot2" class="robot">' + ksztaltRobota2() + "</g>" : "") + '<g id="robot" class="robot"><circle r="7.6" fill="#2b6fd6"/><polygon points="0,-5.7 3.8,2.7 -3.8,2.7" fill="#fff"/></g>');
      else h.push('<g transform="translate(' + (O + start.x * S + S / 2) + "," + (O + start.y * S + S / 2) + ') rotate(' + KIER.indexOf(start.d) * 90 + ')"><circle r="7.6" fill="#2b6fd6"/><polygon points="0,-5.7 3.8,2.7 -3.8,2.7" fill="#fff"/></g>');
    }
    svg.setAttribute("viewBox", "0 0 " + w + " " + w);
    svg.innerHTML = h.join("");
    return { start: start, start2: start2, n: n };
  }
  function ustawRobota(skok) {
    if (stan.robot2) ustawJednego(stan.robot2, $("robot2"), false);
    ustawJednego(stan.robot, $("robot"), skok);
  }
  function ustawJednego(r, g, skok) {
    if (!g || !r) return;
    g.classList.toggle("skok", !!skok);
    g.style.transform = "translate(" + (O + r.x * S + S / 2) + "px," + (O + r.y * S + S / 2) + "px) rotate(" + r.kat + "deg)" + (skok ? " scale(1.25)" : "");
    if (skok) setTimeout(function () { g.style.transform = g.style.transform.replace(" scale(1.25)", ""); }, 260);
  }
  function robotBezAnimacji() {
    var gs = [$("robot"), $("robot2")].filter(Boolean); if (!gs.length) return;
    gs.forEach(function (g) { g.style.transition = "none"; });
    ustawRobota(false);
    gs.forEach(function (g) { g.getBoundingClientRect(); g.style.transition = ""; });
  }
  function odswiezPole(y, x) {
    var g = document.getElementById("p-" + y + "-" + x); if (!g) return;
    g.innerHTML = rysujPole(stan.pola[y][x], O + x * S, O + y * S);
    g.classList.toggle("zebrany", stan.pola[y][x] === "*" && !!stan.zebrane[y + "-" + x]);
  }
  // ---------- przebyta trasa: cienka przerywana linia ze strzałką kierunku ----------
  // Każdy ruch robota to odcinek od środka pola do środka pola. Gdy robot znowu idzie
  // tą samą krawędzią (w którąkolwiek stronę), nowy odcinek jest przesunięty w bok:
  // 0, +1, -1, +2, -2, +3, -3 (razy PRZESUN), żeby każde przejście było widać osobno.
  var PRZESUN = 2.4, KOLOR_TRASY_1 = "#2b6fd6", KOLOR_RYSUNKU = "#e8590c";
  function krawedz(y1, x1, y2, x2) { return y1 < y2 || (y1 === y2 && x1 < x2) ? y1 + "-" + x1 + "-" + y2 + "-" + x2 : y2 + "-" + x2 + "-" + y1 + "-" + x1; }
  function przesuniecie(i) { i = i % 7; return (i % 2 ? 1 : -1) * Math.ceil(i / 2) * PRZESUN; }
  // policz przesunięcia wszystkich odcinków po kolei (skok przez 2 pola liczy obie krawędzie)
  function odcinkiTrasy() {
    var licz = {};
    return stan.trasa.map(function (o) {
      var dy = Math.sign(o.y2 - o.y1), dx = Math.sign(o.x2 - o.x1), kraw = [], y = o.y1, x = o.x1;
      while (y !== o.y2 || x !== o.x2) { kraw.push(krawedz(y, x, y + dy, x + dx)); y += dy; x += dx; }
      var i = Math.max.apply(null, kraw.map(function (k) { return licz[k] || 0; }));
      kraw.forEach(function (k) { licz[k] = i + 1; });
      return { o: o, dy: dy, dx: dx, p: wolny() ? 0 : przesuniecie(i), t: [0.5, 0.3, 0.7][i % 3] };
    });
  }
  function rysujOdcinek(s) {
    var o = s.o, px = s.dy ? s.p : 0, py = s.dx ? s.p : 0; // przesunięcie w poprzek ruchu
    var x1 = O + o.x1 * S + S / 2 + px, y1 = O + o.y1 * S + S / 2 + py;
    var x2 = O + o.x2 * S + S / 2 + px, y2 = O + o.y2 * S + S / 2 + py;
    // strzałki kolejnych przejść stoją w różnych miejscach odcinka, żeby się nie zlewały
    // Free Style: trasa to rysunek, więc pełna gruba kreska bez strzałek
    if (wolny()) return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + KOLOR_RYSUNKU + '" stroke-width="3" stroke-linecap="round"/>';
    var KOLOR_TRASY = o.kto === 2 ? KOLOR2 : KOLOR_TRASY_1;
    var mx = x1 + (x2 - x1) * s.t, my = y1 + (y2 - y1) * s.t, kat = Math.atan2(s.dy, s.dx) * 180 / Math.PI;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + KOLOR_TRASY + '" stroke-width=".9" stroke-dasharray="2.2 1.6" stroke-linecap="round"/>' +
      '<polygon points="2.4,0 -1.6,-2 -1.6,2" fill="' + KOLOR_TRASY + '" transform="translate(' + mx + "," + my + ") rotate(" + kat + ')"/>';
  }
  function rysujTrase() {
    var g = $("trasa"); if (!g) return;
    g.innerHTML = odcinkiTrasy().map(rysujOdcinek).join("");
  }
  function dodajOdcinek(y1, x1, y2, x2, kto) {
    stan.trasa.push({ y1: y1, x1: x1, y2: y2, x2: x2, kto: kto || 1 });
    var g = $("trasa"); if (!g) return;
    var wszystkie = odcinkiTrasy();
    g.insertAdjacentHTML("beforeend", rysujOdcinek(wszystkie[wszystkie.length - 1]));
  }
  function plansza(gra) { return gra.plansza.map(function (r) { return r.split(" "); }); }

  // ---------- lista gier ----------
  function rysujListe() {
    var gw = wczytajGw(), pun = wczytajPunkty();
    if (DUZE.indexOf(stan.rozmiar) >= 0 && (!dozwolony(stan.rozmiar) || !maGry(stan.rozmiar))) stan.rozmiar = 5;
    var gry = GRY.filter(function (g) { return g.size === stan.rozmiar && g.poziom === stan.poziom; });
    var zest = {}, nazwy = {};
    gry.forEach(function (g) { (zest[g.zestaw] = zest[g.zestaw] || []).push(g); if (g.zestawNazwa) nazwy[g.zestaw] = g.zestawNazwa; });
    var html = "";
    Object.keys(zest).sort().forEach(function (z) {
      var tyt = nazwy[z] ? z + ". " + nazwy[z] : (z ? "Zestaw " + z : "");
      html += '<div class="zestaw" id="zestaw-' + stan.poziom + "-" + z + '">' + (tyt ? "<h3>" + tyt + "</h3>" : "") + '<div class="lista">';
      zest[z].forEach(function (g) {
        var done = gw.indexOf(g.id) >= 0, pk = g.najlepiej && pun[g.id];
        html += '<button class="kafel' + (done ? " done" : "") + '" data-id="' + g.id + '"><span class="nr">' + g.nr + '</span><span class="t">' + g.tytul + '</span><span class="s">' + (pk ? '<span class="pkt">' + gwiazdki(pk) + "</span>" : done ? "★ zrobione" : "") + "</span></button>";
      });
      html += "</div></div>";
    });
    $("lista").innerHTML = html;
    var wszystkie = gry.length, zrobione = gry.filter(function (g) { return gw.indexOf(g.id) >= 0; }).length;
    $("postep").textContent = "Gwiazdki: " + zrobione + " z " + wszystkie;
    ROZMIARY.forEach(function (r) {
      $("tab" + r).setAttribute("aria-selected", stan.rozmiar === r);
      if (DUZE.indexOf(r) >= 0) $("tab" + r).hidden = !dozwolony(r) || !maGry(r);
    });
    $("tylkoKomputer").hidden = KOMPUTER.matches || !DUZE.some(maGry);
    document.querySelectorAll(".tab[data-poziom]").forEach(function (b) { b.setAttribute("aria-selected", stan.poziom === +b.dataset.poziom); });
    $("opisPoziomu").textContent = OPIS_POZIOMU[stan.poziom] || "";
    // skrót „Dwa roboty”: plansze, na których jest zestaw z dwoma robotami
    $("dwaTaby").innerHTML = ROZMIARY.filter(function (r) { return dozwolony(r) && GRY.some(function (g) { return g.dwa && g.size === r; }); }).map(function (r) {
      var gry = GRY.filter(function (g) { return g.dwa && g.size === r; });
      return '<button class="tab free-tab" data-dwa="' + r + '">' + r + " × " + r + "<small>" + gry.length + " gier</small></button>";
    }).join("");
    $("freeTaby").innerHTML = ROZMIARY.filter(dozwolony).map(function (r) {
      return '<button class="tab free-tab" data-free="' + r + '">' + r + " × " + r + "<small>" + FREE_KROTKO[r] + "</small></button>";
    }).join("");
  }
  function poziomy() {
    var p = [];
    GRY.forEach(function (g) { if (p.indexOf(g.poziom) < 0) p.push(g.poziom); });
    return p.sort(function (a, b) { return a - b; });
  }

  // ---------- gra ----------
  function ma(karta) { return stan.gra && stan.gra.karty.indexOf(karta) >= 0; }
  function otworz(id) {
    var gra = GRY.filter(function (g) { return g.id === id; })[0];
    if (!gra) { pokazStart(); return; }
    if (!dozwolony(gra.size)) { stan.poziom = gra.poziom; location.hash = ""; pokazStart(); return; }
    otworzGre(gra);
    przywrocSchowek(gra);
  }
  // powrót z przykładu w pomocy: program, który dziecko układało, wraca na miejsce
  function przywrocSchowek(gra) {
    var s = stan.schowek;
    if (s && s.id === gra.id) {
      stan.obszary = s.obszary; stan.wybrana = s.wybrana; stan.kursor = s.kursor || { program: null, przepis: null }; stan.obszar = s.obszar; stan.schowek = null;
      rysujProgram(); naStart();
      if (s.pomoc) otworzPomoc(s.poziom);
    }
  }
  function otworzGre(gra) {
    przerwij();
    if (gra.dwa === undefined) gra.dwa = maDwaRoboty(gra);
    stan.gra = gra; stan.obszary = { program: [], przepis: [] }; stan.obszar = "program"; stan.wybrana = { program: -1, przepis: -1 }; stan.kursor = { program: null, przepis: null };
    if (!gra.przyklad && !gra.freestyle && !gra.wlasna) { stan.poziom = gra.poziom; stan.rozmiar = gra.size; }
    $("ekranStart").hidden = true; $("ekranEdytor").hidden = true; $("ekranGra").hidden = false; $("doListy").hidden = false; document.body.classList.add("w-grze");
    stan.N = 0; stan.M = 0;
    $("graTytul").textContent = gra.przyklad ? "Przykład: " + gra.tytul : gra.wlasna ? "Moja plansza: " + gra.tytul + " (" + gra.size + " × " + gra.size + ")" : gra.freestyle ? "Free Style " + gra.size + " × " + gra.size + ": rysuj robotem" : (gra.poziom > 1 ? "Poziom " + gra.poziom + ", gra " : "Gra ") + gra.nr + ": " + gra.tytul + " (" + gra.size + " × " + gra.size + ")";
    $("graOpis").textContent = gra.opis;
    $("rozw").hidden = true;
    stan.nieudane = 0; stan.pomoc = false; $("pokazRozw").hidden = true;
    var r = gra.rozwiazanie;
    $("rozw").innerHTML = (r.przepis ? '<div class="rz"><b>Przepis A:</b> ' + rysujKarty(r.przepis.map(tokenZDanych), "x") + "</div>" : "") +
      '<div class="rz">' + (r.przepis ? "<b>Program:</b> " : "") + rysujKarty(r.program.map(tokenZDanych), "x") + "</div>";
    $("bprzepis").hidden = !ma("ZRÓB A");
    rysujPaleteKart();
    naStart();
    rysujProgram();
    komunikat("", "");
    if (window.Edytor) window.Edytor.poOtwarciu(gra);
    window.scrollTo(0, 0);
  }
  function tokenZDanych(c) {
    var t = { k: c[0], n: 1, id: stan.nowyId++ };
    if (Z_PYTANIEM[c[0]]) t.q = c[1]; else t.n = c[1] === undefined ? 1 : c[1];
    return t;
  }
  function wariantPlanszy(w) {
    var rows = plansza(stan.gra), i = 0;
    if (w) rows.forEach(function (r) { r.forEach(function (t, x) { if (t === "?") r[x] = w[i++]; }); });
    return rows;
  }
  // robot na START, plansza bez zmian (pola ? jeszcze nieodkryte)
  function naStart(w) {
    stan.pola = wariantPlanszy(w);
    stan.zebrane = {}; stan.klucze = 0; stan.suma = 0; stan.litery = ""; stan.kroki = 0; stan.N = 0; stan.M = 0; stan.glebokosc = 0; stan.trasa = [];
    var info = rysujPlansze($("plansza"), stan.pola, true, stan.zebrane);
    stan.info = info;
    stan.robot = { y: info.start.y, x: info.start.x, d: info.start.d, kat: KIER.indexOf(info.start.d) * 90 };
    stan.robot2 = info.start2 ? { y: info.start2.y, x: info.start2.x, d: info.start2.d, kat: KIER.indexOf(info.start2.d) * 90 } : null;
    robotBezAnimacji();
    rysujLicznik();
  }
  function ileKart() { return stan.obszary.program.length + stan.obszary.przepis.length; }
  function rysujLicznik() {
    var g = stan.gra, h = [];
    if (!g) return;
    if (g.freestyle) h.push("<span>Kreski: " + stan.trasa.length + "</span>");
    if (g.najlepiej) h.push('<span class="karty-pkt" title="3 gwiazdki za ' + g.najlepiej + " " + slowoKarty(g.najlepiej) + ', 2 za ' + (g.najlepiej + 1) + "–" + (g.najlepiej + 2) + ', 1 za więcej">Karty: ' + ileKart() + " · najlepiej " + g.najlepiej + (ileKart() ? ' <b class="pkt">' + gwiazdki(stan.pomoc ? 1 : punkty(g, ileKart())) + "</b>" : "") + "</span>");
    if (g.plansza.some(function (r) { return r.indexOf("@") >= 0; })) h.push('<span><svg viewBox="0 0 20 20" aria-hidden="true">' + klucz(0, 0) + "</svg> " + stan.klucze + "</span>");
    if (g.suma) h.push("<span>Suma: " + stan.suma + " z " + g.suma + "</span>");
    if (g.slowo) h.push('<span class="slowo">Słowo: ' + g.slowo.split("").map(function (l, i) { return i < stan.litery.length ? "<b>" + l + "</b>" : "_"; }).join(" ") + "</span>");
    if (ma("N =") || ma("N +") || g.parametr) h.push('<span class="zm">N = ' + stan.N + "</span>");
    if (ma("M =") || ma("M +")) h.push('<span class="zm">M = ' + stan.M + "</span>");
    $("licznik").innerHTML = h.join("");
    $("licznik").hidden = !h.length;
  }

  // ---------- karty w programie ----------
  // Dla kart POWTÓRZ / JEŚLI / NIE / KONIEC zwraca indeksy całej grupy: {start, nie, koniec, inne}.
  // inne = karty A JEŚLI i W PRZECIWNYM RAZIE: usuwane razem z JEŚLI, ale można je też zdjąć same.
  function grupy(lista) {
    var stos = [], gr = {};
    lista.forEach(function (c, i) {
      if (OTWIERA[c.k]) { var g = { start: i, nie: -1, koniec: -1, inne: [] }; stos.push(g); gr[i] = g; }
      else if ((c.k === "A JEŚLI" || c.k === "W PRZECIWNYM RAZIE") && stos.length) stos[stos.length - 1].inne.push(i);
      else if (c.k === "NIE" && stos.length && lista[stos[stos.length - 1].start].k === "JEŚLI") { stos[stos.length - 1].nie = i; gr[i] = stos[stos.length - 1]; }
      else if (c.k === "KONIEC" && stos.length) { var t = stos.pop(); t.koniec = i; gr[i] = t; }
    });
    return gr;
  }
  function chip(c, obszar, wybrana) {
    var kolor = KOLOR[c.k], tresc;
    if (Z_PYTANIEM[c.k]) tresc = ikona(c.k) + "<span>" + c.k + "</span>" + pytanieIkona(c.q) + '<span class="q">' + c.q + "</span>";
    else if (ZMIENNA[c.k]) tresc = ikona(c.k) + "<span>" + c.k + '</span><b class="n">' + c.n + "</b>";
    else if (c.k === "META") tresc = ikona("META") + "<span>META</span>";
    else if (c.k === "ZRÓB A" && maParametr()) tresc = ikona(c.k) + "<span>ZRÓB A</span>" + '<b class="n">N=' + c.n + "</b>";
    else if (c.k === "NIE") tresc = ikona("NIE") + "<span>NIE</span>";
    else if (c.k === "W PRZECIWNYM RAZIE") tresc = ikona(c.k) + "<span>W PRZECIWNYM RAZIE</span>";
    else if (c.k === "KONIEC") tresc = ikona("KONIEC") + "<span>KONIEC</span>";
    else tresc = ikona(c.k) + "<span>" + c.k + "</span>" + (c.n !== 1 || c.k === "POWTÓRZ" ? '<b class="n">×' + c.n + "</b>" : "");
    var aktywny = obszar !== "x";
    return '<button class="chip' + (wybrana ? " wybrana" : "") + '" data-id="' + c.id + '"' + (aktywny ? ' data-a="' + obszar + '" aria-pressed="' + !!wybrana + '"' : ' tabindex="-1"') +
           ' style="color:' + kolor + '">' + tresc + "</button>";
  }
  // Pomoc rysuje przykłady z parametrem (poziom 6) także wtedy, gdy otwarta gra go nie ma.
  var parametrWidoku = null;
  function maParametr() { return parametrWidoku !== null ? parametrWidoku : !!(stan.gra && stan.gra.parametr); }
  function pytanieIkona(q) {
    var t = PYTANIE[q];
    if (q === "KLOCEK?") t = "#";
    if (q === "WOLNE?") return '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="3" fill="#e9dcc6" stroke="#2e9e4f" stroke-width="1.4"/><path d="M10 15 V5 M6 9 L10 5 L14 9" stroke="#2e9e4f" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
    if (q === "WOLNE W LEWO?" || q === "WOLNE W PRAWO?") return '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="3" fill="#e9dcc6" stroke="#2e9e4f" stroke-width="1.4"/><path d="' + (q === "WOLNE W LEWO?" ? "M15 10 H5 M9 6 L5 10 L9 14" : "M5 10 H15 M11 6 L15 10 L11 14") + '" stroke="#2e9e4f" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
    if (!t) return "";
    if (t === "SCIANA") return '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="1" width="18" height="18" rx="2" fill="#f1d3c3"/><path d="M1 7 H19 M1 13 H19 M7 1 V7 M13 7 V13 M7 13 V19" stroke="#c0603a" stroke-width="1.6"/></svg>';
    return '<svg viewBox="0 0 20 20" aria-hidden="true">' + rysujPole(t, 0, 0) + "</svg>";
  }
  // Karty jako rząd chipów; POWTÓRZ…KONIEC i JEŚLI…KONIEC w ramce. obszar "x" = tylko do oglądania.
  // W programie między kartami są szczeliny: dotknięcie stawia tam kursor, a nowe karty wstawiają się w tym miejscu.
  // k = miejsce kursora (0 = przed pierwszą kartą), -1 = bez kursora.
  function rysujKarty(lista, obszar, w, k) {
    var html = "", edycja = obszar !== "x";
    function szczelina(i) {
      return '<button class="szczelina' + (i === k ? " jest" : "") + '" data-miejsce="' + i + '" data-a="' + obszar + '" aria-label="Wstaw ' +
        (i < lista.length ? "przed kartą " + lista[i].k : "na końcu") + '">' + (i === k ? '<span class="kursor" aria-hidden="true"></span>' : "") + "</button>";
    }
    lista.forEach(function (c, i) {
      var otw = !!OTWIERA[c.k];
      if (otw) html += '<span class="grupa" style="--c:' + KOLOR[c.k] + '">';
      html += chip(c, obszar, i === w);
      if ((c.k === "JEŚLI" || c.k === "A JEŚLI") && i !== w) html += '<span class="tak" aria-hidden="true">' + ikona("TAK") + "TAK</span>";
      // szczelina przed KONIEC zostaje w ramce, szczelina po KONIEC jest już za ramką
      if (c.k === "KONIEC") html += "</span>";
      if (i === w && edycja) html += '<button class="usun" data-usun="' + i + '" data-a="' + obszar + '" aria-label="Usuń kartę ' + c.k + '">✕</button>';
      if (edycja) html += szczelina(i + 1);
    });
    return html;
  }
  // miejsce, w które wejdzie następna karta: kursor postawiony w szczelinie albo zaraz za wybraną kartą
  function miejsce(ob) { var k = stan.kursor[ob]; return k !== null ? k : stan.wybrana[ob] + 1; }
  function rysujObszar(obszar) {
    var p = stan.obszary[obszar], w = stan.wybrana[obszar], aktywny = stan.obszar === obszar, m = miejsce(obszar);
    // na końcu programu kursora nie rysujemy, chyba że dziecko samo go tam postawiło
    var k = !aktywny || !p.length || (m === p.length && stan.kursor[obszar] === null) ? -1 : m;
    var html = '<button class="poczatek' + (aktywny && m === 0 ? " wybrana" : "") + (obszar === "przepis" ? " pa" : "") + '" data-miejsce="0" data-a="' + obszar + '" aria-label="Wstaw na początek ' + (obszar === "przepis" ? "przepisu A" : "programu") + '">' + (obszar === "przepis" ? "A" : "▶") + "</button>" +
      (k === 0 ? '<span class="kursor" aria-hidden="true"></span>' : "");
    html += rysujKarty(p, obszar, aktywny ? w : -2, k);
    if (!p.length) html += '<span class="pusto">' + (obszar === "przepis" ? "Przepis A: dotknij tu, potem karty." : "Dotknij karty poniżej.") + "</span>";
    var el = $(obszar === "przepis" ? "przepis" : "program");
    el.innerHTML = html;
    el.closest(".box").classList.toggle("aktywny", aktywny && ma("ZRÓB A"));
    pokazWProgramie(el, el.querySelector(".wybrana") || el.querySelector(".szczelina.jest"));
  }
  function rysujProgram() {
    rysujObszar("program");
    if (ma("ZRÓB A")) rysujObszar("przepis");
    rysujPanelLiczb();
    rysujLicznik();
  }
  // przewija pasek programu (na telefonie jest w jednym rzędzie) tak, żeby karta była widoczna
  function pokazWProgramie(box, el) {
    if (!el || box.scrollWidth <= box.clientWidth) return;
    var l = el.offsetLeft, r = l + el.offsetWidth + 44;
    if (l < box.scrollLeft) box.scrollLeft = l - 8;
    else if (r > box.scrollLeft + box.clientWidth) box.scrollLeft = r - box.clientWidth;
  }
  function wybrany() { var w = stan.wybrana[stan.obszar]; return w >= 0 ? stan.obszary[stan.obszar][w] : null; }
  function rysujPanelLiczb() {
    var c = wybrany(), pyt = c && !!Z_PYTANIEM[c.k];
    $("liczby").hidden = pyt; $("pytania").hidden = !pyt;
    $("tytulLiczb").textContent = pyt ? "O co pyta robot?" : (c && ZMIENNA[c.k] ? "Jaka liczba?" : "Ile razy?");
    var zN = stan.gra && (ma("N =") || ma("N +") || stan.gra.parametr);
    $("liczby").querySelectorAll(".liczba").forEach(function (b) {
      if (b.dataset.n === "0") b.hidden = !(stan.gra && (ma("N =") || ma("M =")));
      if (b.dataset.n === "N") b.hidden = !zN;
      if (b.dataset.n === "M") b.hidden = !(stan.gra && (ma("M =") || ma("M +")));
      else if (+b.dataset.n > 6) b.hidden = +b.dataset.n > maxLiczba(stan.gra);
    });
    $("liczby").classList.toggle("duzo", maxLiczba(stan.gra) > 6);
    if (pyt) {
      $("pytania").innerHTML = (stan.gra.pytania || Object.keys(PYTANIE)).map(function (q) {
        return '<button class="pytanie' + (q === c.q ? " wyb" : "") + '" data-q="' + q + '">' + pytanieIkona(q) + "<span>" + q + "</span></button>";
      }).join("");
    }
  }
  function wybierz(obszar, i) {
    stan.obszar = obszar;
    stan.wybrana[obszar] = Math.max(-1, Math.min(i, stan.obszary[obszar].length - 1));
    stan.kursor[obszar] = null;
    rysujProgram();
  }
  // dotknięcie szczeliny między kartami: kursor staje tam, żadna karta nie jest wybrana
  function postawKursor(obszar, k) {
    stan.obszar = obszar;
    stan.kursor[obszar] = Math.max(0, Math.min(k, stan.obszary[obszar].length));
    stan.wybrana[obszar] = -1;
    rysujProgram();
  }
  function usun(obszar, i) {
    var p = stan.obszary[obszar], c = p[i];
    var g = grupy(p)[i], do_usuniecia = [i];
    if (g) do_usuniecia = [g.start, g.nie, g.koniec].concat(g.inne).filter(function (x) { return x >= 0; });
    do_usuniecia.sort(function (a, b) { return b - a; }).forEach(function (x) { p.splice(x, 1); });
    var nowa = do_usuniecia[do_usuniecia.length - 1] - 1;
    stan.obszar = obszar;
    stan.wybrana[obszar] = Math.min(nowa < 0 && p.length ? 0 : nowa, p.length - 1);
    stan.kursor[obszar] = null;
    if (c) powiedz("usuwam");
    rysujProgram(); naStart(); komunikat("", "");
  }
  function komunikat(t, typ) { var k = $("komunikat"); k.textContent = t; k.className = "komunikat " + (typ || ""); }

  function dodaj(nazwa) {
    if (stan.biegnie) return;
    var ob = stan.obszar, p = stan.obszary[ob];
    var nowe;
    if (nazwa === "ZRÓB A" && ob === "przepis" && !stan.gra.rekurencja) { komunikat("Kartę ZRÓB A kładziemy w programie, a nie w przepisie.", "zle"); return; }
    if (nazwa === "POWTÓRZ") nowe = [{ k: "POWTÓRZ", n: 2 }, { k: "KONIEC", n: 1 }];
    else if (nazwa === "JEŚLI" && ma("W PRZECIWNYM RAZIE")) nowe = [{ k: "JEŚLI", n: 1, q: stan.gra.pytania[0] }, { k: "KONIEC", n: 1 }];
    else if (nazwa === "A JEŚLI") nowe = [{ k: "A JEŚLI", n: 1, q: stan.gra.pytania[0] }];
    else if (nazwa === "JEŚLI") nowe = [{ k: "JEŚLI", n: 1, q: (stan.gra.pytania || ["LAWA?"])[0] }, { k: "NIE", n: 1 }, { k: "KONIEC", n: 1 }];
    else if (nazwa === "DOPÓKI") nowe = [{ k: "DOPÓKI", n: 1, q: (stan.gra.pytania || ["WOLNE?"])[0] }, { k: "KONIEC", n: 1 }];
    else if (nazwa === "N =" || nazwa === "M =") nowe = [{ k: nazwa, n: 0 }];
    else nowe = [{ k: nazwa, n: 1 }];
    if (ileKart() + nowe.length > maxKart()) { komunikat("Program jest już bardzo długi.", "zle"); return; }
    nowe.forEach(function (c) { c.id = stan.nowyId++; });
    var w = miejsce(ob);
    Array.prototype.splice.apply(p, [w, 0].concat(nowe));
    stan.wybrana[ob] = w; stan.kursor[ob] = null;
    powiedz(tekstKarty(nowe[0])); rysujProgram(); naStart(); komunikat("", "");
  }
  function liczba(n) {
    if (stan.biegnie) return;
    var p = stan.obszary[stan.obszar];
    if (!p.length) { komunikat("Najpierw wybierz kartę polecenia.", "zle"); return; }
    var c = wybrany();
    if (!c) { komunikat("Dotknij karty w programie, której chcesz zmienić liczbę.", "zle"); return; }
    if (c.k === "NIE" || c.k === "KONIEC" || c.k === "META" || c.k === "W PRZECIWNYM RAZIE") { komunikat("Karta " + c.k + " nie ma liczby.", "zle"); return; }
    if (Z_PYTANIEM[c.k]) return;
    if (n === 0 && c.k !== "N =" && c.k !== "M =") { komunikat(ma("M =") ? "Zero pasuje tylko do kart USTAW N i USTAW M." : "Zero pasuje tylko do karty USTAW N.", "zle"); return; }
    if ((n === "N" || n === "M") && ZMIENNA[c.k]) { komunikat("Tu wybierz zwykłą liczbę.", "zle"); return; }
    c.n = n;
    powiedz(c.k === "POWTÓRZ" || ZMIENNA[c.k] || c.k === "ZRÓB A" ? tekstKarty(c) : slowoLiczby(n) + (n !== 1 ? " razy" : ""));
    rysujProgram(); naStart();
  }
  function pytanie(q) {
    var c = wybrany(); if (!c || !Z_PYTANIEM[c.k] || stan.biegnie) return;
    c.q = q; powiedz(tekstKarty(c)); rysujProgram(); naStart();
  }

  // ---------- wykonanie programu ----------
  var tempo = 1; // 0 = bez animacji (do testów)
  function czekaj(ms) { return new Promise(function (r) { setTimeout(r, ms * tempo); }); }
  function pole(y, x) {
    var n = stan.info.n;
    if (y < 0 || x < 0 || y >= n || x >= n) return "SCIANA";
    return stan.pola[y][x];
  }
  var BLAD = { "L": "Auć! To lawa! Trzeba ją obejść.", "K": "Plusk! Kałużę trzeba przeskoczyć.", "#": "Bum! Tu stoi klocek.", "SCIANA": "Stop! Tu kończy się plansza." };
  function Blad(t) { this.tekst = t; }
  var PRZERWANE = {}, KONIEC_PRZEPISU = {};
  function ile(n) { return n === "N" ? stan.N : n === "M" ? stan.M : n; }
  // pytanie złożone: "NIE X", "X I Y", "X LUB Y" i nawiasy. NIE łączy najmocniej, potem I, a LUB najsłabiej.
  function slowaPytania(q) {
    var out = [], a = [];
    q.replace(/\(/g, " ( ").replace(/\)/g, " ) ").split(" ").filter(Boolean).forEach(function (w) {
      if (!a.length && (w === "NIE" || w === "I" || w === "LUB" || w === "(" || w === ")")) out.push(w);
      else { a.push(w); if (w.slice(-1) === "?") { out.push(a.join(" ")); a = []; } }
    });
    return out;
  }
  function prawda(q) {
    var t = slowaPytania(q), i = 0;
    function lub() { var v = oraz(); while (t[i] === "LUB") { i++; var w = oraz(); v = v || w; } return v; }
    function oraz() { var v = jeden(); while (t[i] === "I") { i++; var w = jeden(); v = v && w; } return v; }
    function jeden() {
      var w = t[i++];
      if (w === "NIE") return !jeden();
      if (w === "(") { var v = lub(); i++; return v; }
      return w ? atom(w) : false;
    }
    return lub();
  }
  function atom(q) {
    q = q.trim();
    if (q.indexOf("NIE ") === 0) return !atom(q.slice(4));
    var r = stan.robot, i = KIER.indexOf(r.d);
    function obok(o) { var d = DXY[KIER[(i + o) % 4]]; return pole(r.y + d[0], r.x + d[1]); }
    if (PYTANIE[q]) return obok(0) === PYTANIE[q];
    if (q === "KLOCEK?") return obok(0) === "#";
    if (q === "WOLNE?") return !NIE_WOLNO[obok(0)];
    if (q === "WOLNE W LEWO?") return !NIE_WOLNO[obok(3)];
    if (q === "WOLNE W PRAWO?") return !NIE_WOLNO[obok(1)];
    if (q === "N > 0?") return stan.N > 0;
    if (q === "N = 0?") return stan.N === 0;
    if (q === "M > 0?") return stan.M > 0;
    if (q === "M = 0?") return stan.M === 0;
    if (q === "N = M?") return stan.N === stan.M;
    if (q === "N > M?") return stan.N > stan.M;
    if (q === "N < M?") return stan.N < stan.M;
    return false;
  }
  function tik() { if (++stan.kroki > maxKrokow()) throw new Blad("Uff, robot jest zmęczony. Program kręci się za długo."); }

  // A JEŚLI i W PRZECIWNYM RAZIE muszą leżeć w JEŚLI … KONIEC, a A JEŚLI przed W PRZECIWNYM RAZIE
  function bladUkladu(lista) {
    var stos = [];
    for (var i = 0; i < lista.length; i++) {
      var k = lista[i].k, top = stos[stos.length - 1];
      if (OTWIERA[k]) stos.push({ k: k, inaczej: false });
      else if (k === "KONIEC") stos.pop();
      else if (k === "W PRZECIWNYM RAZIE" || k === "A JEŚLI") {
        if (!top || top.k !== "JEŚLI") return "Karta " + k + " musi leżeć między JEŚLI a KONIEC.";
        if (top.inaczej) return k === "A JEŚLI" ? "Karta A JEŚLI musi leżeć przed W PRZECIWNYM RAZIE." : "W jednym JEŚLI może być tylko jedna karta W PRZECIWNYM RAZIE.";
        if (k === "W PRZECIWNYM RAZIE") top.inaczej = true;
      }
    }
    return null;
  }
  // płaska lista kart -> drzewo (pętle i pytania mają w środku swoje karty)
  function drzewo(lista) {
    var korzen = [], stos = [{ cel: korzen }];
    lista.forEach(function (c) {
      var top = stos[stos.length - 1];
      if (c.k === "POWTÓRZ" || c.k === "DOPÓKI") { var w = { t: c.k === "POWTÓRZ" ? "petla" : "dopoki", c: c, cialo: [] }; top.cel.push(w); stos.push({ w: w, cel: w.cialo }); }
      else if (c.k === "JEŚLI") { var j = { t: "jesli", c: c, tak: [], nie: [] }; top.cel.push(j); stos.push({ w: j, cel: j.tak }); }
      else if (c.k === "NIE" || c.k === "W PRZECIWNYM RAZIE") { if (top.w && top.w.t === "jesli") { top.w.nieC = c; top.cel = top.w.nie; } }
      else if (c.k === "A JEŚLI") {
        // else if: nowe pytanie w gałęzi NIE poprzedniego, a jedna karta KONIEC zamyka cały łańcuch
        if (top.w && top.w.t === "jesli") { var a = { t: "jesli", c: c, tak: [], nie: [] }; top.w.nie.push(a); top.w = a; top.cel = a.tak; }
      }
      else if (c.k === "KONIEC") { if (stos.length > 1) { top.w.koniecC = c; stos.pop(); } }
      else top.cel.push({ t: "karta", c: c });
    });
    return korzen;
  }
  function podswietl(c, tak) {
    var el = document.querySelector('.chip[data-id="' + c.id + '"]');
    if (!el) return;
    el.classList.toggle("teraz", tak);
    if (tak) pokazWProgramie(el.closest(".program"), el);
  }
  function stanRobota() {
    return { robot: Object.assign({}, stan.robot), robot2: stan.robot2 && Object.assign({}, stan.robot2), zebrane: Object.assign({}, stan.zebrane), pola: stan.pola.map(function (r) { return r.slice(); }), klucze: stan.klucze, suma: stan.suma, litery: stan.litery, N: stan.N, M: stan.M, trasa: stan.trasa.slice() };
  }
  // robot wraca do stanu sprzed usuniętej karty (tryb debug)
  // (pozycja, kierunek, skarby, klucze, drzwi i monety). Robot widocznie cofa się na stare miejsce.
  function cofnij(przed) {
    stan.zebrane = przed.zebrane; stan.pola = przed.pola; stan.klucze = przed.klucze; stan.suma = przed.suma; stan.litery = przed.litery; stan.N = przed.N; stan.M = przed.M; stan.trasa = przed.trasa;
    rysujPlansze($("plansza"), stan.pola, true, stan.zebrane);
    rysujTrase();
    robotBezAnimacji();          // nowy rysunek: robot najpierw stoi tam, gdzie skończył
    stan.robot = przed.robot; stan.robot2 = przed.robot2;
    [$("robot"), $("robot2")].forEach(function (g) { if (g) g.classList.add("cofa"); });
    ustawRobota(false);          // ...i wraca na miejsce sprzed karty
    rysujLicznik();
  }
  async function sprawdzPrzebieg(przebieg) { if (przebieg !== stan.przebieg) throw PRZERWANE; }

  async function wykonaj(wezly, ctx) {
    for (var i = 0; i < wezly.length; i++) {
      var w = wezly[i];
      if (w.c.usunieta) continue;
      if (w.t === "petla") {
        var ileRazy = ile(w.c.n);
        for (var k = 0; k < ileRazy; k++) {
          tik();
          podswietl(w.c, true);
          komunikat("POWTÓRZ: " + (k + 1) + " z " + ileRazy, "");
          if (k === 0) await powiedz(tekstKarty(w.c)); else await czekaj(250);
          await sprawdzPrzebieg(ctx.przebieg);
          podswietl(w.c, false);
          await wykonaj(w.cialo, ctx);
        }
        komunikat("", "");
      } else if (w.t === "dopoki") {
        for (var runda = 0; ; runda++) {
          podswietl(w.c, true);
          var dalej = prawda(w.c.q);
          komunikat(w.c.q + " " + (dalej ? "TAK! Kręcimy dalej." : "NIE! Koniec pętli."), "");
          if (runda === 0) await powiedz("dopóki " + (PYT_SLOWO[w.c.q] || tekstPytania(w.c.q))); else await czekaj(300);
          await sprawdzPrzebieg(ctx.przebieg);
          podswietl(w.c, false);
          if (!dalej) break;
          tik();
          await wykonaj(w.cialo, ctx);
        }
        komunikat("", "");
      } else if (w.t === "jesli") {
        podswietl(w.c, true);
        var tak = prawda(w.c.q);
        if (PYT_SLOWO[w.c.q]) {
          komunikat("Czy przed robotem jest " + PYT_SLOWO[w.c.q] + "? " + (tak ? "TAK!" : "NIE!"), "");
          await powiedz("czy przed robotem jest " + PYT_SLOWO[w.c.q] + "? " + (tak ? "tak" : "nie"));
        } else {
          komunikat(w.c.q + " " + (tak ? "TAK!" : "NIE!"), "");
          await powiedz("czy " + tekstPytania(w.c.q) + "? " + (tak ? "tak" : "nie"));
        }
        await czekaj(500);
        await sprawdzPrzebieg(ctx.przebieg);
        podswietl(w.c, false);
        if (!tak && w.nieC) { podswietl(w.nieC, true); await czekaj(250); podswietl(w.nieC, false); }
        komunikat("", "");
        await wykonaj(tak ? w.tak : w.nie, ctx);
      } else if (w.c.k === "ZRÓB A") {
        var param = !!stan.gra.parametr, nA = ile(w.c.n);
        for (var z = 0; z < (param ? 1 : nA); z++) {
          podswietl(w.c, true);
          await powiedz(z === 0 ? (param ? "zrób przepis A, N równa się " + nA : tekstKarty(w.c)) : "jeszcze raz przepis A");
          await czekaj(200);
          await sprawdzPrzebieg(ctx.przebieg);
          if (++stan.glebokosc > 40) throw new Blad("Przepis woła sam siebie bez końca. Potrzebne pytanie, które go zatrzyma.");
          var stareN = stan.N;
          if (param) { stan.N = nA; rysujLicznik(); }
          try { await wykonaj(ctx.przepis, ctx); }
          catch (e) { if (e !== KONIEC_PRZEPISU) throw e; }
          stan.glebokosc--;
          if (param) { stan.N = stareN; rysujLicznik(); }
          podswietl(w.c, false);
        }
      } else if (w.c.k === "META") {
        podswietl(w.c, true);
        await powiedz("meta");
        await czekaj(250);
        podswietl(w.c, false);
        throw KONIEC_PRZEPISU;
      } else {
        await wykonajKarte(w.c, ctx);
      }
    }
  }
  async function wykonajKarte(c, ctx) {
    podswietl(c, true);
    var przed = stanRobota(), blad = null;
    await powiedz(tekstKarty(c));
    await sprawdzPrzebieg(ctx.przebieg);
    if (ZMIENNA[c.k]) {
      if (++stan.kroki > maxKrokow()) blad = "Uff, robot jest zmęczony. Program jest za długi.";
      else if (c.k.charAt(0) === "M") stan.M = c.k === "M =" ? c.n : c.k === "M +" ? stan.M + c.n : stan.M - c.n;
      else stan.N = c.k === "N =" ? c.n : c.k === "N +" ? stan.N + c.n : stan.N - c.n;
      rysujLicznik();
      await czekaj(350);
      await sprawdzPrzebieg(ctx.przebieg);
    }
    var razy = ZMIENNA[c.k] ? 0 : ile(c.n);
    for (var k = 0; k < razy; k++) {
      if (++stan.kroki > maxKrokow()) { blad = "Uff, robot jest zmęczony. Program jest za długi."; break; }
      blad = krok(c.k);
      rysujLicznik();
      await czekaj(c.k === "SKOCZ" ? 560 : 430);
      await sprawdzPrzebieg(ctx.przebieg);
      if (blad) break;
    }
    if (ctx.debug && !ctx.potwierdzone[c.id]) {
      // tryb debug: po każdej karcie pytamy, czy ją zostawić, czy usunąć
      if (blad) komunikat(blad + " Usunąć tę kartę?", "zle");
      else komunikat("Dobrze? Zostaw ✓ albo usuń ✗", "");
      var dobrze = await zapytaj();
      await sprawdzPrzebieg(ctx.przebieg);
      komunikat("", "");
      if (!dobrze) {
        komunikat("Robot wraca tam, gdzie był.", "");
        cofnij(przed);
        c.usunieta = true;
        ["program", "przepis"].forEach(function (ob) {
          var p = stan.obszary[ob], i = p.indexOf(c);
          if (i >= 0) {
            p.splice(i, 1); stan.wybrana[ob] = Math.min(stan.wybrana[ob], p.length - 1);
            var k = stan.kursor[ob]; if (k !== null) stan.kursor[ob] = Math.min(k > i ? k - 1 : k, p.length);
          }
        });
        rysujProgram();
        await czekaj(700);
        [$("robot"), $("robot2")].forEach(function (g) { if (g) g.classList.remove("cofa"); });
        komunikat("", "");
        await sprawdzPrzebieg(ctx.przebieg);
        return;
      }
      ctx.potwierdzone[c.id] = true;
    }
    podswietl(c, false);
    if (blad) throw new Blad(blad);
  }

  function pomieszaj(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  async function uruchom() {
    if (stan.biegnie) return;
    var g = stan.gra;
    if (!stan.obszary.program.length) { komunikat("Program jest pusty. Dodaj karty!", "zle"); return; }
    var zly = bladUkladu(stan.obszary.przepis) || bladUkladu(stan.obszary.program);
    if (zly) { komunikat(zly, "zle"); return; }
    if (ma("ZRÓB A") && stan.obszary.program.some(function (c) { return c.k === "ZRÓB A"; }) && !stan.obszary.przepis.length) {
      komunikat("Przepis A jest pusty. Ułóż go w górnym rzędzie.", "zle"); return;
    }
    stan.biegnie = true; $("start").disabled = true;
    var przebieg = ++stan.przebieg;
    var ctx = { przebieg: przebieg, debug: $("debug").checked, potwierdzone: {} };
    var warianty = g.warianty ? pomieszaj(g.warianty) : [null];
    try {
      for (var t = 0; t < warianty.length; t++) {
        naStart(warianty[t]);
        ctx.przepis = drzewo(stan.obszary.przepis);
        var program = drzewo(stan.obszary.program);
        if (warianty.length > 1) komunikat((t === 0 ? "Co jest na polu ? Patrz! " : "") + "Próba " + (t + 1) + " z " + warianty.length, "");
        else komunikat("Robot rusza…", "");
        await czekaj(warianty.length > 1 ? 900 : 350);
        await sprawdzPrzebieg(przebieg);
        komunikat("", "");
        try { await wykonaj(program, ctx); }
        catch (e) { if (e !== KONIEC_PRZEPISU) throw e; }
        var wynik = ocen();
        if (wynik) { nieudana(); komunikat(wynik + (warianty.length > 1 ? " (próba " + (t + 1) + " z " + warianty.length + ")" : ""), "zle"); koniecBiegu(); return; }
        if (t < warianty.length - 1) {
          komunikat("Udało się! Ale pole ? za chwilę będzie inne…", "dobrze");
          await czekaj(1500);
          await sprawdzPrzebieg(przebieg);
        }
      }
    } catch (e) {
      if (e === PRZERWANE) return;
      if (!(e instanceof Blad)) throw e;
      koniecBiegu();
      nieudana();
      [$("robot"), $("robot2")].forEach(function (r) { if (r) { r.classList.add("potrzasnij"); setTimeout(function () { r.classList.remove("potrzasnij"); }, 500); } });
      komunikat(e.tekst + (wolny() ? " Zmień program i spróbuj jeszcze raz." : " Popraw program i spróbuj jeszcze raz."), "zle");
      return;
    }
    koniecBiegu();
    sukces();
  }
  function koniecBiegu() {
    stan.biegnie = false; $("start").disabled = false;
    document.querySelectorAll(".chip.teraz").forEach(function (el) { el.classList.remove("teraz"); });
  }
  // null = wygrana, inaczej tekst, czego brakuje
  function ocen() {
    var g = stan.gra, gw = 0;
    stan.pola.forEach(function (r) { r.forEach(function (t) { if (t === "*") gw++; }); });
    if (g.dwa) return ocenDwa();
    var mam = Object.keys(stan.zebrane).length;
    var naStarcie = stan.robot.y === stan.info.start.y && stan.robot.x === stan.info.start.x;
    if (mam < gw) return mam ? "Jest " + mam + " z " + gw + " skarbów. Robot musi iść dalej!" : "Robot stanął, ale skarb jest dalej.";
    if (g.slowo && stan.litery.length < g.slowo.length)
      return stan.litery ? "Masz " + stan.litery + ". Brakuje jeszcze " + (g.slowo.length - stan.litery.length === 1 ? "jednej litery." : "liter.") : "Robot nie zebrał żadnej litery.";
    if (g.suma && stan.suma < g.suma) return "Masz " + stan.suma + ", a trzeba " + g.suma + ". Zbierz więcej!";
    if (g.suma && stan.suma > g.suma) return "Masz " + stan.suma + ", a trzeba " + g.suma + ". To za dużo!";
    if (g.powrot && !naStarcie) return "Masz skarb! Teraz wróć na START.";
    if (g.wymagaj === "rekurencja" && !stan.obszary.przepis.some(function (c) { return c.k === "ZRÓB A"; }))
      return "Skarby są, ale tu trzeba rekurencji: połóż ZRÓB A w samym przepisie A.";
    return null;
  }
  // dwa roboty: na końcu każdy stoi na swojej mecie
  function ocenDwa() {
    function na(r, m) { return stan.pola[r.y][r.x] === m; }
    var a = na(stan.robot, "X"), b = na(stan.robot2, "Y");
    if (a && b) return null;
    if (a) return "Niebieski robot jest na mecie, ale pomarańczowy jeszcze nie.";
    if (b) return "Pomarańczowy robot jest na mecie, ale niebieski jeszcze nie.";
    return "Oba roboty muszą stanąć na swoich flagach.";
  }
  // ---------- tryb debug ----------
  function zapytaj() {
    $("debugPytanie").hidden = false;
    $("debugTak").focus();
    return new Promise(function (r) { stan.odpowiedz = r; });
  }
  function odpowiedz(tak) {
    $("debugPytanie").hidden = true;
    var r = stan.odpowiedz; stan.odpowiedz = null;
    if (r) r(tak);
  }
  function przerwij() {
    stan.przebieg++; koniecBiegu();
    $("debugPytanie").hidden = true; stan.odpowiedz = null;
  }
  // Dwa roboty: karta działa na oba naraz. Klocek albo brzeg zatrzymuje robota (czeka), lawa i zderzenie to błąd.
  function krokDwa(nazwa) {
    var a = stan.robot, b = stan.robot2, obr = { "SKRĘĆ W PRAWO": 1, "SKRĘĆ W LEWO": 3, "OBRÓĆ SIĘ": 2 }[nazwa];
    if (obr) {
      [a, b].forEach(function (r) { r.d = KIER[(KIER.indexOf(r.d) + obr) % 4]; r.kat += obr === 3 ? -90 : obr * 90; });
      ustawRobota(); return null;
    }
    if (nazwa !== "IDŹ") return "Tu roboty tylko chodzą i skręcają.";
    function cel(r) {
      var d = DXY[r.d], y = r.y + d[0], x = r.x + d[1], t = pole(y, x);
      return t === "#" || t === "SCIANA" ? { y: r.y, x: r.x, czeka: true, t: "" } : { y: y, x: x, t: t };
    }
    var ca = cel(a), cb = cel(b);
    if (ca.t === "L" || cb.t === "L") return "Auć! " + (ca.t === "L" ? "Niebieski" : "Pomarańczowy") + " robot wszedłby na lawę. Trzeba ją obejść.";
    if (ca.t === "K" || cb.t === "K") return "Plusk! " + (ca.t === "K" ? "Niebieski" : "Pomarańczowy") + " robot wszedłby do kałuży.";
    if (ca.y === cb.y && ca.x === cb.x) return "Bum! Roboty się zderzyły. Nie mogą stanąć na tym samym polu.";
    if (ca.y === b.y && ca.x === b.x && cb.y === a.y && cb.x === a.x) return "Bum! Roboty się zderzyły. Nie mogą przejść przez siebie.";
    [[a, ca, 1, "robot"], [b, cb, 2, "robot2"]].forEach(function (z) {
      var r = z[0], c = z[1];
      if (c.czeka) { var g = $(z[3]); if (g) { g.classList.add("czeka"); setTimeout(function () { g.classList.remove("czeka"); }, 400); } return; }
      dodajOdcinek(r.y, r.x, c.y, c.x, z[2]);
      r.y = c.y; r.x = c.x;
    });
    ustawRobota(false);
    return null;
  }
  function krok(nazwa) {
    if (dwa()) return krokDwa(nazwa);
    var r = stan.robot;
    if (nazwa === "SKRĘĆ W PRAWO") { r.d = KIER[(KIER.indexOf(r.d) + 1) % 4]; r.kat += 90; ustawRobota(); return null; }
    if (nazwa === "SKRĘĆ W LEWO") { r.d = KIER[(KIER.indexOf(r.d) + 3) % 4]; r.kat -= 90; ustawRobota(); return null; }
    if (nazwa === "OBRÓĆ SIĘ") { r.d = KIER[(KIER.indexOf(r.d) + 2) % 4]; r.kat += 180; ustawRobota(); return null; }
    var d = DXY[r.d], ile = nazwa === "SKOCZ" ? 2 : 1;
    if (ile === 2) {
      var srodek = pole(r.y + d[0], r.x + d[1]);
      if (srodek === "L") return "Lawy nie da się przeskoczyć. Trzeba ją obejść.";
      if (srodek === "#") return "Klocka nie da się przeskoczyć.";
      if (srodek === "SCIANA") return BLAD.SCIANA;
      if (srodek !== "K") return "HOP? Tu nie ma kałuży! Skaczemy tylko przez kałużę.";
    }
    var y = r.y + ile * d[0], x = r.x + ile * d[1], t = pole(y, x);
    if (BLAD[t]) return BLAD[t];
    if (/^[a-z]$/.test(t) && stan.gra.slowo) {
      var L = t.toUpperCase(), trzeba = stan.gra.slowo.charAt(stan.litery.length);
      if (!trzeba) return "Słowo " + stan.gra.slowo + " jest już gotowe. Litery " + L + " nie bierz.";
      if (L !== trzeba) return stan.gra.ukryte ? "Litera " + L + " teraz nie pasuje do słowa." : "To litera " + L + ", a teraz trzeba litery " + trzeba + ".";
    }
    if (t === "D") {
      if (!stan.klucze) return "Drzwi są zamknięte. Najpierw weź klucz!";
      stan.klucze--; stan.pola[y][x] = "_"; odswiezPole(y, x);
    }
    dodajOdcinek(r.y, r.x, y, x);
    r.y = y; r.x = x; ustawRobota(ile === 2);
    if (t === "*") { stan.zebrane[y + "-" + x] = true; odswiezPole(y, x); }
    else if (t === "@") { stan.klucze++; zniknij(y, x); }
    else if (/^[1-9]$/.test(t)) { stan.suma += +t; zniknij(y, x); }
    else if (/^[a-z]$/.test(t) && stan.gra.slowo) { stan.litery += t.toUpperCase(); zniknij(y, x); }
    if (/^[1-9a-z]$/.test(t)) rysujLicznik();
    return null;
  }
  function zniknij(y, x) {
    stan.pola[y][x] = ".";
    var el = document.getElementById("p-" + y + "-" + x);
    if (el) { el.classList.add("zebrany"); setTimeout(function () { if (stan.pola[y] && stan.pola[y][x] === ".") odswiezPole(y, x); }, 300 * tempo); }
  }
  // Rozwiązanie dla dorosłego pojawia się dopiero po 2 nieudanych próbach.
  var PROG_PODPOWIEDZI = 2;
  function nieudana() {
    if (wolny()) return; // w Free Style nie ma rozwiązania
    stan.nieudane = (stan.nieudane || 0) + 1;
    if (stan.nieudane >= PROG_PODPOWIEDZI) $("pokazRozw").hidden = false;
  }
  function sukces() {
    var g = stan.gra;
    if (g.freestyle && !g.przyklad) {
      // Free Style: bez punktów i okienka BRAWO, rysunek zostaje na planszy
      var k = stan.trasa.length;
      komunikat("Gotowe! Robot narysował " + k + " " + odmiana(k, "kreskę", "kreski", "kresek") + ".", "dobrze");
      powiedz("gotowe");
      return;
    }
    if (!g.przyklad) zapiszGw(g.id);
    komunikat(g.dwa ? "Brawo! Oba roboty są na metach!" : "Brawo! Robot ma skarb!", "dobrze");
    powiedz(g.slowo ? "brawo! " + g.slowo : "brawo");
    var n = ileKart();
    var karty = n === 1 ? "kartę" : slowoKarty(n);
    var co = g.suma ? "Robot zebrał monety: razem " + g.suma + "." : "Robot zebrał skarb.";
    if (g.slowo) co = "Robot ułożył słowo " + g.slowo + "!";
    if (g.warianty) co = "Program zadziałał za każdym razem!";
    if (g.dwa) co = "Jeden program doprowadził oba roboty do mety!";
    var tekst = co + " Twój program ma " + n + " " + karty + ".", p = g.przyklad ? 0 : punkty(g, n);
    // podejrzane rozwiązanie („Rozwiązanie” po 2 nieudanych próbach) to pomoc: najwyżej 1 gwiazdka w tej grze
    if (stan.pomoc && !g.przyklad) {
      p = 1;
      if (g.najlepiej) zapiszPunkty(g.id, p);
      tekst += " Było podejrzane rozwiązanie, więc tym razem jest 1 gwiazdka. Następnym razem spróbuj bez pomocy!";
    } else if (p) {
      zapiszPunkty(g.id, p);
      tekst += n < g.najlepiej ? " To mniej niż nasze najlepsze rozwiązanie (" + g.najlepiej + ")! Super!"
        : n === g.najlepiej ? " Tyle samo, co najlepsze rozwiązanie!"
        : " Najlepsze rozwiązanie ma " + g.najlepiej + " " + slowoKarty(g.najlepiej) + ". Spróbuj krócej! " + (ma("ZRÓB A") ? "Może przepis A pomoże?" : ma("DOPÓKI") ? "Może pomoże pętla?" : ma("POWTÓRZ") ? "Może pomoże POWTÓRZ?" : "");
    }
    $("brawoGw").textContent = p ? gwiazdki(p) : "★★★";
    $("brawoGw").setAttribute("aria-label", (p || 3) + " " + (p === 1 ? "gwiazdka" : "gwiazdki"));
    $("brawoTekst").textContent = g.przyklad ? g.wynik : tekst.trim();
    $("nastepna").textContent = g.przyklad ? "Wróć do pomocy" : "Następna gra";
    $("brawo").hidden = false;
    $("nastepna").focus();
  }
  function odmiana(n, jeden, kilka, wiele) { return n === 1 ? jeden : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 > 20) ? kilka : wiele); }
  function slowoKarty(n) { return n === 1 ? "karta" : (n % 10 >= 2 && n % 10 <= 4 && (n < 10 || n > 20) ? "karty" : "kart"); }
  function nastepna() {
    $("brawo").hidden = true;
    if (stan.gra.przyklad) { wrocZPrzykladu(); return; }
    if (stan.gra.wlasna) { location.hash = ""; return; } // własna plansza: wracamy do listy „Moje plansze”
    var i = GRY.indexOf(stan.gra), nast = GRY[i + 1];
    if (nast && nast.size === stan.gra.size && nast.poziom === stan.gra.poziom) location.hash = "gra-" + nast.id;
    else location.hash = "";
  }

  // ---------- pomoc: jak działa każda karta, z przykładami (dane w gra/pomoc.js) ----------
  var POMOC = window.POMOC || [], PRZYKLADY = {};
  POMOC.forEach(function (poz) {
    poz.rzeczy.forEach(function (r) {
      var p = r.przyklad; if (!p) return;
      PRZYKLADY[p.id] = {
        id: "przyklad-" + p.id, przyklad: true, poziom: poz.poziom, size: p.plansza.length, nr: 0, tytul: p.tytul,
        opis: r.tekst + " Naciśnij START i patrz!", wynik: p.wynik, plansza: p.plansza, karty: p.karty,
        rozwiazanie: { program: p.program, przepis: p.przepis }, pytania: p.pytania, warianty: p.warianty,
        suma: p.suma, slowo: p.slowo, ukryte: !!p.ukryte, parametr: !!p.parametr, rekurencja: !!p.rekurencja, wymagaj: p.wymagaj, powrot: !!p.powrot, freestyle: !!p.freestyle
      };
      if (!p.przepis) delete PRZYKLADY[p.id].rozwiazanie.przepis;
    });
  });
  var NAZWA_POLA = { "@": "klucz", "D": "drzwi", "?": "niespodzianka" };
  function ikonaPola(t) {
    if (KIER.indexOf(t) >= 0) return '<svg viewBox="0 0 20 20" aria-hidden="true"><g transform="translate(10,10)"><circle r="7.6" fill="#2b6fd6"/><polygon points="0,-5.7 3.8,2.7 -3.8,2.7" fill="#fff"/></g></svg>';
    if (t.length === 1 && KIER2.indexOf(t) >= 0) return '<svg viewBox="0 0 20 20" aria-hidden="true"><g transform="translate(10,10)">' + ksztaltRobota2() + "</g></svg>";
    if (t === "@") return '<svg viewBox="0 0 40 20" aria-hidden="true">' + klucz(0, 0) + rysujPole("D", 20, 0) + "</svg>";
    return '<svg viewBox="0 0 20 20" aria-hidden="true">' + rysujPole(t, 0, 0) + "</svg>";
  }
  // ikona pytania złożonego: obrazek ostatniej części, bez słowa NIE
  function ikonaPytania(q) { return pytanieIkona(q.split(/ I | LUB /).pop().replace(/^NIE /, "")); }
  function kartaPomocy(k) {
    return '<span class="karta mala" style="color:' + KOLOR[k] + '">' + ikona(k) + "<span>" + NAPIS[k].join("<br>") + "</span></span>";
  }
  function znakRzeczy(r) {
    if (r.karta) return (r.karty || [r.karta]).map(kartaPomocy).join("");
    if (r.liczba) return '<span class="liczba mala">' + (typeof r.liczba === "string" ? r.liczba : "3") + "</span>";
    if (r.pytanie) return '<span class="pytanie">' + ikonaPytania(r.pytanie) + "<span>" + r.pytanie + "</span></span>";
    if (r.pole) return '<span class="pole-ikona">' + ikonaPola(r.pole) + "</span>";
    if (r.kursor) return '<span class="kursor-pomoc" aria-hidden="true"><span class="poczatek">▶</span><span class="kursor"></span></span>';
    if (r.najlepiej) return '<span class="licznik-pomoc">Karty: 5 · najlepiej 4 <b class="pkt">★★☆</b></span>';
    return "";
  }
  function przykladHTML(p, poziom) {
    var tok = function (c) { return tokenZDanych(c); };
    parametrWidoku = !!p.parametr;
    var prog = (p.przepis ? '<div class="rz"><b>Przepis A:</b> ' + rysujKarty(p.przepis.map(tok), "x") + "</div>" : "") +
      '<div class="rz">' + (p.przepis ? "<b>Program:</b> " : "") + rysujKarty(p.program.map(tok), "x") + "</div>";
    parametrWidoku = null;
    return '<div class="pk-przyklad"><svg class="mini" data-przyklad="' + p.id + '" role="img" aria-label="Plansza przykładu"></svg>' +
      '<div class="pk-prog"><div class="male">Przykład: ' + p.tytul + (p.warianty ? " (pole ? za każdym razem inne)" : "") + "</div>" + prog +
      '<p class="pk-wynik">' + p.wynik + "</p>" +
      '<button class="btn wyprobuj" data-przyklad="' + p.id + '" data-poziom="' + poziom + '">▶ Wypróbuj</button></div></div>';
  }
  function rysujPomoc(poziom) {
    var poz = POMOC.filter(function (x) { return x.poziom === poziom; })[0] || POMOC[0];
    if (!poz) return;
    stan.poziomPomocy = poz.poziom;
    $("pomocTaby").innerHTML = POMOC.map(function (x) {
      return '<button class="tab" role="tab" data-poziom="' + x.poziom + '" aria-selected="' + (x.poziom === poz.poziom) + '">' + (x.nazwa || "Poziom " + x.poziom) + "</button>";
    }).join("");
    var h = '<p class="pk-wstep">' + (poz.dla ? "<b>" + (poz.nazwa || "Poziom " + poz.poziom) + ", " + poz.dla + ".</b> " : "") + poz.wstep + "</p>";
    poz.rzeczy.forEach(function (r) {
      h += '<article class="pk"><div class="pk-glowa">' + znakRzeczy(r) + "<h4>" + (r.nazwa || r.karta) + "</h4></div>" +
        "<p>" + r.tekst + "</p>" + (r.przyklad ? przykladHTML(r.przyklad, poz.poziom) : "") + "</article>";
    });
    if (poz.pytania) {
      h += '<h3 class="pk-dzial">Pytania</h3><div class="pk-siatka">' + poz.pytania.map(function (q) {
        return '<div class="pk-maly"><span class="pytanie">' + ikonaPytania(q.q) + "<span>" + q.q + "</span></span><p>" + q.tekst + "</p></div>";
      }).join("") + "</div>";
    }
    if (poz.pola) {
      h += '<h3 class="pk-dzial">Pola na planszy</h3><div class="pk-siatka">' + poz.pola.map(function (f) {
        return '<div class="pk-maly"><span class="pole-ikona">' + ikonaPola(f.pole) + "</span><p><b>" + f.nazwa + ".</b> " + f.tekst + "</p></div>";
      }).join("") + "</div>";
    }
    if (poz.przyciski) {
      h += '<h3 class="pk-dzial">Układanie programu</h3><ul class="pk-lista">' +
        "<li>Dotknij karty w programie, żeby ją wybrać. Nowa karta stanie zaraz za nią. Liczba zmienia wybraną kartę.</li>" +
        "<li>Czerwony ✕ przy wybranej karcie usuwa ją. Przycisk ▶ na początku wstawia kartę na sam początek.</li>" +
        "<li><b>START</b> uruchamia robota. <b>Na start</b> stawia go z powrotem. <b>Wyczyść</b> zabiera wszystkie karty.</li>" +
        "<li><b>Czytaj</b>: robot czyta karty na głos. <b>Debug</b>: robot idzie karta po karcie, a ty mówisz ✓ zostaw albo ✗ usuń.</li>" +
        "<li>Po dwóch nieudanych próbach pojawia się żarówka z rozwiązaniem dla dorosłego. Kto je podejrzy, dostaje w tej grze tylko 1 gwiazdkę.</li></ul>";
    }
    $("pomocTresc").innerHTML = h;
    $("pomocTresc").querySelectorAll("svg.mini").forEach(function (svg) {
      var g = PRZYKLADY[svg.dataset.przyklad];
      rysujPlansze(svg, plansza(g), false);
    });
    $("pomocTresc").scrollTop = 0;
  }
  function otworzPomoc(poziom) {
    if (stan.odpowiedz || stan.biegnie) przerwij();
    rysujPomoc(poziom != null ? poziom : (stan.gra ? stan.gra.poziom : stan.poziom));
    var d = $("pomoc");
    if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute("open", "");
    var tab = $("pomocTaby").querySelector('[aria-selected="true"]');
    if (tab && tab.scrollIntoView) tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function zamknijPomoc() { var d = $("pomoc"); if (d.close) d.close(); else d.removeAttribute("open"); }
  function otworzPrzyklad(g) {
    otworzGre(g);
    stan.obszary = { program: g.rozwiazanie.program.map(tokenZDanych), przepis: (g.rozwiazanie.przepis || []).map(tokenZDanych) };
    stan.wybrana = { program: stan.obszary.program.length - 1, przepis: -1 }; stan.kursor = { program: null, przepis: null }; stan.obszar = "program";
    rysujProgram(); naStart();
    komunikat("Program jest gotowy. Naciśnij START!", "");
  }
  function wyprobuj(id, poziom) {
    var g = stan.gra && !stan.gra.przyklad ? stan.gra : null;
    if (!stan.gra || !stan.gra.przyklad) {
      stan.schowek = g ? { id: g.id, obszary: stan.obszary, wybrana: stan.wybrana, kursor: stan.kursor, obszar: stan.obszar, hash: g.hash || (g.freestyle ? g.id : "gra-" + g.id), poziom: poziom, pomoc: false }
                       : { id: null, hash: window.Edytor && window.Edytor.otwarty() ? location.hash.slice(1) : "", poziom: poziom, pomoc: false };
    } else if (stan.schowek) stan.schowek.poziom = poziom;
    zamknijPomoc();
    if (location.hash === "#przyklad-" + id) otworzPrzyklad(PRZYKLADY[id]);
    else location.hash = "przyklad-" + id;
  }
  function wrocZPrzykladu() {
    var s = stan.schowek;
    if (!s) { location.hash = ""; return; }
    s.pomoc = true;
    location.hash = s.hash;
  }

  // ---------- ekrany i nawigacja ----------
  function pokazStart() {
    przerwij(); stan.gra = null;
    $("ekranStart").hidden = false; $("ekranGra").hidden = true; $("ekranEdytor").hidden = true; $("doListy").hidden = true; document.body.classList.remove("w-grze"); $("brawo").hidden = true;
    rysujListe();
    if (window.Edytor) window.Edytor.naStart();
  }
  function trasa() {
    var h = location.hash.replace("#", "");
    // edytor własnych plansz (gra/edytor.js): #edytor-…, #moja-…, #plansza-…
    if (window.Edytor && window.Edytor.trasa(h)) {
      if (stan.gra) przywrocSchowek(stan.gra);
      else if (stan.schowek && stan.schowek.id === null && stan.schowek.pomoc) { var pz = stan.schowek.poziom; stan.schowek = null; otworzPomoc(pz); }
      return;
    }
    var m = h.match(/^gra-(\d+-\d+(?:-\d+)?)$/), p = h.match(/^przyklad-([a-z0-9-]+)$/), f = h.match(/^free-(\d+)$/);
    if (f && ROZMIARY.indexOf(+f[1]) >= 0 && dozwolony(+f[1])) { var gf = graFree(+f[1]); otworzGre(gf); przywrocSchowek(gf); }
    else if (m) { otworz(m[1]); if (stan.gra) zapiszWybor(); }
    else if (p && PRZYKLADY[p[1]]) otworzPrzyklad(PRZYKLADY[p[1]]);
    else { pokazStart(); if (stan.schowek && stan.schowek.id === null && stan.schowek.pomoc) { var poz = stan.schowek.poziom; stan.schowek = null; otworzPomoc(poz); } }
  }
  function rysujPaleteKart() {
    var karty = stan.gra ? stan.gra.karty : RUCH;
    $("karty").innerHTML = karty.map(function (k) {
      return '<button class="karta" data-k="' + k + '" style="color:' + KOLOR[k] + '" aria-label="' + k + '">' + ikona(k) + "<span>" + NAPIS[k].join("<br>") + "</span></button>";
    }).join("");
    $("karty").classList.toggle("duzo", karty.length > 5);
  }

  function init() {
    wczytajWybor();
    $("liczby").innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, "N", "M"].map(function (n) { return '<button class="liczba" data-n="' + n + '" aria-label="' + (n === 0 ? "zero" : n === "N" || n === "M" ? n + " razy" : SLOWO[n] + " razy") + '"' + (n === 0 || n === "N" || n === "M" || n > 6 ? " hidden" : "") + ">" + n + "</button>"; }).join("");
    $("poziomyTaby").innerHTML = poziomy().map(function (p) { return '<button class="tab" role="tab" data-poziom="' + p + '" aria-selected="false">Poziom ' + p + "</button>"; }).join("");
    $("karty").addEventListener("click", function (e) { var b = e.target.closest(".karta"); if (b) dodaj(b.dataset.k); });
    $("liczby").addEventListener("click", function (e) { var b = e.target.closest(".liczba"); if (b) liczba(b.dataset.n === "N" || b.dataset.n === "M" ? b.dataset.n : +b.dataset.n); });
    $("pytania").addEventListener("click", function (e) { var b = e.target.closest(".pytanie"); if (b) pytanie(b.dataset.q); });
    function klikProgram(e) {
      if (stan.biegnie) return;
      var u = e.target.closest(".usun"); if (u) { usun(u.dataset.a, +u.dataset.usun); return; }
      var b = e.target.closest("[data-a]");
      var ob = e.currentTarget.id === "przepis" ? "przepis" : "program";
      if (b && b.dataset.miejsce !== undefined) { postawKursor(ob, +b.dataset.miejsce); return; }
      if (b && b.dataset.id) { var i = stan.obszary[ob].map(function (c) { return String(c.id); }).indexOf(b.dataset.id); wybierz(ob, i); return; }
      // puste miejsce za kartami: kursor na koniec
      if (e.target === e.currentTarget || e.target.classList.contains("pusto")) { postawKursor(ob, stan.obszary[ob].length); return; }
      if (stan.obszar !== ob) { stan.obszar = ob; rysujProgram(); }
    }
    $("program").addEventListener("click", klikProgram);
    $("przepis").addEventListener("click", klikProgram);
    $("start").addEventListener("click", uruchom);
    $("debugTak").addEventListener("click", function () { odpowiedz(true); });
    $("debugNie").addEventListener("click", function () { odpowiedz(false); });
    $("odNowa").addEventListener("click", function () { if (stan.odpowiedz || stan.biegnie) przerwij(); naStart(); rysujProgram(); komunikat("", ""); });
    $("wyczysc").addEventListener("click", function () {
      if (stan.odpowiedz || stan.biegnie) przerwij();
      stan.obszary = { program: [], przepis: [] }; stan.wybrana = { program: -1, przepis: -1 }; stan.kursor = { program: null, przepis: null }; stan.obszar = "program";
      rysujProgram(); naStart(); komunikat("", "");
    });
    $("pokazRozw").addEventListener("click", function () { $("rozw").hidden = !$("rozw").hidden; if (!$("rozw").hidden) { stan.pomoc = true; rysujLicznik(); } });
    $("lista").addEventListener("click", function (e) { var b = e.target.closest(".kafel"); if (b) location.hash = "gra-" + b.dataset.id; });
    ROZMIARY.forEach(function (r) { $("tab" + r).addEventListener("click", function () { stan.rozmiar = r; zapiszWybor(); rysujListe(); }); });
    $("poziomyTaby").addEventListener("click", function (e) { var b = e.target.closest(".tab[data-poziom]"); if (b) { stan.poziom = +b.dataset.poziom; zapiszWybor(); rysujListe(); } });
    $("doListy").addEventListener("click", function () { location.hash = ""; });
    // Dwa roboty: poziom 1, wybrana plansza i przewinięcie do zestawu z dwoma robotami
    $("dwaTaby").addEventListener("click", function (e) {
      var b = e.target.closest("[data-dwa]"); if (!b) return;
      var r = +b.dataset.dwa, g = GRY.filter(function (x) { return x.dwa && x.size === r; })[0];
      if (!g) return;
      stan.poziom = g.poziom; stan.rozmiar = r; zapiszWybor(); rysujListe();
      var el = $("zestaw-" + g.poziom + "-" + g.zestaw);
      if (el) { el.classList.add("wyroznij"); if (el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
    $("freeTaby").addEventListener("click", function (e) { var b = e.target.closest("[data-free]"); if (b) location.hash = "free-" + b.dataset.free; });
    $("grajTeraz").addEventListener("click", function () {
      var gw = wczytajGw();
      var tu = GRY.filter(function (g) { return g.size === stan.rozmiar && g.poziom === stan.poziom; });
      var pierwsza = tu.filter(function (g) { return gw.indexOf(g.id) < 0; })[0] || tu[0] || GRY[0];
      location.hash = "gra-" + pierwsza.id;
    });
    $("nastepna").addEventListener("click", nastepna);
    $("pomocBtn").addEventListener("click", function () { otworzPomoc(window.Edytor && window.Edytor.otwarty() ? -1 : undefined); });
    $("pomocZamknij").addEventListener("click", zamknijPomoc);
    $("pomoc").addEventListener("click", function (e) {
      if (e.target === $("pomoc")) { zamknijPomoc(); return; }
      var t = e.target.closest(".tab[data-poziom]"); if (t) { rysujPomoc(+t.dataset.poziom); return; }
      var w = e.target.closest(".wyprobuj"); if (w) wyprobuj(w.dataset.przyklad, +w.dataset.poziom);
    });
    $("jeszczeRaz").addEventListener("click", function () { $("brawo").hidden = true; naStart(); });
    window.addEventListener("hashchange", trasa);
    function zmianaEkranu() {
      if (stan.gra && !$("ekranGra").hidden && !dozwolony(stan.gra.size)) location.hash = "";
      else if (!$("ekranStart").hidden) rysujListe();
    }
    if (KOMPUTER.addEventListener) KOMPUTER.addEventListener("change", zmianaEkranu);
    else if (KOMPUTER.addListener) KOMPUTER.addListener(zmianaEkranu);
    // podgląd na stronie startowej
    var demo = GRY.filter(function (g) { return g.id === "5-21"; })[0] || GRY[0];
    if (demo) {
      $("demo").innerHTML = '<svg viewBox="0 0 108 108"></svg>';
      rysujPlansze($("demo").firstChild, plansza(demo), false);
    }
    trasa();
  }
  // do testów: tempo 0 = bez animacji; ustawProgram wkłada rozwiązanie gry do programu
  // (edytor własnych plansz, gra/edytor.js, używa też rysowania planszy i otwierania gry)
  window.RobotGra = {
    rysujPlansze: rysujPlansze, rysujPole: rysujPole, rysujKarty: rysujKarty, tokenZDanych: tokenZDanych, otworzGre: otworzGre,
    przerwij: przerwij, dozwolony: dozwolony, maxLiczba: maxLiczba, ROZMIARY: ROZMIARY, RUCH: RUCH,
    zamknijGre: function () { przerwij(); stan.gra = null; $("ekranStart").hidden = true; $("ekranGra").hidden = true; $("doListy").hidden = false; $("brawo").hidden = true; document.body.classList.remove("w-grze"); },
    ustawTempo: function (t) { tempo = t; },
    ustawProgram: function (rozw) {
      stan.obszary = { program: rozw.program.map(tokenZDanych), przepis: (rozw.przepis || []).map(tokenZDanych) };
      stan.wybrana = { program: stan.obszary.program.length - 1, przepis: -1 }; stan.kursor = { program: null, przepis: null }; stan.obszar = "program";
      rysujProgram(); naStart();
    },
    stan: stan,
    przyklady: function () { return Object.keys(PRZYKLADY); },
    pomoc: otworzPomoc
  };
  init();
})();
