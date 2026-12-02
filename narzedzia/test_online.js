// Test gry online: każde rozwiązanie z gra/gry.js musi dać BRAWO w prawdziwej grze (index.html).
// Użycie: node narzedzia/test_online.js   (potrzebny Playwright z Chromium)
const { chromium } = require("playwright");
const path = require("path");
(async () => {
  const url = "file://" + path.resolve(__dirname, "..", "index.html");
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const bledy = [];
  page.on("pageerror", (e) => bledy.push("JS: " + e.message));
  await page.goto(url);
  // TYLKO=9-,10- sprawdza tylko gry, których numer zaczyna się od podanych przedrostków
  const tylko = (process.env.TYLKO || "").split(",").filter(Boolean);
  const gry = (await page.evaluate(() => window.GRY.map((g) => ({ id: g.id, rozw: g.rozwiazanie, w: (g.warianty || []).length, najlepiej: g.najlepiej, poziom: g.poziom }))))
    .filter((g) => !tylko.length || tylko.some((t) => g.id.startsWith(t)));
  await page.evaluate(() => window.RobotGra.ustawTempo(0));
  let ok = 0;
  for (const g of gry) {
    await page.evaluate((id) => { location.hash = "gra-" + id; }, g.id);
    await page.waitForFunction((id) => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === id, g.id);
    // każda liczba z rozwiązania musi mieć swój przycisk w panelu „Jaka liczba?” / „Ile razy?”
    const przyciski = await page.evaluate(() => Array.from(document.querySelectorAll("#liczby .liczba")).filter((b) => !b.hidden).map((b) => b.dataset.n));
    const potrzebne = new Set();
    for (const c of [...g.rozw.program, ...(g.rozw.przepis || [])]) if (typeof c[1] === "number" || c[1] === "N") potrzebne.add(String(c[1]));
    for (const n of potrzebne) if (!przyciski.includes(n)) bledy.push(`${g.id}: rozwiązanie wymaga liczby ${n}, a w panelu są tylko ${przyciski.join(", ")}`);
    await page.evaluate((r) => window.RobotGra.ustawProgram(r), g.rozw);
    await page.click("#start");
    await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
    await page.waitForTimeout(5);
    const wynik = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, k: document.getElementById("komunikat").textContent, gw: document.getElementById("brawoGw").textContent }));
    if (wynik.brawo) ok++; else bledy.push(`${g.id}: ${wynik.k}`);
    // gra z „najlepiej: N”: rozwiązanie ma dokładnie N kart i dostaje 3 gwiazdki
    if (g.najlepiej && wynik.brawo && wynik.gw !== "★★★") bledy.push(`${g.id}: rozwiązanie dostało ${wynik.gw}, a ma być ★★★`);
    await page.evaluate(() => { document.getElementById("brawo").hidden = true; });
  }
  console.log(`OK ${ok} z ${gry.length}`);
  // gwiazdki: dłuższy program też wygrywa. +1 i +2 karty to ★★☆, +3 i więcej to ★☆☆.
  // Karty dokładamy przyciskami (tak jak dziecko), więc nie ma już limitu, który by je blokował.
  const doGwiazdek = [1, 2, 3, 5].map((p) => gry.find((g) => g.poziom === p && g.najlepiej && !g.w && !g.rozw.przepis)).filter(Boolean);
  for (const g of doGwiazdek) {
    await page.evaluate((id) => { location.hash = "gra-" + id; }, g.id);
    await page.waitForFunction((id) => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === id, g.id);
    for (const [dodatek, oczek] of [[1, "★★☆"], [2, "★★☆"], [3, "★☆☆"], [6, "★☆☆"]]) {
      await page.evaluate((r) => window.RobotGra.ustawProgram(r), g.rozw);
      // obrót w miejscu na końcu programu nie zmienia tego, gdzie robot stoi
      for (let i = 0; i < dodatek; i++) await page.click('#karty .karta[data-k="SKRĘĆ W PRAWO"]');
      const licznik = await page.evaluate(() => document.getElementById("licznik").textContent);
      if (!licznik.includes(`Karty: ${g.najlepiej + dodatek} · najlepiej ${g.najlepiej}`)) bledy.push(`${g.id}: licznik „${licznik}”`);
      await page.click("#start");
      await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
      await page.waitForTimeout(5);
      const w = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, k: document.getElementById("komunikat").textContent, gw: document.getElementById("brawoGw").textContent, t: document.getElementById("brawoTekst").textContent }));
      if (!w.brawo) bledy.push(`${g.id} +${dodatek} karty: brak BRAWO (${w.k})`);
      else if (w.gw !== oczek) bledy.push(`${g.id} +${dodatek} karty: ${w.gw}, a ma być ${oczek}`);
      else if (!w.t.includes(`Najlepsze rozwiązanie ma ${g.najlepiej}`)) bledy.push(`${g.id} +${dodatek} karty: brak podpowiedzi „${w.t}”`);
      await page.evaluate(() => { document.getElementById("brawo").hidden = true; });
    }
  }
  console.log(`Gwiazdki za dłuższe programy: sprawdzone ${doGwiazdek.length} gry`);
  // pomoc: po podejrzeniu rozwiązania (żarówka) nawet najlepszy program dostaje tylko ★☆☆
  for (const g of [doGwiazdek[0], gry.find((x) => !x.najlepiej && !x.w)]) {
    await page.evaluate(() => { location.hash = ""; });
    await page.evaluate((id) => { location.hash = "gra-" + id; }, g.id);
    await page.waitForFunction((id) => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === id && window.RobotGra.stan.pomoc === false, g.id);
    await page.evaluate(() => { document.getElementById("pokazRozw").hidden = false; });  // jak po 2 nieudanych próbach
    await page.click("#pokazRozw");
    await page.evaluate((r) => window.RobotGra.ustawProgram(r), g.rozw);
    await page.click("#start");
    await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
    await page.waitForTimeout(5);
    const w = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, gw: document.getElementById("brawoGw").textContent, t: document.getElementById("brawoTekst").textContent }));
    if (!w.brawo || w.gw !== "★☆☆" || !w.t.includes("podejrzane rozwiązanie")) bledy.push(`${g.id} z pomocą: ${w.gw} „${w.t}”`);
    await page.evaluate(() => { document.getElementById("brawo").hidden = true; });
  }
  console.log("Pomoc (podejrzane rozwiązanie): sprawdzone 2 gry");
  // przykłady z pomocy (gra/pomoc.js): „Wypróbuj” wkłada gotowy program, START musi dać BRAWO
  const przyklady = await page.evaluate(() => window.RobotGra.przyklady());
  let okP = 0;
  for (const id of przyklady) {
    await page.evaluate((id) => { location.hash = "przyklad-" + id; }, id);
    await page.waitForFunction((id) => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === "przyklad-" + id, id);
    await page.click("#start");
    await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
    await page.waitForTimeout(5);
    const wynik = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, k: document.getElementById("komunikat").textContent }));
    if (wynik.brawo) okP++; else bledy.push(`przykład ${id}: ${wynik.k}`);
    await page.evaluate(() => { document.getElementById("brawo").hidden = true; });
  }
  console.log(`Przykłady w pomocy: OK ${okP} z ${przyklady.length}`);
  // złe programy w grach z literami i monetami: gra ma powiedzieć, co jest nie tak (bez BRAWO)
  const zle = [
    { id: "5-97", program: [["IDŹ", 3]], tekst: "Masz KO" },
    { id: "5-101", program: [["IDŹ", 1], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 1], ["SKRĘĆ W LEWO", 1], ["IDŹ", 1]], tekst: "To litera K, a teraz trzeba litery S" },
    { id: "5-107", program: [["IDŹ", 2], ["SKRĘĆ W PRAWO", 1], ["IDŹ", 2]], tekst: "Litera T teraz nie pasuje" },
    { id: "5-113", program: [["IDŹ", 2]], tekst: "Masz 2, a trzeba 5" },
    // poziomy 9 i 10: W PRZECIWNYM RAZIE i A JEŚLI tylko między JEŚLI a KONIEC
    { id: "9-5-3", program: [["W PRZECIWNYM RAZIE", 1], ["IDŹ", 1]], tekst: "musi leżeć między JEŚLI a KONIEC" },
    { id: "10-5-2", program: [["JEŚLI", "WOLNE?"], ["IDŹ", 1], ["W PRZECIWNYM RAZIE", 1], ["A JEŚLI", "WOLNE W LEWO?"], ["KONIEC", 1]], tekst: "przed W PRZECIWNYM RAZIE" },
  ];
  for (const z of zle) {
    await page.evaluate((id) => { location.hash = "gra-" + id; }, z.id);
    await page.waitForFunction((id) => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === id, z.id);
    await page.evaluate((p) => window.RobotGra.ustawProgram({ program: p }), z.program);
    await page.click("#start");
    await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
    await page.waitForTimeout(5);
    const w = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, k: document.getElementById("komunikat").textContent }));
    if (w.brawo || w.k.indexOf(z.tekst) < 0) bledy.push(`zły program ${z.id}: ${w.brawo ? "BRAWO" : w.k}`);
    await page.evaluate(() => { document.getElementById("brawo").hidden = true; });
  }
  console.log(`Złe programy (litery, monety, W PRZECIWNYM RAZIE): sprawdzone ${zle.length}`);
  // dwa roboty (przykład z pomocy): klocek zatrzymuje robota, zderzenie i brak mety to błąd bez BRAWO
  const dwa = [
    { program: [["IDŹ", 1]], tekst: "Pomarańczowy robot jest na mecie, ale niebieski jeszcze nie" },
    { program: [["SKRĘĆ W PRAWO", 1], ["IDŹ", 3]], tekst: "Roboty się zderzyły" },
    { program: [["IDŹ", 2]], brawo: true, poz: [1, 0, 2, 2] },
    { program: [["IDŹ", 6]], tekst: "Pomarańczowy robot jest na mecie", poz: [0, 0, 2, 2] },
    { program: [["OBRÓĆ SIĘ", 1]], tekst: "Oba roboty muszą stanąć" },
  ];
  for (const z of dwa) {
    await page.evaluate(() => { location.hash = "przyklad-dwa-roboty"; });
    await page.waitForFunction(() => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === "przyklad-dwa-roboty");
    await page.evaluate((p) => window.RobotGra.ustawProgram({ program: p }), z.program);
    await page.click("#start");
    await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
    await page.waitForTimeout(5);
    const w = await page.evaluate(() => { const s = window.RobotGra.stan; return { brawo: !document.getElementById("brawo").hidden, k: document.getElementById("komunikat").textContent, poz: [s.robot.y, s.robot.x, s.robot2.y, s.robot2.x] }; });
    const nazwa = z.program.map((c) => c[0] + "×" + c[1]).join(", ");
    if (z.brawo ? !w.brawo : w.brawo || w.k.indexOf(z.tekst) < 0) bledy.push(`dwa roboty ${nazwa}: ${w.brawo ? "BRAWO" : w.k}`);
    if (z.poz && w.poz.join() !== z.poz.join()) bledy.push(`dwa roboty ${nazwa}: roboty w ${w.poz}, a mają być w ${z.poz}`);
    await page.evaluate(() => { document.getElementById("brawo").hidden = true; });
  }
  console.log(`Dwa roboty (czekanie, zderzenie, meta): sprawdzone ${dwa.length}`);
  // skrót „Dwa roboty” na stronie startowej: przycisk planszy otwiera listę poziomu 1 z zestawem I
  await page.evaluate(() => { location.hash = ""; });
  await page.waitForFunction(() => !document.getElementById("ekranStart").hidden);
  const dwaTaby = await page.evaluate(() => Array.from(document.querySelectorAll("#dwaTaby [data-dwa]")).map((b) => b.dataset.dwa).join(","));
  if (dwaTaby !== "5,7,9") bledy.push(`Dwa roboty: przyciski plansz „${dwaTaby}”`);
  await page.click('#dwaTaby [data-dwa="7"]');
  const zest = await page.evaluate(() => { const z = document.getElementById("zestaw-1-I"); return z && { t: z.querySelector("h3").textContent, n: z.querySelectorAll(".kafel").length, r: window.RobotGra.stan.rozmiar }; });
  if (!zest || zest.t !== "I. Dwa roboty" || zest.n !== 16 || zest.r !== 7) bledy.push(`Dwa roboty: skrót ${JSON.stringify(zest)}`);
  // kursor wstawiania: dotknięcie szczeliny między kartami (także w ramce POWTÓRZ) wstawia nowe karty w tym miejscu
  for (const [szer, dotyk] of [[1280, false], [390, true]]) {
    const ctx = await browser.newContext({ viewport: { width: szer, height: 800 }, hasTouch: dotyk });
    const pg = await ctx.newPage();
    pg.on("pageerror", (e) => bledy.push("JS (kursor): " + e.message));
    await pg.goto(url + "#gra-2-5-1");
    await pg.waitForFunction(() => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === "2-5-1");
    const klik = (sel) => (dotyk ? pg.tap(sel) : pg.click(sel));
    const karta = (k) => klik(`#karty .karta[data-k="${k}"]`);
    const miejsce = (m) => klik(`#program [data-miejsce="${m}"]`);
    const prog = () => pg.evaluate(() => window.RobotGra.stan.obszary.program.map((c) => c.k[0] + (c.k === "SKRĘĆ W LEWO" ? "L" : c.k === "SKRĘĆ W PRAWO" ? "P" : "")).join(" "));
    const krok = async (opis, oczek) => { const p = await prog(); if (p !== oczek) bledy.push(`kursor (${szer}px) ${opis}: „${p}”, a ma być „${oczek}”`); };
    await karta("IDŹ"); await karta("IDŹ");
    await krok("na końcu", "I I");
    await miejsce(1);
    const k1 = await pg.evaluate(() => ({ kursor: !!document.querySelector('#program .szczelina.jest[data-miejsce="1"] .kursor'), wyb: document.querySelectorAll("#program .chip.wybrana").length }));
    if (!k1.kursor || k1.wyb) bledy.push(`kursor (${szer}px): po dotknięciu szczeliny brak kursora albo jest wybrana karta`);
    await karta("SKRĘĆ W PRAWO");
    await krok("między kartami", "I SP I");
    await miejsce(0); await karta("POWTÓRZ");
    await krok("na początku", "P K I SP I");
    await karta("IDŹ");
    await krok("w ramce POWTÓRZ", "P I K I SP I");
    await miejsce(1); await karta("SKOCZ");
    await krok("na początku ramki", "P S I K I SP I");
    await miejsce(4); await karta("SKRĘĆ W LEWO");
    await krok("za ramką", "P S I K SL I SP I");
    const wRamce = await pg.evaluate(() => Array.from(document.querySelectorAll("#program .grupa .chip")).map((b) => b.textContent).join("|"));
    if (wRamce !== "POWTÓRZ×2|SKOCZ|IDŹ|KONIEC") bledy.push(`kursor (${szer}px): w ramce POWTÓRZ są „${wRamce}”`);
    await miejsce(8); await karta("OBRÓĆ SIĘ");
    await krok("kursor na końcu", "P S I K SL I SP I O");
    // dotknięcie karty dalej ją wybiera (liczba, ✕), a nowa karta idzie zaraz za nią
    await klik("#program .chip >> nth=2");
    await pg.click("#liczby .liczba[data-n='3']");
    await karta("IDŹ");
    await krok("za wybraną kartą", "P S I I K SL I SP I O");
    const n = await pg.evaluate(() => window.RobotGra.stan.obszary.program[2].n);
    if (n !== 3) bledy.push(`kursor (${szer}px): liczba wybranej karty ${n}, a ma być 3`);
    await klik("#program .usun");
    await krok("usuwanie", "P S I K SL I SP I O");
    await ctx.close();
  }
  console.log("Kursor wstawiania: sprawdzony na komputerze i na telefonie");
  // Free Style: pusta plansza w każdym rozmiarze, program rysuje trasę, bez BRAWO i bez rozwiązania
  const wolne = [
    { r: 5, karty: 4, program: [["POWTÓRZ", 4], ["IDŹ", 2], ["SKRĘĆ W PRAWO", 1], ["KONIEC", 1]], kreski: 8 },
    { r: 7, karty: 5, program: [["POWTÓRZ", 4], ["IDŹ", 3], ["SKRĘĆ W LEWO", 1], ["KONIEC", 1]], kreski: 12 },
    { r: 9, karty: 7, program: [["POWTÓRZ", 2], ["JEŚLI", "WOLNE?"], ["IDŹ", 4], ["NIE", 1], ["OBRÓĆ SIĘ", 1], ["KONIEC", 1], ["KONIEC", 1]], kreski: 4 },
    { r: 11, karty: 11, program: [["N =", 1], ["POWTÓRZ", 9], ["IDŹ", "N"], ["SKRĘĆ W PRAWO", 1], ["N +", 1], ["KONIEC", 1]], kreski: 45 },
    { r: 13, karty: 15, program: [["N =", 12], ["M =", 0], ["DOPÓKI", "N > M?"], ["IDŹ", 1], ["SKRĘĆ W PRAWO", 1], ["M +", 1], ["KONIEC", 1]], kreski: 12 },
  ];
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const f of wolne) {
    await page.evaluate((r) => { location.hash = "free-" + r; }, f.r);
    await page.waitForFunction((r) => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === "free-" + r, f.r);
    const ile = await page.evaluate(() => document.querySelectorAll("#karty .karta").length);
    if (ile !== f.karty) bledy.push(`Free Style ${f.r}: ${ile} kart, a ma być ${f.karty}`);
    await page.evaluate((p) => window.RobotGra.ustawProgram({ program: p }), f.program);
    await page.click("#start");
    await page.waitForFunction(() => !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
    const w = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, k: document.getElementById("komunikat").textContent, n: window.RobotGra.stan.trasa.length }));
    if (w.brawo || w.k.indexOf("Gotowe") < 0 || w.n !== f.kreski) bledy.push(`Free Style ${f.r}: ${w.brawo ? "BRAWO" : w.k} (kreski ${w.n}, ma być ${f.kreski})`);
  }
  // wyjście za brzeg: komunikat, ale bez żarówki z rozwiązaniem
  await page.evaluate(() => { location.hash = "free-5"; });
  await page.evaluate(() => window.RobotGra.ustawProgram({ program: [["IDŹ", 6]] }));
  for (let i = 0; i < 2; i++) {
    await page.click("#start");
    await page.waitForFunction(() => !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
  }
  const brzeg = await page.evaluate(() => ({ k: document.getElementById("komunikat").textContent, rozw: !document.getElementById("pokazRozw").hidden }));
  if (brzeg.k.indexOf("kończy się plansza") < 0 || brzeg.rozw) bledy.push(`Free Style brzeg: ${brzeg.k}${brzeg.rozw ? " (widać rozwiązanie)" : ""}`);
  console.log(`Free Style: sprawdzone ${wolne.length} plansz`);
  // Edytor własnych plansz (gra/edytor.js). Najpierw przeszukiwanie: na grach poziomów 1–2 bez pól ?
  // ma znaleźć rozwiązanie, a na grach z samymi kartami poziomu 1 dokładnie tyle kart, ile „najlepiej”.
  // Znalezione rozwiązania gramy w prawdziwej grze (klucze, drzwi, monety, litery).
  const bfs = await page.evaluate(() => {
    const RUCH = ["IDŹ", "SKRĘĆ W PRAWO", "SKRĘĆ W LEWO", "OBRÓĆ SIĘ", "SKOCZ"], wynik = { gry: [], bledy: [] };
    for (const g of window.GRY) {
      // gry z dwoma robotami mają własne przeszukiwanie (narzedzia/dwa_roboty.py), edytor ich nie robi
      if (g.poziom > 2 || g.warianty || g.dwa || g.plansza.join("").includes("?")) continue;
      const w = window.Edytor.rozwiaz(g.plansza.map((r) => r.split(" ").join("")), { slowo: g.slowo, suma: g.suma, powrot: g.powrot });
      if (!w.program) { wynik.bledy.push(`edytor: brak rozwiązania gry ${g.id}`); continue; }
      if (g.najlepiej && g.karty.every((k) => RUCH.includes(k)) && w.program.length !== g.najlepiej) wynik.bledy.push(`edytor: gra ${g.id} ma ${w.program.length} kart, a najlepiej ${g.najlepiej}`);
      wynik.gry.push({ id: g.id, program: w.program });
    }
    return wynik;
  });
  bledy.push(...bfs.bledy);
  let okB = 0;
  for (const g of bfs.gry) {
    await page.evaluate((id) => { location.hash = "gra-" + id; }, g.id);
    await page.waitForFunction((id) => window.RobotGra.stan.gra && window.RobotGra.stan.gra.id === id, g.id);
    await page.evaluate((p) => window.RobotGra.ustawProgram({ program: p }), g.program);
    await page.click("#start");
    await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
    await page.waitForTimeout(5);
    const w = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, k: document.getElementById("komunikat").textContent }));
    if (w.brawo) okB++; else bledy.push(`edytor: rozwiązanie z przeszukiwania dla ${g.id}: ${w.k}`);
    await page.evaluate(() => { document.getElementById("brawo").hidden = true; });
  }
  console.log(`Edytor, przeszukiwanie: OK ${okB} z ${bfs.gry.length} gier poziomów 1–2`);
  // Edytor jak dziecko: nowa plansza, klocki, lawa, kałuża, litery i monety, potem gra i link
  async function dotknij(y, x) {
    const b = await page.evaluate(() => { const r = document.getElementById("edPlansza").getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width }; });
    const n = await page.evaluate(() => window.RobotGra.stan && document.getElementById("edPlansza").viewBox.baseVal.width);
    const k = b.w / n;
    await page.mouse.click(b.x + (4 + x * 20 + 10) * k, b.y + (4 + y * 20 + 10) * k);
  }
  async function narzedzie(t) { await page.click(`#edNarzedzia [data-narz="${t}"]`); }
  async function status() { await page.waitForTimeout(30); return page.textContent("#edStatus"); }
  await page.evaluate(() => { localStorage.removeItem("rip-moje-plansze"); location.hash = ""; });
  await page.click("#mojeNowa");
  await page.waitForFunction(() => !document.getElementById("ekranEdytor").hidden);
  await page.click('#edRozmiary [data-rozmiar="5"]');
  // 5 × 5: robot na dole w środku patrzy w górę, skarb na górze w środku
  if (!(await status()).includes("1 karta")) bledy.push(`edytor: nowa plansza „${await status()}”`);
  await narzedzie("#"); await dotknij(2, 2);
  if (!(await status()).includes("Najlepsze rozwiązanie: 6 kart")) bledy.push(`edytor: z klockiem „${await status()}”`);
  await narzedzie("L"); await dotknij(2, 1); await dotknij(2, 3); await dotknij(2, 0); await dotknij(2, 4);
  if (!(await status()).includes("Robot nie da rady zebrać wszystkich skarbów")) bledy.push(`edytor: mur z lawy „${await status()}”`);
  await narzedzie("K"); await dotknij(2, 2);
  if (!(await status()).includes("Najlepsze rozwiązanie: 3 karty")) bledy.push(`edytor: kałuża „${await status()}”`);
  await narzedzie("^"); await dotknij(4, 2);
  const obrot = await page.evaluate(() => JSON.parse(localStorage.getItem("rip-moje-plansze"))[0].d.r[4]);
  if (obrot !== "..>..") bledy.push(`edytor: robot po dotknięciu ma patrzeć w prawo, jest ${obrot}`);
  await dotknij(4, 2); await dotknij(4, 2); await dotknij(4, 2);
  await page.fill("#edSlowo", "kot");
  if (!(await status()).includes("litera K")) bledy.push(`edytor: słowo bez liter „${await status()}”`);
  await narzedzie("k"); await dotknij(3, 0); await dotknij(1, 0); await dotknij(0, 1);
  await narzedzie("3"); await dotknij(4, 4); await dotknij(4, 4);
  const st = await status();
  if (!/Da się przejść! Najlepsze rozwiązanie: \d+ kart/.test(st)) bledy.push(`edytor: słowo i monety „${st}”`);
  const plansza = await page.evaluate(() => JSON.parse(localStorage.getItem("rip-moje-plansze"))[0].d);
  if (plansza.r.join("/") !== ".t*../o..../LLKLL/k..../..^.4" || plansza.w !== "KOT") bledy.push(`edytor: zapisana plansza ${JSON.stringify(plansza)}`);
  await page.click("#edGraj");
  await page.waitForFunction(() => window.RobotGra.stan.gra && window.RobotGra.stan.gra.wlasna);
  const moja = await page.evaluate(() => { const g = window.RobotGra.stan.gra; return { najlepiej: g.najlepiej, rozw: g.rozwiazanie, suma: g.suma, slowo: g.slowo, akcje: !document.getElementById("mojaAkcje").hidden }; });
  if (moja.suma !== 4 || moja.slowo !== "KOT" || !moja.akcje) bledy.push(`edytor: gra na własnej planszy ${JSON.stringify(moja)}`);
  await page.evaluate((r) => window.RobotGra.ustawProgram(r), moja.rozw);
  await page.click("#start");
  await page.waitForFunction(() => !document.getElementById("brawo").hidden || !window.RobotGra.stan.biegnie, null, { timeout: 20000 });
  await page.waitForTimeout(5);
  const wm = await page.evaluate(() => ({ brawo: !document.getElementById("brawo").hidden, gw: document.getElementById("brawoGw").textContent, k: document.getElementById("komunikat").textContent }));
  if (!wm.brawo || wm.gw !== "★★★") bledy.push(`edytor: własna plansza bez BRAWO ★★★ (${wm.k} ${wm.gw})`);
  await page.click("#nastepna");
  await page.waitForFunction(() => !document.getElementById("ekranStart").hidden);
  const lista = await page.evaluate(() => ({ start: !document.getElementById("ekranStart").hidden, kafle: document.querySelectorAll("#mojeLista .kafel").length, gw: document.querySelector("#mojeLista .pkt") && document.querySelector("#mojeLista .pkt").textContent }));
  if (!lista.start || lista.kafle !== 1 || lista.gw !== "★★★") bledy.push(`edytor: lista po BRAWO ${JSON.stringify(lista)}`);
  // link: cała plansza w adresie, wklejony na stronie startowej otwiera tę samą grę
  await page.click('#mojeLista [data-edytuj]');
  await page.click("#edLink");
  const link = await page.inputValue("#edLinkPole");
  await page.evaluate(() => { location.hash = ""; });
  await page.fill("#mojeKod", link);
  await page.click("#mojeOtworz");
  await page.waitForFunction(() => window.RobotGra.stan.gra && window.RobotGra.stan.gra.wlasna);
  const zLinku = await page.evaluate(() => ({ p: window.RobotGra.stan.gra.plansza.join("/"), n: window.RobotGra.stan.gra.najlepiej, h: location.hash, przycisk: document.getElementById("mojaEdytuj").textContent }));
  if (zLinku.p !== ". t * . ./o . . . ./L L K L L/k . . . ./. . ^ . 4" || zLinku.n !== moja.najlepiej || !zLinku.h.startsWith("#plansza-") || zLinku.przycisk !== "Zapisz u mnie i edytuj") bledy.push(`edytor: plansza z linku ${JSON.stringify(zLinku)}`);
  await page.evaluate(() => { location.hash = "plansza-zepsuty"; });
  await page.waitForFunction(() => !document.getElementById("ekranStart").hidden);
  // usuwanie: dwa dotknięcia
  await page.click('#mojeLista [data-edytuj]');
  await page.click("#edUsun"); await page.click("#edUsun");
  await page.waitForFunction(() => !document.getElementById("ekranStart").hidden);
  if (await page.evaluate(() => document.querySelectorAll("#mojeLista .kafel").length)) bledy.push("edytor: plansza nie zniknęła po usunięciu");
  console.log("Edytor plansz: sprawdzony");
  if (bledy.length) { console.log(bledy.join("\n")); process.exitCode = 1; }
  await browser.close();
})();
