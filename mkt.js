// 第五版規則：國家管制、專才、股市、新聞、聯盟、大客戶訂單、上市。冇畫面。
// 所有嘢用同一套股價衝擊模型：新聞、玩家買賣同政治都經 shockTo()，分析師亦係讀呢個模型再加誤差。
(function (root) {
'use strict';
const D = root.D || (require('./data5.js'), require('./data10.js'), require('./stk2.js'), require('./policy.js'), require('./bloc.js'), require('./news.js'), require('./news3.js'), require('./news2.js'), require('./data.js').D);
const pay = (root.Fin || require('./fin.js').Fin).pay, Fin = root.Fin || require('./fin.js').Fin;
const IDS = Object.keys(D.STK), PROS = Object.keys(D.PRO);
let X = null; const use = core => { X = core; };
const Ppl = () => root.Ppl || require('./people.js').Ppl;
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sum = (a, f) => a.reduce((x, y) => x + f(y), 0);
const infl = S => 1 + Math.max(0, X.year(S) - 2008) * .08;
const gauss = S => X.rnd(S) + X.rnd(S) + X.rnd(S) - 1.5;
const hash = (a, b) => { let h = a | 0; for (const c of b) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const nowQ = y => Math.floor((y - 2002) * 4 + 1e-6);
const co = S => X.ctry(S.fd.home), nat = S => S.fd.nat || co(S);
const isCN = S => nat(S) === 'cn' || co(S) === 'cn';

// ── 開局同舊存檔補欄位 ──
function init(S) {
  if (!S.fd.nat) S.fd.nat = co(S);
  for (const k in D.CTRY) if (S.rel[k] === undefined) S.rel[k] = 30;
  if (S.geo === undefined) { S.geo = 12; for (const N of D.NEWS) if (!N.hold && nowQ(N[0]) <= S.q && N[3].g) S.geo = cl(S.geo + N[3].g, 0, 95); }
  if (!S.stk) { S.stk = {}; for (const i of IDS) S.stk[i] = { a: 0, s: 0, h: [], me: 0, paid: 0 }; for (let q = Math.max(0, S.q - 8); q <= S.q; q++) for (const i of IDS) { const p = cap(S, i, 2002 + q / 4); if (p) S.stk[i].h.push(Math.round(p)); } }
  for (const i of IDS) if (!S.stk[i]) { S.stk[i] = { a: 0, s: 0, h: [], me: 0, paid: 0 }; for (let q = Math.max(0, S.q - 8); q <= S.q; q++) { const p = cap(S, i, 2002 + q / 4); if (p) S.stk[i].h.push(Math.round(p)); } }
  Ppl().init(S);
  S.flow = S.flow || {}; S.os = S.os || 0; S.oh = S.oh || []; S.hl = S.hl || []; S.paper = S.paper || null; S.case = S.case || []; S.bid = S.bid || []; S.sub = S.sub || []; S.ally = S.ally || []; S.tie = S.tie || []; S.ord = S.ord || []; S.mile = S.mile || {}; S.offer = S.offer || []; S.sh = S.sh || {}; S.slip = S.slip || [];
  if (!S.mi0) { S.mi0 = 1; if (S.q > 4) for (const M of D.MILE) if (mileOK(S, M.id)) S.mile[M.id] = .5; }
  if (S.ipo && !S.list) S.list = { ex: 'ny', q: 0 }; if (S.ipoA === undefined) S.ipoA = null; if (S.raid === undefined) S.raid = null;
  S.wk = S.wk || 0; S.sch = S.sch || [];
  if (!S.lines) { S.lines = [S.core]; if (S.core === 'ai') S.lines.push('sw'); for (const t in S.tech) if (D.BL[D.TECH[t].b].length === 1 && !S.lines.includes(D.BL[D.TECH[t].b][0])) S.lines.push(D.BL[D.TECH[t].b][0]); } S.lic = S.lic || {};
  if (!S.pkg) S.pkg = { ben: 1, mid: 0, end: 1, shr: 0 };
  if (!S.pros) { S.pros = []; const lines = new Set([S.core]); if (S.core === 'ai') lines.add('sw'); for (const i in S.parts) lines.add(D.FAMLN[D.PART[i].fam]);
    for (const l of lines) for (const k of D.NEED[l][0]) S.pros.push(mkPro(S, k, 3)); if (S.v === 4 && S.q > 12) for (const l of lines) for (const k of D.NEED[l][1]) S.pros.push(mkPro(S, k, 2));
    if (co(S) === 'us' && nat(S) !== 'us' && S.core === 'spa') S.pros.push(mkPro(S, 'xc', 3)); }
  if (!S.cand) { S.cand = []; market(S); }
  S.v = 5; if (!S.paper) news(S, []); return S;
}

// ── 國家優勢同管制 ──
// 陣營：由總部所在國家決定
const bloc = S => D.blocOf(co(S)), bl = (S, k) => { const b = bloc(S); return b ? D.BLOC[b].fx[k] || 0 : 0; };
const sanc = S => (co(S) === 'ru' || nat(S) === 'ru') && X.year(S) >= 2022.25;
const techBl = (S, tk) => { const T = D.TECH[tk], y = X.year(S); return !T || !T.yr ? 0 : y < T.yr ? bl(S, 'new') : y >= T.yr + 3 ? bl(S, 'old') : 0; };
const tooOld = (S, id) => { const n = D.PART[id].need, T = n && D.TECH[n]; return !T || !T.yr || X.year(S) >= T.yr + 3; };
// 政策全部喺 policy.js，呢度只係讀數
const LNS5 = ['spa', 'car', 'sw', 'chp', 'ai'], pols = (cy, l) => { const P = D.POL[cy]; return P ? (P[l] || []).concat(P.all || []) : []; };
const onP = (p, y) => y >= p.y && (!p.y1 || y < p.y1);
const polOn = (S, cy, l) => pols(cy, l).filter(p => onP(p, X.year(S)));
// 某國某行某種效果：同類優惠取最大，唔會疊加
const fx = (S, cy, l, e, k) => { const L = polOn(S, cy, l).filter(p => p.fx[e] && (!k || (p.fx.k || []).includes(k))).map(p => p.fx[e]); return Math.max(0, ...L) + Math.min(0, ...L); };
const plant = k => Object.keys(D.PLANT).find(l => D.PLANT[l].includes(k));
const pfx = (S, c, k, e) => { const l = plant(k); return l ? fx(S, X.ctry(c), l, e, k) : 0; };
const slow = (S, c, k) => pfx(S, c, k, 't') + (D.BLD[k].t >= 2 ? bl(S, 'bt') : 0) + (k === 'fab' ? bl(S, 'fabt') : 0), banned = (S, c, k) => pfx(S, c, k, 'ban') > 0;
const landSup = (S, c) => Math.max(0, ...LNS5.filter(l => lineOpen(S, l)).map(l => fx(S, X.ctry(c), l, 'land')));
function siteFx(S, c, has) { const o = { pow: 0, wat: 0, pc: 0, pk: [], L: [] }, cy = X.ctry(c); if (!D.POL[cy]) return o; for (const l in D.PLANT) for (const p of polOn(S, cy, l)) { const f = p.fx; if ((f.pow || f.wat || f.pc) && f.k.some(has)) { o.pow += f.pow || 0; o.wat += f.wat || 0; if (f.pc) { o.pc = Math.max(o.pc, f.pc); o.pk = f.k; } o.L.push(p); } } return o; }
// 按本地產能比例嘅生產退稅，計入政府資助
function credits(S, c, L) {
  const o = {}, rev = { car: c.rev || 0, sw: L.sw.rev, chp: L.chp.rev, ai: L.ai.rev }, E = X.sum(Object.values(S.eng), v => v) || 1;
  for (const l in rev) { if (!rev[l]) continue; const tot = {}; for (const cy in D.POL) for (const p of polOn(S, cy, l)) if (p.fx.prod) { let sh; if (p.fx.k) { const M = p.fx.k.flatMap(k => X.live(S, k)); sh = M.length ? M.filter(x => X.ctry(x.c) === cy).length / M.length : 0; } else sh = X.sum(Object.keys(S.eng).filter(k => X.ctry(k) === cy), k => S.eng[k]) / E; tot[cy] = Math.max(tot[cy] || 0, p.fx.prod * sh * rev[l]); } const v = X.sum(Object.values(tot), x => x); if (v) o[l] = v; }
  return o;
}
// 業務基地：每條業務揀一個城市做大本營，嗰度做呢行嘅項目快 8%
const famL = f => f === 'veh' ? 'spa' : D.FAMLN[f], baseSp = (S, c, f) => (S.base && S.base[famL(f)] === c ? .08 : 0) + (root.Trd || require('./sales.js').Trd).nbSp(S, famL(f));
const baseNo = (S, l, c) => !lineOpen(S, l) ? 'line:' + l : (S.base || {})[l] === c ? 'done' : !(S.land[c] || []).some(p => p.o === 'me') ? 'land' : ((S.baseq || {})[l] || 0) > S.q ? 'wait:' + (S.baseq[l] - S.q) : null;
function setBase(S, l, c) { const no = baseNo(S, l, c); if (no) return no; const was = (S.base = S.base || {})[l]; S.base[l] = c; (S.baseq = S.baseq || {})[l] = S.q + (was ? 4 : 0); return null; }
const sup = (S, c, l) => fx(S, X.ctry(c), l, 'dev');
const bldSup = (S, c, k) => (1 - pfx(S, c, k, 'bld')) * (jv(S, c, k) ? .5 : 1);
const jv = (S, c, k) => k === 'car' && X.ctry(c) === 'cn' && !isCN(S) && X.year(S) < 2018.25;
const devK = (S, c, fam) => (1 - sup(S, c, famL(fam))) * (1 - bl(S, 'dev'));
const homeSp = (S, c, fam) => { const N = D.NAT[X.ctry(c)]; if (!N) return 0; return (fam === 'bat' && N.sp.bat) || N.sp[D.FAMLN[fam]] || 0; };
function law(S, kind, c) {
  const cy = X.ctry(c), y = X.year(S);
  if (kind === 'spa') { if ((nat(S) === 'us' || S.usr) && (cy === 'cn' || cy === 'ru')) return 'itar'; if (cy === 'us' && isCN(S)) return 'itarcn'; if (cy === 'us' && (nat(S) === 'ru' || co(S) === 'ru') && y >= 2021.25) return 'itarru'; if (cy === 'us' && nat(S) !== 'us' && !pro(S, 'xc')) return 'xctl'; }
  if (kind === 'fab2') { if (cy === 'cn' && !isCN(S) && y >= 2022.75) return 'chip'; if (co(S) === 'tw' && cy !== 'tw') return 'n1'; }
  if (kind === 'aix' && (nat(S) === 'us' || co(S) === 'us') && (cy === 'cn' || cy === 'ru') && y >= 2022.75) return 'aix';
  if (kind === 'pad' && D.CITY[c].own && D.CITY[c].own !== nat(S) && D.CITY[c].own !== co(S)) return 'pad';
  return null;
}
const WEST = ['us', 'ca', 'uk', 'fr', 'de', 'no', 'nl', 'jp', 'kr', 'tw', 'au'];
const jobLaw = (S, j) => { const cy = X.ctry(j.c); if (['mil', 'big'].includes(j.k) && cy !== co(S)) return 'mil'; if (cy === 'us' && isCN(S)) return 'itarcn'; if (sanc(S) && WEST.includes(cy)) return 'sanc'; if (cy === 'cn' && !isCN(S)) return 'itar'; return null; };
// 產品入到呢個市場幾多成（1 係全開）
function access(S, f, r) {
  const cy = D.REG[r].cy, y = X.year(S), cn = isCN(S);
  const out = bl(S, 'exp') && y >= D.BLOC[bloc(S)].fx.ey && D.blocOf(cy) !== bloc(S) ? 1 + bl(S, 'exp') : 1;
  return out * (sanc(S) && WEST.includes(cy) ? .1 : 1) * access0(S, f, cy, y, cn);
}
function access0(S, f, cy, y, cn) {
  if (f === 'net') return cy === 'cn' ? (cn ? 1 : 0) : cy === 'us' && cn ? 0 : 1;
  if (f === 'chp' && cy === 'cn' && !cn && y >= 2022.75 && X.gen(S, 'chp') >= 3) return y >= 2026 ? .4 : .15;
  if (f === 'ai') return cy === 'cn' && !cn ? 0 : cy === 'us' && cn ? .3 : 1;
  if (f === 'sw') return cy === 'cn' && !cn ? .6 : 1;
  if (f === 'car' && cn) { if (cy === 'us') return y >= 2026.75 ? 0 : y >= 2024.5 ? .15 : y >= 2018.5 ? .7 : 1; if (['fr', 'de', 'no'].includes(cy) && y >= 2024.75) return .8; }
  return 1;
}

// ── 業務部同科技連接 ──
const lineOpen = (S, l) => S.lines.includes(l), techLn = (S, t) => D.BL[D.TECH[t].b].some(l => lineOpen(S, l));
const openCost = (S, l) => Math.round(D.OPEN[l] * (1 + .5 * (S.lines.length - 1)) * (1 + Math.max(0, X.year(S) - 2004) * .06));
function openLine(S, l) { if (lineOpen(S, l)) return 'done'; const c = openCost(S, l); if (S.cash < c) return 'cash'; pay(S, -c, 'sga', l); S.lines.push(l); S.hl.push({ k: 'open', ln: l, amt: c }); return null; }
// 跨行業科技：自己有、盟友或者旗下公司屬於嗰行、或者買咗專利都計
const linkBy = (S, p) => { if (X.has(S, p)) return 'own'; if (S.lic[p]) return 'lic'; const a = S.ally.filter(a => !a.ty || a.ty === 'lic' || a.ty === 'rd' || a.ty === 'jv').map(a => a.id).concat(S.sub).find(i => D.BL[D.TECH[p].b].includes(LNKEY[D.STK[i].sec])); return a && X.year(S) >= (D.TECH[p].y0 || 0) ? a : null; };
const techLk = (S, t) => D.TECH[t].lk.filter(p => !linkBy(S, p));
const licCost = (S, p) => Math.round(D.TECH[p].c * .2);
function licNo(S, p) { if (X.year(S) < (D.TECH[p].y0 || 0)) return 'year:' + D.TECH[p].y0; if (isCN(S) && ['h3c', 'h4c'].includes(p) && X.year(S) >= 2022.75) return 'law:chip'; return S.cash < licCost(S, p) ? 'cash' : null; }
function license(S, p) { const no = licNo(S, p); if (no) return no; const c = licCost(S, p); pay(S, -c, 'rd', D.BL[D.TECH[p].b][0], 't:' + p); S.lic[p] = S.q; S.hl.push({ k: 'lic', tk: p, amt: c }); return null; }

// ── 專才 ──
let pid = 1;
function mkPro(S, k, sk, from) { const used = new Set((S.pros || []).concat(S.cand || []).map(p => p.nm)); let i = Math.floor(X.rnd(S) * D.PN.length); for (let n = 0; n < D.PN.length && used.has(i); n++) i = (i + 1) % D.PN.length; return { id: 'p' + S.q + '_' + (pid++) + Math.floor(X.rnd(S) * 1e4), k, nm: i, sk, loy: 62, pay: 1, from: from || null }; }
const pro = (S, k) => { let m = 0; for (const p of S.pros) if (p.k === k && p.sk > m) m = p.sk; return m; };
const proPay = (S, p) => +(.045 * p.sk * p.pay * infl(S) * (p.k === 'ml' && X.year(S) > 2022 ? 4 : 1)).toFixed(2);
const signOn = (S, c) => +((.35 * Math.pow(c.sk, 1.5) * infl(S) * (c.from ? 2.2 : 1) * (c.k === 'ml' && X.year(S) > 2022 ? 5 : 1)) * (1 - .05 * pro(S, 'hr'))).toFixed(1);
// 每條業務線而家去到第幾層
function tier(S, l) { if (l === 'spa') return S.parts && Object.keys(S.parts).some(i => D.PART[i].fam === 'cap') ? 4 : S.goal.land || Object.keys(S.parts).some(i => D.PART[i].fam === 'rec') ? 3 : S.st.ok ? 2 : 1; if (l === 'car') { const m = X.curCar(S); return m ? 1 + D.PART[m.body].seg : 1; } return Math.max(1, X.gen(S, l)); }
function need(S, l) { const t = tier(S, l), o = []; D.NEED[l].forEach((g, i) => g.forEach(k => o.push({ k, t: i + 1, on: i < t, have: pro(S, k) }))); return o; }
const active = (S, l) => S.core === l || Object.keys(S.parts).some(i => D.FAMLN[D.PART[i].fam] === l);
const missK = (S, l) => Math.pow(.89, need(S, l).filter(n => n.on && !n.have).length);
const noPro = (S, fam) => { const l = D.FAMLN[fam], g = D.NEED[l][0]; return g.some(k => pro(S, k)) ? null : 'pro:' + g[0]; };
const proK = (S, fam) => { const l = D.FAMLN[fam]; return (1 + Math.min(.4, sum(PROS.filter(k => D.PRO[k].f.includes(fam)), k => pro(S, k) * .035))) * missK(S, l); };
const lineK = (S, f) => missK(S, f) * (f === 'chp' ? 1 + .025 * pro(S, 'proc') + .02 * pro(S, 'lith') : f === 'ai' ? 1 + .03 * pro(S, 'data') : f === 'sw' ? 1 + .03 * pro(S, 'pm') : 1);
const loyMax = (S, p) => cl(34 + sum(Object.keys(D.WEL), k => D.WEL[k].l[S.pkg[k]] * (k === 'shr' ? (S.list ? 1.25 : .8) * (S.os < -.2 ? .5 : 1) : 1)) + pro(S, 'hr') * 2.5 + (S.mor - 50) * .25 + (p.pay - 1) * 45 - (co(S) === 'kr' ? 7 : 0), 0, 100);
function welfare(S, wage) { const P = S.pkg, m = (S.q % 4 === 1 ? D.WEL.mid.c[P.mid] : 0) + (S.q % 4 === 3 ? D.WEL.end.c[P.end] : 0); return { ben: wage * D.WEL.ben.c[P.ben], bon: wage / 3 * m, pro: sum(S.pros, p => proPay(S, p)) }; }
function market(S) {
  S.cand = S.cand.filter(c => S.q - c.q < 3); const y = X.year(S), want = []; for (const l in D.NEED) if (active(S, l)) for (const n of need(S, l)) if (n.on && !n.have) want.push(n.k);
  while (S.cand.length < 8) { const k = want.length && X.rnd(S) < .5 ? X.pick(S, want) : X.pick(S, PROS), sk = 1 + Math.floor(X.rnd(S) * 3) + (X.rnd(S) < .25 ? 1 : 0); let from = null; if (X.rnd(S) < .45) { const L = IDS.filter(i => D.STK[i].y0 <= y && (D.PRO[k].ln === 'corp' || secLn(D.STK[i].sec) === D.PRO[k].ln)); from = L.length ? X.pick(S, L) : null; }
    const c = mkPro(S, k, Math.min(5, sk + (from ? 1 : 0)), from); c.q = S.q; S.cand.push(c); }
}
const PMAX = 24;
function hirePro(S, id) { const c = S.cand.find(z => z.id === id); if (!c) return 'none'; if (S.pros.length >= PMAX) return 'max'; const k = signOn(S, c); if (k > S.cash) return 'cash'; pay(S, -k, 'sga', D.PRO[c.k].ln, 'pro'); S.cand = S.cand.filter(z => z !== c); delete c.q; c.loy = 66; S.pros.push(c); if (c.from) { S.stk[c.from].s -= .006 * c.sk; S.hl.push({ k: 'poach', id: c.from, nm: c.nm, p: c.k }); } return null; }
// 獵頭：指定專業，即刻請到，但貴過公開招聘
const huntCost = (S, k) => +(signOn(S, { sk: 2, k }) * 1.6 + .5).toFixed(1);
function hunt(S, k) { if (S.pros.length >= PMAX) return 'max'; const c = huntCost(S, k); if (c > S.cash) return 'cash'; pay(S, -c, 'sga', D.PRO[k].ln, 'pro'); S.pros.push(mkPro(S, k, X.rnd(S) < .3 ? 3 : 2)); return null; }
function firePro(S, id) { S.pros = S.pros.filter(p => p.id !== id); S.mor = cl(S.mor - 1, 0, 100); }
const raisePro = (S, id) => { const p = S.pros.find(z => z.id === id); if (!p || p.pay >= 2.4) return 'max'; p.pay = +(p.pay * 1.2).toFixed(2); p.loy = cl(p.loy + 10, 0, 100); return null; };
const raidCost = S => { const p = S.raid && S.pros.find(z => z.id === S.raid.id); return p ? +(.6 * p.sk * infl(S) * (p.k === 'ml' ? 2 : 1)).toFixed(1) : 0; };
function answerRaid(S, keep) { const R = S.raid; if (!R) return; const p = S.pros.find(z => z.id === R.id), k = raidCost(S); S.raid = null; if (!p) return; if (keep && S.cash >= k) { pay(S, -k, 'sga', D.PRO[p.k].ln, 'pro'); p.pay = +(p.pay * 1.2).toFixed(2); p.loy = cl(p.loy + 22, 0, 100); return 'kept'; } S.pros = S.pros.filter(z => z !== p); S.hl.push({ k: 'left', id: R.by, nm: p.nm, p: p.k }); S.stk[R.by].s += .01; return 'left'; }

// ── 股價 ──
const lerp = (T, y) => { if (y < T[0][0]) return 0; for (let i = 1; i < T.length; i++) if (y < T[i][0]) { const a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return T[T.length - 1][1]; };
const secLn = s => ({ chp: 'chp', ai: 'ai', sw: 'sw', car: 'car', bat: 'car', spa: 'spa', sat: 'spa' })[s];
// 每局命運唔同：長遠走勢跟真實公司，但幅度有出入
const fate = (S, i) => .55 + .5 * hash(S.fseed || (S.fseed = S.seed | 1), i);
function cap(S, i, y) { const K = D.STK[i], r = lerp(K.caps, y); if (!r) return 0; const c0 = K.caps[0][1], late = Math.max(0, y - 2026.75), z = S.stk[i]; return 1000 * c0 * Math.pow(r / c0, fate(S, i)) * Math.exp(late * (.02 + .07 * hash(S.fseed, i + 'x')) + z.a + z.s); }
const capN = (S, i) => cap(S, i, X.year(S));
const px = (S, i) => capN(S, i) / 1000 / D.STK[i].sh;
const listed = (S, i) => X.year(S) >= D.STK[i].y0 && !S.sub.includes(i);
const held = S => sum(IDS, i => S.stk[i].me ? S.stk[i].me * capN(S, i) : 0) + sum(S.sub, i => capN(S, i));
const peers = i => D.COMP.filter(p => p.includes(i)).map(p => p[0] === i ? p[1] : p[0]);
const custs = i => D.SUPL.filter(p => p[0] === i).map(p => p[1]), supps = i => D.SUPL.filter(p => p[1] === i).map(p => p[0]);
const allies = (S, i) => S.tie.filter(p => p.includes(i)).map(p => p[0] === i ? p[1] : p[0]);
const duty = i => (D.EX[D.STK[i].ex] || {}).duty || 0;
// 走勢：手頭有嘅每季紀錄，之前嘅就由真實約數推返出嚟（2002 年前都有）
function past(S, i) {
  const Q = D.STK[i], z = S.stk[i], h = z.h, n = h.length, o = [], y0 = Q.pre ? Q.pre[0][0] : Q.y0, c0 = Q.caps[0][1], q1 = S.q - n + 1, at = q => { const y = 2002 + q / 4; if (y < Q.y0) return Q.pre && y >= y0 ? 1000 * lerp(Q.pre.concat([[Q.y0, c0]]), y) : 0; return 1000 * c0 * Math.pow(lerp(Q.caps, y) / c0, fate(S, i)); }, off = n && at(q1) ? Math.log(h[0] / at(q1)) : 0, a = Math.ceil((y0 - 2002) * 4 - 1e-6);
  for (let q = a; q < q1; q++) { const v = at(q); if (v) o.push({ q, v: v * Math.exp((q > 0 && q1 > 0 ? off * q / q1 : 0) + (hash(S.fseed || 1, i + q) - .5) * Q.v * .8) }); } h.forEach((v, k) => { if (v) o.push({ q: q1 + k, v }); }); return o;
}
const exch = (S, x) => IDS.filter(i => D.STK[i].ex === x && listed(S, i));
// 一間公司受衝擊，會傳去供應鏈、對手同盟友
function shockTo(S, i, d, buy) { const o = {}, add = (k, v) => { if (listed(S, k)) o[k] = (o[k] || 0) + v; }; add(i, d);
  if (buy) { for (const k of peers(i)) add(k, d * .22); if (buy > .1) for (const k of custs(i)) add(k, -d * .15); }
  else { for (const k of supps(i)) add(k, d * .22); for (const k of custs(i)) add(k, d * .08); for (const k of peers(i)) add(k, -d * .15); }
  for (const k of allies(S, i)) add(k, d * .25); return o; }
const bump = (S, d, w) => { if (!d) return; S.os += d; (S.osl = S.osl || {})[w] = (S.osl[w] || 0) + d; };
const apply = (S, o) => { for (const k in o) S.stk[k].s = cl(S.stk[k].s + o[k], -1.2, 1.2); return o; };
const imp = x => Math.sign(x) * .6 * Math.sqrt(Math.abs(x));
// 買 f（佔公司比例）會推高幾多
const push = (S, i, f) => { const a = S.flow[i] || 0; return cl(imp(a + f) - imp(a), -.5, .5); };
const LNKEY = { chp: 'chp', ai: 'ai', sw: 'sw', car: 'car', bat: 'car', spa: 'spa', sat: 'spa' };
const myShare = (S, l) => active(S, l) ? sum(Object.keys(S.inf), r => D.REG[r].w * (S.inf[r].me || 0) / 100) * (S.core === l ? 1.2 : .7) + (l === 'spa' ? Math.min(.4, S.st.ok * .012) : 0) : 0;
// 反壟斷風險：持股一成以下當被動投資，唔會查
function antiR(S, i, f) { if (f < .1) return 0; const l = LNKEY[D.STK[i].sec], r = .06 + 1.3 * myShare(S, l) + .07 * custs(i).length + .3 * sum(peers(i), k => S.sub.includes(k) ? 1 : S.stk[k].me > .1 ? .6 : 0) + (capN(S, i) > 3e4 ? .1 : 0); return cl(r * Math.min(1, f / .5) * (1 - .08 * pro(S, 'law')), 0, .95); }
function buyNo(S, i, amt) {
  const y = X.year(S), K = D.STK[i]; if (!listed(S, i)) return 'none'; if (amt > S.cash) return 'cash'; const f = amt / capN(S, i), me = S.stk[i].me; if (sanc(S) && WEST.includes(K.cy)) return 'law:sanc';
  if (nat(S) === 'us' && K.cy === 'cn' && ['chp', 'ai', 'sw'].includes(K.sec) && y >= 2025) return 'law:out'; if (me + f > .05 && isCN(S) && K.cy !== 'cn' && ['chp', 'spa', 'sat'].includes(K.sec)) return 'law:cfius'; if (me + f > .1 && K.cy !== co(S) && ['spa', 'sat'].includes(K.sec)) return 'law:cfius'; if (me + f > .3) return 'tender'; if (held(S) + amt > .4 * (X.value(S) + S.cash) + 5) return 'fund40'; return null;
}
function buy(S, i, amt) { const no = buyNo(S, i, amt); if (no) return { no }; const z = S.stk[i], c = capN(S, i), f0 = amt / c, d = push(S, i, f0), f = f0 / Math.exp(d / 2) * (.995 - duty(i)), was = z.me; pay(S, -amt, 'sec'); z.me += f; z.paid += amt; S.flow[i] = (S.flow[i] || 0) + f0; const o = apply(S, shockTo(S, i, d, z.me)); if (was < .05 && z.me >= .05) { z.s += .07; S.hl.push({ k: 'five', id: i, f: z.me }); }
  if (z.me >= .1 && !S.case.some(k => k.id === i)) { const r = antiR(S, i, z.me); if (r > .12) S.case.push({ id: i, q: S.q + 2, r }); }
  mark(S, 'buy', i, amt, z.me); if (S.me && S.me.pf[i] && !S.hl.some(h => h.k === 'conf' && h.id === i)) { S.rep = cl(S.rep - 6, 0, 100); S.slip.push({ k: 'conf', q: S.q }); bump(S, -.05, 'conf'); S.hl.push({ k: 'conf', id: i }); } bump(S, ownHit(S, i, amt), 'inv'); return { f, d, o }; }
function sell(S, i, part) { const z = S.stk[i]; if (!z.me) return { no: 'none' }; const f = z.me * cl(part, 0, 1), d = push(S, i, -f), got = f * capN(S, i) * Math.exp(d / 2) * .995, basis = z.paid * part, tax = Math.max(0, got - basis) * D.CTRY[co(S)].tax; pay(S, basis, 'sec'); pay(S, got - basis, 'inv'); pay(S, -tax, 'tax'); z.me -= f; z.paid -= basis; if (z.me < 1e-7) { z.me = 0; z.paid = 0; } S.flow[i] = (S.flow[i] || 0) - f; apply(S, shockTo(S, i, d, .01)); mark(S, 'sell', i, got, z.me, got - basis); const tr = S.tr = S.tr || { g: 0, tx: 0 }; tr.g += got - basis - tax; tr.tx += tax; return { got, tax, d, g: got - basis - tax }; }
function mark(S, k, id, amt, me, gain) { const h = S.hl.find(h => h.k === k && h.id === id); if (h) { h.amt += amt; h.me = me; if (gain) h.gain = (h.gain || 0) + gain; } else S.hl.push({ k, id, amt, me, gain, z: S.stk[id].s, cash: S.cash }); }
const related = (S, i) => { const l = LNKEY[D.STK[i].sec]; return active(S, l) || (D.STK[i].sec === 'chp' && (active(S, 'ai') || active(S, 'car'))) || (D.STK[i].sec === 'bat' && active(S, 'car')); };
// 自己股價：買得啱就升，買得太大手就跌
const ownHit = (S, i, amt) => { const w = amt / Math.max(20, X.value(S)); return cl((related(S, i) ? .5 : -.25) * w - Math.max(0, w - .12) * .9 - Math.max(0, S.stk[i].s) * w, -.15, .06); };
// 全面收購：溢價三成，審兩季
const tenderCost = (S, i) => Math.round(capN(S, i) * (1 - S.stk[i].me) * 1.3);
function tenderNo(S, i) { const K = D.STK[i], c = tenderCost(S, i); if (S.bid.length) return 'busy'; if (c > S.cash) return 'cash'; if (K.cy !== co(S) && ['spa', 'sat', 'chp'].includes(K.sec)) return 'law:cfius'; if (isCN(S) && K.cy !== 'cn') return 'law:cfius'; if (sanc(S)) return 'law:sanc'; if (nat(S) === 'us' && K.cy === 'cn') return 'law:out'; return null; }
function tender(S, i) { const no = tenderNo(S, i); if (no) return no; const c = tenderCost(S, i); pay(S, -c, 'sec'); bidOn(S, i, c); return null; }
function bidOn(S, i, c, sp) { S.bid.push({ id: i, q: S.q + 2, c, r: antiR(S, i, 1), sp }); apply(S, shockTo(S, i, .22, 1)); bump(S, -cl(c / Math.max(50, X.value(S)) * .15, 0, .2), 'bid'); S.hl.push({ k: 'bid', id: i, amt: c, x: sp ? 'sp' : 0 }); }
const drift = (S, i) => { const y = X.year(S), a = cap(S, i, y), b = cap(S, i, y + .25); return a ? Math.log(b / a) - .16 * S.stk[i].s : 0; };
const soon = S => D.NEWS.filter(N => !N.hold && nowQ(N[0]) === S.q + 1);
// 證券分析師嘅預測：讀真模型，再按本領加誤差
function advise(S, i, amt) {
  const sk = pro(S, 'anal'); if (!sk) return null; const f = amt > 0 ? amt / capN(S, i) : amt / capN(S, i), nz = (hash(S.seed ^ S.q, i) - .5) * 2 * (6 - sk) * .035, me = S.stk[i].me + f; let e = drift(S, i), known = null;
  for (const N of soon(S)) { const w = N[3], d = (w.c && w.c[i] || 0) + (w.s && w.s[D.STK[i].sec] || 0) + (w.all || 0) + (w.k && w.k[D.STK[i].cy] || 0); if (d && sk >= 3) { e += d * (sk - 1) / 4; known = sk >= 4 ? N[1] : null; } }
  const now = push(S, i, f), o = shockTo(S, i, now, Math.max(me, .001)), pr = Object.keys(o).filter(k => k !== i).map(k => [k, o[k]]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 4), L = pro(S, 'law');
  const risk = antiR(S, i, me), err = L ? 0 : (hash(S.q, i + 'l') - .5) * .2; return { e: e + nz, err: (6 - sk) * .035, now, pr, risk: risk ? cl(risk + err, .02, .95) : 0, lawyer: L, me, own: amt > 0 ? ownHit(S, i, amt) : 0, known, cheap: S.stk[i].s < -.12 ? 1 : S.stk[i].s > .18 ? -1 : 0, sk };
}

// ── 聯盟同大客戶 ──
const allyOn = (S, s) => S.ally.some(a => !a.ty && D.STK[a.id].sec === s) || S.sub.some(i => D.STK[i].sec === s);
const allyCost = S => Math.round(4 + X.value(S) * .008);
function allyOdds(S, i) { const K = D.STK[i], l = LNKEY[K.sec], cross = (isCN(S) && K.cy !== 'cn') || (!isCN(S) && K.cy === 'cn'); return cl(.32 + S.rep / 220 + (S.rel[K.cy] || 30) / 400 + (S.stk[i].me >= .1 ? .2 : S.stk[i].me >= .02 ? .1 : 0) + (S.list ? .06 : 0) + (S.back && S.back.includes(i) ? .25 : 0) - myShare(S, l) * .8 - (cross ? S.geo / 200 : 0) - sum(peers(i), k => S.ally.some(a => a.id === k) ? .25 : 0), .03, .95); }
const allyNo = (S, i) => !listed(S, i) ? 'none' : S.ally.some(a => a.id === i) ? 'done' : S.ally.length >= 3 ? 'max' : (S.cd['al' + i] || 0) > S.q ? 'wait:' + (S.cd['al' + i] - S.q) : allyCost(S) > S.cash ? 'cash' : sanc(S) && WEST.includes(D.STK[i].cy) ? 'law:sanc' : null;
function askAlly(S, i) { const no = allyNo(S, i); if (no) return { no }; pay(S, -allyCost(S), 'sga'); S.cd['al' + i] = S.q + 4; const ok = X.rnd(S) < allyOdds(S, i); if (ok) { S.ally.push({ id: i, q: S.q + 16 }); bump(S, .04, 'ally'); apply(S, { [i]: .03 }); S.hl.push({ k: 'ally', id: i }); } return { ok }; }
function endAlly(S, i) { S.ally = S.ally.filter(a => a.id !== i); S.rep = cl(S.rep - 3, 0, 100); S.hl.push({ k: 'split', id: i }); }
const ORDL = { sw: ['uni', 'rou', 'mei', 'old', 'aeg', 'cer', 'brg', 'rhn', 'han'], chp: ['msf', 'goo', 'met', 'amz', 'app', 'uni', 'rhn', 'wan', 'npg', 'old', 'brg'], ai: ['msf', 'app', 'del', 'mei', 'see', 'aeg', 'cer', 'wan', 'uni', 'sof'], spa: ['cer', 'sky', 'amz', 'eur'], car: ['amz', 'uni'] };
function orders(S) {
  const y = X.year(S); for (const o of S.ord.slice()) { if (!o.on && S.q - o.q > 2) S.ord = S.ord.filter(z => z !== o); if (o.on && S.q >= o.till) { S.ord = S.ord.filter(z => z !== o); S.hl.push({ k: 'oend', id: o.id, ln: o.ln }); } else if (o.on && X.gen(S, o.ln) < o.g) { S.ord = S.ord.filter(z => z !== o); S.rep = cl(S.rep - 3, 0, 100); S.hl.push({ k: 'olost', id: o.id, ln: o.ln }); } }
  for (const l of ['sw', 'chp', 'ai']) { const g = X.gen(S, l); if (!g || S.ord.filter(o => o.ln === l && !o.on).length > 1 || X.rnd(S) > .4) continue; const L = ORDL[l].filter(i => listed(S, i) && !S.ord.some(o => o.id === i) && !(sanc(S) && WEST.includes(D.STK[i].cy)) && !(isCN(S) && D.STK[i].cy === 'us' && l !== 'sw' && y > 2019) && !(co(S) === 'us' && D.STK[i].cy === 'cn' && y > 2022)), i = X.pick(S, L); if (!i) continue; const up = X.rnd(S) < .45 ? 1 : 0, rev = Math.max(4, X.lineSales(S, l).rev); S.ord.push({ o: S.id++, id: i, ln: l, g: Math.min(l === 'ai' ? 3 : 4, g + up), pay: +(rev * (.1 + X.rnd(S) * .12) * (up ? 1.7 : 1)).toFixed(1), n: 8, q: S.q, on: 0 }); }
}
const ordNo = (S, o) => X.gen(S, o.ln) < o.g ? 'gen:' + o.g : S.ord.filter(z => z.on && z.ln === o.ln).length >= 3 ? 'max' : S.ord.some(z => z.on && peers(o.id).includes(z.id)) ? 'rival' : null;
function takeOrd(S, k) { const o = S.ord.find(z => z.o === k), no = o ? ordNo(S, o) : 'none'; if (no) return no; o.on = 1; o.till = S.q + o.n; bump(S, .02, 'order'); S.hl.push({ k: 'order', id: o.id, ln: o.ln, amt: o.pay }); return null; }
const ordInc = S => sum(S.ord, o => o.on ? o.pay * .62 : 0);

// ── 上市 ──
const annual = S => { const b = X.books(S); return { p: (b.sum + -b.proj * .5) * 4, r: ((b.cars.rev || 0) + b.L.bot.rev + b.L.sw.rev + b.L.chp.rev + b.L.ai.rev + b.net + (S.yr && S.yr.length ? sum(S.yr, r => r[5]) / S.yr.length : 0)) * 4 }; };
function ipoNo(S, ex) { const E = D.EXCH[ex], v = X.value(S), a = annual(S); if (S.list) return 'done'; if (S.ipoA) return 'busy'; if ((S.cd.ipo || 0) > S.q) return 'wait:' + (S.cd.ipo - S.q); if (X.year(S) < E.from) return 'year:' + E.from; if (E.cn && co(S) !== 'cn') return 'cnonly'; if (sanc(S) && ex !== 'hk') return 'law:sanc'; if (S.q < 9) return 'ipoq'; if (a.r < 20) return 'ipor'; if (!E.ok(v, a.p, a.r)) return 'small'; return null; }
const ipoFee = S => +(1.5 + X.value(S) * .004).toFixed(1);
function ipoPlan(S, ex, pct, pr) { const E = D.EXCH[ex], v = X.value(S), a = annual(S), y = X.year(S), m = [.86, 1, 1.18][pr], gross = v * pct / 100 * m * E.m * (1 + bl(S, 'fund')) * (S.fd.arch === 'vent' ? 1.15 : 1), fee = gross * (gross > 5000 ? .0075 : gross > 500 ? .04 : .07);
  const od = cl(.56 + cl(Math.log(v / 400) * .11, -.2, .22) + (a.p > 0 ? .1 : -.04) + S.rep / 500 + (X.mood(y) - 1) * .5 + [.12, 0, -.17][pr] + .025 * pro(S, 'cfo') - (pct > 18 ? .06 : 0) - (ex === 'ny' && co(S) === 'cn' && y > 2021 ? .15 : 0) - (y >= 2008.5 && y < 2010 ? .15 : 0), .05, .95); return { gross, fee, net: gross - fee, od, own: S.own * (1 - pct / 100), small: gross < E.fl }; }
function ipoGo(S, ex, pct, pr) { const no = ipoNo(S, ex); if (no) return no; const P = ipoPlan(S, ex, pct, pr); if (P.small) return 'float'; if (P.own < 15) return 'own15'; const f = ipoFee(S); if (f > S.cash) return 'cash'; pay(S, -f, 'cap'); S.ipoA = { ex, pct, pr, q: S.q + 2 }; S.hl.push({ k: 'file', ex, pct }); return null; }
function ipoEnd(S, E) { const A = S.ipoA; if (!A || S.q < A.q) return; S.ipoA = null; const P = ipoPlan(S, A.ex, A.pct, A.pr), r = X.rnd(S); let res = r < P.od ? 'ok' : r < P.od + (1 - P.od) * .55 ? 'low' : 'no';
  if (res === 'no') { S.cd.ipo = S.q + 4; S.rep = cl(S.rep - 4, 0, 100); } else { const pct = res === 'low' ? A.pct * .6 : A.pct, get = Math.round(P.net * (res === 'low' ? .6 * .8 : .92 + X.rnd(S) * .2)); pay(S, get, 'cap'); dilute(S, pct); S.ipo = 1; S.list = { ex: A.ex, q: S.q }; S.shn = +(Math.max(5, X.value(S) / (15 + X.rnd(S) * 15))).toFixed(1); S.os = res === 'low' ? -.06 : A.pr === 0 ? .16 : A.pr === 1 ? .08 : 0; S.oh = [Math.round(myCap(S))]; S.cd.nyc = S.cd.hkg = S.q + 5; A.get = get; }
  S.hl.push({ k: 'ipo', res, ex: A.ex, amt: A.get || 0 }); E.push({ t: 'list', res, amt: A.get || 0, c: D.EXCH[A.ex].c }); }
const myCap = S => X.value(S) * Math.exp(S.os);

// 買賣自己公司股份：回購升持股，配售攞現金但攤薄
const Wal = () => root.Wal || require('./money.js').Wal;

// ── 控制權：S.sh 係其他公司持有你幾多 % ──
const dilute = (S, pct) => { S.own *= 1 - pct / 100; for (const i in S.sh) S.sh[i] *= 1 - pct / 100; if (S.shn) S.shn /= 1 - pct / 100; };
const friend = (S, i) => S.ally.some(a => a.id === i) || S.sub.includes(i);
const top = S => Object.keys(S.sh).filter(i => !friend(S, i)).map(i => [i, S.sh[i]]).sort((a, b) => b[1] - a[1])[0] || null;
const slips = S => S.slip.filter(s => S.q - s.q <= 4);
const danger = S => { const T = top(S); return !S.list ? null : T && T[1] > S.own ? 'big' : S.own < 25 && slips(S).length >= 2 ? 'slip' : null; };
const defCost = (S, i) => S.sh[i] ? Math.round(S.sh[i] / 100 * myCap(S) * 1.25) : 0;
function defend(S, i, my) { const c = defCost(S, i); if (!c) return 'none'; if (my) { if (c > S.me.cash) return 'mcash'; S.me.cash -= c; S.me.bs += c; S.me.log.push({ q: S.q, k: 'buyme', v: -c, x: +S.sh[i].toFixed(1) }); S.own += S.sh[i]; delete S.sh[i]; } else { if (c > S.cash) return 'cash'; pay(S, -c, 'cap'); const p = S.sh[i]; delete S.sh[i]; Wal().shrink(S, p); } S.hl.push({ k: 'def', id: i, amt: c, f: S.own, x: my ? 'me' : 0 }); return null; }
function control(S, E) {
  for (const e of E) if (['recall', 'late', 'red', 'anti'].includes(e.t) || (e.t === 'pol' && !e.ok)) S.slip.push({ k: e.t, q: S.q }); for (const h of S.hl) if (h.k === 'boom' && h.j) S.slip.push({ k: 'boom', q: S.q }); S.slip = slips(S);
  if (!S.list) return; const fl = 100 - S.own - sum(Object.values(S.sh), x => x);
  // 持股低過三成六，對手會靜靜吸貨
  const weak = S.own < 22 || slips(S).length > 0 || S.os < -.12, T0 = top(S); // 冇失誤嘅話，對手買到接近你就會停手
  if (S.own < 32 && fl > 20 && (weak || !T0 || T0[1] < S.own * .75) && X.rnd(S) < .05 + (32 - S.own) * .005 + (weak ? .08 : 0)) { const T = T0, L = IDS.filter(i => listed(S, i) && !friend(S, i) && secLn(D.STK[i].sec) === S.core && capN(S, i) > myCap(S) * .5), i = T && X.rnd(S) < .7 ? T[0] : L.length ? X.pick(S, L) : null; if (i) { const was = S.sh[i] || 0; S.sh[i] = was + 1 + X.rnd(S) * 2; bump(S, .02, 'raid'); if (Math.floor(was / 5) !== Math.floor(S.sh[i] / 5)) S.hl.push({ k: 'raider', id: i, f: S.sh[i] }); } }
  const d = danger(S); if (!d) { S.coup = 0; return; } S.coup = (S.coup || 0) + 1; S.coupBy = d; if (S.coup >= 4) S.over = 'coup'; else { const T = top(S); S.hl.push({ k: 'coup', n: 4 - S.coup, r: d, id: d === 'big' ? T[0] : undefined }); E.push({ t: 'coup', n: 4 - S.coup, r: d, id: d === 'big' ? T[0] : null }); }
}

// ── 行業里程碑同策略投資者 ──
const mileOK = (S, id) => { const p = i => !!S.parts[i], sold = n => S.st.cars > 0 && S.cars.some(c => c.ok && D.PART[c.body].seg >= n), L = (k, lv) => X.live(S, k).some(x => x.p.lv >= (lv || 1)); switch (id) {
  case 'c1': return p('x_1'); case 'c2': return p('x_2'); case 'c3': return L('fab'); case 'c4': return p('x_3'); case 'c5': return L('fab', 2); case 'c6': return p('x_4'); case 'c7': return p('a_3') && S.veh.some(v => v.avi === 'a_3' && v.ok2);
  case 'e1': return sold(1); case 'e2': return sold(1) && p('b_2'); case 'e3': return S.cars.some(c => c.ok && c.ada); case 'e4': return L('batt'); case 'e5': return sold(3); case 'e6': return p('o_1'); case 'e7': return S.cars.some(c => c.ok && c.ada === 'd_2'); case 'e8': return p('o_2'); case 'e9': return p('b_4'); case 'e10': return p('o_3');
  case 's1': return p('w_1'); case 's2': return p('w_2'); case 's3': return p('w_3'); case 's4': return S.yr && S.yr.length > 3 && sum(S.yr, r => r[1]) >= 720; case 's5': return p('w_4');
  case 'i1': return p('i_1'); case 'i2': return L('dc'); case 'i3': return p('i_2'); case 'i4': return p('i_3'); case 'i5': return p('i_2') && p('d_2'); case 'i6': return S.st.land > 0 && X.gen(S, 'ai') >= 2; } };
function miles(S, E) { for (const M of D.MILE) if (!S.mile[M.id] && mileOK(S, M.id)) { const ok = X.year(S) < M.by; S.mile[M.id] = ok ? 1 : .5; S.rep = cl(S.rep + (ok ? 4 : 2), 0, 100); bump(S, ok ? .05 : .02, 'mile'); S.rp += 6 + X.year(S) - 2002; S.hl.push({ k: 'mile', m: M.id, ok }); E.push({ t: 'mile', id: M.id, ok }); invite(S, M.ln, ok); } }
function invite(S, ln, ok) { const L = D.INVR[ln].filter(i => listed(S, i) && !S.offer.some(o => o.id === i) && !(sanc(S) && WEST.includes(D.STK[i].cy)) && !(isCN(S) && D.STK[i].cy === 'us' && X.year(S) > 2023)); if (!L.length || S.offer.length >= 3) return; const i = X.pick(S, L), v = S.list ? myCap(S) : X.value(S), pct = +(3 + X.rnd(S) * 5).toFixed(1); S.offer.push({ o: S.id++, id: i, pct, get: Math.round(v * pct / 100 * (S.list ? 1.04 : ok ? 1.5 : 1.15)), q: S.q + 3 }); }
function takeOffer(S, k, yes) { const o = S.offer.find(z => z.o === k); if (!o) return 'none'; if (yes && S.own * (1 - o.pct / 100) < 15) return 'own15'; S.offer = S.offer.filter(z => z !== o); if (!yes) return null; pay(S, o.get, 'cap'); dilute(S, o.pct); S.sh[o.id] = (S.sh[o.id] || 0) + o.pct; (S.back = S.back || []).push(o.id); S.rel[D.STK[o.id].cy] = cl((S.rel[D.STK[o.id].cy] || 30) + 5, 0, 100); S.hl.push({ k: 'inv', id: o.id, amt: o.get, f: o.pct }); return null; }

// ── 新聞 ──
const nm = i => D.STK[i].n;
const Sg = () => root.Saga || require('./saga.js').Saga;
function fire(S, w, a, b, k) { const o = {}, add = m => { for (const k in m) o[k] = (o[k] || 0) + m[k]; };
  if (w.all) for (const i of IDS) if (listed(S, i)) o[i] = (o[i] || 0) + w.all; if (w.s) for (const i of IDS) if (listed(S, i) && !(w.c && w.c[i]) && w.s[D.STK[i].sec]) o[i] = (o[i] || 0) + w.s[D.STK[i].sec]; if (w.k) for (const i of IDS) if (listed(S, i) && w.k[D.STK[i].cy]) o[i] = (o[i] || 0) + w.k[D.STK[i].cy];
  if (w.c) for (const i in w.c) if (listed(S, i)) add(shockTo(S, i, w.c[i])); if (w.e) [a, b].forEach((i, n) => { if (i && w.e[n]) add(shockTo(S, i, w.e[n])); });
  if (w.g) { S.geo = cl(S.geo + w.g, 0, 95); if (co(S) === 'us') S.rel.cn = cl(S.rel.cn - w.g * .7, 0, 100); if (co(S) === 'cn') S.rel.us = cl(S.rel.us - w.g * .7, 0, 100); }
  if (w.all && w.all < -.1) bump(S, w.all * .7, 'news'); else if (w.s) for (const s in w.s) if (LNKEY[s] === S.core) bump(S, w.s[s] * .5, 'news');
  if (w.me) bump(S, w.me, 'news'); if (w.a) for (const p of w.a) S.tie.push(p); if (k && k < 1) for (const i in o) o[i] *= k; return apply(S, o); }
const topOf = (o, n) => Object.entries(o).filter(x => Math.abs(x[1]) > .004).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, n || 4).map(([k, v]) => [k, +(Math.exp(v) - 1).toFixed(3)]);
function verdict(S, h) { const i = h.id, w = h.amt / Math.max(20, X.value(S)), o = []; if (h.k === 'buy') { if (h.me >= .1 && antiR(S, i, h.me) > .2) o.push('anti'); if (w > .2) o.push('lev'); if (h.z > .18) o.push('dear'); if (h.z < -.12) o.push('cheap'); o.push(related(S, i) ? 'fit' : 'odd'); if (h.me > .05) o.push('seat'); } else { o.push(h.gain > 0 ? 'took' : 'cut'); if (S.cash < 60) o.push('need'); if (drift(S, i) > .04) o.push('early'); } return o.slice(0, 2).map((v, n) => [Math.floor(X.rnd(S) * D.HOUSE.length + n) % D.HOUSE.length, v]); }
const real = (S, n) => Sg().rewrite(S, n) || ({ k: 'real', n, m: topOf(fire(S, D.NEWS[n][3], 0, 0, Sg().realK(S))) });
const SX = ['chp', 'ai', 'sw', 'car', 'bat', 'spa', 'sat'];
function genOne(S, g, y, alive) {
  const G = D.GEN[g], h = { k: 'gen', g }, L = l => l.filter(p => p.every(i => listed(S, i)));
  if (G.q === 'pair') { const P = X.pick(S, L(D.COMP.concat(D.SUPL)).filter(p => !S.tie.some(t => t.includes(p[0]) && t.includes(p[1])))); if (!P) return null; [h.a, h.b] = P; S.tie.push(P); }
  else if (G.q === 'ally') { const P = X.pick(S, L(S.tie)); if (!P) return null; [h.a, h.b] = P; S.tie = S.tie.filter(p => p !== P); }
  else if (G.q === 'riv' || G.q === 'sup') { const P = X.pick(S, L(G.q === 'riv' ? D.COMP : D.SUPL)); if (!P) return null; [h.a, h.b] = G.q === 'riv' && X.rnd(S) < .5 ? [P[1], P[0]] : P; }
  else if (G.q === 'geo') { if (G.g > 0 && S.geo > 85 || G.g < 0 && S.geo < 20) return null; }
  else if (G.q === 'any' || G.q === 'big' || SX.includes(G.q)) { h.a = X.pick(S, alive.filter(i => G.q === 'any' || (G.q === 'big' ? capN(S, i) > (y < 2010 ? 5e4 : 2e5) : D.STK[i].sec === G.q) && !(S.ga[g] || []).includes(i))); if (!h.a) return null; }
  if ((G.t[0] + G.b[0]).includes('{c}')) h.c = X.pick(S, Object.keys(D.CITY));
  h.m = topOf(fire(S, G, h.a, h.b)); return h;
}
function news(S, E, wk) {
  const y = X.year(S), it = [];
  for (const h of S.hl) { if (h.k === 'buy' || h.k === 'sell') { if (h.amt < 1) continue; h.v = verdict(S, h); h.m = [[h.id, +(Math.exp(S.stk[h.id].s - h.z) - 1).toFixed(3)]]; } if (D.WAY[h.k]) h.w = Math.floor(X.rnd(S) * (D.WAY[h.k].length + 1)); it.push(h); } S.hl = [];
  const big = { open: 2, bid: 1, ipo: 1, case: 1, boom: 1, won: 1, stop: 1, dflt: 3, mgn: 2, inj: 1, msell: 1, mbuy: 1 }; it.sort((a, b) => (b.big || big[b.k] || 0) - (a.big || big[a.k] || 0) || (b.amt || 0) - (a.amt || 0));
  if (!wk) { S.sch = (S.sch || []).filter(x => !D.NEWS[x.n].hold); for (const x of S.sch) it.push(real(S, x.n)); S.sch = []; D.NEWS.forEach((N, n) => { if (N.hold || nowQ(N[0]) !== S.q) return; const w = Math.floor(hash(n + 7, 'wk') * 12); if (S.step && S.step !== 'q' && w) S.sch.push({ n, w }); else it.push(real(S, n)); }); } else { S.sch = (S.sch || []).filter(x => !D.NEWS[x.n].hold); for (const x of S.sch) if (x.w <= S.wk) it.push(real(S, x.n)); S.sch = (S.sch || []).filter(x => x.w > S.wk); if (!it.length) return null; }
  // 虛構新聞：真實新聞少嘅季度補多啲。S.gu 記住邊款用過，全部用過先會再出
  const alive = IDS.filter(i => listed(S, i)), nReal = it.filter(h => h.k === 'real').length, wantN = wk ? 0 : nReal > 5 ? 1 : nReal ? 2 : y < 2027 ? 3 : 4; S.gu = S.gu || {}; S.ga = S.ga || {};
  const used = new Set(), ok = g => { const G = D.GEN[g]; return !used.has(g) && y >= (G.y0 || 0) && y <= (G.y1 || 9999) && !(y < 2027 && G.q !== 'any' && G.q !== 'spa' && !G.old) && !(G.if && !G.if(S)); };
  for (let j = 0; j < 60 && used.size < wantN; j++) {
    const P = D.GEN.map((_, g) => g).filter(ok), fresh = P.filter(g => !S.gu[g]), first = !used.size ? fresh.filter(g => D.GEN[g].q === 'me') : [];
    // 全部用過先會重用，而且只重用有公司名或者城市名嘅款，換另一個主角
    const pool = first.length && X.rnd(S) < .55 ? first : fresh.length ? fresh : P.filter(g => /\{[ac]\}/.test(D.GEN[g].t[1]) && S.gu[g] < S.q - 12); if (!pool.length) break; const g = X.pick(S, pool), h = genOne(S, g, y, alive);
    if (!h) { S.gu[g] = S.gu[g] || -99; continue; } used.add(g); S.gu[g] = S.q; if (h.a) S.ga[g] = (S.ga[g] || []).concat(h.a).slice(-4); it.push(h);
  }
  // 新聞講升就要真係升：同一間公司嘅新聞影響同全季升跌方向相反時，以新聞為準
  { const eff = {}; for (const h of it) if (h.k === 'real' || h.k === 'gen') for (const [i, v] of h.m) eff[i] = (eff[i] || 0) + v; for (const i in eff) { const h = S.stk[i].h, q = h[h.length - 1]; if (!q || !eff[i]) continue; const tot = capN(S, i) / q - 1; if (tot * eff[i] <= 0) S.stk[i].s += Math.log((1 + eff[i]) / (1 + tot)); eff[i] = +(capN(S, i) / q - 1).toFixed(3); } for (const h of it) if (h.k === 'real' || h.k === 'gen') h.m = h.m.map(([i, v]) => [i, eff[i] === undefined ? v : eff[i] * v < 0 ? 0 : eff[i]]); }
  // 其他新聞（佔有率、合約、進軍新行業）都用全季升跌，方向相反就唔標，免得同升跌榜打架
  for (const h of it) if (h.k !== 'real' && h.k !== 'gen' && h.k !== 'buy' && h.k !== 'sell' && Array.isArray(h.m)) h.m = h.m.map(([i, v]) => { const z = S.stk[i], l = z && z.h, q = l && l[l.length - 1], tot = q ? capN(S, i) / q - 1 : 0; return [i, tot * v > 0 ? +tot.toFixed(3) : 0]; });
  // 每間公司記住最近三單推動股價嘅新聞，股票頁用嚟解釋升跌
  for (const h of it) if ((h.k === 'real' || h.k === 'gen') && h.m) for (const [i, v] of h.m) if (Math.abs(v) >= .005) { const z = S.stk[i], w = { q: S.q, v, k: h.k }; for (const c of ['n', 'g', 'a', 'b', 'c']) if (h[c] !== undefined) w[c] = h[c]; z.n = [w].concat(z.n || []).slice(0, 3); }
  const mv = alive.map(i => { const h = S.stk[i].h, p = capN(S, i), q = h[h.length - 1]; return [i, q ? +(p / q - 1).toFixed(3) : 0]; }).sort((a, b) => b[1] - a[1]);
  const tip = pro(S, 'gov') ? soon(S).filter(N => N[3].g || N[3].k).map(N => D.NEWS.indexOf(N))[0] : undefined;
  S.paper = { q: S.q, wk: S.wk || 0, it: order(S, it), up: mv.slice(0, 3), dn: mv.slice(-3).reverse(), me: S.list && S.oh.length ? +(myCap(S) / S.oh[S.oh.length - 1] - 1).toFixed(3) : null, geo: Math.round(S.geo), tip }; keepPaper(S); return S.paper;
}
// 舊報紙：留最近 40 期，畀玩家揭返睇
function keepPaper(S) { const P = S.paper; S.arc = S.arc || []; const o = { q: P.q, wk: P.wk, it: P.it.slice(0, 14), up: P.up, dn: P.dn, me: P.me, geo: P.geo }; const l = S.arc[S.arc.length - 1]; if (l && l.q === o.q && l.wk === o.wk) S.arc.pop(); if (o.it.length || !o.wk) S.arc.push(o); if (S.arc.length > 40) S.arc.shift(); }
// 頭條：你自己嘅大事先行，之後按影響排
const heft = h => (h.m || []).reduce((a, x) => a + Math.abs(x[1]), 0) + ((h.k === 'real') ? .1 : 0);
// 同玩家有關嘅新聞排前：持股、盟友、自己行業、自己國家
const near = (S, h) => { let v = 0; for (const [i] of h.m || []) { const z = S.stk[i]; if (z && z.me > 0) v += .12; if (friend(S, i)) v += .06; if (secLn(D.STK[i].sec) === S.core) v += .04; } const N = h.k === 'real' && D.NEWS[h.n]; if (N && N[3].k && N[3].k[co(S)]) v += .08; return Math.min(v, .3); };
const order = (S, it) => { const mine = it.filter(h => h.k !== 'real' && h.k !== 'gen'), rest = it.filter(h => h.k === 'real' || h.k === 'gen').map(h => [heft(h) + near(S, h), h]).sort((a, b) => b[0] - a[0]).map(x => x[1]); return mine.slice(0, 7).concat(rest); };
const fill = (s, m) => s.replace(/\{(\w+|\$)\}/g, (_, k) => m[k] !== undefined ? m[k] : '').replace(/([一-鿿]) (?=[一-鿿])/g, '$1');
const names = L => { const o = {}; for (const i of IDS.concat(Object.keys(D.RIV))) o[i] = (D.STK[i] || D.RIV[i]).n[L]; return o; };
// 將新聞碼變成文字；L 0 中文 1 英文；f 係畫面提供嘅格式函數（錢、百分比、公司名）
function story(S, h, L, f) {
  const o = tell(S, h, L, f), W = h.w && D.WAY[h.k] && D.WAY[h.k][h.w - 1]; if (!W) return o;
  const low = s => L && s ? s.toLowerCase().replace(/\bai\b/, 'AI') : s; return { t: fill(W[L], { me: f.me, n: h.id && nm(h.id) ? nm(h.id)[L] : '', $: h.amt === undefined ? '' : f.$(h.amt), ln: h.ln ? low(D.LINE[h.ln].n[L]) : '', p: h.p && D.PRO[h.p] ? low(D.PRO[h.p].n[L]) : '' }), b: o.b };
}
function tell(S, h, L, f) {
  const T = (a, b) => L ? b : a, N = h.id && nm(h.id) ? nm(h.id)[L] : '', me = f.me, $ = f.$, P = h.p && D.PRO[h.p] ? D.PRO[h.p].n[L] : '', W = h.nm !== undefined ? D.PN[h.nm][L ? 0 : 1] : '', ln = h.ln && D.LINE[h.ln].n[L], low = s => L ? s.split(' ').map(w => /^[A-Z]{2}/.test(w) ? w : w.toLowerCase()).join(' ') : s;
  if (h.k === 'real') { const x = D.NEWS[h.n], m = names(L); return { t: fill(x[1][L], m), b: fill(x[2][L], m) }; }
  if (h.k === 'gen') { const G = D.GEN[h.g], m = Object.assign(names(L), { a: h.a && nm(h.a)[L], b: h.b && nm(h.b)[L], c: h.c && D.CITY[h.c].n[L], me, home: D.CITY[S.fd.home].n[L], l: L ? D.LINE[S.core].n[1].toLowerCase().replace('ai', 'AI') : D.LINE[S.core].n[0] }); return { t: fill(G.t[L], m), b: fill(G.b[L], m) }; }
  const pc = x => (x * 100).toFixed(x < .01 ? 2 : 1) + '%';
  switch (h.k) {
    case 'sg': return { t: h.T[L], b: h.B[L] };
    case 'hist': { const P = Sg().PIV.find(p => p.id === h.p); return { t: h.L ? T(`歷史改寫：${P.n[0]}早咗 ${h.L} 年`, `History rewritten: ${P.n[1]}, ${h.L} ${h.L > 1 ? 'years' : 'year'} early`) : T(`歷史改寫：${P.n[0]}`, `History rewritten: ${P.n[1]}`), b: T(P.so[0] + '。', P.so[1] + '.') }; }
    case 'alt': { const P = Sg().PIV.find(p => p.id === h.p), x = D.NEWS[h.n], m = names(L), z = Math.max(1, Math.round((S.q - h.q0) / 4)); return { t: T(`真實世界今日先發生：${fill(x[1][0], m)}`, `In the real world, only now: ${fill(x[1][1], m)}`), b: T(`喺你嘅世界，${me} ${z} 年前已經做到，所以市場冇乜反應。`, `In your world, ${me} did it ${z} ${z > 1 ? 'years' : 'year'} ago, so markets barely move.`) }; }
    case 'buy': return { t: T(`${me}掃入${N}股份`, `${me} buys into ${N}`), b: T(`交易涉及 ${$(h.amt)}，而家持有 ${pc(h.me)}。`, `The purchase cost ${$(h.amt)} and takes its stake to ${pc(h.me)}.`) };
    case 'sell': return { t: T(`${me}減持${N}`, `${me} trims its ${N} stake`), b: T(`套現 ${$(h.amt)}，${h.gain > 0 ? '賺咗 ' : '蝕咗 '}${$(Math.abs(h.gain || 0))}。`, `It raised ${$(h.amt)}, a ${h.gain > 0 ? 'gain' : 'loss'} of ${$(Math.abs(h.gain || 0))}.`) };
    case 'five': return { t: T(`${me}持股升穿 5%，${N}急升`, `${N} jumps as ${me} passes 5%`), b: T('過咗 5% 就要公開申報，市場估佢想入董事會。', 'Passing 5% means a public filing. Traders guess it wants a board seat.') };
    case 'case': return { t: T(`反壟斷機構入稟，要${me}放棄${N}`, `Regulators sue ${me} over ${N}`), b: T(`法庭要求減持到一成以下，另罰 ${$(h.amt)}。`, `The court orders the stake below 10% and a ${$(h.amt)} penalty.`) };
    case 'clear': return { t: T(`監管機構放行${me}入股${N}`, `Regulators clear ${me}'s stake in ${N}`), b: T('調查認為市場仍有足夠競爭。', 'The review found enough competition remains.') };
    case 'bid': return { t: T(`${me}出價 ${$(h.amt)} 全面收購${N}`, `${me} bids ${$(h.amt)} for all of ${N}`), b: T(`${h.x === 'sp' ? '用自己股份支付，現有股東會被攤薄。' : ''}溢價三成，要過監管機構審批，大約半年有結果。`, `${h.x === 'sp' ? 'It is paying in its own shares, diluting holders. ' : ''}The offer is 30% above market. Regulators need about six months.`) };
    case 'won': return { t: T(`${N}正式歸${me}旗下`, `${N} now belongs to ${me}`), b: T('收購完成，盈利會每季入帳，同埋享有聯盟好處。', 'The deal has closed. Its profit now flows in each quarter with alliance benefits.') };
    case 'stop': return { t: T(`收購${N}被監管機構否決`, `Regulators block ${N} takeover`), b: T(`錢退回，但要賠 ${$(h.amt)} 分手費。`, `The money comes back minus a ${$(h.amt)} break fee.`) };
    case 'ally': if (h.ty) { const P = (root.Pact || require('./pact.js').Pact), Z = P.TY[h.ty], a = S.ally.find(a => a.id === h.id), g = a ? P.gives(a).slice(0, 2).map(x => x[L]).join(L ? '; ' : '，') : ''; return { t: T(`${me}同${N}簽${Z.n[0]}`, `${me} and ${N} sign ${/^[AEIOU]/.test(Z.n[1]) ? 'an' : 'a'} ${Z.n[1][0].toLowerCase() + Z.n[1].slice(1)}`), b: T(`${g ? `${me}得到：${g}。` : ''}${Z.re[0]}。`, `${g ? `${me} gets: ${g}. ` : ''}${Z.re[1]}.`) }; } return { t: T(`${me}同${N}結盟`, `${me} and ${N} form an alliance`), b: T('合作為期四年，雙方股價上揚。', 'The pact runs four years and both shares rise.') };
    case 'split': return { t: T(`${me}同${N}結束合作`, `${me} and ${N} end their alliance`), b: T(h.geo ? '兩國關係惡化，合作被迫腰斬。' : '合作到此為止，雙方各行各路。', h.geo ? 'Worsening relations between the two countries forced the break.' : 'The two go their separate ways.') };
    case 'order': return { t: T(`${N}向${me}落${ln}大單`, `${N} places a big ${low(ln)} order with ${me}`), b: T(`每季 ${$(h.amt)}，為期兩年。`, `Worth ${$(h.amt)} a quarter for two years.`) };
    case 'olost': return { t: T(`${N}取消${me}嘅訂單`, `${N} cancels its ${me} order`), b: T('產品落後，客戶轉投對手。', 'The product fell behind and the customer moved on.') };
    case 'oend': return { t: T(`${N}同${me}合約期滿`, `${N}'s contract with ${me} ends`), b: T('兩年供應順利完成。', 'Two years of supply finished smoothly.') };
    case 'poach': return { t: T(`${me}挖走${N}嘅${P}`, `${me} lures ${low(P)} from ${N}`), b: T(`${W} 跳槽，舊東家話會檢討薪酬。`, `${W} is switching sides. The old employer says it will review pay.`) };
    case 'left': return { t: T(`${me}嘅${P}過檔${N}`, `${me} loses its ${low(P)} to ${N}`), b: T(`${W} 話對方嘅條件「好難拒絕」。`, `${W} called the offer hard to refuse.`) };
    case 'file': return { t: T(`${me}遞交上市申請`, `${me} files to go public`), b: T(`打算喺${D.EXCH[h.ex].n[0]}賣 ${h.pct}% 股份，半年內定價。`, `It plans to sell ${h.pct}% on the ${D.EXCH[h.ex].n[1]}, pricing within six months.`) };
    case 'ipo': return h.res === 'ok' ? { t: T(`${me}上市，集資 ${$(h.amt)}`, `${me} goes public, raising ${$(h.amt)}`), b: T('認購踴躍，首日向上。', 'Demand was strong and shares rose on day one.') } : h.res === 'low' ? { t: T(`${me}縮細規模上市`, `${me} lists after cutting its offer`), b: T(`投資者唔受落原價，最後只集到 ${$(h.amt)}。`, `Investors balked at the price. It raised only ${$(h.amt)}.`) } : { t: T(`${me}撤回上市申請`, `${me} pulls its listing`), b: T('認購不足，律師費同審計費付諸流水，要等一年先可以再試。', 'Too few buyers. The fees are gone and it must wait a year to try again.') };
    case 'boom': return { t: T(`${me}火箭${h.x ? '：' + h.x[0] : '失事'}`, `${me} rocket lost${h.x ? ': ' + h.x[1].toLowerCase() : ''}`), b: T('公司話數據好寶貴，投資者就冇咁樂觀。', 'The company calls the data valuable. Investors are less cheerful.') };
    case 'fly': return { t: T(`${me}火箭成功入軌`, `${me} rocket reaches orbit`), b: T('對手開始重新計自己嘅發射報價。', 'Rivals are recalculating their launch prices.') };
    case 'goal': { const g = D.GOAL.find(z => z.id === h.g); return { t: T(`${me}創里程碑：${g.n[0]}`, `${me} milestone: ${g.n[1]}`), b: T(h.ok ? '比預期時間表仲快。' : '雖然遲過預期，始終做到。', h.ok ? 'It came ahead of schedule.' : 'It was late, but it was done.') }; }
    case 'mile': { const M = D.MILE.find(z => z.id === h.m); return { t: T(`${me}：${M.n[0]}`, `${me}: ${M.n[1].charAt(0).toLowerCase() + M.n[1].slice(1)}`), b: T(`${h.ok ? '早過行業時間表。' : '比同行遲，但始終做到。'}${M.r[0]}。`, `${h.ok ? 'Ahead of the industry. ' : 'Later than its peers. '}${M.r[1]}.`) }; }
    case 'rich': { const R = h.who && D.WHO[h.who].n[L]; return h.x === 'top' ? { t: T(`${R}成為全球首富`, `${R} becomes the world's richest person`), b: T(`身家約 ${$(h.amt)}，主要嚟自公司股份。`, `The fortune is about ${$(h.amt)}, mostly in company shares.`) } : { t: h.r === 1 ? T(`${me}創辦人成為全球首富`, `${me} founder is now the world's richest person`) : T(`${me}創辦人登上全球富豪榜第 ${h.r} 位`, `${me} founder reaches number ${h.r} on the world rich list`), b: T(`按持股計，身家約 ${$(h.amt)}。`, `The stake is worth about ${$(h.amt)}.`) }; }
    case 'inv': return { t: T(`${N}注資${me}`, `${N} invests in ${me}`), b: T(`以 ${$(h.amt)} 換取 ${h.f}% 股份，睇好最近嘅突破。`, `It pays ${$(h.amt)} for ${h.f}%, drawn by the recent breakthrough.`) };
    case 'back': return { t: T(`${me}回購股份`, `${me} buys back shares`), b: T(`公司動用 ${$(h.amt)} 買回再註銷，每股應佔盈利上升，創辦人持股變成 ${h.f.toFixed(1)}%。`, `The company spent ${$(h.amt)} and cancelled the shares, so the founder's stake becomes ${h.f.toFixed(1)}%.`) };
    case 'open': return { t: T(`${me}開設${ln}部門`, `${me} opens ${h.ln === 'ai' ? 'an' : 'a'} ${low(ln)} division`), b: T(`投入 ${$(h.amt)}，${h.c ? '以' + D.CITY[h.c].n[0] + '做基地，' : ''}正式進軍新行業。${h.vow ? '創辦人當眾承諾兩年內推出首件產品。' : ''}${h.run ? '分析師擔心佢現金唔夠燒。' : h.inv > .04 ? '投資者反應正面。' : ''}`, `It is spending ${$(h.amt)} to enter a new industry${h.c ? ' from ' + D.CITY[h.c].n[1] : ''}. ${h.vow ? 'The founder promised a first product within two years. ' : ''}${h.run ? 'Analysts worry about its cash.' : h.inv > .04 ? 'Investors liked it.' : ''}`) };
    case 'shr': { const I = D.IND[h.ind].n[L], i2 = low(I), s = h.sh.toFixed(1) + '%', w = h.d > 0 ? T('升', 'up') : T('跌', 'down'); return h.x === 'over' ? { t: T(`${me}喺${I}超越${N}`, `${me} passes ${N} in ${i2}`), b: T(`最新佔有率 ${s}，一季${w}咗 ${Math.abs(h.d)} 個百分點，投資者重新估值。`, `Its share is now ${s}, ${w} ${Math.abs(h.d)} points in a quarter. Investors are repricing both.`) } : h.x === 'gate' ? { t: T(`${me}攻佔${I}市場 ${h.g}%`, `${me} takes ${h.g}% of ${i2}`), b: T(`佔有率升到 ${s}，現有公司生意被搶走。`, `Its share reached ${s} at the expense of the incumbents.`) } : h.x === 'lost' ? { t: T(`${N}喺${I}反超前${me}`, `${N} overtakes ${me} in ${i2}`), b: T(`${me}佔有率跌到 ${s}。`, `${me} slips to ${s}.`) } : { t: T(`${me}${I}佔有率急跌`, `${me} loses ground in ${i2}`), b: T(`一季跌 ${Math.abs(h.d)} 個百分點，剩返 ${s}，對手食咗呢批客。`, `It fell ${Math.abs(h.d)} points to ${s} as rivals took the customers.`) }; }
    case 'step': { const I = D.IND[h.ind].n[L], i2 = low(I), s = h.n !== undefined && D.STEP[h.n]; return h.x > 0 ? { t: T(`${N}進軍${I}`, `${N} moves into ${i2}`), b: s ? s[4][L] + T('。', '.') : h.why ? T(`見到${me}喺呢行賺錢，決定跟住入場。`, `It saw what ${me} earns there and wants a part.`) : T('公司話要搵本業以外嘅增長，原有對手股價受壓。', 'It wants growth beyond its main business. Incumbents slipped.') } : { t: T(`${N}退出${I}`, `${N} pulls out of ${i2}`), b: s ? s[4][L] + T('。', '.') : T('做唔出規模，決定止蝕，留返嘅客人歸對手。', 'It never reached scale and is cutting its losses. Rivals pick up its customers.') }; }
    case 'vow': return h.ok ? { t: T(`${me}兌現承諾，${ln}首件產品面世`, `${me} keeps its word with a first ${low(ln)} product`), b: T('開業典禮上講過兩年內交貨，今日做到。', 'It promised one within two years at the opening ceremony, and delivered.') } : { t: T(`${me}${ln}承諾落空`, `${me} breaks its ${low(ln)} promise`), b: T('開業兩年仲未有產品，股東開始質疑管理層。', 'Two years after the ceremony there is no product, and shareholders are asking why.') };
    case 'lic': return { t: T(`${me}買入「${D.TECH[h.tk].n[0]}」專利使用權`, `${me} licenses ${low(D.TECH[h.tk].n[1])}`), b: T(`作價 ${$(h.amt)}，用嚟配合自家研發。`, `The ${$(h.amt)} deal supports its own research.`) };
    case 'place': return { t: T(`${me}配售股份套現`, `${me} sells new shares`), b: T(`集資 ${$(h.amt)}，創辦人持股跌到 ${h.f.toFixed(1)}%，股價受壓。`, `It raised ${$(h.amt)}. The founder now holds ${h.f.toFixed(1)}% and the price slipped.`) };
    case 'raider': return { t: T(`${N}持有${me} ${h.f.toFixed(1)}%`, `${N} now owns ${h.f.toFixed(1)}% of ${me}`), b: T('市場估佢想奪控制權。創辦人可以回購，或者同佢結盟。', 'Traders suspect a bid for control. The founder can buy back shares or make it an ally.') };
    case 'def': return { t: T(`${me}創辦人買走${N}手上股份`, `${me} founder buys out ${N}`), b: T(`溢價兩成半，${h.x === 'me' ? '私人' : '公司'}花咗 ${$(h.amt)}，創辦人持股升到 ${h.f.toFixed(1)}%。`, `The ${h.x === 'me' ? 'founder' : 'company'} paid ${$(h.amt)}, a 25% premium. The founder now holds ${h.f.toFixed(1)}%.`) };
    case 'coup': return { t: h.r === 'big' ? T(`${N}成為${me}最大股東`, `${N} is now ${me}'s largest shareholder`) : T(`連番失誤，股東想換走${me}創辦人`, `After repeated mistakes, shareholders want ${me} founder out`), b: T(`再過 ${h.n * 3} 個月冇改善，創辦人就會被趕走。`, `The founder will be removed in ${h.n * 3} months unless this changes.`) };
    case 'mbuy': return { t: T(`${me}創辦人自掏腰包增持`, `${me} founder buys more shares with own money`), b: T(`私人動用 ${$(h.amt)}，持股升到 ${h.f.toFixed(1)}%。投資者視為有信心。`, `The founder spent ${$(h.amt)} personally and now holds ${h.f.toFixed(1)}%. Investors read it as confidence.`) };
    case 'msell': return { t: T(`${me}創辦人減持套現 ${$(h.amt)}`, `${me} founder sells ${$(h.amt)} of shares`), b: T(`錢入私人戶口，公司冇份。創辦人剩返 ${h.f.toFixed(1)}%，市場開始估佢係咪唔睇好。`, `The money goes to the founder, not the company. The founder keeps ${h.f.toFixed(1)}%, and traders wonder why.`) };
    case 'plan': return { t: T(`${me}創辦人預告賣股計劃`, `${me} founder announces a selling plan`), b: T(`未來一年每季賣 ${h.f}%。事先講明，股價反應會細啲。`, `It sells ${h.f}% a quarter for a year. Telling the market first softens the blow.`) };
    case 'auto': { const A = root.Aut.AU[h.f].n, w = { car: ['車廠', 'car plants'], chp: ['晶圓廠', 'chip fabs'], spa: ['火箭廠', 'rocket plants'] }[h.x]; return { t: T(`${me}引入${A[0]}`, `${me} brings ${low(A[1])} into its ${w[1]}`), b: h.r ? T(`分析師擔心${w[0]}改造得太急，未來一年產量會跌。`, `Analysts worry the overhaul is too early and expect output to drop for a year.`) : h.tr ? T(`${w[0]}投資 ${$(h.amt)}，受影響工人會獲安排轉職培訓。`, `The ${$(h.amt)} upgrade includes retraining for affected workers.`) : T(`${w[0]}投資 ${$(h.amt)}。工會要求交代裁減嘅職位。`, `The upgrade costs ${$(h.amt)}. Unions want answers about the jobs it removes.`) }; }
    case 'inj': return { t: h.r ? T(`創辦人掏私人錢救${me}`, `Founder rescues ${me} with own money`) : T(`創辦人向${me}注資 ${$(h.amt)}`, `Founder puts ${$(h.amt)} into ${me}`), b: h.x === 'ln' ? T(`私人借出 ${$(h.amt)}，唔收利息，公司有錢先還。`, `It is an interest-free loan of ${$(h.amt)}, to be repaid when the company can.`) : T(`私人出 ${$(h.amt)} 換新股，員工士氣上升。`, `The founder paid ${$(h.amt)} for new shares, and staff morale rose.`) };
    case 'mgn': return { t: T(`股價急跌，${me}創辦人被銀行強制賣股`, `Banks force ${me} founder to sell shares`), b: T(`抵押貸款唔夠擔保，銀行賣走 ${$(h.amt)} 股份，創辦人剩返 ${h.f.toFixed(1)}%。`, `The pledged shares no longer covered the loan. Banks sold ${$(h.amt)}, leaving the founder with ${h.f.toFixed(1)}%.`) };
    case 'gift': return { t: T(`${me}創辦人捐出 ${$(h.amt)}`, `${me} founder gives away ${$(h.amt)}`), b: T('善款會用嚟資助理科教育。', 'The gift will fund science education.') };
    case 'conf': return { t: T(`${me}買入創辦人私人持有嘅${N}`, `${me} buys ${N}, which its founder also owns`), b: T('股東質疑利益衝突，要求交代。', 'Shareholders see a conflict of interest and want answers.') };
    case 'loan': return { t: h.x === 'cb' ? T(`${me}發行 ${$(h.amt)} 可換股債`, `${me} sells ${$(h.amt)} of convertible notes`) : T(`${me}發債集資 ${$(h.amt)}`, `${me} borrows ${$(h.amt)} in bonds`), b: T(`年利率 ${(h.f * 100).toFixed(1)}%，五年後到期。${h.x === 'cb' ? '股價升三成就可以換成股份。' : ''}`, `The rate is ${(h.f * 100).toFixed(1)}% a year, due in five years.${h.x === 'cb' ? ' Holders can swap into shares if the price rises 30%.' : ''}`) };
    case 'cbc': return { t: T(`${me}可換股債全數轉為股份`, `${me} notes convert into shares`), b: T(`${$(h.amt)} 債務消失，但股東被攤薄 ${h.f.toFixed(1)}%。`, `${$(h.amt)} of debt disappears, but holders are diluted by ${h.f.toFixed(1)}%.`) };
    case 'rate': return { t: h.x ? T(`${me}信貸評級升到 ${h.f}`, `${me} credit rating raised to ${h.f}`) : T(`${me}信貸評級降到 ${h.f}`, `${me} credit rating cut to ${h.f}`), b: h.x ? T('以後借錢會平啲，額度亦大啲。', 'Borrowing gets cheaper and limits rise.') : T('新債利息會貴啲，銀行亦會收緊額度。', 'New debt costs more and banks tighten limits.') };
    case 'call': return { t: T(`銀行收緊${me}貸款額度`, `Banks cut ${me} credit line`), b: T(`公司市值縮水，要即時還 ${$(h.amt)}。`, `With the company worth less, ${$(h.amt)} had to be repaid at once.`) };
    case 'dflt': return { t: T(`${me}債券違約`, `${me} defaults on its debt`), b: T(`${$(h.amt)} 到期還唔到，債權人只肯寬限半年。`, `It could not repay ${$(h.amt)}. Creditors give it six months.`) };
    case 'dvp': return { t: h.x ? T(`${me}提高派息`, `${me} raises its dividend`) : T(`${me}削減派息`, `${me} cuts its dividend`), b: h.f ? T(`以後派出盈利嘅 ${Math.round(h.f * 100)}%。`, `It will pay out ${Math.round(h.f * 100)}% of profit.`) : T('盈利全部留返公司用。', 'All profit now stays in the business.') };
    case 'hack': return { t: T(`${me}遭黑客入侵`, `${me} hacked`), b: T(`損失 ${$(h.amt)}，專家話公司一直冇請資訊安全分析師。`, `It lost ${$(h.amt)}. Experts note it never hired a security analyst.`) };
  }
  return { t: '', b: '' };
}
const SAY = { fit: ['同本業配合得好，長遠可以慳供應鏈成本。', 'It fits the core business and should save on supply.'], odd: ['睇唔出同本業有咩關係，似炒股多過做生意。', 'We see no link to the core business. It looks like a punt.'], anti: ['持股咁多，監管機構一定會問問題。', 'A stake this large will draw regulators.'], lev: ['注碼太大，一季差績就會周轉唔靈。', 'The bet is too large. One bad quarter could hurt.'], dear: ['呢個價追入，貴咗。', 'It is buying near the top.'], cheap: ['趁低吸納，時機幾好。', 'It bought the dip, and the timing looks good.'], seat: ['下一步可能係要求董事會席位。', 'A board seat may be next.'], took: ['見好就收，管理層夠紀律。', 'Taking profit shows discipline.'], cut: ['止蝕好過死守。', 'Cutting the loss beats hoping.'], need: ['似係等錢用，要留意現金流。', 'It looks short of cash. Watch the balance.'], early: ['賣早咗，我哋仲睇好呢隻股。', 'Too early. We still like the shares.'] };

// ── 每季結算（喺 sim.endTurn 尾段叫）──
// 每星期：股價郁一次，有新聞先出報紙
function week(S, E) {
  for (const i of IDS) if (listed(S, i)) S.stk[i].s = cl(S.stk[i].s + gauss(S) * D.STK[i].v * .11, -1.2, 1.2); bump(S, cl(S.os + gauss(S) * .012, -.7, .6) - S.os, 'rand');
  return news(S, E, 1) ? S.paper.it.length : 0;
}
function quarter(S, E) {
  const y = X.year(S); S.flow = {};
  for (const i of IDS) { const z = S.stk[i]; if (!listed(S, i)) continue; const v = D.STK[i].v; z.s = z.s * .84 + gauss(S) * v * .75; z.a += gauss(S) * v * .22; }
  bump(S, -S.os * .15, 'fade'); bump(S, cl(S.os + gauss(S) * .07, -.7, .6) - S.os, 'rand');
  // 反壟斷個案同收購審批
  for (const k of S.case.slice()) if (S.q >= k.q) { S.case = S.case.filter(c => c !== k); const z = S.stk[k.id]; if (z.me < .1) continue; if (X.rnd(S) < antiR(S, k.id, z.me)) { const v = z.me - .095, got = v * capN(S, k.id) * .85, fine = Math.round(got * .08 + 2); { const bs = z.paid * (1 - .095 / z.me); pay(S, bs, 'sec'); pay(S, got - bs, 'inv'); pay(S, -fine, 'oth'); } z.paid *= .095 / z.me; z.me = .095; S.rep = cl(S.rep - 8, 0, 100); bump(S, -.08, 'anti'); S.hl.push({ k: 'case', id: k.id, amt: fine }); E.push({ t: 'anti', id: k.id, x: fine }); } else S.hl.push({ k: 'clear', id: k.id }); }
  for (const b of S.bid.slice()) if (S.q >= b.q) { S.bid = S.bid.filter(z => z !== b); if (X.rnd(S) < b.r) { const fee = Math.round(b.c * .04); if (b.sp) Wal().unswap(S, b); else pay(S, b.c, 'sec'); pay(S, -fee, 'oth'); apply(S, shockTo(S, b.id, -.2)); S.hl.push({ k: 'stop', id: b.id, amt: fee }); E.push({ t: 'bid', id: b.id, ok: 0 }); } else { S.sub.push(b.id); S.stk[b.id].me = 0; S.stk[b.id].paid = 0; S.hl.push({ k: 'won', id: b.id }); E.push({ t: 'bid', id: b.id, ok: 1 }); } }
  for (const a of S.ally.slice()) { const K = D.STK[a.id], cross = isCN(S) !== (K.cy === 'cn'); if (S.q >= a.q || (cross && S.geo > 70 && X.rnd(S) < .07)) { S.ally = S.ally.filter(z => z !== a); S.hl.push({ k: 'split', id: a.id, geo: S.q < a.q ? 1 : 0 }); } }
  ipoEnd(S, E); orders(S); (root.Pact || require('./pact.js').Pact).quarter(S);
  if ((X.gen(S, 'sw') > 1 || X.gen(S, 'ai')) && !pro(S, 'sec') && X.rnd(S) < .05) { const x = Math.round(Math.max(1, Math.min(S.cash * .04, X.value(S) * .01))); pay(S, -x, 'oth'); S.rep = cl(S.rep - 4, 0, 100); S.hl.push({ k: 'hack', amt: x }); }
  // 忠誠度同挖角
  if (S.raid) answerRaid(S, false); for (const p of S.pros) p.loy += (loyMax(S, p) - p.loy) * .22; if (S.pkg.shr) S.own = Math.max(12, S.own - D.WEL.shr.c[S.pkg.shr]);
  if (S.q > 7) for (const p of S.pros) { if (X.rnd(S) < Math.max(0, 62 - p.loy) / 100 * .22 * (p.sk / 3) * (p.k === 'ml' && y > 2022 ? 2 : 1) * (1 + bl(S, 'raid'))) { const l = D.PRO[p.k].ln, L = IDS.filter(i => listed(S, i) && (l === 'corp' || secLn(D.STK[i].sec) === l)); if (L.length) { S.raid = { id: p.id, by: X.pick(S, L) }; E.push({ t: 'raid', id: p.id, by: S.raid.by }); break; } } }
  miles(S, E); S.offer = S.offer.filter(o => o.q > S.q);
  control(S, E); Ppl().quarter(S);
  market(S); news(S, E);
  for (const i of IDS) if (y >= D.STK[i].y0) { const h = S.stk[i].h; h.push(Math.round(capN(S, i))); if (h.length > 48) h.shift(); } if (S.list) { S.oh.push(Math.round(myCap(S))); if (S.oh.length > 48) S.oh.shift(); }
}
const subInc = S => sum(S.sub, i => capN(S, i) * .009), divi = S => sum(IDS, i => S.stk[i].me ? S.stk[i].me * capN(S, i) * .003 : 0);
root.Mkt = { hash, bloc, bl, sanc, techBl, tooOld, polOn, pols, onP, fx, pfx, slow, banned, landSup, siteFx, credits, baseSp, baseNo, setBase, week, lineOpen, techLn, openCost, openLine, linkBy, techLk, licCost, licNo, license, use, init, co, nat, isCN, sup, bldSup, jv, devK, homeSp, law, jobLaw, access, pro, proPay, signOn, tier, need, active, missK, noPro, proK, lineK, loyMax, welfare, hirePro, hunt, huntCost, firePro, raisePro, raidCost, answerRaid, PMAX, cap, capN, px, listed, held, peers, custs, supps, allies, buyNo, buy, sell, antiR, past, duty, exch, tenderCost, tenderNo, tender, advise, allyOn, allyCost, allyOdds, allyNo, askAlly, endAlly, ordNo, takeOrd, ordInc, annual, ipoNo, ipoFee, ipoPlan, ipoGo, myCap, story, SAY, quarter, dilute, top, slips, danger, defCost, defend, friend, push, shockTo, apply, bump, secLn, bid: bidOn, mileOK, invite, takeOffer, subInc, divi, IDS, PROS, myShare };
})(typeof window === 'undefined' ? module.exports : window);
