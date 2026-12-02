// Edytor własnych plansz: dziecko samo buduje planszę (robot, skarb, klocek, lawa, kałuża, monety,
// litery, klucz i drzwi), a potem rzuca nią wyzwanie innej osobie, która gra na niej w zwykłej grze.
// Przeszukiwanie wszerz (BFS) sprawdza, czy planszę da się przejść kartami poziomu 1, i liczy
// najlepsze rozwiązanie (najmniej kart), od którego zależą gwiazdki. Plansze są zapisane
// w przeglądarce (localStorage „rip-moje-plansze”), a link #plansza-<kod> niesie całą planszę w adresie.
// Adresy: #edytor-<id> (edycja zapisanej planszy), #moja-<id> (gra na zapisanej planszy),
// #plansza-<kod> (gra na planszy z linku). Plik ładuje się przed gra/gra.js, a funkcje gry
// (rysowanie, otwieranie gry) bierze z window.RobotGra dopiero przy użyciu.
(function () {
  "use strict";
  var KLUCZ = "rip-moje-plansze";
  var KIER = "^>v<";
  var DXY = { "^": [-1, 0], ">": [0, 1], "v": [1, 0], "<": [0, -1] };
  var MAX_RZECZY = 20, MAX_STANOW = 400000;
  var NARZEDZIA = [
    { t: "^", nazwa: "Robot" }, { t: "*", nazwa: "Skarb" }, { t: "#", nazwa: "Klocek" }, { t: "L", nazwa: "Lawa" },
    { t: "K", nazwa: "Kałuża" }, { t: "3", nazwa: "Moneta", typ: "moneta" }, { t: "k", nazwa: "Litera", typ: "litera" },
    { t: "@", nazwa: "Klucz" }, { t: "D", nazwa: "Drzwi" }, { t: ".", nazwa: "Gumka" }
  ];
  var PODPOWIEDZ = {
    "^": "Dotknij pola: tu robot zaczyna. Dotknij robota jeszcze raz, a obróci się w prawo.",
    "*": "Skarb: robot musi zebrać wszystkie gwiazdki.",
    "#": "Klocek: tu nie wolno wejść. Przeciągnij palcem, żeby postawić cały mur.",
    "L": "Lawa: nie wolno wejść ani przeskoczyć. Trzeba ją obejść.",
    "K": "Kałuża: trzeba ją przeskoczyć kartą SKOCZ.",
    "3": "Moneta z liczbą. Dotknij monety jeszcze raz, a liczba urośnie.",
    "k": "Litery słowa: kładź je po kolei. Robot musi je zebrać w tej kolejności.",
    "@": "Klucz otwiera jedne drzwi. Robot bierze klucz, gdy na nim stanie.",
    "D": "Drzwi: robot przejdzie tylko z kluczem.",
    ".": "Gumka zdejmuje to, co stoi na polu."
  };
  var $ = function (id) { return document.getElementById(id); };
  function RG() { return window.RobotGra; }
  var ed = { wpis: null, narzedzie: "#", moneta: 3, litera: 0, droga: false, wynik: null, ostatnie: null, maluje: false, usun: false, czasomierz: 0 };

  // ---------- pamięć w przeglądarce ----------
  function wczytaj() { try { var l = JSON.parse(localStorage.getItem(KLUCZ) || "[]"); return Array.isArray(l) ? l.filter(function (w) { return w && w.id && sprawdzDane(w.d); }) : []; } catch (e) { return []; } }
  function zapiszListe(l) { try { localStorage.setItem(KLUCZ, JSON.stringify(l)); } catch (e) { /* bez zapisu */ } }
  function znajdz(id) { return wczytaj().filter(function (w) { return w.id === id; })[0] || null; }
  function zapiszWpis(w) {
    var l = wczytaj(), i = l.map(function (x) { return x.id; }).indexOf(w.id);
    w.czas = Date.now();
    if (i >= 0) l[i] = w; else l.unshift(w);
    zapiszListe(l);
  }
  function wczytajPunkty() { try { return JSON.parse(localStorage.getItem("rip-punkty") || "{}") || {}; } catch (e) { return {}; } }

  // ---------- dane planszy i kod do linku ----------
  // d = { t: tytuł, a: autor, r: ["..^..", …] (wiersze bez spacji), w: słowo, s: suma monet, p: wróć na START, k: pętla POWTÓRZ }
  var POLA = /^[.^>v<*#LK@D1-9a-uw-z]$/;
  function sprawdzDane(d) {
    if (!d || !Array.isArray(d.r)) return false;
    var n = d.r.length;
    if ([5, 7, 9, 11, 13].indexOf(n) < 0) return false;
    var roboty = 0;
    for (var y = 0; y < n; y++) {
      if (typeof d.r[y] !== "string" || d.r[y].length !== n) return false;
      for (var x = 0; x < n; x++) { var t = d.r[y][x]; if (!POLA.test(t)) return false; if (KIER.indexOf(t) >= 0) roboty++; }
    }
    return roboty === 1;
  }
  function doBase64(s) {
    var b = new TextEncoder().encode(s), bin = "";
    for (var i = 0; i < b.length; i++) bin += String.fromCharCode(b[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function zBase64(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s), b = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(b);
  }
  function czyste(d) {
    var o = { t: (d.t || "").slice(0, 40), r: d.r.slice() };
    if (d.a) o.a = d.a.slice(0, 30);
    if (d.w) o.w = d.w;
    if (d.s) o.s = d.s;
    if (d.p) o.p = 1;
    if (d.k) o.k = 1;
    return o;
  }
  function kod(d) { return doBase64(JSON.stringify(czyste(d))); }
  function zKodu(k) {
    try {
      var d = JSON.parse(zBase64(k));
      if (!sprawdzDane(d)) return null;
      d.t = String(d.t || "Plansza z linku").slice(0, 40); d.a = d.a ? String(d.a).slice(0, 30) : "";
      d.w = czysteSlowo(d.w || ""); d.s = Math.max(0, Math.min(99, +d.s || 0)); d.p = !!d.p; d.k = !!d.k;
      return d;
    } catch (e) { return null; }
  }
  // słowo: litery A–Z bez V (v na planszy to robot) i bez polskich znaków
  function czysteSlowo(w) {
    return String(w).toUpperCase().replace(/[ĄĆĘŁŃÓŚŹŻ]/g, function (c) { return "ACELNOSZZ"["ĄĆĘŁŃÓŚŹŻ".indexOf(c)]; }).replace(/[^A-UW-Z]/g, "").slice(0, 12);
  }
  function skrot(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function nowaPlansza(n, nr) {
    var r = [], s = Math.floor(n / 2);
    for (var y = 0; y < n; y++) { var w = ""; for (var x = 0; x < n; x++) w += y === n - 1 && x === s ? "^" : y === 0 && x === s ? "*" : "."; r.push(w); }
    return { t: "Moja plansza " + nr, a: "", r: r, w: "", s: 0, p: false, k: false };
  }
  function monety(d) { var s = 0; d.r.join("").replace(/[1-9]/g, function (c) { s += +c; return c; }); return s; }
  function maMonety(d) { return /[1-9]/.test(d.r.join("")); }
  function maLitery(d) { return /[a-uw-z]/.test(d.r.join("")); }
  function suma(d) { return maMonety(d) ? (d.s || monety(d)) : 0; }

  // ---------- przeszukiwanie wszerz: najmniej kart IDŹ / SKRĘĆ / OBRÓĆ SIĘ / SKOCZ ----------
  // Te same zasady co w gra/gra.js: lawa, kałuża i klocek zatrzymują robota, SKOCZ tylko nad kałużą,
  // drzwi otwiera klucz, litery po kolei (inna litera to błąd), monety razem dokładnie tyle, ile suma.
  function rozwiaz(d) {
    var rows = d.r, n = rows.length, slowo = d.w || "", sm = suma(d), maxN = Math.max(6, n - 1);
    var rzeczy = [], nr = [], sy = 0, sx = 0, sd = "^", y, x;
    for (y = 0; y < n; y++) {
      nr.push([]);
      for (x = 0; x < n; x++) {
        var t = rows[y][x];
        if (KIER.indexOf(t) >= 0) { sy = y; sx = x; sd = t; }
        var licz = t === "*" || t === "@" || t === "D" || /[1-9]/.test(t) || (slowo && /[a-z]/.test(t) && t !== "v");
        nr[y].push(licz ? rzeczy.length : -1);
        if (licz) rzeczy.push(t);
      }
    }
    if (rzeczy.length > MAX_RZECZY) return { blad: "Na planszy jest za dużo rzeczy do zbierania (najwyżej " + MAX_RZECZY + "): skarbów, monet, liter, kluczy i drzwi." };
    var gwiazdy = 0;
    rzeczy.forEach(function (t, i) { if (t === "*") gwiazdy += 1 << i; });
    function info(m) {
      var o = { klucze: 0, suma: 0, lit: 0 };
      for (var i = 0; i < rzeczy.length; i++) if (m & (1 << i)) {
        var t = rzeczy[i];
        if (t === "@") o.klucze++; else if (t === "D") o.klucze--; else if (/[1-9]/.test(t)) o.suma += +t; else if (t !== "*") o.lit++;
      }
      return o;
    }
    function wolne(y, x) { return y >= 0 && x >= 0 && y < n && x < n && "LK#".indexOf(rows[y][x]) < 0; }
    // robot wchodzi na pole: nowa maska albo -1, gdy nie wolno
    function wejdz(y, x, m) {
      if (!wolne(y, x)) return -1;
      var i = nr[y][x];
      if (i < 0 || m & (1 << i)) return m;
      var t = rzeczy[i], o = info(m);
      if (t === "D" && o.klucze <= 0) return -1;
      if (/[1-9]/.test(t) && o.suma + +t > sm) return -1;
      if (/[a-z]/.test(t) && (o.lit >= slowo.length || t.toUpperCase() !== slowo[o.lit])) return -1;
      return m | (1 << i);
    }
    function cel(y, x, m) {
      if ((m & gwiazdy) !== gwiazdy) return false;
      var o = info(m);
      if (slowo && o.lit < slowo.length) return false;
      if (sm && o.suma !== sm) return false;
      return !d.p || (y === sy && x === sx);
    }
    function klucz(y, x, k, m) { return ((m * 4 + k) * n + y) * n + x; }
    var start = { y: sy, x: sx, k: KIER.indexOf(sd), m: 0 }, prev = {}, q = [start], glowa = 0, ile = 1;
    prev[klucz(sy, sx, start.k, 0)] = null;
    while (glowa < q.length) {
      var s = q[glowa++];
      if (cel(s.y, s.x, s.m)) {
        var prog = [], kl = klucz(s.y, s.x, s.k, s.m);
        while (prev[kl]) { prog.push(prev[kl].karta); kl = prev[kl].z; }
        return { program: prog.reverse(), start: { y: sy, x: sx, k: KIER.indexOf(sd) } };
      }
      var ruchy = [], dd = DXY[KIER[s.k]], cy, cx, cm, i;
      [[1, "SKRĘĆ W PRAWO"], [3, "SKRĘĆ W LEWO"], [2, "OBRÓĆ SIĘ"]].forEach(function (o) { ruchy.push({ y: s.y, x: s.x, k: (s.k + o[0]) % 4, m: s.m, karta: [o[1], 1] }); });
      for (cy = s.y, cx = s.x, cm = s.m, i = 1; i <= maxN; i++) {
        cy += dd[0]; cx += dd[1]; cm = wejdz(cy, cx, cm);
        if (cm < 0) break;
        ruchy.push({ y: cy, x: cx, k: s.k, m: cm, karta: ["IDŹ", i] });
      }
      for (cy = s.y, cx = s.x, cm = s.m, i = 1; i <= maxN; i++) {
        var sry = cy + dd[0], srx = cx + dd[1];
        if (sry < 0 || srx < 0 || sry >= n || srx >= n || rows[sry][srx] !== "K") break;
        cy += 2 * dd[0]; cx += 2 * dd[1]; cm = wejdz(cy, cx, cm);
        if (cm < 0) break;
        ruchy.push({ y: cy, x: cx, k: s.k, m: cm, karta: ["SKOCZ", i] });
      }
      var z = klucz(s.y, s.x, s.k, s.m);
      for (var j = 0; j < ruchy.length; j++) {
        var r = ruchy[j], kr = klucz(r.y, r.x, r.k, r.m);
        if (kr in prev) continue;
        prev[kr] = { z: z, karta: r.karta };
        q.push(r);
        if (++ile > MAX_STANOW) return { blad: "Ta plansza jest za trudna do sprawdzenia. Zabierz kilka rzeczy do zbierania." };
      }
    }
    return { brak: true };
  }
  // pola, po których idzie robot, gdy wykona program (do rysowania drogi w edytorze)
  function drogaProgramu(start, program) {
    var y = start.y, x = start.x, k = start.k, kroki = [];
    program.forEach(function (c) {
      for (var i = 0; i < (c[1] || 1); i++) {
        if (c[0] === "SKRĘĆ W PRAWO") k = (k + 1) % 4;
        else if (c[0] === "SKRĘĆ W LEWO") k = (k + 3) % 4;
        else if (c[0] === "OBRÓĆ SIĘ") k = (k + 2) % 4;
        else { var d = DXY[KIER[k]], o = c[0] === "SKOCZ" ? 2 : 1; kroki.push([y, x, y + o * d[0], x + o * d[1]]); y += o * d[0]; x += o * d[1]; }
      }
    });
    return kroki;
  }
  // co jest nie tak z planszą (null = można grać)
  function sprawdz(d) {
    var wszystko = d.r.join("");
    if (!/[*1-9]/.test(wszystko) && !(d.w && maLitery(d))) return { blad: "Postaw skarb, monety albo litery słowa. Robot musi mieć cel." };
    if (maLitery(d) && !d.w) return { blad: "Na planszy są litery. Wpisz słowo, które robot ma z nich ułożyć, albo zabierz litery gumką." };
    if (d.w) {
      var brak = d.w.split("").filter(function (l, i, a) {
        return (wszystko.split(l.toLowerCase()).length - 1) < a.filter(function (b) { return b === l; }).length;
      })[0];
      if (brak) return { blad: "W słowie " + d.w + " jest litera " + brak + ", a na planszy jej brakuje. Połóż ją narzędziem Litera." };
    }
    if (maMonety(d) && d.s > monety(d)) return { blad: "Wszystkie monety dają razem " + monety(d) + ", a suma ma być " + d.s + ". Dołóż monety albo zmniejsz sumę." };
    var w = rozwiaz(d);
    if (w.blad) return w;
    if (w.brak) {
      var co = [];
      if (/\*/.test(wszystko)) co.push("zebrać wszystkich skarbów");
      if (maMonety(d)) co.push("zebrać monet razem " + suma(d));
      if (d.w) co.push("ułożyć słowa " + d.w);
      return { blad: "Robot nie da rady " + (co.length ? co.join(" i ") : "przejść tej planszy") + (d.p ? " i wrócić na START" : "") + ". Coś zagradza drogę albo brakuje klucza." };
    }
    return w;
  }

  // ---------- gra na własnej planszy ----------
  function opisGry(d) {
    var co = [];
    if (/\*/.test(d.r.join(""))) co.push("zbierz wszystkie skarby");
    if (d.w) co.push("ułóż słowo " + d.w);
    if (maMonety(d)) co.push("zbierz monety: razem dokładnie " + suma(d));
    var t = co.length ? co.join(", ") : "dojdź do celu";
    t = t.charAt(0).toUpperCase() + t.slice(1) + (d.p ? ", a potem wróć na START." : ".");
    if (/@/.test(d.r.join(""))) t += " Klucz otwiera drzwi.";
    return (d.a ? "Wyzwanie od: " + d.a + ". " : "") + t;
  }
  function graZDanych(d, hash) {
    var w = rozwiaz(d), k = kod(d), ok = w && w.program;
    var karty = RG().RUCH.slice();
    if (d.k) karty.push("POWTÓRZ");
    var g = {
      id: "moja-" + skrot(k), wlasna: true, hash: hash, poziom: d.k ? 2 : 1, size: d.r.length, nr: 0, tytul: d.t || "Moja plansza",
      opis: opisGry(d), plansza: d.r.map(function (r) { return r.split("").join(" "); }), karty: karty,
      rozwiazanie: { program: ok ? w.program : [] }, kod: k, dane: d
    };
    if (ok) g.najlepiej = w.program.length;
    if (maMonety(d)) g.suma = suma(d);
    if (d.w) g.slowo = d.w;
    if (d.p) g.powrot = true;
    return g;
  }
  function graj(d, hash) {
    var g = graZDanych(d, hash);
    if (!RG().dozwolony(g.size)) { location.hash = ""; return; }
    RG().otworzGre(g);
  }

  // ---------- trasy (adresy) ----------
  var otwarty = false;
  function trasa(h) {
    otwarty = false;
    var m;
    if ((m = h.match(/^edytor-([a-z0-9]+)$/))) {
      var w = znajdz(m[1]);
      if (!w) { location.hash = ""; return true; }
      otworzEdytor(w);
      return true;
    }
    if ((m = h.match(/^moja-([a-z0-9]+)$/))) {
      var wp = znajdz(m[1]);
      if (!wp) { location.hash = ""; return true; }
      graj(wp.d, h);
      return true;
    }
    if ((m = h.match(/^plansza-([A-Za-z0-9_-]+)$/))) {
      var d = zKodu(m[1]);
      if (!d) { location.hash = ""; return true; }
      graj(d, h);
      return true;
    }
    return false;
  }

  // ---------- ekran startowy: ramka „Moje plansze” ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function naStart() {
    var l = wczytaj(), pun = wczytajPunkty(), el = $("mojeLista");
    if (!el) return;
    el.innerHTML = l.map(function (w) {
      var p = pun["moja-" + skrot(kod(w.d))], n = w.d.r.length, ukryj = !RG().dozwolony(n);
      return '<div class="moja' + (ukryj ? " moja-duza" : "") + '"><button class="kafel" data-moja="' + w.id + '"' + (ukryj ? " disabled" : "") + '><span class="nr"><svg viewBox="0 0 ' + (n * 20 + 8) + " " + (n * 20 + 8) + '" data-mini="' + w.id + '" aria-hidden="true"></svg></span>' +
        '<span class="t">' + esc(w.d.t || "Moja plansza") + '</span><span class="s">' + n + " × " + n + (p ? ' <span class="pkt">' + "★★★".slice(0, p) + "☆☆☆".slice(0, 3 - p) + "</span>" : "") + "</span></button>" +
        '<button class="btn male-btn" data-edytuj="' + w.id + '"' + (ukryj ? " disabled" : "") + ">Edytuj</button></div>";
    }).join("");
    el.querySelectorAll("svg[data-mini]").forEach(function (svg) {
      var w = znajdz(svg.dataset.mini);
      if (w) RG().rysujPlansze(svg, w.d.r.map(function (r) { return r.split(""); }), false);
    });
    $("mojePusto").hidden = l.length > 0;
    $("mojeKod").value = ""; $("mojeKodBlad").hidden = true;
  }
  function nowa() {
    var nr = wczytaj().length + 1, w = { id: "p" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), d: nowaPlansza(7, nr) };
    if (!RG().dozwolony(7)) w.d = nowaPlansza(5, nr);
    zapiszWpis(w);
    location.hash = "edytor-" + w.id;
  }
  function otworzZKodu() {
    var t = $("mojeKod").value.trim(), m = t.match(/plansza-([A-Za-z0-9_-]+)/), k = m ? m[1] : t.replace(/^#/, "");
    var d = k && zKodu(k);
    if (!d) { $("mojeKodBlad").hidden = false; return; }
    location.hash = "plansza-" + k;
  }

  // ---------- edytor ----------
  function otworzEdytor(w) {
    RG().zamknijGre();
    otwarty = true;
    ed.wpis = w; ed.droga = false; ed.litera = 0;
    if (!RG().dozwolony(w.d.r.length)) { location.hash = ""; return; }
    $("ekranEdytor").hidden = false;
    $("edTytul").value = w.d.t || ""; $("edAutor").value = w.d.a || ""; $("edSlowo").value = w.d.w || "";
    $("edPowrot").checked = !!w.d.p; $("edPetla").checked = !!w.d.k;
    $("edUdostepnij").hidden = true; $("edUsun").textContent = "Usuń"; $("edUsun").dataset.pewno = "";
    rysujNarzedzia(); rysujRozmiary(); odswiez();
    window.scrollTo(0, 0);
  }
  function d() { return ed.wpis.d; }
  function zmiana(odRazu) {
    zapiszWpis(ed.wpis);
    clearTimeout(ed.czasomierz);
    if (odRazu) odswiez(); else { rysujEdPlansze(); ed.czasomierz = setTimeout(odswiez, 160); }
  }
  function rysujRozmiary() {
    var n = d().r.length;
    $("edRozmiary").innerHTML = RG().ROZMIARY.filter(RG().dozwolony).map(function (r) {
      return '<button class="tab" data-rozmiar="' + r + '" aria-selected="' + (r === n) + '">' + r + " × " + r + "</button>";
    }).join("");
  }
  function rysujNarzedzia() {
    var RP = RG().rysujPole;
    $("edNarzedzia").innerHTML = NARZEDZIA.map(function (o) {
      var t = o.typ === "moneta" ? String(ed.moneta) : o.t, ik;
      if (o.t === "^") ik = '<g transform="translate(10,10)"><circle r="7.6" fill="#2b6fd6"/><polygon points="0,-5.7 3.8,2.7 -3.8,2.7" fill="#fff"/></g>';
      else if (o.t === ".") ik = '<path d="M4 13 L11 6 L16 11 L10 17 H6 Z" fill="#ffc9c9" stroke="#c92a2a" stroke-width="1.4"/><path d="M6 17 H17" stroke="#c92a2a" stroke-width="1.4"/>';
      else ik = RP(o.typ === "litera" ? (d().w ? d().w[ed.litera % d().w.length].toLowerCase() : "a") : t, 0, 0);
      return '<button class="ed-narz" data-narz="' + o.t + '" aria-pressed="' + (ed.narzedzie === o.t) + '"><svg viewBox="0 0 20 20" aria-hidden="true">' + ik + "</svg><span>" + o.nazwa + "</span></button>";
    }).join("");
    var dod = "";
    if (ed.narzedzie === "3") dod = '<span class="ed-pod">Liczba na monecie:</span>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<button class="liczba" data-moneta="' + i + '" aria-pressed="' + (i === ed.moneta) + '">' + i + "</button>"; }).join("");
    if (ed.narzedzie === "k") dod = d().w ? '<span class="ed-pod">Która litera?</span>' + d().w.split("").map(function (l, i) { return '<button class="liczba" data-litera="' + i + '" aria-pressed="' + (i === ed.litera % d().w.length) + '">' + l + "</button>"; }).join("")
      : '<span class="ed-pod">Najpierw wpisz słowo w polu „Słowo” niżej.</span>';
    $("edWybor").innerHTML = dod;
    $("edWybor").hidden = !dod;
    $("edPodpowiedz").textContent = PODPOWIEDZ[ed.narzedzie] || "";
  }
  function rysujEdPlansze() {
    var rows = d().r.map(function (r) { return r.split(""); });
    var svg = $("edPlansza");
    RG().rysujPlansze(svg, rows, false);
    if (ed.droga && ed.wynik && ed.wynik.program) {
      var S = 20, O = 4, h = "";
      drogaProgramu(ed.wynik.start, ed.wynik.program).forEach(function (k) {
        h += '<line x1="' + (O + k[1] * S + S / 2) + '" y1="' + (O + k[0] * S + S / 2) + '" x2="' + (O + k[3] * S + S / 2) + '" y2="' + (O + k[2] * S + S / 2) + '" stroke="#e8590c" stroke-width="2.2" stroke-dasharray="3 2" stroke-linecap="round"/>';
      });
      svg.insertAdjacentHTML("beforeend", '<g class="ed-droga">' + h + "</g>");
    }
  }
  function odswiez() {
    var w = d();
    $("edSuma").hidden = !maMonety(w);
    $("edSumaPole").value = suma(w) || "";
    $("edSumaWszystkie").textContent = maMonety(w) ? "Wszystkie monety dają razem " + monety(w) + "." : "";
    ed.wynik = sprawdz(w);
    var ok = !!ed.wynik.program;
    var st = $("edStatus");
    if (ok) {
      var n = ed.wynik.program.length;
      st.textContent = "Da się przejść! Najlepsze rozwiązanie: " + n + " " + slowoKarty(n) + (w.k ? " bez pętli" : "") + ".";
      st.className = "komunikat dobrze";
    } else { st.textContent = ed.wynik.blad; st.className = "komunikat zle"; ed.droga = false; }
    $("edGraj").disabled = !ok; $("edDroga").disabled = !ok; $("edDrukuj").disabled = !ok; $("edLink").disabled = !ok;
    $("edDroga").setAttribute("aria-pressed", ed.droga);
    if (!ok) $("edUdostepnij").hidden = true; else if (!$("edUdostepnij").hidden) pokazLink(w);
    rysujEdPlansze();
  }
  function slowoKarty(n) { return n === 1 ? "karta" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 > 20) ? "karty" : "kart"); }
  function ustawPole(y, x, t) { var r = d().r; r[y] = r[y].slice(0, x) + t + r[y].slice(x + 1); }
  // jedno dotknięcie albo przeciągnięcie po polu; pierwsze = pierwsze pole przy tym dotknięciu
  function poloz(y, x, pierwsze) {
    var r = d().r, t = r[y][x], n = ed.narzedzie, robot = KIER.indexOf(t) >= 0;
    if (n === "^") {
      if (!pierwsze) return;
      if (robot) { ustawPole(y, x, KIER[(KIER.indexOf(t) + 1) % 4]); return zmiana(true); }
      var kier = "^";
      r.forEach(function (w, yy) { for (var xx = 0; xx < w.length; xx++) if (KIER.indexOf(w[xx]) >= 0) { kier = w[xx]; ustawPole(yy, xx, "."); } });
      ustawPole(y, x, kier); return zmiana(true);
    }
    if (robot) return; // robota nie zasłaniamy; przesuwa się go narzędziem Robot
    if (n === "3") {
      if (pierwsze && /[1-9]/.test(t)) ustawPole(y, x, String(+t % 9 + 1));
      else ustawPole(y, x, String(ed.moneta));
      return zmiana(pierwsze);
    }
    if (n === "k") {
      if (!d().w || !pierwsze) return;
      ustawPole(y, x, d().w[ed.litera % d().w.length].toLowerCase());
      ed.litera = (ed.litera + 1) % d().w.length;
      rysujNarzedzia(); return zmiana(true);
    }
    // klocek, lawa, kałuża, skarb, klucz, drzwi i gumka: przeciągnięcie maluje wiele pól;
    // dotknięcie pola z tym samym kafelkiem zdejmuje go (i dalsze przeciąganie też zdejmuje)
    if (pierwsze) ed.usun = t === n && n !== ".";
    ustawPole(y, x, ed.usun ? "." : n);
    zmiana(pierwsze);
  }
  function polePrzy(e) {
    var svg = $("edPlansza"), b = svg.getBoundingClientRect(), n = d().r.length, w = n * 20 + 8;
    var x = Math.floor(((e.clientX - b.left) / b.width * w - 4) / 20), y = Math.floor(((e.clientY - b.top) / b.height * w - 4) / 20);
    return x >= 0 && y >= 0 && x < n && y < n ? { y: y, x: x } : null;
  }
  // nowy rozmiar: niezmieniona plansza zaczyna się od nowa, a zbudowana zostaje na środku
  // (to, co nie mieści się na mniejszej, znika; zgubiony robot staje na dole w środku)
  function zmienRozmiar(n) {
    var stare = d().r, m = stare.length, s = Math.floor(n / 2), r = [], robot = false, o = (m - n) / 2;
    if (stare.join("/") === nowaPlansza(m, 0).r.join("/")) r = nowaPlansza(n, 0).r;
    else {
      for (var y = 0; y < n; y++) {
        var w = "";
        for (var x = 0; x < n; x++) { var t = stare[y + o] && stare[y + o][x + o] ? stare[y + o][x + o] : "."; if (KIER.indexOf(t) >= 0) robot = true; w += t; }
        r.push(w);
      }
      if (!robot) r[n - 1] = r[n - 1].slice(0, s) + "^" + r[n - 1].slice(s + 1);
    }
    d().r = r; ed.droga = false;
    rysujRozmiary(); zmiana(true);
  }
  function pokazLink(w) {
    var k = kod(w), link = location.href.split("#")[0] + "#plansza-" + k;
    $("edLinkPole").value = link;
    $("edUdostepnij").hidden = false;
    $("edWyslij").hidden = !navigator.share;
  }
  function kopiuj() {
    var p = $("edLinkPole"), ok = function () { $("edSkopiowano").hidden = false; setTimeout(function () { $("edSkopiowano").hidden = true; }, 2500); };
    p.select();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(p.value).then(ok, function () { try { document.execCommand("copy"); ok(); } catch (e) { /* zaznaczone */ } });
    else { try { document.execCommand("copy"); ok(); } catch (e) { /* zaznaczone, do skopiowania ręcznie */ } }
  }

  // ---------- wydruk: jedna plansza na stronę, rozwiązanie na dole ----------
  function tekstKart(program) {
    return program.map(function (c) { return c[0] + (c[1] && c[1] !== 1 ? " ×" + c[1] : ""); }).join(", ");
  }
  function drukuj(dane) {
    var w = rozwiaz(dane), n = dane.r.length, el = $("wydruk");
    var najl = w.program ? w.program.length : 0;
    el.innerHTML = '<div class="wd-karta"><h1>' + esc(dane.t || "Moja plansza") + "</h1>" +
      '<p class="wd-opis">' + esc(opisGry(dane)) + " Karty: IDŹ, SKRĘĆ W PRAWO, SKRĘĆ W LEWO, OBRÓĆ SIĘ, SKOCZ" + (dane.k ? " i POWTÓRZ" : "") + ".</p>" +
      '<svg class="wd-plansza" viewBox="0 0 ' + (n * 20 + 8) + " " + (n * 20 + 8) + '"></svg>' +
      (najl ? '<p class="wd-gw">Najlepsze rozwiązanie: ' + najl + " " + slowoKarty(najl) + ". ★★★ za " + najl + ", ★★ za " + (najl + 1) + "–" + (najl + 2) + ", ★ za więcej.</p>" : "") +
      '<div class="wd-program"><b>Program:</b>' + new Array(13).join('<span class="wd-pole"></span>') + "</div>" +
      (najl ? '<p class="wd-rozw">Rozwiązanie: ' + tekstKart(w.program) + "</p>" : "") + "</div>";
    RG().rysujPlansze(el.querySelector("svg"), dane.r.map(function (r) { return r.split(""); }), false);
    document.body.classList.add("druk-moja");
    var po = function () { document.body.classList.remove("druk-moja"); window.removeEventListener("afterprint", po); };
    window.addEventListener("afterprint", po);
    window.print();
  }

  // ---------- przyciski na ekranie gry na własnej planszy ----------
  function poOtwarciu(g) {
    otwarty = false;
    $("mojaAkcje").hidden = !g.wlasna;
    $("mojaUdostepnij").hidden = true;
    if (!g.wlasna) return;
    var m = g.hash && g.hash.match(/^moja-(.+)$/);
    $("mojaEdytuj").textContent = m ? "Edytuj planszę" : "Zapisz u mnie i edytuj";
  }
  function edytujBiezaca() {
    var g = RG().stan.gra; if (!g || !g.wlasna) return;
    var m = g.hash.match(/^moja-(.+)$/);
    if (m) { location.hash = "edytor-" + m[1]; return; }
    var w = { id: "p" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), d: JSON.parse(JSON.stringify(g.dane)) };
    zapiszWpis(w);
    location.hash = "edytor-" + w.id;
  }

  function init() {
    $("mojeNowa").addEventListener("click", nowa);
    $("mojeLista").addEventListener("click", function (e) {
      var b = e.target.closest("[data-moja]"); if (b) { location.hash = "moja-" + b.dataset.moja; return; }
      var ed2 = e.target.closest("[data-edytuj]"); if (ed2) location.hash = "edytor-" + ed2.dataset.edytuj;
    });
    $("mojeOtworz").addEventListener("click", otworzZKodu);
    $("mojeKod").addEventListener("keydown", function (e) { if (e.key === "Enter") otworzZKodu(); });
    $("edNarzedzia").addEventListener("click", function (e) {
      var b = e.target.closest("[data-narz]"); if (!b) return;
      ed.narzedzie = b.dataset.narz; rysujNarzedzia();
    });
    $("edWybor").addEventListener("click", function (e) {
      var b = e.target.closest("[data-moneta]"); if (b) { ed.moneta = +b.dataset.moneta; rysujNarzedzia(); return; }
      var l = e.target.closest("[data-litera]"); if (l) { ed.litera = +l.dataset.litera; rysujNarzedzia(); }
    });
    var svg = $("edPlansza");
    svg.addEventListener("pointerdown", function (e) {
      var p = polePrzy(e); if (!p) return;
      e.preventDefault();
      ed.maluje = true; ed.ostatnie = p.y + "-" + p.x;
      if (svg.setPointerCapture) try { svg.setPointerCapture(e.pointerId); } catch (er) { /* bez przechwycenia */ }
      poloz(p.y, p.x, true);
    });
    svg.addEventListener("pointermove", function (e) {
      if (!ed.maluje) return;
      var p = polePrzy(e); if (!p || p.y + "-" + p.x === ed.ostatnie) return;
      ed.ostatnie = p.y + "-" + p.x;
      poloz(p.y, p.x, false);
    });
    function koniec() { if (ed.maluje) { ed.maluje = false; clearTimeout(ed.czasomierz); odswiez(); } }
    svg.addEventListener("pointerup", koniec);
    svg.addEventListener("pointercancel", koniec);
    $("edRozmiary").addEventListener("click", function (e) { var b = e.target.closest("[data-rozmiar]"); if (b && +b.dataset.rozmiar !== d().r.length) zmienRozmiar(+b.dataset.rozmiar); });
    $("edTytul").addEventListener("input", function () { d().t = $("edTytul").value.slice(0, 40); zapiszWpis(ed.wpis); });
    $("edAutor").addEventListener("input", function () { d().a = $("edAutor").value.slice(0, 30); zapiszWpis(ed.wpis); });
    $("edSlowo").addEventListener("input", function () {
      var s = czysteSlowo($("edSlowo").value);
      if ($("edSlowo").value !== s) $("edSlowo").value = s;
      d().w = s; ed.litera = 0; rysujNarzedzia(); zmiana(true);
    });
    $("edSumaPole").addEventListener("change", function () { var v = Math.max(0, Math.min(99, parseInt($("edSumaPole").value, 10) || 0)); d().s = v === monety(d()) ? 0 : v; zmiana(true); });
    $("edPowrot").addEventListener("change", function () { d().p = $("edPowrot").checked; zmiana(true); });
    $("edPetla").addEventListener("change", function () { d().k = $("edPetla").checked; zmiana(true); });
    $("edGraj").addEventListener("click", function () { location.hash = "moja-" + ed.wpis.id; });
    $("edDroga").addEventListener("click", function () { ed.droga = !ed.droga; $("edDroga").setAttribute("aria-pressed", ed.droga); rysujEdPlansze(); });
    $("edDrukuj").addEventListener("click", function () { drukuj(d()); });
    $("edLink").addEventListener("click", function () { if ($("edUdostepnij").hidden) pokazLink(d()); else $("edUdostepnij").hidden = true; });
    $("edKopiuj").addEventListener("click", kopiuj);
    $("edWyslij").addEventListener("click", function () { navigator.share({ title: "Robot i Programista: " + (d().t || "moja plansza"), text: "Przejdziesz moją planszę?", url: $("edLinkPole").value }).catch(function () { /* anulowane */ }); });
    $("edUsun").addEventListener("click", function () {
      var b = $("edUsun");
      if (!b.dataset.pewno) { b.dataset.pewno = "1"; b.textContent = "Na pewno usunąć?"; return; }
      zapiszListe(wczytaj().filter(function (w) { return w.id !== ed.wpis.id; }));
      location.hash = "";
    });
    $("mojaEdytuj").addEventListener("click", edytujBiezaca);
    $("mojaDrukuj").addEventListener("click", function () { var g = RG().stan.gra; if (g && g.wlasna) drukuj(g.dane); });
    $("mojaLink").addEventListener("click", function () {
      var g = RG().stan.gra; if (!g || !g.wlasna) return;
      $("mojaLinkPole").value = location.href.split("#")[0] + "#plansza-" + g.kod;
      $("mojaUdostepnij").hidden = !$("mojaUdostepnij").hidden;
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  window.Edytor = {
    trasa: trasa, naStart: naStart, poOtwarciu: poOtwarciu, otwarty: function () { return otwarty; },
    // do testów (narzedzia/test_online.js)
    rozwiaz: function (rows, ust) { ust = ust || {}; return rozwiaz({ r: rows, w: ust.slowo || "", s: ust.suma || 0, p: !!ust.powrot }); },
    kod: kod, zKodu: zKodu, sprawdz: sprawdz
  };
})();
