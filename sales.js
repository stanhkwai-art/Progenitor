// 第十版規則：產品銷售（喺邊度做、賣去邊度）、進軍新行業、市場佔有率。冇畫面。
// 因果：生產地決定成本；市場決定關稅、開業費、售價同需求；銷量決定佔有率；佔有率變化再推股價。
(function (root) {
'use strict';
const D = root.D || (require('./data10.js'), require('./data.js').D), Fin = root.Fin || require('./fin.js').Fin;
let X = null, K = null; const use = (x, k) => { X = x; K = k; };
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sum = (a, f) => a.reduce((x, y) => x + f(y), 0), FS = ['car', 'bot', 'sw', 'chp', 'ai', 'net'];
const lerp = (T, y) => { if (!T || y < T[0][0]) return 0; for (let i = 1; i < T.length; i++) if (y < T[i][0]) { const a = T[i - 1], b = T[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); } return T[T.length - 1][1]; };
const lnOf = f => f === 'bot' ? 'car' : f === 'net' ? 'spa' : f;
const mkt = r => r === 'and' ? 'cl' : D.REG[r].cy, homeMk = S => mkt(D.CITY[S.fd.home].r), regs = m => Object.keys(D.REG).filter(r => mkt(r) === m), wOf = m => sum(regs(m), r => D.REG[r].w);

// ── 市場 ──
// S.mk[產品][市場] = 開始有得賣嘅季度
function init(S) {
  if (!S.mk) { S.mk = {}; for (const f of FS) { S.mk[f] = {}; if (S.q > 1) for (const r in S.inf) if (S.inf[r].me >= 1) S.mk[f][mkt(r)] = 0; } }
  for (const f of FS) S.mk[f][homeMk(S)] = 0;
  if (S.thru === undefined) S.thru = .5; S.sg = S.sg || {}; S.ent = S.ent || []; S.ms = S.ms || []; S.dv = S.dv || {}; S.nb = S.nb || {}; S.lq = S.lq || []; if (S.lok === undefined) S.lok = S.st.ok;
  if (!S.ms.length && !S.msi) { S.msi = 1; const A = all(S); delete S.msi; S.ms.push(A); for (const i of K.IDS) S.dv[i] = devOf(S, i, S.ms[0]); }
}
const open = (S, f, m) => S.mk[f][m] !== undefined && S.mk[f][m] <= S.q;
const infl = S => 1 + Math.max(0, X.year(S) - 2008) * .05;
const setup = (S, f, m) => +(D.SETUP[f][0] * (.35 + wOf(m) * 11) * infl(S) * (1 - .04 * K.pro(S, 'mkt')) * (Object.keys(S.mk[f]).some(k => D.EU.includes(k) && k !== m) && D.EU.includes(m) ? .5 : 1)).toFixed(1);
function openNo(S, f, m) { if (S.mk[f][m] !== undefined) return S.mk[f][m] > S.q ? 'wait:' + (S.mk[f][m] - S.q) : 'done'; if (!K.lineOpen(S, lnOf(f))) return 'line:' + lnOf(f); if (K.access(S, f, regs(m)[0]) <= 0) return 'mlaw'; return setup(S, f, m) > S.cash ? 'cash' : null; }
function openMk(S, f, m) { const no = openNo(S, f, m); if (no) return no; const c = setup(S, f, m); Fin.pay(S, -c, 'sga', f === 'net' ? 'net' : lnOf(f), f === 'net' ? 'svc:home' : Fin.cur(S, f)); S.mk[f][m] = S.q + 1; for (const r of regs(m)) if (S.inf[r].me < 5) S.inf[r].me = 5; return null; }
function closeMk(S, f, m) { if (S.mk[f][m] === undefined) return 'none'; if (m === homeMk(S)) return 'home'; delete S.mk[f][m]; return null; }

// 開咗呢個市場、有一成半名氣嘅話，每季大約多賺幾多（開業前估算）
function forecast(S, f, m) {
  const R = regs(m), was = S.mk[f][m], inf = R.map(r => S.inf[r].me), run = () => f === 'net' ? { i: sum(R, r => X.netInc(S, r)), w: 0 } : f === 'car' ? (o => ({ i: o.inc, w: o.want, rows: o.rows.filter(z => z.m === m) }))(X.carSales(S)) : (o => ({ i: o.inc || 0, w: o.want || 0, rows: (o.rows || []).filter(z => z.m === m) }))(X.lineSales(S, f));
  delete S.mk[f][m]; const a = run(); S.mk[f][m] = S.q; R.forEach(r => { S.inf[r].me = Math.max(15, S.inf[r].me); }); const b = run(); R.forEach((r, i) => { S.inf[r].me = inf[i]; }); if (was === undefined) delete S.mk[f][m]; else S.mk[f][m] = was; return { d: b.i - a.i, rows: b.rows || [] };
}

// ── 關稅同服務規例 ──
const same = (from, m, src) => from === m || (src && mkt(D.CITY[src].r) === m) || (D.EU.includes(from) && D.EU.includes(m));
function duty(f, from, m, y, src) {
  if (same(from, m, src)) return { r: 0, x: null };
  if (f === 'car') { let o = { r: 0, x: null }; for (const [t, r, L, x] of D.CARTAR[m] || []) if (y >= t && (!L || L.includes(from))) o = { r, x: x || null }; return o; }
  if (f === 'bot') return { r: (m === 'us' && y >= 2025.25 ? .12 : m === 'br' ? .14 : m === 'in' ? .08 : D.EU.includes(m) ? .017 : .03), x: null };
  if (f === 'chp') return m === 'br' ? { r: .08, x: null } : m === 'us' && y >= 2026 ? { r: .05, x: ['先進晶片 25%，數據中心等用途豁免，取平均', '25% on advanced chips, mostly exempt; averaged'] } : { r: 0, x: ['世貿資訊科技協定免稅', 'Duty-free under the WTO technology pact'] };
  return { r: 0, x: null };
}
const big = S => S.yr && S.yr.length > 3 && sum(S.yr, r => r[1] + r[3]) >= 750;
// 服務：佔收入幾多
function rules(S, f, m) {
  const R = D.SVCR[m], y = X.year(S), o = { r: 0, L: [] }; if (!R) return f === 'net' && m !== homeMk(S) ? { r: .02, L: [[.02, ['牌照年費', 'Licence fees']]] } : o; const add = (r, x) => { o.r += r; o.L.push([r, x]); };
  if (f === 'net') { if (m !== homeMk(S) || R.lic) add(R.lic || .02, ['牌照同頻譜分成', 'Licence and spectrum share']); return o; }
  if (R.dst && y >= R.dst[0] && !(y >= R.dst[2]) && big(S) && m !== homeMk(S)) add(R.dst[1], ['數碼服務稅', 'Digital services tax']);
  if (R.loc && y >= R.loc[0]) { const has = X.live(S, 'dc').concat(X.live(S, 'off')).some(x => same(X.ctry(x.c), m, x.c)); if (!has) add(R.loc[1], R.loc[2]); } return o;
}
// 運費：每架車幾多千美元，按距離，2021 至 2023 年船位緊張
const km = (c, r) => { const C = D.CITY[c], a = C.lat * Math.PI / 180, b = D.REG[r].lat * Math.PI / 180, d = (C.lon - D.REG[r].at[0]) * Math.PI / 180; return 6371 * Math.acos(cl(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(d), -1, 1)); };
const ship = (S, c, r) => (.12 + km(c, r) * .0001) * (D.CITY[c].r === r ? .4 : 1) * (X.year(S) >= 2021 && X.year(S) < 2023.5 ? 2.2 : 1) * (S.evs.some(e => e.k === 'port') ? 1.6 : 1);
const wage = (cy, y) => { const c = D.WAGE[cy] ? cy : 'us'; return D.WAGE[c] * (D.WAGEUP[c] ? lerp(D.WAGEUP[c], y) : 1); }; // 冇工資資料嘅地方（瓜加林係美軍基地）跟美國
const priceIx = (m, y) => D.PRI[m] ? lerp(D.PRI[m], y) : 1;

// ── 汽車：逐個市場由最平嘅廠供貨 ──
function carPlan(S, x, F, capOf, wantOf) {
  const y = X.year(S), src = F.map(f => ({ c: f.c, cy: X.ctry(f.c), cap: capOf(f), left: 0 })), by = {}; for (const s of src) { const b = by[s.c] = by[s.c] || { c: s.c, cy: s.cy, cap: 0 }; b.cap += s.cap; } const P = Object.values(by); for (const p of P) { p.left = p.cap; p.cost = carCost(x, p.cy); }
  const rows = []; for (const r in S.inf) { const m = mkt(r); if (!open(S, 'car', m) || !(S.inf[r].me > 0)) continue; const L = P.map(p => { const d = duty('car', p.cy, m, y, p.c), base = x.price * priceIx(m, y), fr = ship(S, p.c, r), tx = d.r * base * .62, up = (tx + fr) * S.thru, pr = base + up; return { r, m, c: p.c, cost: p.cost, fr, tx, d, pr, m1: pr * .86 - p.cost - fr - tx, el: Math.pow(pr / base, -2.2) }; }).sort((a, b) => b.m1 - a.m1); rows.push({ L, r, m, want: wantOf(r) }); }
  rows.sort((a, b) => b.L[0].m1 - a.L[0].m1); const o = { rows: [], n: 0, want: 0, rev: 0, cost: 0, fr: 0, tx: 0 };
  for (const R of rows) { let w = R.want * R.L[0].el; o.want += w; let got = 0; for (const l of R.L) { const p = by[l.c], n = Math.min(w, p.left); if (n < 1e-6) continue; p.left -= n; w -= n; got += n; o.rows.push(Object.assign({}, l, { n, want: R.want * R.L[0].el })); } if (!got) o.rows.push(Object.assign({}, R.L[0], { n: 0, want: R.want * R.L[0].el })); }
  return o;
}
const carLab = cy => D.CARLAB[cy] || 1.2, carCost = (x, cy) => (x.cost - 1.34) * (D.CHAIN[cy] || 1) + carLab(cy);
const tot = (o, k) => { for (const r of o.rows) r.n *= k; o.n = sum(o.rows, r => r.n); o.rev = sum(o.rows, r => r.n * r.pr); o.cost = sum(o.rows, r => r.n * r.cost); o.fr = sum(o.rows, r => r.n * r.fr); o.tx = sum(o.rows, r => r.n * r.tx); return o; };

// ── 軟件、晶片、AI、機械人：市場逐個計利潤 ──
function lineRows(S, f, mult) {
  const y = X.year(S), k = f === 'bot' ? 'car' : f === 'chp' ? 'fab' : null, from = k ? [...new Set(X.live(S, k).concat(f === 'bot' ? X.live(S, 'part') : []).map(x => x.c))] : [], rows = [];
  for (const r in S.inf) { const m = mkt(r); if (!open(S, f, m)) continue; const w = D.REG[r].w * (S.inf[r].me || 0) / 100 * K.access(S, f, r); if (w <= 0) continue; const o = { r, m, want: w * mult, x: 0, L: [] };
    if (f === 'bot' || f === 'chp') { const c0 = from.length ? from : [S.fd.home], ds = c0.map(c => [duty(f, X.ctry(c), m, y, c), c]).sort((a, b) => a[0].r - b[0].r)[0]; o.c = ds[1]; o.d = ds[0]; o.x += ds[0].r * .6; } else { const R = rules(S, f, m); o.x += R.r; o.L = R.L; } rows.push(o); }
  return rows.sort((a, b) => a.x - b.x);
}
// 生產地對成本嘅影響（佔收入比例，正數係貴咗）
function placeCost(S, f) {
  const avg = (L, v) => L.length ? sum(L, v) / L.length : 0;
  if (f === 'chp') return avg(X.live(S, 'fab'), x => D.WAFER[X.ctry(x.c)] || .06); if (f === 'ai') return avg(X.live(S, 'dc'), x => (D.CITY[x.c].E - 1) * .06); if (f === 'sw') return avg(X.live(S, 'off'), x => (D.CITY[x.c].W - 1) * .1); if (f === 'bot') return avg(X.live(S, 'car').concat(X.live(S, 'part')), x => ((D.CHAIN[X.ctry(x.c)] || 1) - 1) * .5); return 0;
}
const netK = (S, r) => open(S, 'net', mkt(r)) ? 1 - rules(S, 'net', mkt(r)).r : 0;

// ── 市場佔有率 ──
const SZ = { sw: 2.6, chp: 2.2, ai: 2 };
const LQ = S => sum(S.lq.slice(-3), v => v) + (S.st.ok - S.lok);
// 你喺每個行業嘅份額（0 至 1）
function mine(S, b) {
  const y = X.year(S); b = b || X.books(S); const rv = (f, l) => { const v = b.L[f].rev + sum(S.ord, o => o.on && o.ln === f ? o.pay : 0), M = lerp(D.MKT[f], y) * SZ[f]; return v > 0 ? v / (M + v * .3) : 0; }, n = b.cars.n, own = X.live(S, 'batt').length ? n : 0, dem = lerp(D.DEM, y), g = lerp([[2008, .1], [2015, .15], [2021, .4], [2026, 1.1], [2034, 2.2]], y), nt = 2900 * Math.max(.06, g), L = LQ(S);
  return { car: n ? n / (dem + n) : 0, bat: own ? own / (dem + own) : 0, chp: rv('chp'), fdy: 0, sw: rv('sw'), ai: rv('ai'), lch: L ? L / (lerp(D.LCH, y) + L) : 0, net: b.net > 0 ? b.net / Math.max(nt, b.net * 1.1) : 0 };
}
// 冇玩家、冇模擬變化時嘅真實份額
const base = (ind, i, y) => D.SH[ind][i] ? lerp(D.SH[ind][i], y) : 0;
function share(S, ind, me) {
  const y = X.year(S), o = {}, b0 = {}; let raw = 0, r0 = 0; for (const i in D.SH[ind]) { const v = base(ind, i, y); if (!v || y < (D.STK[i].op || D.STK[i].y0)) continue; b0[i] = v; r0 += v; o[i] = v * Math.exp((S.sg[ind + i] || 0)); raw += o[i]; }
  for (const e of S.ent) if (e.ind === ind) { const v = e.top * (1 - Math.exp(-(S.q - e.q) / 7)); o[e.i] = (o[e.i] || 0) + v; raw += v; }
  const oth = Math.max(3, 100 - r0), all = raw + oth, sub = {}; let m = me * 100; for (const i in o) { o[i] = o[i] / all * 100 * (1 - me); if (S.sub.includes(i)) { sub[i] = o[i]; m += o[i]; delete o[i]; } } return { me: m, own: me * 100, co: o, oth: oth / all * 100 * (1 - me), b0, sub };
}
function all(S, b) { const M = mine(S, b), o = {}; for (const k in D.IND) { const s = share(S, k, M[k]); o[k] = { me: +s.me.toFixed(2), co: {} }; for (const i in s.co) o[k].co[i] = +s.co[i].toFixed(2); } return o; }
// 業務組合：真實比例加埋模擬進軍
function mix(S, i, y) { y = y || X.year(S); const T = D.MIX[i], o = {}; if (T) { let a = T[0], b = null; for (let k = 0; k < T.length; k++) if (T[k][0] <= y) { a = T[k]; b = T[k + 1] || null; } const f = b ? (y - a[0]) / (b[0] - a[0]) : 0; for (const k of new Set([...Object.keys(a[1]), ...(b ? Object.keys(b[1]) : [])])) { const v = b ? (a[1][k] || 0) + ((b[1][k] || 0) - (a[1][k] || 0)) * f : a[1][k]; if (v > 0) o[k] = v; } } for (const e of S.ent) if (e.i === i) o[e.ind] = (o[e.ind] || 0) + Math.min(25, e.top * 2.5) * (1 - Math.exp(-(S.q - e.q) / 7)); const s = sum(Object.values(o), v => v); if (s > 100) for (const k in o) o[k] *= 100 / s; return o; }
// 份額同真實基準差幾遠，按業務比重加權。只計差距，所以唔會自己滾大
function devOf(S, i, A) { const W = mix(S, i), y = X.year(S); let v = 0; for (const k in W) { const b = base(k, i, y), n = A[k].co[i]; if (b > .05 && n > .01) v += Math.min(1, W[k] / 60) * cl(Math.log(n / b), -1.6, 1.2); else if (n) v += Math.min(.3, n / 100) * W[k] / 100; } return v; }
const adds = (S, k) => S.ent.filter(e => e.ind === k).length;
function quarter(S, b) {
  init(S); const y = X.year(S), A0 = S.ms[S.ms.length - 1]; S.lq.push(S.st.ok - S.lok); S.lok = S.st.ok; if (S.lq.length > 4) S.lq.shift();
  for (const k in D.SH) for (const i in D.SH[k]) if (y >= (D.STK[i].op || D.STK[i].y0)) { const z = (S.sg[k + i] || 0) * .95 + (X.rnd(S) + X.rnd(S) - 1) * .11; S.sg[k + i] = cl(z, -1, 1); }
  steps(S, A0); const A = all(S, b), eff = {};
  for (const i of K.IDS) if (y >= D.STK[i].y0) { const v = devOf(S, i, A), d = cl((v - (S.dv[i] || 0)) * .5, -.12, .12); if (S.dv[i] !== undefined && Math.abs(d) > 1e-4) { S.stk[i].a += d; eff[i] = d; } S.dv[i] = v; }
  S.sf = eff; story(S, A0, A, eff); S.ms.push(A); if (S.ms.length > 16) S.ms.shift(); vows(S);
}
// 份額新聞：過關口、過人、俾人過頭
const GATE = [5, 10, 20, 30, 50];
function story(S, a, b, eff) {
  let me = 0; const L = []; for (const k in D.IND) { const x = a[k].me, z = b[k].me, d = z - x; me += cl(d, -6, 6) * (k === 'bat' || k === 'fdy' ? .3 : 1); if (Math.abs(d) < .15) continue; const hit = Object.keys(b[k].co).filter(i => eff[i] && a[k].co[i]).map(i => [i, +(Math.exp(eff[i]) - 1).toFixed(3)]).sort((p, q) => Math.abs(q[1]) - Math.abs(p[1])).slice(0, 4);
    const over = Object.keys(b[k].co).filter(i => a[k].co[i] > x && b[k].co[i] <= z && z > 1).sort((p, q) => b[k].co[q] - b[k].co[p])[0], lost = Object.keys(b[k].co).filter(i => a[k].co[i] < x && b[k].co[i] >= z && x > 2).sort((p, q) => b[k].co[q] - b[k].co[p])[0], g = GATE.find(g => x < g && z >= g);
    if (over) L.push({ k: 'shr', x: 'over', ind: k, id: over, sh: z, d, m: hit, w8: 3 + z / 10 }); else if (g) L.push({ k: 'shr', x: 'gate', ind: k, g, sh: z, d, m: hit, w8: 2 + g / 10 }); else if (lost && d < 0) L.push({ k: 'shr', x: 'lost', ind: k, id: lost, sh: z, d, m: hit, w8: 2 }); else if (d < -3) L.push({ k: 'shr', x: 'drop', ind: k, sh: z, d, m: hit, w8: 1.5 }); }
  S.mso = cl(me * .006, -.05, .05); K.bump(S, cl(S.os + S.mso, -.7, .6) - S.os, 'share'); L.sort((p, q) => q.w8 - p.w8); for (const h of L.slice(0, 2)) { h.sh = +h.sh.toFixed(1); h.d = +h.d.toFixed(1); delete h.w8; S.hl.push(h); }
}
// 上市公司跨行業：先跟真實紀錄，之後按規則模擬；你做得好，會引人入場
const inInd = (S, i, k) => !!(mix(S, i)[k] || S.ent.some(e => e.i === i && e.ind === k) || base(k, i, X.year(S)));
function steps(S, A) {
  const y = X.year(S), nowQ = t => Math.floor((t - 2002) * 4 + 1e-6);
  for (const s of D.STEP) if (nowQ(s[0]) === S.q && K.listed(S, s[1])) { const h = { k: 'step', id: s[1], ind: s[2], x: s[3], n: D.STEP.indexOf(s), m: react(S, s[1], s[2], s[3], .02) }; S.hl.push(h); }
  const go = (i, k, why) => { const top = +(1.5 + X.rnd(S) * 5 * (K.capN(S, i) > 2e5 ? 1.5 : 1)).toFixed(1); S.ent.push({ i, ind: k, q: S.q, top }); S.hl.push({ k: 'step', id: i, ind: k, x: 1, why, m: react(S, i, k, 1, .025) }); };
  const cand = (k, big) => K.IDS.filter(i => K.listed(S, i) && !inInd(S, i, k) && K.capN(S, i) > big && S.ent.filter(e => e.i === i).length < 2 && D.INTO[D.STK[i].sec].includes(k));
  const ok = k => k !== 'fdy' && adds(S, k) < 3 && !(k === 'ai' && y < 2013) && !(k === 'car' && y < 2010) && !(k === 'net' && y < 2015);
  for (const k in D.IND) if (A[k].me > 12 && ok(k) && X.rnd(S) < .05 + A[k].me * .001) { const L = cand(k, 3e4); if (L.length) { go(X.pick(S, L), k, 'you'); return; } }
  if (X.rnd(S) < (y < 2026.75 ? .03 : .2)) { const k = X.pick(S, Object.keys(D.IND)); if (ok(k)) { const L = cand(k, y < 2015 ? 2e4 : 6e4); if (L.length) go(X.pick(S, L), k, null); } }
  for (const e of S.ent.slice()) if (S.q - e.q > 8 && X.rnd(S) < (e.top < 3 ? .06 : .015)) { S.ent = S.ent.filter(z => z !== e); S.hl.push({ k: 'step', id: e.i, ind: e.ind, x: -1, m: react(S, e.i, e.ind, -1, .02) }); }
}
// 有人入場：原有公司跌少少，入場嗰間視乎
function react(S, i, k, dir, z) { const o = {}, f = X.rnd(S) < .65 ? 1 : -1; if (K.listed(S, i)) o[i] = dir > 0 ? z * f : z * .6; for (const j in D.SH[k]) if (j !== i && K.listed(S, j) && base(k, j, X.year(S)) > 1) o[j] = -dir * z * .5 * Math.min(1, (mix(S, j)[k] || 0) / 50); for (const j in o) S.stk[j].s = cl(S.stk[j].s + o[j], -1.2, 1.2); return Object.entries(o).filter(x => Math.abs(x[1]) > .002).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 4).map(([a, v]) => [a, +(Math.exp(v) - 1).toFixed(3)]); }

// ── 進軍新行業 ──
const BUDK = [.8, 1.3, 2.2], BUDS = [0, .08, .16];
const entCost = (S, l, b) => Math.round(K.openCost(S, l) * BUDK[b === undefined ? 0 : b]);
const leadK = (S, id) => { const p = S.pros.find(z => z.id === id); return p ? .02 * p.sk : .04; };
function entNo(S, l, o) { return K.lineOpen(S, l) ? 'done' : entCost(S, l, o.b) > S.cash ? 'cash' : null; }
function enter(S, l, o) {
  init(S); const no = entNo(S, l, o); if (no) return { no }; const c = entCost(S, l, o.b), left = S.cash - c, need = Math.max(1, -X.books(S).sum), run = left / need;
  Fin.pay(S, -c, 'sga', l, 'open'); S.lines.push(l); S.nb[l] = { q: S.q, b: o.b, id: o.id || 'ceo', vow: o.vow ? S.q + 8 : 0, c: o.c }; if (o.c && !K.baseNo(S, l, o.c)) K.setBase(S, l, o.c);
  const inv = cl(.02 + BUDS[o.b] * .15 + (o.vow ? .02 : 0) + ((S.nb[l].id !== 'ceo') ? .01 : 0) - (run < 4 ? .06 : 0) - (S.lines.length > 3 ? .02 : 0), -.08, .07); K.bump(S, cl(S.os + inv, -.7, .6) - S.os, 'open'); S.rep = cl(S.rep + 2 + o.b, 0, 100); S.mor = cl(S.mor + 2, 0, 100);
  const ks = Object.keys(D.IND).filter(k => D.IND[k].ln === l && k !== 'fdy' && k !== 'bat'), m = [], z = [.012, .02, .032][o.b] * Math.min(1.4, .6 + X.value(S) / 4000); for (const k of ks) for (const j in D.SH[k]) if (K.listed(S, j) && base(k, j, X.year(S)) > 1 && !m.some(x => x[0] === j)) { const d = -z * Math.min(1, (mix(S, j)[k] || 0) / 50 + .15); S.stk[j].s = cl(S.stk[j].s + d, -1.2, 1.2); m.push([j, +(Math.exp(d) - 1).toFixed(3)]); }
  m.sort((a, b) => a[1] - b[1]); const h = { k: 'open', ln: l, amt: c, m: m.slice(0, 4), c: S.nb[l].c, vow: o.vow ? 1 : 0, id2: S.nb[l].id, inv, run: run < 4 ? 1 : 0 }; S.hl.push(h); return { h, no: null };
}
// 開業頭一年半：預算同主管加快研發
const nbSp = (S, l) => { const n = S.nb && S.nb[l]; return n && S.q - n.q < 6 ? BUDS[n.b] + leadK(S, n.id) : 0; };
const first = { spa: S => S.st.ok > 0, car: S => S.st.cars > 0, sw: S => X.gen(S, 'sw') > 0, chp: S => X.gen(S, 'chp') > 0, ai: S => X.gen(S, 'ai') > 0 };
function vows(S) { for (const l in S.nb) { const n = S.nb[l]; if (!n.vow) continue; if (first[l](S)) { n.vow = 0; S.rep = cl(S.rep + 6, 0, 100); K.bump(S, .05, 'vow'); S.hl.push({ k: 'vow', ln: l, ok: 1 }); K.invite(S, l, true); } else if (S.q >= n.vow) { n.vow = 0; S.rep = cl(S.rep - 6, 0, 100); K.bump(S, -.06, 'vow'); S.slip.push({ k: 'vow', q: S.q }); S.hl.push({ k: 'vow', ln: l, ok: 0 }); } } }

root.Trd = { forecast, use, init, open, setup, openNo, openMk, closeMk, duty, rules, ship, wage, priceIx, carPlan, carCost, carLab, tot, lineRows, placeCost, netK, mine, base, share, all, mix, quarter, entCost, entNo, enter, nbSp, leadK, mkt, homeMk, regs, wOf, FS, lnOf, same, big, BUDS };
})(typeof window === 'undefined' ? module.exports : window);
