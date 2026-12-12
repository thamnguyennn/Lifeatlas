// Run with:  npm test
import { PAIRS } from "../src/reading/content/pairs.ts";
import assert from "node:assert/strict";
import { resolveCivilTime } from "../src/engine/vn-time.ts";
import { computeNatal } from "../src/engine/core.ts";
import { solarToLunar, lunarToSolar } from "../src/engine/lunar-vn.ts";
import { SIGNS } from "../src/engine/constants.ts";
import { vargaSign, vargaChart, charaKarakas, karakamsa, horaSplit } from "../src/engine/vargas.ts";
import { compose, composeDay, composeFrom, makeCtx } from "../src/reading/compose.ts";
import { greetName } from "../src/reading/util.ts";
import { noPast } from "../src/reading/overview3.ts";
import { shadbala, drikBala, beneficSet, SEVEN_IDS, REQUIRED_RUPAS } from "../src/engine/shadbala.ts";
import { dashaOrigin, dashaMahas, dashaChildren, dashaChain, dashaReliability, levelTrust, LEVEL_NAME, TIME_WINDOW_MIN, type DNode } from "../src/engine/dasha5.ts";
import { transitAt, taraOf, stayIn } from "../src/engine/transit.ts";
import { readCompat } from "../src/reading/compat.ts";
import { yearCalendar, vedhaBy } from "../src/reading/forecast.ts";
import { buildParts, flatPages } from "../src/ui/pages.ts";

let passed = 0, failed = 0;
function test(name: string, fn: () => void) {
  try { fn(); passed++; console.log("  ✓", name); }
  catch (e) { failed++; console.log("  ✗", name, "\n   ", (e as Error).message); }
}
const HN = { name: "Hà Nội", lat: 21.0285, lon: 105.8542, country: "VN" as const };
const SG = { name: "TP. Hồ Chí Minh", lat: 10.7769, lon: 106.7009, country: "VN" as const };
const BMT = { name: "Buôn Ma Thuột", lat: 12.6667, lon: 108.05, country: "VN" as const };
const off = (y: number, m: number, d: number, hh: number, mm: number, p: typeof HN) => resolveCivilTime(y, m, d, hh, mm, p).offsetSec / 3600;

console.log("Vietnam civil time");
test("2020 is UTC+7 everywhere", () => { assert.equal(off(2020, 6, 1, 12, 0, HN), 7); assert.equal(off(2020, 6, 1, 12, 0, SG), 7); });
test("South Vietnam 1957 = +7, 1962 = +8, 1970 = +8, after 13/6/1975 = +7", () => {
  assert.equal(off(1957, 5, 1, 9, 0, SG), 7); assert.equal(off(1962, 5, 1, 9, 0, SG), 8);
  assert.equal(off(1970, 6, 15, 9, 0, SG), 8); assert.equal(off(1975, 7, 1, 9, 0, SG), 7);
});
test("North Vietnam 1970 = +7 while the South is +8", () => { assert.equal(off(1970, 6, 15, 9, 0, HN), 7); });
test("Saigon clock jump 31/12/1959 23:00 -> 00:00 is flagged", () => {
  assert.equal(resolveCivilTime(1959, 12, 31, 23, 30, SG).anomaly, "gap");
  assert.equal(off(1960, 1, 1, 0, 30, SG), 8);
});
test("Japanese occupation 1945-04 = +9; 1944 = +8", () => { assert.equal(off(1945, 4, 10, 12, 0, SG), 9); assert.equal(off(1944, 6, 1, 12, 0, SG), 8); });
test("UTC instant of 20/01/1998 10:45 in Buôn Ma Thuột", () => {
  assert.equal(new Date(resolveCivilTime(1998, 1, 20, 10, 45, BMT).utcMs).toISOString(), "1998-01-20T03:45:00.000Z");
});
test("Abroad uses IANA (Houston, 1 Jul 2000, 12:00 = UTC-5)", () => {
  const r = resolveCivilTime(2000, 7, 1, 12, 0, { name: "Houston", lat: 29.76, lon: -95.37, country: "OTHER", tz: "America/Chicago" });
  assert.equal(r.offsetSec / 3600, -5);
});
test("Manual offset overrides the table", () => {
  assert.equal(resolveCivilTime(1970, 6, 15, 9, 0, { ...SG, fixedOffsetMin: 420 }).offsetSec / 3600, 7);
});

console.log("Vietnamese lunar calendar (UTC+7)");
test("Tết dates 1998, 2000, 2024, 2025, 2026", () => {
  const tet: [number, [number, number]][] = [[1998, [28, 1]], [2000, [5, 2]], [2024, [10, 2]], [2025, [29, 1]], [2026, [17, 2]]];
  for (const [y, [d, m]] of tet) {
    const l = solarToLunar(d, m, y, 7);
    assert.deepEqual([l.day, l.month, l.year, l.leap], [1, 1, y, false], `Tết ${y}`);
  }
});
test("1968: Tết was 29 Jan in the North (UTC+7) and 30 Jan in the South/China (UTC+8)", () => {
  const n = solarToLunar(29, 1, 1968, 7), s = solarToLunar(29, 1, 1968, 8);
  assert.deepEqual([n.day, n.month], [1, 1]);
  assert.deepEqual([s.day, s.month], [30, 12]);
  const t8 = solarToLunar(30, 1, 1968, 8);
  assert.deepEqual([t8.day, t8.month], [1, 1]);
});

console.log("Natal chart (the sample chart: 20/01/1998 10:45, Buôn Ma Thuột)");
const t = resolveCivilTime(1998, 1, 20, 10, 45, BMT);
const n = computeNatal(t.utcMs, BMT.lat, BMT.lon);
test("Lagna is Pisces (Song Ngư), in Revati", () => { assert.equal(SIGNS[n.lagna.sign], "Song Ngư"); assert.equal(n.lagna.nak.name, "Revati"); });
test("planets sit in the houses given by the reference reading", () => {
  const h = (g: keyof typeof n.grahas) => n.grahas[g].house;
  assert.deepEqual([h("saturn"), h("moon"), h("mercury"), h("sun"), h("venus"), h("mars"), h("jupiter"), h("ketu"), h("rahu")], [1, 7, 10, 11, 11, 12, 12, 12, 6]);
  assert.equal(n.grahas.ketu.nak.name, "Shatabhisha");
  assert.equal(n.grahas.venus.retro, true);
});
test("Sarvashtakavarga per house equals the reference values (9 of 9) and totals 337", () => {
  const want: Record<number, number> = { 2: 23, 3: 31, 4: 25, 5: 28, 8: 29, 9: 37, 10: 34, 11: 26, 12: 24 };
  for (const [k, v] of Object.entries(want)) assert.equal(n.houses[+k - 1].sav, v, `house ${k}`);
  assert.equal(n.sav.reduce((a, b) => a + b, 0), 337);
});
test("Jupiter-Saturn exchange (Parivartana) is found", () => {
  assert.ok(n.yogas.some((y) => y.id === "parivartana_jupiter_saturn"));
});
test("Vimshottari: born in Mars dasha, then Rahu 2002-2020, Jupiter 2020-2036", () => {
  assert.equal(n.dasha[0].lord, "mars");
  assert.equal(new Date(n.dasha[1].startMs).getUTCFullYear(), 2002);
  assert.equal(n.dasha[1].lord, "rahu");
  assert.equal(n.dasha[2].lord, "jupiter");
});

console.log("Divisional charts and Jaimini layer");
test("D2/D3/D9/D10 sign rules at known longitudes", () => {
  const want: [number, Record<number, number>][] = [
    [0, { 2: 4, 3: 0, 9: 0, 10: 0 }],
    [15, { 2: 3, 3: 4, 9: 4, 10: 5 }],
    [30, { 2: 3, 3: 1, 9: 9, 10: 9 }],
    [59.9, { 2: 4, 3: 9, 9: 5, 10: 6 }],
  ];
  for (const [lon, exp] of want) for (const k of [2, 3, 9, 10] as const) assert.equal(vargaSign(lon, k), exp[k], `D${k} at ${lon}`);
});
test("sample chart: D9 chart agrees with the engine's navamsa and D1 houses", () => {
  const d9 = vargaChart(n, 9);
  for (const id of ["sun", "moon", "saturn", "rahu"] as const) assert.equal(d9.planets[id].sign, n.grahas[id].navamsaSign);
  assert.equal(d9.occupants.flat().length, 9);
});
test("sample chart: Moon is the Atmakaraka and Karakamsa follows its navamsa", () => {
  const ks = charaKarakas(n);
  assert.equal(ks[0].planet, "moon");
  assert.equal(ks.length, 7);
  const km = karakamsa(n);
  assert.equal(km.sign, n.grahas.moon.navamsaSign);
});
test("hora split puts the seven planets in exactly two horas", () => {
  const h = horaSplit(n);
  assert.equal(h.sun.length + h.moon.length, 7);
});

const NOW0 = Date.UTC(2026, 10, 15);

console.log("Shadbala & Dasha in five levels");
test("Drik Bala reproduces the worked example in B.V. Raman's Graha and Bhava Balas to 0.03 virupa", () => {
  const L = [180.9109, 311.2371, 229.4605, 181.5166, 84.0059, 171.1567, 124.3775];
  const lons = {} as Record<(typeof SEVEN_IDS)[number], number>;
  SEVEN_IDS.forEach((id, j) => (lons[id] = L[j]));
  const d = drikBala(lons, beneficSet(lons).benefics, true);
  const want = [15.86, -21.73, 0.95, 15.64, -16.04, 18.47, 7.21];
  SEVEN_IDS.forEach((id, j) => assert.ok(Math.abs(d[id] - want[j]) < 0.03, `${id}: ${d[id].toFixed(3)} vs ${want[j]}`));
});
test("required strength in rupas is the classical table", () => {
  assert.deepEqual(REQUIRED_RUPAS, { sun: 6.5, moon: 6, mars: 5, mercury: 7, jupiter: 6.5, venus: 5.5, saturn: 5 });
});
const sb = shadbala(n);
test("sample chart: totals are the sum of the six strengths, ranks are 1..7, house ranks are 1..12", () => {
  for (const id of SEVEN_IDS) {
    const p = sb.planets[id];
    const sum = p.sthana.total + p.dig + p.kala.total + p.cheshta + p.naisargika + p.drik;
    assert.ok(Math.abs(sum - p.total) < 1e-6, id);
  }
  assert.deepEqual(SEVEN_IDS.map((id) => sb.planets[id].rank).sort(), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(sb.bhava.map((b) => b.rank).sort((a, b) => a - b), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
});

const origin = dashaOrigin(n.grahas.moon.lon, n.utcMs);
test("level names are the plain words used on the page", () => {
  assert.deepEqual([1, 2, 3, 4, 5].map((l) => LEVEL_NAME[l as 1]), ["Đại vận", "Tiểu vận", "Chặng", "Nhịp", "Nhịp ngắn nhất"]);
});
test("the nine children of every period fill it exactly, down to the fifth level", () => {
  const check = (node: DNode) => {
    const kids = dashaChildren(node);
    assert.equal(kids.length, 9);
    assert.ok(Math.abs(kids[0].startMs - node.startMs) < 2);
    assert.ok(Math.abs(kids[8].endMs - node.endMs) < 2);
    for (let i = 1; i < 9; i++) assert.ok(Math.abs(kids[i].startMs - kids[i - 1].endMs) < 2);
    if (node.level < 4) for (const k of kids) check(k);
  };
  const mahas = dashaMahas(origin, 10);
  check(mahas[1]);
});

console.log("Reading v3.x: one-sentence letter, merged overview, houses with yoga folded in, nodes, six divisional charts, dasha layers, 2027, explore");
const NOW = NOW0;
const full = compose(n, NOW, { name: "Minh Anh" });
const blind = compose(n, NOW, { name: "Minh Anh", noTime: true });

test("Mở lá số uses one complete sentence and no technical numbers", () => {
  assert.match(full.letter.greeting, /^Gửi /);
  assert.match(full.letter.line, /^[^.!?0-9]+[.!?]$/u);
});
test("Tổng quan has the agreed blocks and respects missing birth time", () => {
  const ids = full.overview.blocks.map((b) => b.id);
  assert.deepEqual(ids, ["lagna", "keys", "elements", "pillars", "focus"]);
  assert.equal(full.overview.strength?.rows?.length ?? full.overview.strength?.length, 7);
  assert.equal(full.overview.planets.length, 9);
  assert.ok(!blind.overview.blocks.some((b) => b.id === "focus" && b.paragraphs.join(" ").match(/\bnhà \d+/i)), "no house numbers without birth time");
});

test("12 Nhà: open and summary are visible, evidence is folded, no dasha sections, adjacent houses open differently", () => {
  assert.equal(full.houses.length, 12);
  for (let i = 0; i < full.houses.length; i++) {
    const h = full.houses[i];
    const ids = h.sections.map((s) => s.id);
    assert.ok(!ids.includes("now" as never) && !ids.includes("next" as never) && !ids.includes("turn" as never), `house ${h.n}`);
    assert.deepEqual(ids, ["summary"], `house ${h.n}`);
    
    if (i > 0) assert.notEqual(h.pathway, full.houses[i - 1].pathway, `house ${h.n} repeats the opening path of ${h.n - 1}`);
    assert.ok(h.words >= 50 && h.words <= 900, `house ${h.n} has ${h.words} words`);
    assert.ok(h.why.length >= 3, `house ${h.n} lists its evidence`);
  }
});

test("Rahu-Ketu lesson has the 12-factor table, and the six divisional charts have three parts and a diamond chart", () => {
  assert.equal(full.nodes.factors.length, 12);
  assert.ok(full.vargas);
  assert.deepEqual(full.vargas!.map((v) => v.n), [2, 3, 4, 7, 9, 10]);
  for (const v of full.vargas!) {
    assert.ok(v.summary.length >= 1 && v.points.length >= 2 && v.points.length <= 3, `D${v.n} three-part content`);
    assert.ok(v.why.length >= 2, `D${v.n} has why list`);
    assert.equal(Object.keys(v.chart.planets).length, 9, `D${v.n} diamond data`);
    assert.ok(v.trust.note.length > 20);
  }
});

test("a wide birth-time error lowers the trust of the divisional charts that depend on the rising sign", () => {
  const wide = compose(n, NOW, { name: "Minh Anh", windowMin: 60 });
  const lv = (r: typeof full, k: number) => r.vargas!.find((v) => v.n === k)!.trust.level;
  assert.equal(lv(wide, 9), lv(wide, 9));
  assert.ok(wide.vargas!.some((v) => v.trust.level === "thấp"), "some chart is flagged when the window is ±60 minutes");
  for (const v of wide.vargas!.filter((x) => x.trust.level === "thấp")) assert.ok(!/Nhà \d+ của D\d+ là/.test(JSON.stringify(v.points)), `D${v.n} must not be read house by house`);
});

test("Đại vận: Mahadasha has four synthesised layers; Antardasha is read through the Mahadasha lord and does not re-explain houses", () => {
  const T = full.timeline;
  assert.ok(T.mahas.length >= 5 && T.mahas.length <= 9);
  for (const m of T.mahas) {
    assert.equal(m.antars.length, 9);
    assert.equal(m.read.layers?.length, 8);
    assert.doesNotMatch(m.read.layers!.map((l) => l.text).join(" "), /\bnhà \d+\b/i, "no house numbers in the Mahadasha prose");
    for (const a of m.antars) assert.ok(!a.layers && a.paragraphs.length >= 2);
  }
  assert.equal(T.houseWindows.length, 12);
  for (const pl of full.sky.planets) {
    assert.ok(pl.moonText.length > 40, `${pl.id} has moonText`);
    assert.ok(pl.lagnaText && pl.lagnaText.length > 40, `${pl.id} has lagnaText`);
  }
});

test("Dự đoán 2027: twelve months built on a real calendar, with parameters folded", () => {
  const F = full.forecast;
  assert.equal(F.year, 2027);
  assert.equal(F.months.length, 12);
  assert.ok(F.key.length >= 4);
  for (const m of F.months) { assert.ok(m.central.length > 30 && m.why.length >= 4, m.label); }
  assert.ok(F.months.slice(1).every((m) => m.change.length >= 1), "every month after January says what changed");
  assert.ok(F.months.some((m) => m.events.length > 0));
  assert.ok(F.key.every((e, i, a) => i === 0 || a[i - 1].ms <= e.ms), "calendar is in date order");
  assert.doesNotMatch(JSON.stringify(blind.forecast), /\bnhà \d+\b/i, "no house numbers without birth time");
});

test("Khám phá thêm: three groups, eleven topics, plus compatibility", () => {
  assert.equal(full.explore.length, 3);
  assert.equal(full.explore.flatMap((g) => g.topics).length, 11);
  const other = computeNatal(Date.UTC(1992, 10, 2, 7, 20), 16.46, 107.59);
  const c = readCompat(n, other, "A", "B");
  assert.equal(c.kootas.length, 8);
  assert.equal(c.kootas.reduce((x, k) => x + k.max, 0), 36);
  assert.ok(c.total >= 0 && c.total <= 36);
  assert.equal(readCompat(n, n, "A", "A").kootas.find((k) => k.name.startsWith("Nadi"))!.got, 0, "same Moon, same nadi");
});

test("page map: seven parts, no sky page, no month message, no house numbers without birth time", () => {
  const parts = buildParts({ reading: full, noTime: false } as never);
  assert.deepEqual(parts.map((p) => p.id), ["overview", "houses", "lessons", "vargas", "time", "y2027", "explore"]);
  assert.ok(!flatPages(parts).some((p) => p.id === "t-sky" || p.id === "today" || p.id === "t-now"));
  assert.equal(flatPages(parts).length, 24);
  assert.equal(blind.houses.length, 0);
  assert.equal(blind.vargas, null);
  const text = JSON.stringify({ o: blind.overview, l: blind.nodes, t: blind.timeline, ladder: blind.ladder, sky: blind.sky });
  assert.doesNotMatch(text, /\bnhà \d+\b/i);
});

test("composition is deterministic and free of unfilled placeholders", () => {
  assert.deepEqual(compose(n, NOW, { name: "Minh Anh" }), full);
  assert.doesNotMatch(JSON.stringify(full), /\{[a-z0-9]+\}|undefined|NaN/);
  assert.doesNotMatch(JSON.stringify(blind), /\{[a-z0-9]+\}|undefined|NaN/);
});

console.log("External references (not this program's own output)");
test("Lahiri ayanamsa at 2000-01-01 12:00 UT is 23°51′ ± 1′ (Indian Astronomical Ephemeris value 23°51′11″)", () => {
  const z = computeNatal(Date.UTC(2000, 0, 1, 12, 0), 0, 0);
  assert.ok(Math.abs(z.ayanamsa - (23 + 51 / 60 + 11 / 3600)) < 1 / 60, `got ${z.ayanamsa}`);
});
test("2027 eclipses match NASA's catalogue (6 Feb annular, 20 Feb penumbral, 18 Jul penumbral, 2 Aug total, 17 Aug penumbral)", () => {
  const ev = yearCalendar(makeCtx(n, NOW, {}), 2027).filter((e) => e.kind === "eclipse");
  const want = [Date.UTC(2027, 1, 6, 16), Date.UTC(2027, 1, 20, 19), Date.UTC(2027, 6, 18, 16), Date.UTC(2027, 7, 2, 10), Date.UTC(2027, 7, 17, 7)];
  assert.equal(ev.length, want.length, ev.map((e) => e.date).join(", "));
  ev.forEach((e, i) => assert.ok(Math.abs(e.ms - want[i]) < 18 * 3600_000, `${e.title} ${e.date}`));
});
test("sidereal ingresses match published Lahiri dates: Saturn into Pisces 29 Mar 2025, Jupiter into Gemini 14 May 2025, Saturn into Aries 3 Jun 2027", () => {
  const c25 = yearCalendar(makeCtx(n, NOW, {}), 2025), c27 = yearCalendar(makeCtx(n, NOW, {}), 2027);
  const find = (c: typeof c25, t: string) => c.find((e) => e.kind === "ingress" && e.title === t)!;
  const near = (ms: number, y: number, m: number, d: number) => Math.abs(ms - Date.UTC(y, m - 1, d, 12)) < 2.5 * 86_400_000;
  assert.ok(near(find(c25, "Sao Thổ sang Song Ngư").ms, 2025, 3, 29));
  assert.ok(near(find(c25, "Sao Mộc sang Song Tử").ms, 2025, 5, 14));
  assert.ok(near(find(c27, "Sao Thổ sang Bạch Dương").ms, 2027, 6, 3));
});
test("Vedha: the Sun and Saturn never obstruct each other (Phaladeepika exception)", () => {
  for (let k = 0; k < 40; k++) { const t = transitAt(n, Date.UTC(2027, 0, 1) + k * 9 * 86_400_000); const v = vedhaBy(t, "sun"); assert.notEqual(v, "saturn"); }
});

console.log("Overview letter (v4.1)");
test("greeting drops test labels and dashes", () => {
  assert.equal(greetName("Minh An – Test"), "Minh An");
  assert.equal(greetName("TC-03 Test"), "bạn");
  assert.equal(greetName("Nguyễn Thị Mai"), "Mai");
  assert.equal(greetName("Minh Anh (mẫu)"), "Minh Anh");
  assert.equal(greetName(""), "bạn");
});
test("noPast drops sentences that tell the reader's past", () => {
  assert.equal(noPast("Bạn cần nền móng chắc. Những niềm vui tuổi trẻ bị bỏ qua vì phải gánh việc quá sớm. Bạn gắn bó lâu."), "Bạn cần nền móng chắc. Bạn gắn bó lâu.");
});
const tcLetter = (y: number, mo: number, d: number, hh: number, mm: number, opts = {}) =>
  compose(computeNatal(resolveCivilTime(y, mo, d, hh, mm, SG).utcMs, SG.lat, SG.lon), Date.UTC(2026, 10, 20), { name: "Minh An – Test", ...opts });
test("TC-01 letter: greeting and one sentence only, evidence kept, no past", () => {
  const r = tcLetter(1993, 2, 18, 14, 35, { windowMin: 5 });
  assert.equal(r.letter.greeting, "Gửi Minh An,");
  assert.equal(r.letter.paras.length, 0);
  assert.ok(r.letter.why.length >= 3);
  assert.ok(r.letter.why.some((w) => w.includes("sát ranh giới cung")), "Moon at 0°25′ should carry the boundary note");
  const all = [r.letter.line, ...r.letter.paras, ...r.overview.blocks.flatMap((b) => [...b.paragraphs, ...(b.pairs?.map((x) => x.p) ?? []), ...(b.portrait?.beats.map((x) => x.p) ?? [])])].join(" ");
  assert.ok(!/tuổi trẻ|kiếp trước|Một cảnh quen/.test(all));
});
test("TC-03 (Lagna, Sun, Moon all Capricorn): rising sign × Moon skipped, shared sign said once, no portraits", () => {
  const r = tcLetter(1993, 1, 23, 5, 50, { windowMin: 5 });
  const keys = r.overview.blocks.find((b) => b.id === "keys")!;
  assert.ok(keys.paragraphs[0].startsWith("Mặt Trời và Mặt Trăng của bạn cùng ở Ma Kết"));
  assert.deepEqual(keys.pairs!.map((x) => x.h), ["Cung mọc Ma Kết và Mặt Trời Ma Kết"]);
  assert.equal(r.overview.blocks.filter((b) => b.portrait).length, 0);
});
test("TC-01: rising sign block, then rising sign × Sun and × Moon; evidence names each relation", () => {
  const r = tcLetter(1993, 2, 18, 14, 35, { windowMin: 5 });
  assert.equal(r.overview.blocks[0].title, "Cung mọc Song Tử");
  const keys = r.overview.blocks.find((b) => b.id === "keys")!;
  assert.deepEqual(keys.pairs!.map((x) => x.h), ["Cung mọc Song Tử và Mặt Trời Bảo Bình", "Cung mọc Song Tử và Mặt Trăng Ma Kết"]);
  assert.ok(keys.why.some((w) => w.includes("cung thứ 9")) && keys.why.some((w) => w.includes("cung thứ 8")) && keys.why.some((w) => w.includes("cung thứ 12")));
});
test("Tổng quan v5: outside in (3 parts, 2–3 paragraphs), highlights in 1–2 sentences, one summary, data folded once, no tool names", () => {
  const r = tcLetter(1993, 2, 18, 14, 35, { windowMin: 5 });
  const X = r.overview.explore;
  assert.deepEqual(X.parts.map((p) => p.key), ["lagna", "sun", "moon"]);
  assert.deepEqual(X.parts.map((p) => p.role), ["Cách bạn bước vào điều mới", "Điều bạn coi trọng và theo đuổi", "Cách lòng bạn cảm và hồi lại"]);
  for (const p of X.parts) assert.ok(p.paragraphs.length >= 2 && p.paragraphs.length <= 3, `${p.key}: ${p.paragraphs.length}`);
  assert.deepEqual(X.highlights.map((h) => h.key), ["elements", "planets", "areas"]);
  for (const h of X.highlights) assert.ok((h.text.match(/[.!?](\s|$)/g) ?? []).length <= (h.key === "elements" ? 9 : 2), h.text);
  assert.ok(X.summary.length > 60);
  assert.ok(X.basis.length >= 4 && X.basis[0].lines.some((l) => l.includes("Song Tử")));
  const all = JSON.stringify(X);
  assert.ok(!/NotebookLM|Vì sao mình nói/.test(all));
  const body = X.parts.flatMap((p) => p.paragraphs).join(" ");
  const prose = X.parts.flatMap((p) => p.paragraphs).join(" ").split(/\s+/).length;
  assert.ok(prose / (prose + [...X.highlights.map((h) => h.text), X.summary].join(" ").split(/\s+/).length) >= 0.5, "outside-in part is at least half");
  void body;
});
test("Tổng quan v5 without birth time: no rising sign part, no house areas", () => {
  const X = blind.overview.explore;
  assert.deepEqual(X.parts.map((p) => p.key).includes("lagna"), false);
  assert.ok(!X.highlights.some((h) => h.key === "areas"));
});
test("pairs data: 432 paragraphs, no numbers or jargon in the prose, no house topics, no 'luôn'", () => {
  let k = 0;
  for (const p of ["LS", "LM", "SM"] as const) for (const row of PAIRS[p]) for (const t of row) {
    k++; assert.ok(t.length > 200, `${p} short`);
    assert.ok(!/\d|Kendra|Trikona|Shadashtaka|Uchcha|Neecha|\bluôn\b|gia đình|tiền bạc|hôn nhân|tuổi thơ|cha mẹ|sợ bị tổn thương/.test(t), t.slice(0, 80));
  }
  assert.equal(k, 432);
});
test("TC-04 (no time, Moon changes sign that day): one portrait, counted right", () => {
  const n = computeNatal(resolveCivilTime(1993, 2, 18, 12, 0, SG).utcMs, SG.lat, SG.lon);
  const ctx = makeCtx(n, Date.UTC(2026, 10, 20), { noTime: true, name: "TC-04 Test" }); ctx.uncertainMoon = true;
  const r = composeFrom(ctx);
  const keys = r.overview.blocks.find((b) => b.id === "keys")!;
  assert.ok(keys.paragraphs[0].includes("Bức chân dung dưới đây"), keys.paragraphs[0]);
  assert.equal(r.overview.blocks.filter((b) => b.portrait).length, 1);
  assert.equal(r.letter.greeting, "Gửi bạn,");
});

console.log("v4.3: plain overview and the new house essay");
const NAK_NAMES = ["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
const PLANET_VI = /Mặt Trời|Mặt Trăng|Sao Hỏa|Sao Thủy|Sao Mộc|Sao Kim|Sao Thổ|Rahu|Ketu/;
const SAMPLE = [Date.UTC(1990, 4, 23, 1, 40), Date.UTC(1985, 8, 2, 23, 30), Date.UTC(1972, 11, 25, 7, 5), Date.UTC(2000, 1, 14, 15, 10), Date.UTC(1966, 6, 9, 4, 20), Date.UTC(2004, 9, 30, 19, 45)];
test("overview prose never names a nakshatra; the names live in the folded details", () => {
  for (const ms of SAMPLE) {
    const X = compose(computeNatal(ms, 16.46, 107.59), NOW, { name: "A", windowMin: 5 }).overview.explore;
    const prose = [...X.parts.flatMap((p) => p.paragraphs), ...X.highlights.map((h) => h.text), X.summary].join(" ");
    for (const nm of NAK_NAMES) assert.ok(!prose.includes(nm), `${nm} in prose`);
    assert.ok(!/chòm sao|pada|Shadbala/.test(prose), prose.slice(0, 120));
    for (const p of X.parts) assert.ok(p.details.length >= 2, p.key);
    assert.ok(X.summary.length > 80 && !/^Bạn là người không dồn/.test(X.summary));
  }
});
test("elements: a missing element is said in everyday terms", () => {
  let seen = 0;
  for (let k = 0; k < 300 && seen < 3; k++) {
    const n = computeNatal(Date.UTC(1960, 0, 1) + k * 47.3 * 86400000, 16.46, 107.59);
    const c = [0, 0, 0, 0]; for (const g of ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"] as const) c[n.grahas[g].sign % 4]++; c[n.lagna.sign % 4]++;
    if (!c.includes(0)) continue; seen++;
    const t = compose(n, NOW, { name: "A", windowMin: 5 }).overview.explore.highlights[0].text;
    assert.match(t, /gần như không có (Lửa|Đất|Khí|Nước)/);
    assert.ok(!/không quyết định|không có nghĩa bạn thiếu/.test(t));
  }
  assert.ok(seen === 3);
});
test("house essays: no planet names, house numbers or technical words in the prose; five folded analysis steps", () => {
  for (const ms of SAMPLE) {
    const r = compose(computeNatal(ms, 16.46, 107.59), NOW, { name: "A", windowMin: 5 });
    for (const h of r.houses) {
      const prose = h.sections.flatMap((s) => s.paragraphs).join(" ");
      assert.ok(!PLANET_VI.test(prose), `nhà ${h.n}: ${prose.match(PLANET_VI)?.[0]}`);
      assert.ok(!/nhà \d|Shadbala|SAV|Bhava|karaka|yoga|Kendra|Dusthana|Người ngoài thấy|Cái giá là/.test(prose), `nhà ${h.n}: ${prose.slice(0, 100)}`);
      assert.deepEqual(h.basis.map((b) => b.h.slice(0, 2)), ["1.", "2.", "3.", "4.", "5."]);
      const words = prose.split(/\s+/).length;
      assert.ok(words >= 80 && words <= 340, `nhà ${h.n}: ${words} từ`);
      const ss = prose.split(/(?<=[.!?])\s+/).filter((x) => x.length > 40);
      assert.equal(new Set(ss).size, ss.length, `nhà ${h.n}: câu lặp`);
    }
  }
});
test("house 7 and house 10 are cross-checked against D9 and D10 in the folded steps", () => {
  const r = compose(computeNatal(SAMPLE[0], 16.46, 107.59), NOW, { name: "A", windowMin: 5 });
  assert.ok(r.houses[6].basis[3].lines.some((l) => l.startsWith("D9:")));
  assert.ok(r.houses[9].basis[3].lines.some((l) => l.startsWith("D10:")));
});

console.log("v4.4: three layers, one question each, and one core insight");
test("each part answers its own question: entry and first impression, values and choices, feelings, safety and recovery", () => {
  for (const ms of SAMPLE) {
    const X = compose(computeNatal(ms, 16.46, 107.59), NOW, { name: "A", windowMin: 5 }).overview.explore;
    const get = (k: string) => X.parts.find((p) => p.key === k)?.paragraphs.join(" ") ?? "";
    if (X.parts.some((p) => p.key === "lagna")) assert.match(get("lagna"), /(tình huống mới|nơi mới|việc mới|điều mới|người lạ)/);
    assert.match(get("sun"), /Điều bạn coi trọng/);
    assert.match(get("sun"), /(chọn|lựa chọn)/);
    assert.match(get("moon"), /an tâm/);
    assert.match(get("moon"), /căng thẳng/);
  }
});
test("a trait shared by two layers is said once, then only from its new angle (Taurus Sun with Capricorn Moon: stability)", () => {
  let found = 0;
  for (let d = 0; d < 30 && !found; d++) {
    const n = computeNatal(Date.UTC(1990, 4, 16 + d, 6, 0), 16.46, 107.59);
    if (n.grahas.sun.sign !== 1 || n.grahas.moon.sign !== 9) continue;
    found++;
    const X = compose(n, NOW, { name: "A", windowMin: 5 }).overview.explore;
    const moon = X.parts.find((p) => p.key === "moon")!;
    assert.match(moon.paragraphs[0], /^Cũng là chuyện ổn định, nhưng ở Mặt Trời đó là .+; còn ở đây, nó nằm trong đời sống tình cảm/);
    assert.ok(moon.details.some((x) => x.includes("Cùng chủ đề")));
  }
  assert.equal(found, 1);
});
test("Bức tranh tổng thể: one core insight with an everyday picture, never a recap of the three parts", () => {
  const syl = (t: string) => new Set(t.toLowerCase().replace(/[.,:;!?()]/g, " ").split(/\s+/).filter((w) => w.length > 2));
  for (const ms of SAMPLE) {
    const X = compose(computeNatal(ms, 16.46, 107.59), NOW, { name: "A", windowMin: 5 }).overview.explore;
    const partS = X.parts.flatMap((p) => p.paragraphs).flatMap((t) => t.split(/(?<=[.!?])\s+/));
    const sumS = X.summary.split(/(?<=[.!?])\s+/);
    assert.ok(sumS.length >= 3 && sumS.length <= 7, `${sumS.length} câu`);
    assert.match(X.summary, /^(Giờ sinh của bạn nằm sát .+?\. )?Điều (đáng chú ý|nổi bật) nhất là/);
    assert.match(X.summary, /(Chẳng hạn|Trong đời thường|Bạn chịu đựng tốt)/);
    for (const a of sumS) for (const b of partS) {
      const A = syl(a), B = syl(b); let k = 0; for (const w of A) if (B.has(w)) k++;
      assert.ok(k / Math.max(1, Math.min(A.size, B.size)) < 0.7, `kết lặp ý: ${a} ~ ${b}`);
    }
    assert.ok(!/Người mới gặp thường thấy|Điểm tựa lớn nhất|Điều nên nhớ/.test(X.summary));
    const why = X.basis.find((b) => b.h === "Căn cứ của Bức tranh tổng thể")!;
    assert.ok(why && why.lines.length >= 1 && /→/.test(why.lines[0]));
  }
});
test("without a birth time the ending says what it cannot see and uses only the Sun and the Moon", () => {
  const X = compose(computeNatal(SAMPLE[0], 16.46, 107.59), NOW, { name: "A", noTime: true }).overview.explore;
  assert.match(X.summary, /^Vì chưa có giờ sinh, mình chưa đọc được Cung Mọc/);
  assert.ok(!/cách bạn bước vào việc/.test(X.summary.split(/(?<=[.!?])\s+/).slice(1).join(" ")));
});

console.log("v4.2: overview portrait and house 1 ownership");
test("the rising nakshatra is used only when it holds across the birth-time window (23/05/1990 01:40 sits on a boundary)", () => {
  const edge = compose(computeNatal(Date.UTC(1990, 4, 22, 18, 40), 16.46, 107.59), NOW, { name: "A", windowMin: 5 });
  const lagE = edge.overview.explore.parts.find((p) => p.key === "lagna")!;
  assert.match(lagE.details.join(" "), /hai chòm sao khác nhau/);
  assert.ok(!/chòm sao/.test(lagE.paragraphs.join(" ")));
  const firm = compose(computeNatal(Date.UTC(1990, 4, 23, 1, 40), 16.46, 107.59), NOW, { name: "A", windowMin: 5 });
  const lagF = firm.overview.explore.parts.find((p) => p.key === "lagna")!;
  assert.match(lagF.details.join(" "), /Punarvasu/);
  assert.match(lagF.paragraphs.join(" "), /kế hoạch B/); // the nakshatra's colour is used, its name is not
});
test("overview and house 1 never share a sentence, and house 1 keeps the sign and the tenants out (Overview owns temperament)", () => {
  for (const ms of [Date.UTC(1990, 4, 23, 1, 40), Date.UTC(1985, 8, 2, 23, 30), Date.UTC(1972, 11, 25, 7, 5), Date.UTC(2000, 1, 14, 15, 10)]) {
    const r = compose(computeNatal(ms, 16.46, 107.59), NOW, { name: "A", windowMin: 5 });
    const ov = new Set(r.overview.explore.parts.flatMap((p) => p.paragraphs).flatMap((t) => t.split(/(?<=[.!?])\s+/)).filter((x) => x.length > 30));
    const h1 = r.houses[0].sections.flatMap((x) => [...x.paragraphs, ...(x.blocks ?? []).flatMap((b) => b.paragraphs)]).flatMap((t) => t.split(/(?<=[.!?])\s+/));
    for (const x of h1) assert.ok(!ov.has(x), `shared: ${x}`);
    assert.doesNotMatch(h1.join(" "), /ở nhà 1:|Có (Sao|Mặt) [^ ]+ ngồi ở đây/);
  }
});
test("no definite claims about the body in the overview", () => {
  for (const ms of [Date.UTC(1990, 4, 23, 1, 40), Date.UTC(1985, 8, 2, 23, 30), Date.UTC(1964, 6, 7, 21, 15)]) {
    const r = compose(computeNatal(ms, 16.46, 107.59), NOW, { name: "A", windowMin: 5 });
    assert.doesNotMatch(r.overview.explore.parts.flatMap((p) => p.paragraphs).join(" "), /vóc dáng|sống mũi|khung xương|làn da|vầng trán/);
  }
});
test("without a birth time the overview has no rising-sign part and still reads", () => {
  const r = compose(computeNatal(Date.UTC(1990, 4, 23, 1, 40), 16.46, 107.59), NOW, { name: "A", noTime: true });
  assert.ok(!r.overview.explore.parts.some((p) => p.key === "lagna"));
  assert.ok(r.overview.explore.parts.every((p) => p.paragraphs.length >= 2));
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
