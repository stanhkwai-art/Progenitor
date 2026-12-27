// 第四版遊戲規則：純資料，冇畫面。金額百萬美元，時間以季計（q=0 係 2002 年第一季）。
// 指令函數成功回傳 null，未得就回傳原因代號（畫面負責翻譯）。
(function (root) {
'use strict';
const D = root.D || (require('./data5.js'), require('./data.js').D), K5 = root.Mkt || require('./mkt.js').Mkt, Pact = root.Pact || require('./pact.js').Pact, Fin = root.Fin || require('./fin.js').Fin, Trd = root.Trd || require('./sales.js').Trd, Wal = root.Wal || require('./money.js').Wal, Aut = root.Aut || require('./auto.js').Aut, Saga = root.Saga || require('./saga.js').Saga, pay = Fin.pay;
const G0 = 9.81, DEV = Object.keys(D.RIV), MATS = Object.keys(D.MAT), PROD = ['sw', 'chp', 'ai', 'bot'];
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sum = (a, f) => a.reduce((x, y) => x + f(y), 0);
const year = S => 2002 + S.q / 4;
function rnd(S) { S.seed = (S.seed + 0x6D2B79F5) | 0; let t = Math.imul(S.seed ^ (S.seed >>> 15), 1 | S.seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
function pick(S, a, w) { const W = a.map(w || (() => 1)), s = sum(W, x => x); if (s <= 0) return null; let r = rnd(S) * s; for (let i = 0; i < a.length; i++) if ((r -= W[i]) <= 0) return a[i]; return a[a.length - 1]; }
const lerp = (T, y) => { if (y <= T[0][0]) return y < T[0][0] ? 0 : T[0][1]; for (let i = 1; i < T.length; i++) if (y < T[i][0]) { const a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return T[T.length - 1][1]; };
const mood = y => y >= 2008.5 && y < 2010 ? .55 : y >= 2020.5 && y < 2022 ? 1.5 : y >= 2022 && y < 2023.5 ? .8 : 1;
const arch = (S, a) => S.fd.arch === a, trait = (S, t) => S.fd.traits.includes(t), doc = (S, d) => S.doc.includes(d);
const ctry = c => D.CITY[c].cy || (D.CITY[c].r ? D.REG[D.CITY[c].r].cy : 'un');
const hasSite = c => D.CITY[c].k === 'ind' || D.CITY[c].k === 'pad';
const cols = c => D.CITY[c].k === 'pad' ? 3 : 4, rowsOf = c => D.CITY[c].k === 'pad' ? 2 : 3;

// ── 開局 ──
function newGame(seed, fd) {
  const A = D.ARCH[fd.arch], line = fd.line;
  const S = { v: 4, q: 1, seed: seed | 0, fd: Object.assign({ traits: [] }, fd), core: line, cash: A.cash + (line === 'spa' ? 25 : line === 'sw' ? -15 : 0), own: 100, debt: 0, rep: 20, mor: 70, rp: 0, rb: 1, res: null, tech: {}, data: { P: 0, M: 0, A: 0, E: 0 }, land: {}, eng: {}, fac: [], un: [], uid: 1, id: 1, proj: [], parts: {}, veh: [], cars: [], pol: {}, rel: {}, mat: {}, pr: {}, prh: [], route: [], doc: [], docq: 0, jobs: [], inf: {}, sats: 0, satq: 1, rsat: {}, voy: [], seen: {}, mars: 0, goal: {}, cd: {}, storm: null, evs: [], swf: null, hist: [], log: [], red: 0, st: { ok: 0, fail: 0, land: 0, cars: 0 }, rest: {}, ipo: 0, spin: 0, pledge: null, fresh: {}, inc: {}, learn: {} };
  for (const r in D.REG) S.inf[r] = { me: 0 };
  for (const k in D.CTRY) S.rel[k] = (arch(S, 'sale') ? 38 : 30) + (trait(S, 'glot') ? 8 : 0);
  for (const m of MATS) { S.mat[m] = 0; S.pr[m] = 1; }
  const h = fd.home; S.inf[D.CITY[h].r].me = 22; S.rel[ctry(h)] += 10;
  const L = landOf(S, h); for (const i of [0, 1, 4, 5]) L[i].o = 'me'; L[0].b = 'hq'; L[0].lv = 1;
  const second = { spa: 'test', car: 'car', sw: 'off', chp: 'lab', ai: 'lab' }[line]; L[1].b = second; L[1].lv = 1;
  S.eng[h] = 20; S.un.push({ id: S.uid++, k: 'ceo', c: h, n: fd.name, f: fd.face });
  addLead(S, { spa: 'prop', car: 'mate', sw: 'code', chp: 'elec', ai: 'code' }[line], h);
  S.tech[D.LINE[line].tech === 'a1' ? 's1' : D.LINE[line].tech] = 0;
  // 每條線都有少少家底：太空有箭身同飛行電腦樣板，汽車有馬達樣板
  for (const i of { spa: ['h_al', 'a_1'], car: ['m_1'], sw: [], chp: [], ai: [] }[line]) S.parts[i] = { em: 'std', f: D.PART[i].f, t: 1, lv: 1 };
  for (const o of DEV) if (D.RIV[o].y <= 2002) enter(S, o);
  S.fseed = S.seed | 1; K5.init(S); Trd.init(S); spawn(S, 'sci', K5.isCN(S) ? 'pek' : 'dcc'); S.prh.push(MATS.map(m => price(S, m))); S.base = { [line]: h }; Aut.init(S); Fin.init(S); Wal.init(S); Saga.init(S); Wal.snapVal(S);
  return S;
}
function landOf(S, c) { return S.land[c] || (S.land[c] = Array.from({ length: cols(c) * rowsOf(c) }, () => ({ o: null, b: null, lv: 0, left: 0 }))); }
function addLead(S, sp, c) { const used = S.un.map(u => u.nm), i = [...D.NAMES.keys()].filter(i => !used.includes(i)), nm = pick(S, i.length ? i : [0]); const u = { id: S.uid++, k: D.LEAD[sp].k, sp, c, nm, f: (nm * 5 + 3) % 12 }; if (u.f === S.fd.face) u.f = (u.f + 1) % 12; S.un.push(u); return u; }
function enter(S, o) { const R = D.RIV[o]; rivPlot(S, R.h, 'hq', o); for (const r of R.like.slice(0, 3)) take(S, r, o, 13); S.rsat[o] = 0; }
function rivPlot(S, c, k, o) { S.fac.push({ c, k, o }); if (hasSite(c)) { const L = landOf(S, c); for (let i = L.length - 1, n = 0; i >= 0 && n < 1; i--) if (!L[i].o) { L[i].o = o; L[i].b = { hq: 'off', lab: 'lab', car: 'car', pad: 'pad', dc: 'dc', off: 'off' }[k]; L[i].lv = 1; n++; } } }

// ── 地盤 ──
const infl = (S, r, o) => (S.inf[r] && S.inf[r][o]) || 0;
const free = (S, r) => 100 - sum(Object.values(S.inf[r]), x => x);
function take(S, r, o, g) { const I = S.inf[r]; g = Math.min(g, 100 - (I[o] || 0)); let need = g - Math.min(g, free(S, r)); if (need > 0) { const oth = Object.keys(I).filter(k => k !== o), s = sum(oth, k => I[k]); for (const k of oth) I[k] -= need * I[k] / s; } I[o] = (I[o] || 0) + g; return g; }
const lead = (S, r) => { let b = null, m = 15; for (const k in S.inf[r]) if (S.inf[r][k] > m) { m = S.inf[r][k]; b = k; } return b; };
const sites = S => Object.keys(S.land).filter(c => S.land[c].some(p => p.o === 'me'));
const mine = (S, k, c) => { const o = []; for (const x of c ? [c] : sites(S)) (S.land[x] || []).forEach((p, i) => { if (p.o === 'me' && p.b && (!k || p.b === k)) o.push({ c: x, i, p }); }); return o; };
const live = (S, k, c) => mine(S, k, c).filter(x => !x.p.left);
const nLand = S => sum(sites(S), c => S.land[c].filter(p => p.o === 'me' && !p.r).length);
const landCost = (S, c) => { const L = landOf(S, c), n = L.filter(p => p.o).length; return +(D.CITY[c].L * (1 + .13 * n) * (1 + (year(S) - 2002) * .06) * (1 - K5.landSup(S, c))).toFixed(1); };
const ownNo = (S, c) => D.CITY[c].own && D.CITY[c].own !== K5.nat(S) && D.CITY[c].own !== K5.co(S);
// 租地：每季租金係地價 3.5%，簽約時鎖定；之後可以買斷
function landRent(S, c) { return +Math.max(.05, landCost(S, c) * .035).toFixed(2); }
function rentLand(S, c, i) { const p = landOf(S, c)[i]; if (ownNo(S, c)) return 'own'; if (p.o) return 'taken'; p.r = landRent(S, c); p.o = 'me'; return null; }
function buyOut(S, c, i) { const p = landOf(S, c)[i], k = landCost(S, c); if (!p.r) return 'done'; if (S.cash < k) return 'cash'; pay(S, -k, 'land'); p.lb = k; delete p.r; return null; }
const rentAll = S => sum(sites(S), c => sum(S.land[c], p => p.o === 'me' && p.r ? p.r : 0));
function buyLand(S, c, i) { const p = landOf(S, c)[i], P = S.pol[c]; if (ownNo(S, c)) return 'own'; if (p.o) return 'taken'; if (P && P.free > 0) P.free--; else { const k = landCost(S, c); if (S.cash < k) return 'cash'; pay(S, -k, 'land'); p.lb = k; } p.o = 'me'; return null; }
const near = (c, i) => { const w = cols(c), n = w * rowsOf(c), o = []; if (i % w) o.push(i - 1); if (i % w < w - 1) o.push(i + 1); if (i >= w) o.push(i - w); if (i + w < n) o.push(i + w); return o; };
function adj(S, c, i) { const L = S.land[c], p = L[i], o = []; if (!p.b || p.o !== 'me' || p.left) return o; for (const A of D.ADJ) if (A[0] === p.b && near(c, i).some(j => L[j].o === 'me' && L[j].b === A[1] && !L[j].left)) o.push(A); return o; }
const adjSum = (S, k, o) => { const M = live(S, k); return M.length ? sum(M, x => sum(adj(S, x.c, x.i).filter(a => a[1] === o), a => a[3])) / M.length : 0; };
const bldCost = (S, k, lv, c) => { const B = D.BLD[k], b = lv > 1 ? B.up[0] : B.c; return +(b * (trait(S, 'thrift') ? .88 : 1) * (1 + Math.max(0, year(S) - 2008) * .02) * (c ? K5.bldSup(S, c, k) : 1)).toFixed(1); };
function canBuild(S, c, k) { const B = D.BLD[k], lw = (k === 'pad' && K5.law(S, 'pad', c)) || (['pad', 'test', 'rock'].includes(k) && K5.law(S, 'spa', c)); if (lw) return 'law:' + lw; if (B.one) return 'one'; if (K5.banned(S, c, k)) return 'law:dc'; if ((k === 'pad') !== (D.CITY[c].k === 'pad') && (k === 'pad' || ['car', 'fab', 'batt', 'off', 'part'].includes(k))) return 'where'; if (B.need && !S.tech[B.need] && S.tech[B.need] !== 0) return 'tech:' + B.need; if (bldCost(S, k, 1, c) > S.cash) return 'cash'; return null; }
function build(S, c, i, k) { const p = landOf(S, c)[i], no = p.o !== 'me' ? 'land' : p.b ? 'taken' : canBuild(S, c, k); if (no) return no; const bc = bldCost(S, k, 1, c); pay(S, -bc, 'ppe', Fin.bln(S, k)); p.bc = p.bv = bc; p.jv = K5.jv(S, c, k) ? 1 : 0; p.b = k; p.lv = 1; p.left = Math.max(1, D.BLD[k].t + K5.slow(S, c, k) - (S.un.some(u => u.sp === 'plant' && u.c === c) ? 1 : 0)); return null; }
function upNo(S, c, i) { const p = S.land[c][i], B = D.BLD[p.b]; if (!B.up || p.lv > 1) return 'max'; if (p.b === 'car' && !has(S, 'b3')) return 'tech:b3'; if (p.b === 'pad' && !has(S, 'c33')) return 'tech:c33'; if (p.b === 'fab') { if (!has(S, 'h3c')) return 'tech:h3c'; const l = K5.law(S, 'fab2', c); if (l) return 'law:' + l; } return bldCost(S, p.b, 2, c) > S.cash ? 'cash' : null; }
function upgrade(S, c, i) { const no = upNo(S, c, i); if (no) return no; { const p = S.land[c][i], bc = bldCost(S, p.b, 2, c); pay(S, -bc, 'ppe', Fin.bln(S, p.b)); p.bc = (p.bc || 0) + bc; p.bv = (p.bv || 0) + bc; p.lv = 2; } return null; }
function raze(S, c, i) { const p = S.land[c][i]; if (p.b === 'hq' || p.o !== 'me') return 'one'; if (p.rk) return 'rk'; { const get = p.b ? bldCost(S, p.b, 1, c) * .35 : p.r ? 0 : landCost(S, c) * .7, l = p.b ? Fin.bln(S, p.b) : 'corp'; pay(S, get, 'oth', l); if (p.b) { Fin.use1(S, 'ppe', p.bv || 0, 'oth', l); delete p.bv; delete p.bc; } else { Fin.use1(S, 'land', p.lb || 0, 'oth', l); delete p.lb; } } if (p.b) { p.b = null; p.lv = 0; p.left = 0; } else { p.o = null; delete p.r; } trimEng(S, c); return null; }
const has = (S, t) => S.tech[t] !== undefined;
const autoW = S => (doc(S, 'lean') ? .9 : 1);
function site(S, c) {
  const C = D.CITY[c], P = S.pol[c] || {}, o = { c, use: 0, gen: 0, wat: 0, wgen: 0, seat: 0, wk: 0, up: 0, fuel: 0 };
  for (const { p } of mine(S, null, c)) { if (p.left) continue; const B = D.BLD[p.b], z = p.lv > 1 ? 2.6 : 1;
    if (B.p > 0) o.use += B.p * z * Aut.pw(S, p.b); else o.gen -= B.p * (p.b === 'sol' ? (has(S, 'sol') ? 1.6 : 1) * (C.lat > 50 ? .7 : Math.abs(C.lat) < 32 ? 1.15 : 1) : p.b === 'wind' ? (Math.abs(C.lat) > 45 ? 1.25 : 1) : 1);
    if (B.h > 0) o.wat += B.h * z; else o.wgen -= B.h; o.seat += B.s * z; o.wk += B.w * z * autoW(S) * Aut.wk(S, p.b); o.up += B.u * z; o.fuel += B.fuel || 0; }
  const ev = k => S.evs.some(e => e.k === k && e.c === c);
  const grow = 1 + (year(S) - 2002) * .035;
  o.grid = (C.P || 0) * grow * (ev('grid') ? .6 : 1) + (P.util ? 45 : 0); o.tap = (C.H || 0) * grow * (ev('dry') ? .55 : 1) + (P.util ? 30 : 0);
  { const x = K5.siteFx(S, c, k => live(S, k, c).length > 0); o.grid = Math.max(0, o.grid + x.pow); o.tap = Math.max(0, o.tap + x.wat); o.pc = x.pc; o.fx = x.L; if (o.pc && o.use) o.pc *= sum(live(S, null, c).filter(z => x.pk.includes(z.p.b)), z => D.BLD[z.p.b].p * (z.p.lv > 1 ? 2.6 : 1)) / o.use; }
  o.pk = o.use ? cl((o.grid + o.gen) / o.use, 0, 1) : 1; o.hk = o.wat ? cl((o.tap + o.wgen) / o.wat, 0, 1) : 1; o.k = Math.min(o.pk, o.hk) * (ev('strike') ? .4 : 1);
  o.cost = Math.min(o.grid, Math.max(0, o.use - o.gen)) * .075 * C.E * (P.util ? .6 : 1) * (1 - (o.pc || 0)) + Math.max(0, o.wat - o.wgen) * .012;
  o.eng = S.eng[c] || 0; o.pool = Math.round((C.T || 0) * (1 + (year(S) - 2002) * .05) * (trait(S, 'magnet') ? 1.3 : 1) + 60 * live(S, 'dorm', c).length - 20 * S.fac.filter(f => f.c === c).length); o.max = Math.min(o.seat, Math.max(o.pool, 0));
  o.wage = o.eng * .045 * C.W * (1 + (year(S) - 2002) * .05) * (doc(S, 'vert') ? 1.08 : 1); o.wwage = o.wk * .012 * Math.max(.12, Trd.wage(ctry(c), year(S)) / 39) * (1 + (year(S) - 2002) * .03);
  o.busy = sum(S.proj.filter(p => p.c === c), p => p.e); o.idle = Math.max(0, o.eng - o.busy);
  return o;
}
function hire(S, c, n) { const s = site(S, c); if (n > 0) { n = Math.min(Math.floor(n), Math.floor(s.max - s.eng)); if (n <= 0) return s.eng >= s.seat ? 'seat' : 'pool'; const k = n * .02; if (S.cash < k) return 'cash'; pay(S, -k, 'sga', 'corp', 'hr'); S.eng[c] = s.eng + n; } else { n = Math.min(-n, s.eng); if (!n) return 'none'; S.eng[c] = s.eng - n; pay(S, -n * .015 * (1 + K5.bl(S, 'fire')), 'sga', 'corp', 'hr'); S.mor = cl(S.mor - 1.5, 0, 100); trimEng(S, c); } return null; }
function trimEng(S, c) { const s = site(S, c); if (s.eng > s.seat) S.eng[c] = Math.floor(s.seat); let over = s.busy - S.eng[c]; for (const p of S.proj.filter(p => p.c === c)) if (over > 0) { const d = Math.min(over, p.e); p.e -= d; over -= d; } }
const morK = S => .7 + .0043 * S.mor;

// ── 研究 ──
const gen = (S, f) => Math.max(0, ...Object.keys(S.parts).filter(i => D.PART[i].fam === f).map(i => D.PART[i].g || 0));
const techCost = (S, t) => { const b = D.TECH[t].b; return Math.round(D.TECH[t].c * (S.kn && S.kn[t] ? .35 : 1) * (doc(S, 'open') ? .9 : 1) * (arch(S, 'chip') && (b === 'H' || b === 'I') ? .8 : 1) * (1 + K5.techBl(S, t))); };
const gate = (S, t) => Object.entries(D.TECH[t].g).filter(([k, v]) => S.data[k] < v);
const canTech = (S, t) => !has(S, t) && D.TECH[t].pre.every(p => has(S, p)) && K5.techLn(S, t) && !K5.techLk(S, t).length;
function techNo(S, t) { if (has(S, t)) return 'done'; if (!K5.techLn(S, t)) return 'line:' + D.BL[D.TECH[t].b][0]; const p = D.TECH[t].pre.find(p => !has(S, p)); if (p) return 'tech:' + p; const lk = K5.techLk(S, t)[0]; if (lk) return 'link:' + lk; if (year(S) < (D.TECH[t].y0 || 0)) return 'year:' + D.TECH[t].y0; return gate(S, t).length ? 'data' : null; }
// 研發投入：每個研究緊嘅工程師額外撥款（儀器、材料、電腦時間）
const RB = [{ v: .6, c: 0 }, { v: 1, c: .012 }, { v: 1.5, c: .045 }, { v: 2.1, c: .13 }, { v: 2.8, c: .32 }];
const resCost = S => sum(sites(S), c => site(S, c).idle) * RB[S.rb].c * (1 + (year(S) - 2002) * .04);
function research(S) { let r = 0; for (const c of sites(S)) { const s = site(S, c), L = live(S, 'lab', c), seats = sum(L, x => 30 * (x.p.lv > 1 ? 2.6 : 1)), inLab = Math.min(s.idle, seats); r += (inLab * 1.5 * (1 + sum(L, x => sum(adj(S, x.c, x.i), a => a[3])) / (L.length || 1)) + (s.idle - inLab)) * .14 * s.k; } return r * RB[S.rb].v * morK(S) * (doc(S, 'over') ? 1.22 : 1) * (arch(S, 'sale') ? .88 : 1) * Math.pow(1.08, gen(S, 'ai')) * (1 + Math.min(.3, live(S, 'dc').length * .05)) * (1 + Aut.eff(S, 'rnd')); }
function setRes(S, t) { const no = techNo(S, t); if (no && no !== 'data') return no; S.res = t; return null; }
function gain(S, k, n) { n *= (has(S, 'tel') ? 1.4 : 1) * (arch(S, 'turn') ? 1.3 : 1); S.data[k] += n; S.rp += n * .5; return Math.round(n * 10) / 10; }

// ── 項目預算 ──
const BUD = [{ v: 0, c: 0 }, { v: .55, c: .5 }, { v: 1, c: 1 }, { v: 1.35, c: 1.5 }, { v: 1.65, c: 2.2 }];
const LD = { prop: ['eng'], mate: ['hull', 'body', 'rec'], elec: ['avi', 'chp', 'sat', 'ada', 'cap', 'mot'], code: ['sw', 'ai'] };
function speed(S, p) { const N = p.N, a = Math.min(1.5, Math.sqrt(p.e / N)), f = p.fam; let k = a * morK(S) * site(S, p.c).k; if (S.un.some(u => u.c === p.c && LD[u.sp] && LD[u.sp].includes(f))) k *= 1.35;
  if (arch(S, 'first')) k *= 1.2; if (arch(S, 'vent')) k *= .88; if (arch(S, 'chip') && !PROD.includes(f)) k *= .9; if (doc(S, 'fast')) k *= 1.2; if (doc(S, 'over')) k *= 1.22; if (p.em === 'safe') k *= .75; k *= (1 + .05 * gen(S, 'sw')) * (1 + Aut.eff(S, 'spd')); k *= (1 + K5.homeSp(S, p.c, f === 'veh' ? 'hull' : f) + K5.baseSp(S, p.c, f)) * K5.proK(S, f); if (p.part) k *= K5.tooOld(S, p.part) ? 1 - K5.bl(S, 'copy') : 1 + K5.bl(S, 'nsp'); return k * BUD[p.b].v / p.T; }
const burn = p => p.b && p.e ? p.cost / p.T * BUD[p.b].c * Math.min(1, .4 + .6 * p.e / p.N) : 0;
const eta = (S, p) => { const v = speed(S, p); return v > 0 ? Math.ceil((1 - p.done) / v) : null; };
const partCost = (S, id, c) => Math.round(D.PART[id].c * (1 + (year(S) - 2002) * .01) * (c ? K5.devK(S, c, D.PART[id].fam) : 1) * (D.PART[id].fam === 'chp' ? 1 - Aut.eff(S, 'dchp') : 1) * (K5.tooOld(S, id) ? 1 + K5.bl(S, 'copy') : 1) * (1 - Pact.fx(S, 'rd', D.FAMLN[D.PART[id].fam])));
function partNo(S, id) { const P = D.PART[id]; if (P.sup) return 'sup'; if (P.need && !has(S, P.need)) return 'tech:' + P.need; if (S.proj.some(p => p.part === id)) return 'busy'; return null; }
const lawP = (S, fam, c, id) => { const np = K5.noPro(S, fam); if (np) return np; const l = D.FAMLN[fam] === 'spa' ? K5.law(S, 'spa', c) : ['x_3', 'x_4', 'x_5', 'i_2', 'i_3', 'i_4'].includes(id) && K5.law(S, 'aix', c); return l ? 'law:' + l : null; };
function newProj(S, o) { const s = site(S, o.c); if (!s.eng) return 'noeng'; const lw = lawP(S, o.fam, o.c, o.part); if (lw) return lw; if (D.FAMLN[o.fam] === 'spa' && ctry(o.c) === 'us') S.usr = 1; const p = Object.assign({ id: S.id++, done: 0, spent: 0, b: 2, e: Math.min(s.idle, o.N), em: 'std' }, o); S.proj.push(p); return null; }
function startPart(S, id, c, em) { const no = partNo(S, id); if (no) return no; const P = D.PART[id], up = S.parts[id]; if (up && (up.lv >= 3 || !P.u && P.g)) return 'max'; const k = up ? .5 : 1; return newProj(S, { k: 'part', part: id, fam: P.fam, c, em: em || 'std', N: Math.round(P.N * (up ? .7 : 1)), T: P.T * (up ? .6 : 1), cost: partCost(S, id, c) * k }); }
function setProj(S, id, x) { const p = S.proj.find(p => p.id === id); if (!p) return; if (x.b !== undefined) p.b = x.b; if (x.e !== undefined) { const s = site(S, p.c); p.e = cl(x.e, 0, p.e + s.idle); } if (x.kill) { S.proj = S.proj.filter(z => z !== p); if (p.veh) S.veh = S.veh.filter(v => v.id !== p.veh); if (p.car) S.cars = S.cars.filter(v => v.id !== p.car); } }
// ── 研發成敗 ──
D.FLOP = {
  t: [['實驗結果重複唔到', 'The result could not be repeated'], ['論文嘅方法喺實驗室外行唔通', 'The method failed outside the lab'], ['儀器校準錯咗，三個月數據作廢', 'A badly calibrated instrument spoiled three months of data']],
  eng: [['點火後燃燒室出現高頻震盪', 'The chamber shook with high-frequency instability'], ['渦輪泵軸承過熱', 'The turbopump bearings overheated']], hull: [['加壓測試時焊縫裂開', 'A weld split under pressure'], ['比設計重咗一成二', 'It came out 12% overweight']],
  avi: [['冷熱循環測試後電路板裂開', 'Boards cracked in thermal cycling'], ['兩部電腦對唔上時間', 'Two computers disagreed on the time']], rec: [['着陸腳鎖唔實', 'The landing legs would not lock'], ['風洞測試時柵格翼震到斷', 'A grid fin snapped in the wind tunnel']], cap: [['艙門漏氣', 'The hatch leaked'], ['降落傘打開次序錯咗', 'The parachutes opened in the wrong order']],
  sat: [['太陽能板展開到一半卡住', 'The solar panel jammed half open'], ['真空艙測試時天線失靈', 'The antenna failed in the vacuum chamber']], bat: [['充電三百次後容量跌咗三成', 'Capacity fell 30% after 300 charges'], ['針刺測試起火', 'It caught fire in the nail test']], mot: [['高速下磁石鬆脫', 'Magnets came loose at speed'], ['冷卻跟唔上', 'Cooling could not keep up']],
  body: [['側面撞擊測試唔合格', 'It failed the side-impact test'], ['壓鑄件有氣孔', 'The castings had air pockets']], ada: [['夜晚認唔到行人', 'It missed pedestrians at night'], ['感應器互相干擾', 'The sensors interfered with each other']], sw: [['試用客戶話太難用', 'Trial customers found it too hard to use'], ['用戶一多就死機', 'It crashed under load']],
  chp: [['首次流片唔着機', 'First silicon did not start'], ['良率得一成幾', 'Yield came in under 20%']], ai: [['訓練到一半發散', 'Training diverged halfway'], ['評測成績差過上一代', 'It scored below the previous version']], bot: [['行樓梯不停跌倒', 'It kept falling on stairs'], ['手指執唔到細件', 'The fingers could not grip small parts']],
  veh: [['各級接口對唔上', 'The stages did not mate'], ['全箭震動測試唔合格', 'It failed the full-vehicle shake test']], car: [['耐久測試行到八萬公里車架裂開', 'The frame cracked after 80,000 km of durability tests'], ['試產線一日只出到三架', 'The pilot line built only three a day']], x: [['測試唔合格', 'It failed testing']]
};
// 每項研發做完先知成唔成功。rOdds() 交返成功率同逐項原因，畫面同結算用同一條數，唔會講一套做一套。
// 失敗唔會歸零：退返六成進度，數據照攞，下次成功率高咗。多用咗嘅時間同錢會照入帳。
const FAMT = { P: ['eng'], M: ['hull', 'rec', 'body'], A: ['avi', 'cap', 'sat', 'ada'], E: ['bat', 'mot', 'body'], S: ['sw'], H: ['chp'], I: ['ai', 'bot'] };
const lostN = (S, k) => (S.rf && S.rf[k]) || 0;
function rOdds(S, k, id, o) {
  o = o || {}; const L = [], add = (z, v) => { if (Math.abs(v) >= .004) L.push([z, v]); }, y = year(S), f = lostN(S, k + ':' + id);
  if (k === 't') { const T = D.TECH[id], a = Math.max(0, (T.yr || y) - y); add('base', .93); add('hard', -Math.min(.2, T.c / 2800)); add('early', -Math.min(.3, a * .025)); add('exp', Math.min(.1, sum(FAMT[T.b] || [], x => Object.keys(S.parts).filter(i => D.PART[i].fam === x).length) * .015)); if (S.kn && S.kn[id]) add('kn', .05); }
  else if (k === 'p') { const P = D.PART[id], up = S.parts[id], T = P.need && D.TECH[P.need], a = Math.max(0, ((T && T.yr) || y) - y), n = Object.keys(S.parts).filter(i => i !== id && D.PART[i].fam === P.fam).length; add('base', up ? .95 : .92); add('hard', -Math.min(.22, Math.sqrt(P.c) * .009)); add('early', -Math.min(.3, a * .024)); add('exp', Math.min(.1, n * .025)); if (S.un.some(u => u.c === o.c && LD[u.sp] && LD[u.sp].includes(P.fam))) add('lead', .05); if (o.em === 'safe') add('safe', .06); if (o.em === 'perf') add('perf', -.08); }
  else { add('base', k === 'car' ? .92 : .9); add('exp', Math.min(.06, (k === 'car' ? S.cars : S.veh).filter(v => v.ok).length * .02)); }
  if (o.b === 4) add('rush', -.06); if (o.b === 1) add('slow', .02); add('mor', cl((S.mor - 55) * .001, -.04, .04)); add('fail', Math.min(.36, f * .12));
  return { p: cl(sum(L, x => x[1]), .35, .97), L };
}
const oKey = p => p.k === 'part' ? ['p', p.part] : p.k === 'veh' ? ['veh', p.veh] : ['car', p.car];
const pOdds = (S, p) => { const [k, id] = oKey(p); return rOdds(S, k, id, { c: p.c, em: p.em, b: p.rush > 1 ? 4 : p.b }); };
// 做唔成：返回 true 即係要再做
function flop(S, p, E) {
  const o = pOdds(S, p); if (rnd(S) < o.p) return false; const [k, id] = oKey(p), key = k + ':' + id; S.rf = S.rf || {}; S.rf[key] = lostN(S, key) + 1; p.fl = (p.fl || 0) + 1; p.done = .6; p.b = Math.min(p.b, 3); p.rush = 0;
  const P = p.k === 'part' && D.PART[p.part], g = P ? P.d : p.k === 'car' ? 'E' : 'A', got = gain(S, g, 2 + Math.sqrt(p.N) * .7), why = pick(S, D.FLOP[P ? P.fam : p.k] || D.FLOP.x), re = burn(p) > 0 ? +(p.cost * .4).toFixed(1) : 0;
  E.push({ t: 'flop', k, id, n: got, g, why, x: re, p: pOdds(S, p).p }); if (p.cost >= 60 || S.list) Saga.lab(S, P ? P.n : k === 'car' ? ['新車款', 'new car'] : ['新火箭', 'new rocket'], why, p.cost); return true;
}
function doneTech(S, E) {
  if (!S.res || techNo(S, S.res) || S.rp < techCost(S, S.res)) return; const id = S.res, c = techCost(S, id), o = rOdds(S, 't', id);
  if (rnd(S) < o.p) { S.rp -= c; S.tech[id] = S.q; E.push({ t: 'tech', id }); S.res = null; return; }
  S.rf = S.rf || {}; S.rf['t:' + id] = lostN(S, 't:' + id) + 1; S.rp -= c * .4; const why = pick(S, D.FLOP.t); E.push({ t: 'flop', k: 't', id, n: 0, why, x: Math.round(c * .4), p: rOdds(S, 't', id).p });
}
function finish(S, p, E) {
  if (p.k === 'part') { const P = D.PART[p.part], old = S.parts[p.part]; let f = P.f * (p.em === 'safe' ? .5 : p.em === 'perf' ? 1.3 : 1) * (doc(S, 'fast') ? 1.25 : 1) * (arch(S, 'turn') ? .75 : 1) * Math.pow(.88, gen(S, 'sw')) * (p.rush > 2 ? 1.25 : 1) * (ctry(p.c) === 'jp' ? .85 : 1) * Saga.les(S, P.fam) * (1 + K5.bl(S, 'flt')) * (.8 + rnd(S) * .4);
    if (old) { old.lv++; old.f *= .5; old.em = p.em; } else S.parts[p.part] = { em: p.em, f, t: 0, lv: 1 }; if (P.g) S.fresh[P.fam] = S.q; gain(S, P.d, 3 + P.N * .06); if (P.g === 1 || P.g) goal(S, 'prod'); E.push({ t: 'part', id: p.part, up: !!old }); }
  if (p.k === 'veh') { S.veh.find(v => v.id === p.veh).ok = 1; E.push({ t: 'veh', id: p.veh }); }
  if (p.k === 'car') { S.cars.find(v => v.id === p.car).ok = S.q; E.push({ t: 'car', id: p.car }); }
}
// ── 零件 ──
const owned = (S, fam) => Object.keys(D.PART).filter(i => D.PART[i].fam === fam && (S.parts[i] || (D.PART[i].sup && year(S) >= D.PART[i].sup)));
const pf = (S, id) => S.parts[id] || (S.sup && S.sup[id]) || { em: 'std', f: D.PART[id].f, t: 4, lv: 1 };
const perf = (S, id) => { const p = pf(S, id); return (p.em === 'perf' ? 1.08 : p.em === 'cost' ? .96 : 1) * (1 + .03 * (p.lv - 1)); };
function unit(S, id) { const P = D.PART[id], p = pf(S, id); if (P.sup) return P.u; let k = (p.em === 'cost' ? .75 : 1) * Math.pow(.9, p.lv - 1); if (P.fam === 'eng' && has(S, 'prn')) k *= .82; if (D.FAMLN[P.fam] === 'spa') k *= 1 - Aut.cut(S, 'spa'); k *= live(S, 'part').length ? .75 : doc(S, 'out') ? .85 : 1; if (doc(S, 'vert')) k *= .82; if (arch(S, 'first')) k *= .85; return P.u * k * (1 + K5.bl(S, 'unit')); }
const estF = (S, id) => { const p = pf(S, id), w = .55 / (1 + p.t * .9), h = ((id.charCodeAt(2) * 7 + (S.fd.face || 0) % 5) % 5 - 2) / 6; return [cl(p.f * (1 + (h - 1) * w), 0, 1), cl(p.f * (1 + (h + 1) * w), 0, 1)]; };
const testCost = (S, id) => +(.5 + D.PART[id].c * .045 + D.PART[id].u * .15).toFixed(1);
const testCap = S => sum(live(S, 'test'), x => 1) * 2 + 1;
function testNo(S, id) { const P = D.PART[id]; if (!S.parts[id] || P.g) return 'none'; if ((S.tq === S.q ? S.tn : 0) >= testCap(S)) return 'stand'; if (['eng', 'hull', 'rec'].includes(P.fam) && !live(S, 'test').length) return 'stand0'; return testCost(S, id) > S.cash ? 'cash' : null; }
function test(S, id) { const no = testNo(S, id); if (no) return { no }; const p = S.parts[id], P = D.PART[id]; pay(S, -testCost(S, id), 'rd', D.FAMLN[P.fam] || 'corp', 'p:' + id); S.tn = (S.tq === S.q ? S.tn : 0) + 1; S.tq = S.q; p.t++; const boom = rnd(S) < p.f * .8; p.f *= boom ? .5 : .74 - (has(S, 's3') ? .1 : 0); const r = { boom, k: P.d, n: gain(S, P.d, (2 + Math.sqrt(P.c) * .45) * (boom ? 1.5 : 1) / (1 + p.t * .12)) }; if (boom) r.x = pick(S, D.FAIL[P.fam] || D.FAIL.int); return r; }

// ── 火箭設計：真實火箭方程式 ──
function calc(S, d) {
  const e = D.ENG[D.PART[d.eng].e], h = D.PART[d.hull], k = e.f, tank = D.FUELK[k], pe = perf(S, d.eng), ph = perf(S, d.hull), rec = d.rec ? D.PART[d.rec].lv : 0;
  const m0 = d.n * e.thr * pe / (1.35 * G0), small = 1 + .28 * Math.exp(-m0 / 90), s2g = m0 * .2, s1g = m0 - s2g, fr = .055 * tank * h.dry / ph * small, eng2 = Math.max(.012 * s2g, .0008 * m0), e1 = e.mass * d.n * .9;
  const p1 = (s1g - e1) / (1 + fr), dry1 = s1g - p1; let p2 = (s2g - eng2) / (1 + fr * .85), dry2 = s2g - p2; if (rec > 1) { const x = dry2 * .45 + s2g * .018; p2 -= x; dry2 += x; }
  const isp1 = (e.sl * .3 + e.vac * .7) * (1 + (pe - 1) * .15), up = e.up * (1 + (pe - 1) * .15);
  const pay = (need, keep) => { const b1 = p1 * (keep ? .903 : 1), tot = pl => (isp1 * Math.log((m0 + pl) / (m0 + pl - b1)) + up * Math.log((p2 + dry2 + pl) / (dry2 + pl))) * G0 / 1000; if (tot(0) <= need) return 0; let lo = 0, hi = m0 * .2; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; tot(m) > need ? lo = m : hi = m; } return lo * (d.bo ? 2.45 : 1); };
  const o = { m0: m0 * (d.bo ? 2.6 : 1), thr: d.n * e.thr * (d.bo ? 3 : 1), up: {}, ex: {}, dv: 0, mat: h.mat === 'cf' ? 'cf' : 'al' };
  for (const x in D.ORB) { o.ex[x] = pay(D.ORB[x].dv, 0); o.up[x] = rec ? pay(D.ORB[x].dv, 1) : o.ex[x]; }
  let c = 2.2 * Math.pow(m0 / 26, .85) * unit(S, d.hull) + (d.n + 1) * unit(S, d.eng) + unit(S, d.avi) + (d.rec ? unit(S, d.rec) * Math.pow(m0 / 300, .4) : 0) + .6; if (k === 'h') c *= 1.25; if (d.bo) c *= 2.5;
  const rock = live(S, 'rock').length; if (K5.allyOn(S, 'spa')) c *= .95; c *= 1 - Pact.fx(S, 'cost', 'spa'); c *= rock ? 1 - .06 * (adjSum(S, 'part', 'rock') / .06 || 0) : doc(S, 'out') ? 1 : 1.25; const segs = Math.max(0, ...S.cars.filter(c => c.ok).map(c => D.PART[c.body].seg)); c *= Math.pow(.94, segs);
  o.cost = c; o.mq = o.m0 * .02; o.fq = o.m0 * .009; o.size = d.n >= 16 ? 'l' : d.bo ? 'h' : d.n >= 5 ? 'm' : 's'; o.dev = 7 * Math.pow(o.m0 / 26, .62) * (d.n >= 16 ? 3 : 1.4); o.T = d.n >= 16 ? 6 : d.n >= 5 ? 4 : 2; o.N = Math.round(12 * Math.pow(o.m0 / 26, .4)); return o;
}
const maxEng = S => has(S, 'c33') ? 33 : has(S, 'c9') ? 9 : 3;
function designNo(S, d) { if (!d.eng || !d.hull || !d.avi) return 'miss'; if (d.n > maxEng(S)) return 'tech:' + (d.n > 9 ? 'c33' : 'c9'); if (d.bo && !has(S, 'hv')) return 'tech:hv'; return null; }
function startVeh(S, d, c) { const no = designNo(S, d); if (no) return no; const x = calc(S, d), id = S.id; const r = newProj(S, { k: 'veh', veh: id + 1, fam: 'veh', c, N: x.N, T: x.T, cost: x.dev * K5.devK(S, c, 'veh') * (1 - Pact.fx(S, 'rd', 'spa')) }); if (r) return r; S.id++; S.veh.push(Object.assign({ id: id + 1, ok: 0, fl: 0, land: 0, int: .16 * (arch(S, 'turn') ? .75 : 1) }, d)); return null; }
const buildCost = (S, v) => { const x = calc(S, v), m = matNeed(S, x.mat, x.mq); return x.cost + m.cost; };
const refurb = (S, v) => calc(S, v).cost * (has(S, 'qr') ? .07 : .16) * (v.hull === 'h_ss' ? .8 : 1) * (D.PART[v.rec] && D.PART[v.rec].lv > 1 ? .7 : 1) + calc(S, v).cost * (D.PART[v.rec] && D.PART[v.rec].lv > 1 ? 0 : .2);
const vparts = v => [v.eng, v.hull, v.avi];
const qaK = S => (1 - .05 * K5.pro(S, 'qa')) * (2 - K5.missK(S, 'spa'));
function odds(S, v, cap) { const Q = qaK(S); let p = 1 - v.int * Q; for (const i of vparts(v)) p *= 1 - Q * pf(S, i).f * (i === v.eng ? Math.min(1.6, .7 + v.n * .05) : 1); if (cap) p *= 1 - pf(S, cap).f * Q; return p * .985; }
const landOdds = (S, v) => v.rec ? cl((1 - pf(S, v.rec).f) * (.97) + gen(S, 'ai') * .02 + Aut.eff(S, 'land'), 0, .985) : 0;
function capsule(S, lv) { return Object.keys(S.parts).filter(i => D.PART[i].fam === 'cap' && D.PART[i].lv >= lv)[0]; }
const bestSat = S => ['s_3', 's_2', 's_1'].find(i => S.parts[i]);
const phase = (b, q) => { const t = (q + .5) * 91.31 + 730, B = D.BODY[b]; let a = (B.L0 + B.d * t) - (100.46 + .985647 * t); return ((a % 360) + 540) % 360 - 180; };
const winOpen = (b, q) => { const B = D.BODY[b]; if (B.ph === undefined) return true; let d = phase(b, q) - B.ph; d = ((d % 360) + 540) % 360 - 180; return Math.abs(d) < (b === 'mar' ? 32 : 45); };
const nextWin = (b, q) => { for (let i = q; i < q + 16; i++) if (winOpen(b, i)) return i; return q; };
const pads = S => live(S, 'pad');
function makeNo(S, c, i, v) { const p = S.land[c][i]; if (p.rk) return 'taken'; if (!v.ok) return 'dev'; if (v.n >= 16 && p.lv < 2) return 'pad2'; if (site(S, c).k < .75) return 'power'; return buildCost(S, v) > S.cash ? 'cash' : null; }
function make(S, c, i, vid) { const v = S.veh.find(v => v.id === vid), no = makeNo(S, c, i, v); if (no) return no; const x = calc(S, v); pay(S, -x.cost, 'cogs', 'spa', 'veh:' + vid); useMat(S, x.mat, x.mq, 'spa', 'cogs', 'veh:' + vid); S.land[c][i].rk = { v: vid, used: 0 }; return null; }
function loads(S, c, i) {
  const rk = S.land[c][i].rk, v = S.veh.find(z => z.id === rk.v), x = calc(S, v), lat = 1 + (28.5 - Math.abs(D.CITY[c].lat)) * .004, o = [], rec = v.rec ? D.PART[v.rec].lv : 0, big = x.ex.leo * lat >= 85 && rec > 1 && has(S, 'ref');
  const cap = (to, ex) => to === 'moon' && big ? 100 : (ex ? x.ex : x.up)[to] * lat, sat = bestSat(S);
  o.push({ k: 'test', to: 'leo', n: ['試飛', 'Test flight'], c: 0 });
  for (const j of S.jobs) if (j.o === 'me') { const J = D.JOB[j.k], cp = J.cap && capsule(S, J.cap); o.push({ k: 'job', id: j.id, to: J.to, n: J.n, c: cp ? unit(S, cp) * .4 : 0, cp, pay: j.pay, t: J.t, ex: cap(J.to) < J.t, no: cap(J.to, 1) < J.t ? 'weak' : J.cap && !cp ? 'caps' : null }); }
  if (sat) { const n = Math.floor(cap('leo') / (sat === 's_1' ? .26 : sat === 's_2' ? .55 : .9)); if (n > 0) o.push({ k: 'sat', to: 'leo', num: n, sat, n: ['部署衛星', 'Deploy satellites'], c: n * unit(S, sat) }); }
  if (has(S, 'dsp') && cap('geo', 1) > .8) for (const b in D.BODY) if (!S.seen[b] && !S.voy.some(z => z.b === b)) o.push({ k: 'probe', b, to: b, n: ['探測船', 'Probe'], c: D.BODY[b].c, no: winOpen(b, S.q) ? null : 'win:' + b });
  if (big) { const w = winOpen('mar', S.q) ? null : 'win:mar'; if (S.mars < 2) o.push({ k: 'cargo', b: 'mar', to: 'mar', n: ['貨船', 'Cargo ship'], c: 500, no: !S.seen.mar ? 'ice' : w }); else o.push({ k: 'crew', b: 'mar', to: 'mar', n: ['載人船', 'Crew ship'], c: gen(S, 'bot') >= 3 ? 850 : 1200, no: !Saga.mpReady(S) ? 'mars5' : !has(S, 'isr') ? 'tech:isr' : !capsule(S, 2) ? 'caps' : w }); }
  for (const z of o) { z.c += rk.used ? refurb(S, v) : 0; z.c = +z.c.toFixed(1); z.od = odds(S, v, z.cp); if (!z.no && z.c > S.cash) z.no = 'cash'; if (rk.wait) z.no = 'refurb'; }
  return o;
}
function launch(S, c, i, L, sup) {
  const p = S.land[c][i], rk = p.rk, v = S.veh.find(z => z.id === rk.v), x = calc(S, v), ev = { t: 'launch', o: 'me', c, v: v.id, size: x.size, hull: v.hull, to: L.to, k: L.k, n: L.n }, sc = { s: 1, m: 1.8, h: 2.4, l: 5 }[x.size];
  const satC = L.k === 'sat' ? L.num * unit(S, L.sat) : 0, la = L.k === 'job' || L.k === 'sat' ? 'cogs' : 'rd'; const pk = L.k === 'sat' ? 'sats' : L.b ? 'voy:' + L.b : 'veh:' + v.id; pay(S, -satC, 'sat', 'net'); pay(S, satC - L.c, la, L.k === 'sat' ? 'net' : 'spa', pk); useMat(S, 'fuel', x.fq, 'spa', la, L.b ? pk : 'veh:' + v.id); Fin.units(S, 'spa', 'veh:' + v.id, 1); const hist = [v.int, ...vparts(v).map(z => pf(S, z).f * (z === v.eng ? Math.min(1.6, .7 + v.n * .05) : 1)), L.cp ? pf(S, L.cp).f : 0], ids = ['int', ...vparts(v), L.cp]; let bad = null;
  for (let n = 0; n < ids.length; n++) if (ids[n] && rnd(S) < hist[n] * qaK(S)) { bad = ids[n]; break; } if (!bad && rnd(S) > .985) bad = 'int';
  const job = L.k === 'job' && S.jobs.find(j => j.id === L.id), cut = (id, k) => { if (id === 'int') v.int *= k; else { const z = S.parts[id] || ((S.sup = S.sup || {})[id] = S.sup[id] || { em: 'std', f: D.PART[id].f, t: 4, lv: 1 }); z.f *= k; z.t += k < .6 ? 2 : .5; } }; v.fl++;
  if (bad) { Fin.use1(S, 'sat', satC, 'oth', 'net', 'sats'); const fam = bad === 'int' ? 'int' : D.PART[bad].fam; ev.fail = bad; ev.x = pick(S, D.FAIL[fam] || D.FAIL.int); cut(bad, .32); if (bad !== 'int') cut('int', .7); Saga.fail(S, bad); ev.rp = gain(S, 'P', 5 * sc) + gain(S, 'A', 5 * sc) + gain(S, 'M', 3 * sc); S.st.fail++; p.rk = null; S.learn[bad] = (S.learn[bad] || 0) + 1;
    const hit = (L.k === 'test' ? 2 : job && job.k === 'crw' ? 20 : 7) * (trait(S, 'calm') ? .5 : 1) * (doc(S, 'fast') ? .6 : 1) * (1 - .09 * K5.pro(S, 'pr')); K5.bump(S, L.k === 'test' ? -.03 : -.1, 'boom'); S.hl.push({ k: 'boom', x: ev.x[0], j: L.k !== 'test' }); S.rep = cl(S.rep - hit, 0, 100); S.mor = cl(S.mor - 3, 0, 100); if (job) job.due += 3; if (rnd(S) < .18) ev.pad = 1, p.left = 1; return ev; }
  for (const z of ids) if (z) cut(z, .9); const n = v.ok2 = (v.ok2 || 0) + 1, w = n <= 3 ? 1 : .3; S.st.ok++; if (n <= 2) { K5.bump(S, .05, 'fly'); S.hl.push({ k: 'fly' }); } ev.rp = gain(S, 'P', 4 * sc * w) + gain(S, 'A', 4 * sc * w) + gain(S, 'M', 1.5 * sc * w); S.rep = cl(S.rep + (n <= 3 ? 4 : 1), 0, 100); S.mor = cl(S.mor + (n <= 3 ? 4 : .5), 0, 100); goal(S, 'orbit');
  if (job) { goal(S, 'prod'); job.pay = Math.round(job.pay * (1 + Pact.fx(S, 'job', 'spa')) * 10) / 10; pay(S, job.pay, 'rev', 'spa', 'veh:' + v.id); Fin.earn(S, job.adv || 0, 'spa', 'veh:' + v.id); S.inc.job = (S.inc.job || 0) + job.pay; ev.pay = job.pay; S.jobs = S.jobs.filter(j => j !== job); S.rel[ctry(job.c)] = cl(S.rel[ctry(job.c)] + 3, 0, 100); if (job.k === 'crs') goal(S, 'iss'); if (job.k === 'crw') goal(S, 'crew'); if (job.k === 'hls') goal(S, 'moon'); }
  if (L.k === 'sat') { const q = D.PART[L.sat].q; S.satq = (S.satq * S.sats + q * L.num) / (S.sats + L.num); S.sats += L.num; ev.num = L.num; if (S.sats >= 1500) goal(S, 'sat'); }
  if (L.b) { const B = D.BODY[L.b]; if (sup) pay(S, -B.c * .4, 'rd', 'spa', 'voy:' + L.b); S.voy.push({ b: L.b, k: L.k, o: 'me', q0: S.q, q1: S.q + B.t - (has(S, 'ion') && L.k === 'probe' && B.t > 1 ? 1 : 0), od: sup ? .1 : 0, rp: 1, sup: sup ? 1 : 0 }); }
  if (v.rec) { if (L.ex) { ev.land = 'exp'; p.rk = null; } else if (rnd(S) > landOdds(S, v)) { ev.land = 'bad'; ev.lx = pick(S, D.FAIL.rec); cut(v.rec, .55); ev.rp += gain(S, 'A', 5 * sc) + gain(S, 'M', 3 * sc); p.rk = null; } else { ev.land = 'ok'; S.st.land++; v.land++; cut(v.rec, .85); rk.used++; if (!has(S, 'qr')) rk.wait = 1; goal(S, 'land'); } } else p.rk = null;
  ev.rp = Math.round(ev.rp); return ev;
}
function goal(S, id) { if (S.goal[id]) return; const g = D.GOAL.find(x => x.id === id), ok = year(S) < g.by; S.goal[id] = ok ? 1 : .5; const c = ok ? g.cash : Math.round(g.cash / 4); pay(S, c, 'oth', 'corp', 'prize'); S.rep = cl(S.rep + (ok ? 6 : 3), 0, 100); (S.gq = S.gq || []).push({ t: 'goal', id, ok, cash: c }); if (id !== 'prod') { S.hl.push({ k: 'goal', g: id, ok }); K5.bump(S, .06, 'goal'); K5.invite(S, 'spa', ok); } if (id === 'colony') S.win = S.q; }
const docSlots = S => { const n = Object.keys(S.goal).length; return n >= 5 ? 3 : n >= 2 ? 2 : 1; };
function setDoc(S, d) { if (doc(S, d)) { S.doc = S.doc.filter(x => x !== d); return null; } if (S.doc.length >= docSlots(S)) return 'slot'; if (S.q < S.docq) return 'wait:' + (S.docq - S.q); S.doc.push(d); S.docq = S.q + 4; return null; }

// ── 汽車 ──
const SEG = { 1: { p: 98, cap: .9, max: .9 }, 2: { p: 78, cap: 9, max: 60 }, 3: { p: 41, cap: 16, max: 1e9 } };
const expQ = y => lerp([[2002, .8], [2010, 1.05], [2016, 1.4], [2022, 1.7], [2028, 2.1], [2034, 2.5]], y);
function carCalc(S, m) {
  const b = D.PART[m.bat], t = D.PART[m.mot], y = D.PART[m.body], a = m.ada && D.PART[m.ada], g = SEG[y.seg], q = (y.q * perf(S, m.body) * .3 + b.q * perf(S, m.bat) * .45 + t.q * perf(S, m.mot) * .25) + (a ? a.q * .12 : 0);
  const cost = (unit(S, m.body) + unit(S, m.bat) * (y.seg === 1 ? 1 : y.seg === 2 ? 1.15 : .85) * (live(S, 'batt').length ? .78 : 1) * (K5.allyOn(S, 'bat') ? .82 : 1) + unit(S, m.mot) + (a ? unit(S, m.ada) : 0) + (y.seg === 3 ? 4 : 8) - Aut.cut(S, 'car') * g.p * .35 - (K5.allyOn(S, 'car') ? { 1: 3.5, 2: 2.4, 3: 1.4 }[y.seg] : 0)) * (1 - Pact.fx(S, 'cost', 'car'));
  const infl = 1 - Math.max(0, year(S) - 2021) * .018, pr = g.p * infl * [.88, 1, 1.15][m.pr === undefined ? 1 : m.pr] * (a ? 1.06 : 1);
  return { q, cost, price: pr, m: pr * .86 - cost, seg: y.seg, fault: (1 - (1 - pf(S, m.bat).f) * (1 - pf(S, m.body).f) * (1 - pf(S, m.mot).f)) * (1 - .1 * K5.pro(S, 'safe')) * (1 - Aut.eff(S, 'flt')), dev: { 1: 8, 2: 60, 3: 180 }[y.seg], T: { 1: 2, 2: 4, 3: 5 }[y.seg], N: { 1: 12, 2: 45, 3: 90 }[y.seg] };
}
function startCar(S, m, c) { if (!m.bat || !m.mot || !m.body) return 'miss'; const x = carCalc(S, m), id = S.id, r = newProj(S, { k: 'car', car: id + 1, fam: 'body', c, N: x.N, T: x.T, cost: x.dev * K5.devK(S, c, 'body') * (1 - Pact.fx(S, 'rd', 'car')) }); if (r) return r; S.id++; S.cars.push(Object.assign({ id: id + 1, ok: 0, pr: 1 }, m)); return null; }
const curCar = S => { const L = S.cars.filter(c => c.ok); return S.selCar && L.find(c => c.id === S.selCar) || L[L.length - 1]; };
function carSales(S) {
  const o = { n: 0, inc: 0, cap: 0, want: 0, k: 1, rev: 0, cost: 0, fr: 0, tx: 0, rows: [] }, m = curCar(S), F = live(S, 'car'); if (!m || !F.length) return o; Trd.init(S); const x = carCalc(S, m), g = SEG[x.seg], y = year(S);
  const capOf = f => g.cap * (f.p.lv > 1 && x.seg > 1 ? 5.2 : 1) * site(S, f.c).k * (1 + sum(adj(S, f.c, f.i), a => a[3])) * (S.un.some(u => u.sp === 'plant' && u.c === f.c) ? 1.1 : 1) * (doc(S, 'out') ? .92 : 1) * (f.p.jv ? .5 : 1) * (ctry(f.c) === 'de' ? 1.08 : 1) * (1 + K5.bl(S, 'out')) * Aut.out(S, 'car') * (1 + .025 * (K5.pro(S, 'ind') + K5.pro(S, 'robo'))) * K5.missK(S, 'car');
  const qk = cl(Math.pow(x.q / expQ(y), 1.6), .15, 1.6) * [1.3, 1, .72][m.pr], age = Math.pow(.955, Math.max(0, S.q - m.ok - 12));
  const wantOf = r => { const K = D.CTRY[D.REG[r].cy], sub = y >= K.evy && y < K.evy + 14 ? 1 + K.ev * .03 : 1; return Math.max(lerp(D.DEM, y), x.seg === 1 ? 9 : 0) * dem(S, 'car') * D.REG[r].w * infl(S, r, 'me') / 100 * .75 * qk * age * sub * (1 + Aut.eff(S, 'car')) * (1 + K5.fx(S, D.REG[r].cy, 'car', 'dem')) * K5.access(S, 'car', r) * (1 + .03 * K5.pro(S, 'styl')) * (K5.allyOn(S, 'car') ? 1.08 : 1) * (1 + Pact.fx(S, 'sale', 'car')) * (x.seg === 1 ? 3 : x.seg === 2 ? .7 : 1); };
  const P = Trd.carPlan(S, x, F, capOf, wantOf); o.cap = sum(F, capOf); o.want = P.want; o.rows = P.rows; if (P.want > g.max) { const k = g.max / P.want; o.want = g.max; if (sum(P.rows, r => r.n) > g.max) Trd.tot(P, g.max / sum(P.rows, r => r.n)); for (const r of P.rows) r.want *= k; }
  const n0 = sum(P.rows, r => r.n); o.need = { al: n0 * .3, li: n0 * .25, chip: n0 * .2 }; for (const k in o.need) o.k = Math.min(o.k, matNeed(S, k, o.need[k]).k); if (doc(S, 'lean') && o.k < 1) o.k = Math.max(0, 1 - (1 - o.k) * 2); Trd.tot(P, o.k); for (const k in o.need) o.need[k] *= o.k;
  o.n = P.n; o.rev = P.rev; o.cost = P.cost; o.fr = P.fr; o.tx = P.tx; o.ht = heat(S, 'car').h * .6; o.sq = o.rev * o.ht; o.inc = o.rev * .86 - o.cost - o.fr - o.tx - o.sq; o.m = o.n ? o.inc / o.n : x.m; o.model = m.id; return o;
}
// ── 軟件、晶片、AI ──
const EXP = { sw: [2002, 2009, 2016, 2024], chp: [2002, 2011, 2018, 2027], ai: [2012, 2019, 2026], bot: [2010, 2025, 2033] };
// 產品老化：下一代出現前三年起，舊產品逐季失色，唔會一夜之間冇晒客
const exC = (f, y) => { const T = EXP[f]; let e = 1; for (let i = 1; i < T.length; i++) e += cl((y - T[i] + 3) / 4, 0, 1); return e; };
// 經濟衰退：真實三次，之後每局唔同，約八至十一年一次
function slump(S, y) {
  y = y === undefined ? year(S) : y; const R = [[2008.75, 2010, .2, 'fin'], [2020.25, 2020.75, .22, 'cov'], [2022.5, 2023.5, .1, 'inf']];
  for (let i = 0, t = 2030; i < 6; i++) { t += 7 + (Math.abs(Math.imul((S.seed | 0) + i * 977, 2654435761) >> 8) % 16) / 4; R.push([t, t + 1.25, .2, 'cyc']); }
  for (const z of R) if (y >= z[0] && y < z[1]) return { d: z[2], k: z[3], end: z[1] }; return null;
}
const DEMK = { car: 1.3, bot: 1.3, chp: 1.2, ai: .8, sw: .7 }, dem = (S, f) => { const z = slump(S); return z ? 1 - z.d * DEMK[f] : 1; };
// 價格戰：年代越後、你佔有率越高，對手越會減價。領先一代、口碑、自動化同盟友可以減輕
const HIND = { car: 'car', chp: 'chp', sw: 'sw', ai: 'ai' };
function heat(S, f) {
  const y = year(S), era = cl((y - 2005) / 20, 0, 1), H = S.ms && S.ms[S.ms.length - 1], k = HIND[f], sh = k && H && H[k] ? H[k].me : 0, o = { sh, up: [], dn: [] };
  const a = era * .14, b = (.3 + .7 * era) * Math.min(.26, sh * .011); o.up.push(['era', a], ['share', b]); let m = 1; const cut = (id, c) => { if (c > .005) { o.dn.push([id, c]); m *= 1 - c; } };
  if (f === 'car') { const c = curCar(S); if (c && carCalc(S, c).q > expQ(y) * 1.1) cut('lead', .3); } else if (gen(S, f) > exC(f, y) + .4) cut('lead', .3);
  cut('rep', cl((S.rep - 40) / 60, 0, 1) * .2); cut('auto', Math.min(.25, Aut.A(S, f === 'bot' ? 'car' : f).lv * .05)); if (K5.allyOn(S, f === 'bot' ? 'car' : f) || S.ally.some(a => a.ln === (f === 'bot' ? 'car' : f))) cut('ally', .12);
  o.h = Math.min(.34, (a + b) * m); return o;
}
function lineSales(S, f) {
  const g = gen(S, f), y = year(S), o = { rev: 0, inc: 0, cap: 0, g }; if (!g) return o; const ex = EXP[f].filter(t => y >= t).length || 1, old = Math.max(0, exC(f, y) - g), fr = Math.pow(.42, old) * (g > ex ? 1.25 : 1); o.lag = ex - g; o.old = old; o.ht = heat(S, f).h;
  Trd.init(S); const mult = lerp(D.MKT[f], y) * dem(S, f) * fr * .85 * (1 + Aut.eff(S, f)) * (S.core === f ? 1.2 : (S.core === 'ai' && f === 'sw') || (S.core === 'car' && f === 'bot') ? 1.1 : .7) * (f === 'bot' ? K5.missK(S, 'car') : K5.lineK(S, f)) * (f === 'ai' && K5.allyOn(S, 'ai') ? 1.12 : f === 'sw' ? (K5.allyOn(S, 'sw') ? 1.18 : K5.allyOn(S, 'ai') ? 1.12 : 1) : 1) * (1 + Pact.fx(S, 'sale', f === 'bot' ? 'car' : f)); o.rows = Trd.lineRows(S, f, mult); o.want = sum(o.rows, r => r.want);
  if (f === 'bot') o.cap = 40 + (live(S, 'part').length * 70 + sum(live(S, 'car'), x => x.p.lv > 1 ? 700 : 160)) * (1 + g * .5) * (1 + K5.bl(S, 'out')) * Aut.out(S, 'car');
  if (f === 'sw') o.cap = sum(live(S, 'off'), x => site(S, x.c).k * Math.min(1, site(S, x.c).eng / site(S, x.c).seat * 1.25) * (1 + sum(adj(S, x.c, x.i), a => a[3]))) * 28 * (1 + (y - 2002) * .22) * (1 + g * .25) * (1 + Aut.eff(S, 'sw')) + 6;
  if (f === 'chp') { o.fab = sum(live(S, 'fab'), x => site(S, x.c).k * (x.p.lv > 1 ? 4.2 : 1)) * 520 * (1 + g * .3) * (1 + K5.bl(S, 'fab')) * Aut.out(S, 'chp'); o.cap = 1e9; }
  if (f === 'ai') o.cap = sum(live(S, 'dc'), x => site(S, x.c).k) * 170 * (1 + .5 * gen(S, 'chp')) * (1 + g * .3) * (1 + .04 * K5.pro(S, 'dco')) * (K5.allyOn(S, 'chp') ? 1.15 : 1) * (1 + Pact.fx(S, 'cap', 'ai')) * (1 + Aut.eff(S, 'ai')) + 45;
  o.rev = Math.min(o.want, o.cap); const p = doc(S, 'open') && f !== 'ai' ? .85 : 1, a = arch(S, 'chip') && f !== 'sw' ? 1.3 : 1;
  o.inc = f === 'chp' ? Math.min(o.rev, o.fab) * (.56 + adjSum(S, 'fab', 'water') + Aut.cut(S, 'chp') * .8) + Math.max(0, o.rev - o.fab) * .34 * (S.evs.some(e => e.k === 'port') ? .6 : 1) : o.rev * (f === 'sw' ? .72 : f === 'bot' ? .4 : .48); o.pc = Trd.placeCost(S, f); { let left = o.rev; o.x = 0; for (const z of o.rows) { z.rev = Math.min(z.want, left); left -= z.rev; o.x += z.rev * z.x; } } const pk = f === 'chp' ? Math.min(o.rev, o.fab) : o.rev; o.inc *= p * a; o.gm = o.rev ? o.inc / o.rev : 0; o.sq = o.rev * o.ht * (f === 'chp' && o.fab < o.rev ? .7 : 1); o.inc -= o.x + pk * o.pc + o.sq; o.inc += o.rev * Pact.fx(S, 'cost', f === 'bot' ? 'car' : f) * .5; return o;
}
// ── 衛星網 ──
const infra = (S, r) => live(S, 'dish').some(x => D.CITY[x.c].r === r) || live(S, 'dish').some(x => ctry(x.c) === D.REG[r].cy);
const cover = (S, r) => { const l = Math.abs(D.REG[r].lat); return Math.min(1, S.sats / (l > 44 ? 700 : l > 30 ? 1200 : 2200)); };
// 四種服務：家用係基本，其他要開設。數字係對家用收入嘅比例
const SVC = { home: { c: 0, k: 1 }, sea: { c: 30, k: .14 }, gov: { c: 45, k: .13 }, tel: { c: 120, k: .3 } };
const svcOn = (S, k) => k === 'home' || !!(S.svc && S.svc[k]);
const svcNo = (S, k) => svcOn(S, k) ? 'done' : !S.sats ? 'svc' : k === 'sea' && !has(S, 'lsr') ? 'tech:lsr' : k === 'gov' && S.rel[ctry(S.fd.home)] < 45 ? 'rel:45' : k === 'tel' && !S.parts.s_3 ? 'phone' : S.cash < SVC[k].c ? 'cash' : null;
function openSvc(S, k) { const no = svcNo(S, k); if (no) return no; pay(S, -SVC[k].c, 'sga', 'net', 'svc:' + k); S.svc = S.svc || {}; S.svc[k] = S.q; return null; }
const svcInc = (S, k) => svcOn(S, k) ? sum(Object.keys(S.inf), r => netHome(S, r) * Trd.netK(S, r) * SVC[k].k * (k === 'gov' && S.rel[D.REG[r].cy] < 40 ? 0 : 1)) : 0;
const netInc = (S, r) => { const h = netHome(S, r); return h ? Trd.netK(S, r) * sum(Object.keys(SVC), k => svcOn(S, k) ? h * SVC[k].k * (k === 'gov' && S.rel[D.REG[r].cy] < 40 ? 0 : 1) : 0) : 0; };
function netHome(S, r) { if (!S.sats) return 0; const g = lerp([[2008, .1], [2015, .15], [2021, .4], [2026, 1.1], [2034, 2.2]], year(S)), k = infra(S, r) ? 1 : has(S, 'lsr') ? .4 : 0; return 2200 * D.REG[r].w * g * infl(S, r, 'me') / 100 * cover(S, r) * K5.access(S, 'net', r) * (K5.allyOn(S, 'sat') ? 1.18 : 1) * (1 + Pact.fx(S, 'sale', 'spa')) * k * (.6 + .4 * S.satq) * (S.spin ? .7 : 1); }
// ── 物資貿易 ──
const shock = (m, y) => { const s = D.SHOCK.find(s => s[2] === m && y >= s[0] && y < s[1]); return s ? s[3] : 1; };
const price = (S, m) => D.MAT[m].p * S.pr[m] * (1 + (year(S) - 2002) * .02) * (m === 'chip' && gen(S, 'chp') ? .5 : 1) * (trait(S, 'haggle') ? .88 : 1) * (1 - .02 * K5.pro(S, 'supp')) * (m === 'chip' && K5.allyOn(S, 'chp') ? .7 : 1) * (1 + K5.bl(S, 'mat')) * (m === 'chip' && K5.sanc(S) && !gen(S, 'chp') ? 1.8 : 1);
const store = S => 40 + 60 * live(S, 'store').length;
function matNeed(S, m, n) { const has = Math.min(S.mat[m], n), rest = n - has, k = S.pr[m] > 2.1 && !(m === 'chip' && gen(S, 'chp')) ? .5 : 1; return { cost: rest * price(S, m) * 1.12, k: n > 0 ? (has + rest * k) / n : 1, has }; }
function useMat(S, m, n, l, a, q) { const h = Math.min(S.mat[m], n); Fin.draw(S, m, h, a || 'cogs', l, q); S.mat[m] -= h; const c = (n - h) * price(S, m) * 1.12; pay(S, -c, a || 'cogs', l, q); S.inc.mat = (S.inc.mat || 0) - c; return c; }
function buyMat(S, m, n) { n = Math.min(n, store(S) - S.mat[m]); if (n <= 0) return 'store'; const c = n * price(S, m) * 1.05; if (c > S.cash) return 'cash'; pay(S, -c, 'mat'); if (S.mc) S.mc[m] = (S.mc[m] || 0) + c; S.mat[m] += n; S.pr[m] *= 1 + n * .0006; return null; }
function sellMat(S, m, n) { n = Math.min(n, S.mat[m]); if (n <= 0) return 'none'; pay(S, n * price(S, m) * .95, 'oth'); Fin.draw(S, m, n, 'oth'); S.mat[m] -= n; S.pr[m] *= 1 - n * .0006; return null; }
const routePrice = (S, c, u) => { const m = D.CITY[c].src, tar = ctry(c) !== ctry(S.fd.home) && year(S) >= 2018 ? 1.1 : 1; return price(S, m) * .85 * tar * (u && u.sp === 'trade' ? .9 : 1) * (1.05 - S.rel[ctry(c)] / 700); };
// ── 公司帳 ──
function books(S) {
  const c = carSales(S), L = {}, b = { car: c.inc, net: 0, eng: 0, wk: 0, up: 0, util: 0, sat: -S.sats * .012, int: -Wal.interest(S), lead: 0, proj: -sum(S.proj, burn), res: -resCost(S), adm: 0, route: 0, tax: 0, grid: 0, rent: -rentAll(S) };
  for (const f of PROD) { L[f] = lineSales(S, f); b[f] = L[f].inc; } for (const r in S.inf) b.net += netInc(S, r);
  for (const k of sites(S)) { const s = site(S, k); b.eng -= s.wage; b.wk -= s.wwage; b.up -= s.up; b.util -= s.cost; }
  b.adm = -.16 * (b.car + b.sw + b.chp + b.ai + b.bot + b.net > 0 ? b.car * .6 + L.sw.rev + L.chp.rev * .6 + L.ai.rev * .8 + L.bot.rev * .6 + b.net : 0) - .3; b.lead = -sum(S.un, u => u.k === 'ceo' ? .2 : .5) * (1 + Math.max(0, year(S) - 2010) * .08); { const W = K5.welfare(S, -b.eng - b.wk); b.ben = -W.ben; b.bon = -W.bon; b.pro = -W.pro; b.ord = K5.ordInc(S); b.gov = K5.credits(S, c, L); b.gv = sum(Object.values(b.gov), x => x); b.inv = K5.subInc(S) + K5.divi(S); } if (has(S, 'grid')) b.grid = live(S, 'batt').length * 14;
  for (const r of S.route) if (!S.evs.some(e => e.k === 'port')) b.route -= r.n * r.p;
  const op = b.car + b.sw + b.chp + b.ai + b.bot + b.net + b.ord + b.inv + b.ben + b.bon + b.pro + b.grid + b.eng + b.wk + b.up + b.util + b.sat + b.int + b.rent + b.lead + b.proj + b.res + b.adm + b.gv; if (op > 0) { const h = S.pol[S.fd.home]; b.tax = -op * D.CTRY[ctry(S.fd.home)].tax * (h && h.tax > S.q ? .4 : 1) * .8; }
  b.sum = op + b.route + b.tax; b.op = op; b.cars = c; b.L = L; return b;
}
// 估值拆開每部分：v 會跟市況同聲譽乘 m，x 係現金、債同持股
function parts(S) {
  const b = books(S), v = { base: 60 + nLand(S) * 3 + sum(mine(S), x => D.BLD[x.p.b].c * .7), car: Math.max(0, b.car) * 16, sw: b.sw * 20, chp: b.chp * 21, ai: b.ai * 24, bot: b.bot * 22, ord: b.ord * 8, net: b.net * 24 + S.sats * .5, grid: b.grid * 14, tech: 0, fly: S.st.ok * 5 + Object.keys(S.goal).length * 45, job: sum(S.jobs.filter(j => j.o === 'me'), j => j.pay * .4) };
  for (const t in S.tech) v.tech += D.TECH[t].c * .9 * (D.TECH[t].x > 3 ? 2 : 1); for (const i in S.parts) v.tech += D.PART[i].c * .8;
  return { v, m: mood(year(S)) * (.7 + S.rep / 130) * (arch(S, 'turn') ? .9 : 1), x: { hold: K5.held(S) * .8, cash: Math.max(0, S.cash) * .5, debt: -S.debt * .9 } };
}
function value(S) { const p = parts(S), a = sum(Object.values(p.v), x => x) * p.m; return Math.round(Math.max(a * .15 + 5, a + p.x.hold + p.x.cash + p.x.debt)); }
// 投資者要見到進展：上次集資之後做過啲乜（目標、里程碑、產品、科技、零件、發射）
const prog = S => Object.keys(S.goal).length * 3 + Object.keys(S.mile || {}).length * 2 + Object.keys(S.tech).length + Object.keys(S.parts).length + S.cars.length * 2 + S.veh.length + S.st.ok + S.st.fail + sum(PROD, f => gen(S, f) * 3);
const faith = S => S.fpr === undefined ? 1 : cl(.45 + (prog(S) - S.fpr) * .11, .45, 1);
function fundOf(S, c) {
  const f = D.CITY[c].f, v = value(S), a = (arch(S, 'vent') ? 1.3 : 1) * (1 + .03 * K5.pro(S, 'cfo')) * (f === 'bond' ? 1 : 1 + K5.bl(S, 'fund')) * (S.list ? Math.exp(S.os * .5) : 1); if (!f) return null; const o = { f, wait: Math.max(0, (S.cd[c] || 0) - S.q) };
  if (f === 'vc') { o.pct = 12; o.get = v * .15 * a; } if (f === 'swf') { o.pct = 15; o.get = v * .26 * a; o.no = v < 500 ? 'val:500' : S.swf ? 'busy' : null; } if (f === 'ipo') { o.pct = S.ipo ? 4 : 0; o.get = S.ipo ? v * .042 * a : 0; o.no = S.ipo ? null : 'list'; } if (f === 'bond') { o.pct = 0; const L = Wal.offer(S, 'bond'); o.get = L.max; o.r = L.r; o.no = L.max < 5 ? 'debt' : null; }
  if (S.list && o.pct) o.get = Math.min(o.get, K5.myCap(S) * o.pct / 100 * 1.03); // 上市後集資價唔會高過市價，否則可以集資再回購套利
  if (o.pct) { o.ft = faith(S); o.get *= o.ft; } o.get = Math.round(o.get); if (o.pct && S.own * (1 - o.pct / 100) < 15) o.no = 'own15'; return o;
}

// ── 主管行動：喺地圖上做 ──
const pushCost = (S, r) => Math.round(2 + D.REG[r].w * 14 * Math.max(1, (year(S) - 2006) * 1.6));
const leadCost = S => Math.round((3 + S.un.length * 2.5) * (arch(S, 'vent') ? .5 : 1) * (1 + Math.max(0, year(S) - 2010) * .08));
const bidOdds = (S, j, u) => j.riv ? cl(.28 + S.rep / 130 + (S.rel[ctry(j.c)] - 30) / 200 + (arch(S, 'sale') ? .1 : 0) + (doc(S, 'lob') ? .15 : 0) + (u && u.sp === 'law' ? .08 : 0) - (year(S) > 2020 ? .08 : 0), .15, .93) : 1;
const pushGain = (S, r, u) => Math.round(14 * (1 - infl(S, r, 'me') / 110) * (arch(S, 'sale') ? 1.35 : 1) * (u && u.sp === 'mark' ? 1.3 : 1) * (doc(S, 'lob') ? .8 : 1));
const dealReq = (S, c) => { const n = D.CITY[c].k === 'pad' ? 25 : 120; return Math.round(n * (1 + (year(S) - 2002) * .06)); };
const heads = (S, c) => { const s = site(S, c); return Math.round(s.eng + s.wk); };
// 每個城市可以派人做嘅事。need: ceo 創辦人／sal 銷售／eng 工程主管
function acts(S, c, uid) {
  const C = D.CITY[c], A = [], cy = ctry(c), U = S.un.find(u => u.id === uid), add = (id, u, cost, x) => A.push(Object.assign({ id, u, cost: Math.round(cost), no: null }, x)), law = S.un.filter(u => u.sp === 'law').map(u => u.id), sel = u => u.map(k => S.un.find(z => !spent(S, z) && (z.k === k || z.sp === k))).find(Boolean);
  for (const j of S.jobs) if (j.c === c && !j.o) { const J = D.JOB[j.k]; add('sign:' + j.id, ['ceo', 'law'], 0, { ic: 'job', n: J.n, j, pay: j.pay, od: bidOdds(S, j, U), no: K5.jobLaw(S, j) ? 'law:' + K5.jobLaw(S, j) : S.rep < (J.rep || 0) ? 'rep:' + J.rep : null }); }
  if (C.f === 'ipo' && !S.ipo) add('ipo', ['ceo'], 0, { ic: 'cash', open: 'ipo', no: S.ipoA ? 'busy' : null }); else if (C.f) { const o = fundOf(S, c); add('fund', ['ceo'], 0, { ic: 'cash', fd: o, get: o.get, no: o.wait ? 'wait:' + o.wait : o.no }); if (C.f === 'bond' && S.debt > 0) add('repay', ['ceo'], S.debt, { ic: 'repay' }); if (C.f === 'ipo' && S.sats > 800 && !S.spin) add('spin', ['ceo'], 0, { ic: 'spin', get: Math.round(sum(Object.keys(S.inf), r => netInc(S, r)) * 12 + S.sats * .6) }); }
  if (C.k === 'gov' || C.gv) add('lobby', ['ceo', 'law'], 3 + Math.max(0, year(S) - 2008) * 1.2, { ic: 'lobby', cy, g: 12, no: S.rel[cy] >= 95 ? 'max' : null });
  if (C.r && !ownNo(S, c)) add('push', ['sal', 'ceo'], pushCost(S, C.r), { ic: 'push', g: pushGain(S, C.r, U || sel(['sal', 'ceo'])) });
  if (hasSite(c) && !ownNo(S, c) && !S.pol[c]) for (const k of ['land', 'util', 'tax', 'grant']) { if (k === 'tax' && c !== S.fd.home) continue; add('deal:' + k, ['ceo', 'law'], 0, { ic: 'deal', dk: k, req: dealReq(S, c), get: k === 'grant' ? Math.round(14 * D.CTRY[cy].gr * (1 + Math.max(0, year(S) - 2004) * .5)) : 0, no: S.rel[cy] < (k === 'grant' ? 55 : 40) ? 'rel:' + (k === 'grant' ? 55 : 40) : null }); }
  if (C.src) for (const n of [6, 25]) add('route:' + n, ['sal', 'ceo'], 0, { ic: 'route', m: C.src, num: n, p: routePrice(S, c, U), no: S.route.length >= 6 ? 'max' : n > 20 && store(S) < 100 ? 'store' : null });
  if (S.proj.some(p => p.c === c && p.b)) add('boost', ['eng'], 1 + sum(S.proj.filter(p => p.c === c), burn) * .4, { ic: 'boost' });
  const rv = S.fac.find(f => f.c === c && (f.k === 'hq' || f.k === 'lab')); if (rv && year(S) > 2004) add('poach', ['ceo'], 6 + Math.max(0, year(S) - 2005) * 4, { ic: 'poach', o: rv.o, no: S.rest[rv.o] > S.q ? 'done' : null });
  add('move', ['any'], 0, { ic: 'move', no: U && U.c === c ? 'here' : null });
  for (const a of A) if (!a.no && a.cost > S.cash) a.no = 'cash'; return A;
}
const spent = (S, u) => (u.used || 0) >= (u.k === 'ceo' ? 1 + (trait(S, 'night') ? 1 : 0) + K5.bl(S, 'act') : 1);
const fits = (a, u) => a.u.includes('any') || a.u.includes(u.k) || a.u.includes(u.sp);
const idle = (S, a, uid) => { const u = S.un.find(u => u.id === uid); if (u && !spent(S, u) && fits(a, u)) return u; if (a.u.includes('any')) return null; const L = S.un.filter(u => !spent(S, u) && fits(a, u)); return L.sort((x, y) => (x.k === 'ceo') - (y.k === 'ceo'))[0] || null; };
function act(S, c, id, uid) {
  const a = acts(S, c, uid).find(x => x.id === id); if (!a || a.no || a.open) return null; const u = idle(S, a, uid); if (!u) return null; const ev = { t: 'act', o: 'me', c, id, ic: a.ic, from: u.c, u: u.id }, cy = ctry(c), [x, y] = id.split(':');
  if (x === 'move') { u.c = c; if (!u.mv) u.mv = 1; else u.used = 9; return ev; }
  u.used = (u.used || 0) + 1; u.c = c; if (a.cost) x === 'repay' ? pay(S, -S.debt, 'debt') : pay(S, -a.cost, x === 'boost' || x === 'poach' ? 'rd' : 'sga', x === 'boost' || x === 'push' ? S.core : 'corp', { push: 'push', boost: 'base', poach: 'base' }[x] || 'lob');
  if (x === 'push') ev.g = take(S, D.CITY[c].r, 'me', pushGain(S, D.CITY[c].r, u)); if (x === 'lobby') { S.rel[cy] = cl(S.rel[cy] + 12, 0, 100); ev.g = 12; }
  if (x === 'poach') { S.rest[a.o] = S.q + 2; ev.rp = gain(S, 'A', 5) + gain(S, 'E', 5) + gain(S, 'M', 5); S.rep = cl(S.rep - 2, 0, 100); }
  if (x === 'repay') { S.ln = []; S.debt = 0; } if (x === 'spin') { S.spin = 1; pay(S, a.get, 'cap'); ev.pay = a.get; }
  if (x === 'boost') for (const p of S.proj.filter(p => p.c === c && p.b)) p.done += .12;
  if (x === 'deal') { S.pol[c] = { k: y, req: a.req, q: S.q + 8, free: y === 'land' ? 3 : 0, util: y === 'util' ? 1 : 0, tax: y === 'tax' ? S.q + 32 : 0, got: a.get }; pay(S, a.get, 'gov', S.core); ev.pay = a.get; }
  if (x === 'route') S.route.push({ id: S.id++, c, m: a.m, n: a.num, p: routePrice(S, c, u), q: S.q + 12 });
  if (x === 'fund') { const o = a.fd; if (o.f === 'bond') Wal.borrow(S, 'bond', o.get, 1); else pay(S, o.get, 'cap'); K5.dilute(S, o.pct); S.cd[c] = S.q + (o.f === 'ipo' ? 5 : o.f === 'bond' ? 3 : 7); if (o.f === 'ipo') S.ipo = 1; if (o.f === 'swf') S.swf = { q: S.q + 8, n: Object.keys(S.goal).length }; if (o.pct) S.fpr = prog(S); ev.pay = o.get; }
  if (x === 'sign') { const j = a.j; if (rnd(S) < bidOdds(S, j, u)) { j.o = 'me'; j.due = S.q + 12; ev.won = 1; ev.pay = j.adv = D.JOB[j.k].adv || 0; pay(S, ev.pay, 'adv'); } else { ev.won = 0; ev.riv = j.riv; S.jobs = S.jobs.filter(z => z !== j); } }
  return ev;
}
function hireLead(S, sp) { if (S.un.length >= 9) return 'max'; if (S.un.some(u => u.sp === sp && sp !== 'mark')) return 'one'; const k = leadCost(S); if (k > S.cash) return 'cash'; pay(S, -k, 'sga', 'corp', 'hr'); addLead(S, sp, S.fd.home); return null; }
const GOV = { us: 'dcc', cn: 'pek', jp: 'tyo', uk: 'lon', fr: 'par', de: 'par', in: 'del', ru: 'mos', kr: 'sel', tw: 'hsc' };
// 軍方合約喺自己國家都有；中國公司做唔到美國太空機構嘅生意，改由北京落單
const jobAt = (S, k) => { const at = D.JOB[k].at; if (['mil', 'big'].includes(k)) return at.concat(GOV[K5.co(S)] || []); if (K5.isCN(S)) return at.filter(c => ctry(c) !== 'us').concat('pek'); if (K5.sanc(S)) return ['mos', 'pek', 'del']; return at; };
function spawn(S, k, c) { const J = D.JOB[k]; c = c || pick(S, jobAt(S, k).filter(x => !S.jobs.some(j => j.c === x && !j.o))); if (!c) return; const y = year(S), pay = J.pay * (.9 + rnd(S) * .3) * (k === 'com' && y > 2020 ? .85 : 1) * (S.core === 'spa' ? 1.6 : 1) * (K5.pro(S, 'miss') ? 1.05 : 1); S.jobs.push({ id: S.id++, k, c, pay: Math.round(1.07 * pay), q: S.q, o: null, riv: y > 2006 && rnd(S) < (y > 2015 ? .65 : .3) ? pick(S, DEV.filter(o => D.RIV[o].w.sign && y >= D.RIV[o].y)) : null }); if (J.once) S.hls = 1; }

// ── 對手 ──
function rivals(S, E) {
  const y = year(S);
  for (const o of DEV) {
    const R = D.RIV[o]; if (y < R.y) continue; if (!S.fac.some(f => f.o === o)) { enter(S, o); E.push({ t: 'enter', o, c: R.h }); continue; } if (S.rest[o] > S.q || (R.slow && S.q % 2)) continue; if (S.stk[o] && (S.stk[o].me >= .2 || S.sub.includes(o)) && rnd(S) < .6) continue;
    for (let i = 0, n = (y >= 2022 ? 3 : y >= 2014 ? 2 : S.q % 2) + (y > 2010 && value(S) > 12000 ? 1 : 0); i < n; i++) {
      const w = pick(S, Object.keys(R.w), k => k === 'sat' && y < 2019 ? 0 : R.w[k]);
      if (w === 'sign') { const j = S.jobs.find(j => !j.o && S.q - j.q >= 2 && D.JOB[j.k].t < 25); if (j) { S.jobs = S.jobs.filter(z => z !== j); E.push({ t: 'riv', o, c: j.c, ic: 'job', from: R.h }); } }
      if (w === 'push') { const r = pick(S, Object.keys(D.REG), r => (R.like.includes(r) ? 4 : .6) * (.3 + D.REG[r].w * 10) * (infl(S, r, o) > 42 ? .2 : 1) * (y > 2015 && infl(S, r, 'me') > 30 ? 2 : 1)), me = infl(S, r, 'me'); take(S, r, o, y > 2020 ? 8 : 6); const c = Object.keys(D.CITY).find(c => D.CITY[c].r === r && D.CITY[c].k !== 'pad') || R.h; E.push({ t: 'riv', o, c, ic: 'push', from: R.h, hit: me - infl(S, r, 'me') }); }
      if (w === 'land') { const cs = Object.keys(D.CITY).filter(c => hasSite(c) && (!D.CITY[c].own || (o === 'cfg' && D.CITY[c].own === 'cn')) && (R.like.includes(D.CITY[c].r) || (D.CITY[c].k === 'pad' && !R.site)) && c !== 'kwa' && landOf(S, c).filter(p => p.o && p.o !== 'me').length < (D.CITY[c].k === 'pad' ? 2 : 4)), c = pick(S, cs); if (c && S.fac.filter(f => f.o === o).length < 3 + (y - 2002) / 3) { const k = D.CITY[c].k === 'pad' ? 'pad' : R.site ? R.site : o === 'rhn' || o === 'cfg' ? 'car' : 'lab'; rivPlot(S, c, k, o); if (D.CITY[c].r) take(S, D.CITY[c].r, o, 6); E.push({ t: 'riv', o, c, ic: k, from: R.h }); } }
      if (w === 'sat') { S.rsat[o] += 80; E.push({ t: 'launch', o, c: o === 'cfg' ? 'wen' : 'cap', to: 'leo', size: 'm', hull: 'h_al', k: 'sat' }); }
    }
  }
}
// ── 結束回合 ──
const VEV = { flare: [['太陽風暴襲來', 'Solar storm ahead'], ['關機避一避', 'Shut down and wait'], ['照開住觀測', 'Keep observing'], [.05, .8], [-.12, 1.9]], sig: [['收到奇怪訊號', 'Strange signal'], ['唔理佢', 'Ignore it'], ['偏航去睇', 'Divert to look'], [0, 1], [-.1, 2.1]], leak: [['推進劑慢慢漏', 'Slow propellant leak'], ['花 1,500 萬遙控修理', 'Spend $15M on a remote fix'], ['由得佢', 'Leave it'], [0, 1, 15], [-.2, 1]], rock: [['前面有小行星', 'Asteroid nearby'], ['避開', 'Steer clear'], ['貼近掃描', 'Fly close and scan'], [0, 1], [-.08, 1.7]],
  comm: [['天線卡住，訊號好弱', 'Antenna stuck, weak signal'], ['花 800 萬借用深空天線', 'Spend $8M on deep-space antenna time'], ['用細天線慢慢傳', 'Trickle data on the small antenna'], [.02, 1.1, 8], [0, .55]],
  sling: [['有機會借行星重力加速', 'A gravity assist opens up'], ['跟原定航線', 'Stay on course'], ['貼近掠過', 'Take the close flyby'], [0, 1], [-.1, 1.8]],
  soft: [['飛行電腦不停重啟', 'Flight computer keeps rebooting'], ['停兩星期改程式', 'Pause two weeks to patch it'], ['切去後備電腦繼續', 'Carry on with the backup'], [.06, .85], [-.07, 1.15]],
  dust: [['穿過彗星尾塵', 'Crossing a comet trail'], ['收起太陽能板', 'Fold the solar panels'], ['打開收集器攞樣本', 'Open the sample collector'], [.03, .9], [-.13, 2.2]],
  sick: [['有船員病倒', 'A crew member falls ill'], ['花 1,200 萬請地面醫療組', 'Spend $12M on a ground medical team'], ['靠船上藥箱', 'Rely on the onboard kit'], [.08, 1, 12], [-.12, 1], 'crew'] };
// 一季 13 個星期。week() 行一個星期：現金、項目同研究按比例結算，endTurn 只計餘下部分
function week(S) {
  Fin.init(S); const E = [], b = books(S), f = 1 / 13; Fin.flow(S, b, f); S.rp = Math.min(1500, S.rp + research(S) * f); S.wk = (S.wk || 0) + 1;
  for (const p of S.proj.slice()) { p.spent += burn(p) * f; p.done += speed(S, p) * f; if (p.done >= .999 && !flop(S, p, E)) { S.proj = S.proj.filter(z => z !== p); finish(S, p, E); } }
  doneTech(S, E);
  return { E, news: K5.week(S, E) };
}
function endTurn(S) {
  Fin.init(S); Wal.init(S); Aut.init(S); const E = [], b = books(S), c = b.cars, left = (13 - (S.wk || 0)) / 13; S.gq = S.gq || []; Fin.flow(S, b, left); S.inc.last = b; S.sold = c.n;
  if (c.n > 0) { let m = 0; for (const k in c.need) m += useMat(S, k, c.need[k], 'car', 'cogs', Fin.cur(S, 'car')); S.st.cars += c.n; gain(S, 'E', Math.min(12, 1 + Math.sqrt(c.n) * .8)); gain(S, 'M', Math.min(5, .5 + Math.sqrt(c.n) * .3)); goal(S, 'prod'); const M = curCar(S), f = carCalc(S, M).fault; if (rnd(S) < f * .22) { const x = c.n * 2.5 + 2; pay(S, -x, 'cogs', 'car', Fin.cur(S, 'car')); K5.bump(S, -.05, 'recall'); S.rep = cl(S.rep - 4 * (1 - .09 * K5.pro(S, 'pr')), 0, 100); for (const i of [M.bat, M.body, M.mot]) if (S.parts[i]) S.parts[i].f *= .5; { const z = [M.bat, M.mot, M.body].filter(i => S.parts[i]); if (z.length) Saga.fail(S, pick(S, z), 1); } E.push({ t: 'recall', c: S.fd.home, x: Math.round(x) }); } }
  for (const f of PROD) if (b.L[f].rev > 0) gain(S, 'A', Math.min(7, .7 + Math.sqrt(b.L[f].rev) * .12)); if (b.L.chp.rev > 0) gain(S, 'M', .5 + (b.L.chp.fab ? 1.5 : 0));
  S.yr = S.yr || []; S.yr.push([b.car + b.bot, b.sw, b.chp, b.ai, b.net, S.inc.job || 0]); if (S.yr.length > 4) S.yr.shift(); S.inc.job = 0; S.inc.mat = 0; if ([0, 1, 2, 3].filter(i => sum(S.yr, r => r[i]) >= 100).length + (sum(S.yr, r => r[4] + r[5]) >= 100 ? 1 : 0) >= 2) goal(S, 'two');
  gain(S, 'E', Math.min(3, live(S, 'sol').length * .45 + live(S, 'wind').length * .45 + live(S, 'batt').length * 1.2 + live(S, 'gas').length * .2)); S.sats = Math.round(S.sats * .97); S.rp += research(S) * left; useMat(S, 'fuel', sum(sites(S), c => site(S, c).fuel), 'corp', 'cogs', 'b:gas');
  if (!S.evs.some(e => e.k === 'port')) { Fin.land(S); for (const r of S.route) { S.mat[r.m] += r.n; const over = S.mat[r.m] - store(S); if (over > 0) { Fin.draw(S, r.m, over, 'oth'); S.mat[r.m] -= over; pay(S, over * price(S, r.m) * .6, 'oth'); } } } S.route = S.route.filter(r => { if (r.q > S.q) return true; E.push({ t: 'rend', c: r.c, m: r.m }); return false; });
  for (const p of S.proj.slice()) { const v = speed(S, p) * left; p.spent += burn(p) * left; if (p.b === 4) p.rush = (p.rush || 0) + 1; p.done += v; if (p.done >= .999 && !flop(S, p, E)) { S.proj = S.proj.filter(z => z !== p); finish(S, p, E); } }
  Aut.quarter(S, b, E); for (const x of mine(S)) if (x.p.left && !--x.p.left) E.push({ t: 'built', c: x.c, k: x.p.b });
  doneTech(S, E); S.rp = Math.min(S.rp, 1500);
  // 士氣
  const rush = S.proj.filter(p => p.b === 4).length; S.mor += (56 + (D.WEL.ben.l[S.pkg.ben] + D.WEL.mid.l[S.pkg.mid] + D.WEL.end.l[S.pkg.end]) * .6 - S.mor) * .07 + (doc(S, 'own') ? 2.5 : 0) - (doc(S, 'over') ? 3 : 0) - (arch(S, 'first') ? 1 : 0) - (trait(S, 'night') ? 1 : 0) - rush * .8 + Math.min(3, live(S, 'dorm').length * .6); S.mor = cl(S.mor, 0, 100); if (S.mor < 25) { for (const k in S.eng) { S.eng[k] = Math.floor(S.eng[k] * .92); trimEng(S, k); } E.push({ t: 'quit', c: S.fd.home }); }
  if (doc(S, 'own')) S.own = Math.max(12, S.own - .15); if (doc(S, 'out') || doc(S, 'lob')) for (const k in S.rel) S.rel[k] = cl(S.rel[k] + (doc(S, 'lob') ? 1 : 0) - (doc(S, 'out') ? 1 : 0), 0, 100); if (doc(S, 'open')) for (const r in S.inf) if (free(S, r) > 1) S.inf[r].me += .4; if (S.rep > 60) S.rep -= .3;
  // 政策承諾
  for (const k in S.pol) { const P = S.pol[k]; if (!P.ok && S.q >= P.q) { if (heads(S, k) >= P.req) { P.ok = 1; S.rel[ctry(k)] = cl(S.rel[ctry(k)] + 12, 0, 100); E.push({ t: 'pol', c: k, ok: 1 }); } else { const x = Math.round((P.got || 0) * 1.2 + 6 + (year(S) - 2002)); pay(S, -x, 'oth'); S.rel[ctry(k)] = cl(S.rel[ctry(k)] - 25, 0, 100); delete S.pol[k]; E.push({ t: 'pol', c: k, ok: 0, x }); } } }
  if (S.storm) { for (const x of live(S, 'pad', S.storm.c)) if (x.p.rk && rnd(S) < .5) { E.push({ t: 'storm', c: x.c }); x.p.rk = null; } S.storm = null; } for (const x of mine(S, 'pad')) if (x.p.rk) x.p.rk.wait = 0;
  for (const r in S.inf) S.inf[r].me *= .966; rivals(S, E); S.q++; S.wk = 0; const y = year(S);
  // 物價
  for (const m of MATS) { const t = shock(m, y); S.pr[m] += (t - S.pr[m]) * .45 + (rnd(S) - .5) * .1; S.pr[m] = cl(S.pr[m], .35, 4.5); const h = D.SHOCK.find(s => s[2] === m && Math.abs(s[0] - y) < .01); if (h) E.push({ t: 'price', m, x: h[4] }); } S.prh.push(MATS.map(m => +price(S, m).toFixed(3))); if (S.prh.length > 40) S.prh.shift();
  // 地方大事
  S.evs = S.evs.filter(e => e.q > S.q); const st = sites(S).filter(c => mine(S, null, c).length > 1); if (S.q > 5 && rnd(S) < .16 && st.length) { const c = pick(S, st), k = pick(S, ['dry', 'grid', 'port', 'strike'], k => k === 'strike' ? (S.mor < 45 ? 3 : .3) : k === 'port' ? (S.route.length ? 1 : .2) : 1); S.evs.push({ k, c, q: S.q + (k === 'strike' ? 1 : 3) }); E.push({ t: 'ev', k, c }); }
  if (S.q % 4 === 2 && rnd(S) < .5) { const P = mine(S, 'pad').filter(x => ['cap', 'bca', 'kwa', 'tan'].includes(x.c)); if (P.length) { S.storm = { c: pick(S, P).c }; E.push({ t: 'warn', c: S.storm.c }); } }
  for (const v of S.voy.slice()) { if (v.q1 <= S.q) { S.voy = S.voy.filter(z => z !== v); const p = (v.k === 'probe' ? (has(S, 'ion') ? .9 : .78) : S.mars ? .86 : .7) + v.od, B = D.BODY[v.b], ok = rnd(S) < p, ev = { t: 'arrive', b: v.b, k: v.k, ok, o: 'me' }; if (!ok) { ev.rp = gain(S, 'A', 14); if (v.k === 'crew') S.rep = cl(S.rep - 25, 0, 100); } else if (v.k === 'probe') { S.seen[v.b] = S.q; ev.rp = gain(S, B.g, B.rp * .5 * v.rp); S.rp += B.rp * v.rp * .5; S.rep = cl(S.rep + 6, 0, 100); } else if (v.k === 'cargo') { S.mars++; goal(S, 'mars'); } else goal(S, 'colony'); E.push(ev); }
    else if ((!v.e || v.dn) && (v.hs || (v.hs = [])).length < 3 && rnd(S) < .6) { v.e = pick(S, Object.keys(VEV).filter(k => !v.hs.includes(k) && (!VEV[k][5] || VEV[k][5] === v.k))); v.hs.push(v.e); v.dn = 0; E.push({ t: 'voy', b: v.b, k: v.e }); } }
  for (const j of S.jobs.slice()) { if (!j.o && S.q - j.q > 7) S.jobs = S.jobs.filter(z => z !== j); if (j.o === 'me' && S.q > j.due) { S.jobs = S.jobs.filter(z => z !== j); S.rep = cl(S.rep - 10, 0, 100); { const a = D.JOB[j.k].adv || 0; pay(S, -a * .5, 'adv'); Fin.earn(S, (j.adv || 0) - a * .5, 'spa'); } S.rel[ctry(j.c)] -= 6; E.push({ t: 'late', k: j.k, c: j.c }); } }
  const open = Object.keys(D.JOB).filter(k => { const J = D.JOB[k]; return y >= J.from && y < (J.till || 3e3) && !(J.once && S.hls); }); for (let i = 0, n = (y > 2015 ? 2 : 1) + (S.core === 'spa' ? 1 : 0); i < n; i++) if (open.length && S.jobs.filter(j => !j.o).length < 6 && rnd(S) < (S.core === 'spa' ? .7 : .55)) spawn(S, pick(S, open)); if (!S.jobs.some(j => j.k === 'hls') && !S.goal.moon && S.hls && y > 2022) S.hls = 0;
  if (S.swf && S.q >= S.swf.q) { const ok = Object.keys(S.goal).length > S.swf.n; if (!ok) S.own *= .92; E.push({ t: 'swf', ok }); S.swf = null; }
  if (K5.allyOn(S, 'spa') && S.jobs.filter(j => !j.o).length < 7 && open.length) spawn(S, pick(S, open));
  for (const u of S.un) { u.used = 0; u.mv = 0; } Trd.quarter(S, b); Wal.quarter(S, E, b); Saga.quarter(S, E); K5.quarter(S, E); if (S.over === 'coup' && !S.cb) { Saga.oust(S); E.push({ t: 'oust' }); }
  if (S.cash < 0) { S.red++; if (S.red >= 3) S.over = 'cash'; else E.push({ t: 'red', n: 3 - S.red }); } else S.red = 0; if (y >= 2045 && !S.win) S.over = 'time';
  S.why = Wal.whyCap(S); Wal.snapVal(S); Fin.close(S); S.hist.push([Math.round(S.cash), value(S)]); E.push(...S.gq); S.gq = []; return E;
}
function voyPick(S, v, i) { const V = VEV[v.e]; if (!V || v.dn) return; const x = V[3 + i]; v.od += x[0]; v.rp *= x[1]; if (x[2]) pay(S, -x[2], 'rd', 'spa', 'voy:' + v.b); v.dn = 1; }
root.Sim = { rOdds, pOdds, exC, slump, dem, heat, prog, faith, SEG, sum, matNeed, autoW, SVC, svcOn, svcNo, openSvc, svcInc, landRent, rentLand, buyOut, rnd, pick, mood, ownNo, lawP, year, infl, free, lead, landOf, landCost, buyLand, build, canBuild, bldCost, upNo, upgrade, raze, adj, site, sites, mine, live, hire, cols, rowsOf, hasSite, ctry, has, research, RB, resCost, techCost, techNo, canTech, gate, setRes, BUD, speed, burn, eta, partCost, partNo, startPart, setProj, owned, pf, perf, unit, estF, testCost, testNo, testCap, test, calc, maxEng, designNo, startVeh, buildCost, refurb, odds, landOdds, capsule, bestSat, phase, winOpen, nextWin, pads, makeNo, make, loads, launch, docSlots, setDoc, SEG, carCalc, startCar, curCar, carSales, lineSales, infra, cover, netInc, price, store, buyMat, sellMat, routePrice, books, value, parts, fundOf, acts, act, idle, spent, fits, hireLead, leadCost, heads, dealReq, endTurn, VEV, voyPick, week, gen, DEV, MATS, PROD, demand: y => lerp(D.DEM, y), mkt: (f, y) => lerp(D.MKT[f], y), expQ, newGame };
K5.use(root.Sim); Fin.use(root.Sim, K5); Trd.use(root.Sim, K5); Wal.use(root.Sim, K5); Aut.use(root.Sim, K5); Saga.use(root.Sim, K5);
})(typeof window === 'undefined' ? module.exports : window);
