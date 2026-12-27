// 會計帳：每筆現金都經 pay()，用複式記帳，所以三張報表一定對得返。冇畫面。金額百萬美元。
// 損益科目：rev 收入 cogs 銷貨成本 rd 研發 sga 銷售行政 dep 折舊 gov 政府資助 inv 投資收益 oth 其他 int 利息 tax 稅
// 資產：ppe 廠房 land 土地 sat 衛星 mat 物料 sec 證券。負債同股本：debt 債 pld 股份抵押 adv 預收款 cap 股本 re 保留盈利
(function (root) {
'use strict';
const D = root.D || require('./data.js').D;
let X = null, K = null; const use = (x, k) => { X = x; K = k; };
const PL = ['rev', 'cogs', 'rd', 'sga', 'dep', 'gov', 'inv', 'oth', 'int', 'tax'], AS = ['ppe', 'land', 'sat', 'mat', 'sec'], LI = ['debt', 'pld', 'adv', 'cap'], SEG = ['spa', 'net', 'car', 'sw', 'chp', 'ai', 'corp'], KEEP = 44;
const LIFE = { fab: 20, dc: 20 }, bln = (S, k) => ({ off: 'sw', test: 'spa', rock: 'spa', pad: 'spa', car: 'car', batt: 'car', fab: 'chp', dc: 'ai', dish: 'net', part: S.core === 'car' ? 'car' : 'spa' })[k] || 'corp';
const famLn = f => f === 'veh' ? 'spa' : f === 'sat' ? 'net' : D.FAMLN[f] || 'corp', techLn = (S, t) => t && D.BL[D.TECH[t].b].length < 5 ? D.BL[D.TECH[t].b][0] : S.core;
const blank = () => { const c = {}; for (const a of PL) c[a] = {}; return c; }, r2 = v => Math.round(v * 100) / 100;

function init(S) {
  if (!S.base) S.base = { [S.core]: S.fd.home }; if (S.fin) return; const b = { ppe: 0, land: 0, sat: S.sats * .3, mat: 0, sec: 0, debt: S.debt, pld: S.pledge ? S.pledge.v : 0, adv: 0, cap: 0, re: 0 }; S.mc = {};
  for (const x of X.mine(S)) { const B = D.BLD[x.p.b]; x.p.bc = B.c + (x.p.lv > 1 && B.up ? B.up[0] : 0); x.p.bv = r2(x.p.bc * (S.q > 1 ? .7 : 1)); b.ppe += x.p.bv; }
  for (const c of X.sites(S)) for (const p of S.land[c]) if (p.o === 'me' && !p.r) { p.lb = X.landCost(S, c); b.land += p.lb; }
  for (const m in S.mat) { S.mc[m] = S.mat[m] * X.price(S, m); b.mat += S.mc[m]; } for (const i in S.stk) b.sec += S.stk[i].paid || 0; for (const x of S.bid) b.sec += x.c;
  for (const j of S.jobs) if (j.o === 'me' && D.JOB[j.k].adv) { j.adv = D.JOB[j.k].adv; b.adv += j.adv; }
  b.cap = S.cash + b.ppe + b.land + b.sat + b.mat + b.sec - b.debt - b.pld - b.adv; S.fin = { b, c: blank(), cf: {}, o: S.cash, led: S.cash, s0: Object.assign({}, S.st), b0: { mat: b.mat, adv: b.adv }, h: [], q0: S.q, tr: 0 };
}
// ── 產品帳：每筆損益都可以寫明屬於邊件產品 p，另外記一本 ──
// p：car:編號 車款；p:零件編號 零件同按代計嘅產品；veh:編號 火箭；t:科技；svc:種類 衛星網服務；ord:客戶 大訂單；sats 衛星群；grid 儲能；voy:天體；mars；pact:夥伴
// 冇寫 p 嘅就係成個業務共用。畫面用業務總數減返，所以產品帳一定同損益表對得返。
function prod(F, v, a, l, p) {
  if (!p) return; const k = (l || 'corp') + '|' + p, P = F.p = F.p || {}, T0 = F.lt = F.lt || {}; (P[k] = P[k] || {})[a] = (P[k][a] || 0) + v; const t = T0[k] = T0[k] || { q0: F.pq || 0, c: {}, u: 0 }; t.c[a] = (t.c[a] || 0) + v; t.q1 = F.pq || 0;
}
// 賣出或者交付咗幾多件：車係千架，火箭係發射次數
function units(S, l, p, n) { const F = S.fin; if (!F || !p || !n) return; const k = l + '|' + p; F.pq = S.q; prod(F, 0, 'rev', l, p); F.p[k].u = (F.p[k].u || 0) + n; F.lt[k].u += n; }
// 按代計嘅業務，而家賣緊邊件
const cur = (S, f) => { if (f === 'car') { const c = X.curCar(S); return c ? 'car:' + c.id : ''; } let b = '', g = 0; for (const i in S.parts) if (D.PART[i].fam === f && (D.PART[i].g || 0) > g) { g = D.PART[i].g; b = 'p:' + i; } return b; };
const ofProj = p => p.part ? 'p:' + p.part : p.veh ? 'veh:' + p.veh : p.car ? 'car:' + p.car : '';
// 記帳：v 係現金增減，a 係科目，l 係業務，p 係產品
function post(S, v, a, l, p) {
  const F = S.fin; if (!F || !v) return; F.led += v;
  if (a === 'div') { F.cf.div = (F.cf.div || 0) + v; F.b.re += v; } else if (F.c[a]) { F.c[a][l || 'corp'] = (F.c[a][l || 'corp'] || 0) + v; F.b.re += v; F.pq = S.q; prod(F, v, a, l, p); } else { F.cf[a] = (F.cf[a] || 0) + v; F.b[a] += AS.includes(a) ? -v : v; if (l && (a === 'ppe' || a === 'sat')) (F.cx = F.cx || {})[l] = (F.cx[l] || 0) + v; }
}
const pay = (S, v, a, l, p) => { S.cash += v; post(S, v, a, l, p); };
// 冇現金嘅轉帳：資產減值 v 入損益 a
function use1(S, as, v, a, l, p) { const F = S.fin; if (!F || !v) return; F.b[as] -= v; F.c[a][l || 'corp'] = (F.c[a][l || 'corp'] || 0) - v; F.b.re -= v; F.pq = S.q; prod(F, -v, a, l, p); }
// 預收款變收入；抵押被平倉變股本
function earn(S, v, l, p) { const F = S.fin; if (!F || !v) return; F.b.adv -= v; F.c.rev[l] = (F.c.rev[l] || 0) + v; F.b.re += v; F.pq = S.q; prod(F, v, 'rev', l, p); }
function settle(S, v) { const F = S.fin; if (F) { F.b.pld -= v; F.b.cap += v; } }
// 用存貨：按平均成本
function draw(S, m, n, a, l, p) { const P = S.mc && S.mc[m]; if (!P || !n || !S.mat[m]) return; const v = P * Math.min(1, n / S.mat[m]); S.mc[m] -= v; use1(S, 'mat', v, a, l, p); }

// 將每季營運現金流分科目分業務。總數同 books().sum 一樣，唔夠嘅入 oth
function flow(S, b, f) {
  let tot = 0; const go = (v, a, l, p) => { if (!v) return; v *= f; tot += v; pay(S, v, a, l, p); }, R = techLn(S, S.res), Rp = S.res ? 't:' + S.res : 'base', c = b.cars, C = {}; for (const k of ['car', 'sw', 'chp', 'ai', 'bot']) C[k] = cur(S, k);
  const at = { car: C.car, batt: C.car, fab: C.chp, dc: C.ai, off: C.sw, dish: 'sats' };
  if (c.n) { go(c.rev, 'rev', 'car', C.car); go(-c.cost - c.fr - c.tx, 'cogs', 'car', C.car); go(-c.rev * .14, 'sga', 'car', C.car); units(S, 'car', C.car, c.n * f); }
  for (const l of ['sw', 'chp', 'ai', 'bot']) { const L = b.L[l], s = l === 'bot' ? 'car' : l; go(L.rev, 'rev', s, C[l]); go(b[l] - L.rev, 'cogs', s, C[l]); }
  for (const o of S.ord) if (o.on) { go(o.pay, 'rev', o.ln, 'ord:' + o.id); go(-o.pay * .38, 'cogs', o.ln, 'ord:' + o.id); }
  { let left = b.net; for (const k of ['sea', 'gov', 'tel']) { const v = b.net ? X.svcInc(S, k) : 0; go(v, 'rev', 'net', 'svc:' + k); left -= v; } go(left, 'rev', 'net', 'svc:home'); } go(b.sat, 'cogs', 'net', 'sats'); go(b.grid, 'rev', 'car', 'grid'); go(b.inv, 'inv'); go(b.int, 'int'); go(b.lead, 'sga', 'corp', 'lead'); go(b.rent, 'sga', 'corp', 'rent'); go(b.ben, 'sga', 'corp', 'ben'); go(b.bon, 'sga', 'corp', 'bon'); go(b.tax, 'tax');
  for (const l in b.gov || {}) go(b.gov[l], 'gov', l, 'gov');
  for (const p of S.pros) go(-K.proPay(S, p), 'sga', D.PRO[p.k].ln, 'pro');
  for (const p of S.proj) go(-X.burn(p), 'rd', famLn(p.fam), ofProj(p)); go(b.res, 'rd', R, Rp);
  { const P = b.car + b.sw + b.chp + b.ai + b.bot + b.net > 0, a = v => -.16 * v; if (P) { go(a(b.car * .6), 'sga', 'car', C.car); go(a(b.L.bot.rev * .6), 'sga', 'car', C.bot); go(a(b.L.sw.rev), 'sga', 'sw', C.sw); go(a(b.L.chp.rev * .6), 'sga', 'chp', C.chp); go(a(b.L.ai.rev * .8), 'sga', 'ai', C.ai); go(a(b.net), 'sga', 'net', 'svc:home'); } go(-.3, 'sga', 'corp', 'adm'); }
  for (const k of X.sites(S)) {
    const s = X.site(S, k), M = X.mine(S, null, k).filter(x => !x.p.left); let left = s.eng; for (const p of S.proj) if (p.c === k && s.eng) { go(-s.wage * p.e / s.eng, 'rd', famLn(p.fam), ofProj(p)); left -= p.e; } if (s.eng) go(-s.wage * left / s.eng, 'rd', R, Rp);
    for (const x of M) { const B = D.BLD[x.p.b], z = x.p.lv > 1 ? 2.6 : 1, l = x.p.b === 'lab' ? R : bln(S, x.p.b), a = x.p.b === 'lab' ? 'rd' : l === 'corp' || l === 'sw' ? 'sga' : 'cogs', w = X.autoW(S), q = x.p.b === 'lab' ? Rp : at[x.p.b] || 'b:' + x.p.b; if (s.wk) go(-s.wwage * B.w * z * w / s.wk, a, l, q); go(-B.u * z, a, l, q); if (B.p > 0 && s.use) go(-s.cost * B.p * z / s.use, a, l, q); }
    if (!s.use) go(-s.cost, 'sga', 'corp', 'b:hq');
  }
  if (b.route) { go(b.route, 'mat'); S.fin.tr -= b.route * f; }
  const rest = b.sum * f - tot; if (Math.abs(rest) > 1e-9) pay(S, rest, 'oth');
}
// 供應合約到貨：運輸中嘅成本分返落物料
function land(S) { const F = S.fin, t = X.sum(S.route, r => r.n * r.p); if (!t) return; for (const r of S.route) S.mc[r.m] = (S.mc[r.m] || 0) + F.tr * r.n * r.p / t; F.tr = 0; }
// 季結：折舊，再將成季壓縮存底
function close(S) {
  init(S); const F = S.fin, dep = (v, a, l, p) => use1(S, a, v, 'dep', l, p), at = { car: cur(S, 'car'), batt: cur(S, 'car'), fab: cur(S, 'chp'), dc: cur(S, 'ai'), off: cur(S, 'sw'), dish: 'sats', lab: S.res ? 't:' + S.res : 'base' };
  for (const x of X.mine(S)) if (!x.p.left && x.p.bv > 0) { const v = Math.min(x.p.bv, x.p.bc / (LIFE[x.p.b] || 60)); x.p.bv -= v; dep(v, 'ppe', x.p.b === 'lab' ? techLn(S, S.res) : bln(S, x.p.b), at[x.p.b] || 'b:' + x.p.b); }
  if (F.b.sat > 0) dep(F.b.sat * .05, 'sat', 'net', 'sats');
  const adj = S.cash - F.led; if (Math.abs(adj) > 1e-6) post(S, adj, 'oth');
  F.h.push(snap(S)); if (F.h.length > KEEP) F.h.shift(); F.c = blank(); F.p = {}; F.cf = {}; F.cx = {}; F.b0 = { mat: F.b.mat, adv: F.b.adv }; F.o = S.cash; F.s0 = Object.assign({}, S.st);
}
const T = o => X.sum(Object.values(o), v => v);
function snap(S, live) {
  const F = S.fin, o = { q: live ? S.q : S.q - 1, cash: r2(S.cash), o: r2(F.o), m0: r2(F.b0.mat), a0: r2(F.b0.adv), c: {}, cf: {}, b: {}, k: kpi(S) }; for (const a of PL) for (const l in F.c[a]) if (Math.abs(F.c[a][l]) >= .005) (o.c[a] = o.c[a] || {})[l] = r2(F.c[a][l]);
  for (const k in F.p || {}) { const z = {}; for (const a in F.p[k]) if (Math.abs(F.p[k][a]) >= .005) z[a] = r2(F.p[k][a]); if (Object.keys(z).length) (o.p = o.p || {})[k] = z; }
  o.cx = {}; for (const l in F.cx || {}) o.cx[l] = r2(F.cx[l]); for (const a in F.cf) o.cf[a] = r2(F.cf[a]); for (const a in F.b) o.b[a] = r2(F.b[a]); return o;
}
function kpi(S) {
  const b = S.inc.last || X.books(S), c = b.cars, F = S.fin; return { n: r2(c.n || 0), cr: r2(c.rev || 0), cap: r2(c.cap || 0), ok: S.st.ok - F.s0.ok, bad: S.st.fail - F.s0.fail, log: r2(X.sum(S.jobs.filter(j => j.o === 'me'), j => j.pay)), sats: S.sats, sub: r2(X.svcInc(S, 'home') / 270), swc: r2(b.L.sw.cap || 0), swr: r2(b.L.sw.rev || 0), aic: r2(b.L.ai.cap || 0), air: r2(b.L.ai.rev || 0), fab: r2(b.L.chp.fab || 0), chr: r2(b.L.chp.rev || 0), ord: r2(X.sum(S.ord.filter(z => z.on), z => z.pay * Math.max(0, z.till - S.q))) };
}
// ── 報表：將一季或者幾季加埋 ──
function add(L) { const o = { c: {}, cf: {}, b: L.length ? L[L.length - 1].b : {}, cash: L.length ? L[L.length - 1].cash : 0, o: L.length ? L[0].o : 0, m0: L.length ? L[0].m0 : 0, a0: L.length ? L[0].a0 : 0, k: {}, n: L.length }; for (const x of L) { for (const a in x.c) for (const l in x.c[a]) { (o.c[a] = o.c[a] || {})[l] = (o.c[a][l] || 0) + x.c[a][l]; } for (const k in x.p || {}) { const z = (o.p = o.p || {})[k] = (o.p || {})[k] || {}; for (const a in x.p[k]) z[a] = (z[a] || 0) + x.p[k][a]; } if (!x.p) o.np = (o.np || 0) + 1; for (const a in x.cf) o.cf[a] = (o.cf[a] || 0) + x.cf[a]; for (const l in x.cx || {}) (o.cx = o.cx || {})[l] = (o.cx[l] || 0) + x.cx[l]; for (const k of ['n', 'cr', 'cap', 'ok', 'bad', 'swc', 'swr', 'aic', 'air', 'fab', 'chr']) o.k[k] = (o.k[k] || 0) + x.k[k]; for (const k of ['log', 'sats', 'sub', 'ord']) o.k[k] = x.k[k]; } return o; }
const g = (p, a, l) => p.c[a] ? l ? p.c[a][l] || 0 : T(p.c[a]) : 0;
function pl(p, l) { const v = a => g(p, a, l), o = { rev: v('rev'), cogs: v('cogs'), rd: v('rd'), sga: v('sga'), dep: v('dep'), gov: v('gov'), oth: v('oth') }; o.gross = o.rev + o.cogs; o.op = o.gross + o.rd + o.sga + o.dep + o.gov + o.oth; o.inv = v('inv'); o.int = v('int'); o.pre = o.op + o.inv + o.int; o.tax = v('tax'); o.net = o.pre + o.tax; return o; }
// 現金流：直接用現金變動做準，營運 = 總變動 − 投資 − 融資
function cf(p) { const c = a => p.cf[a] || 0, P = pl(p), o = { net: P.net, dep: -P.dep, mat: p.m0 - (p.b.mat || 0), adv: (p.b.adv || 0) - p.a0, capex: c('ppe'), land: c('land'), sat: c('sat'), sec: c('sec'), debt: c('debt'), pld: c('pld'), cap: c('cap'), div: c('div') }; o.inv = o.capex + o.land + o.sat + o.sec; o.fin = o.debt + o.pld + o.cap + o.div; o.d = p.cash - p.o; o.op = o.d - o.inv - o.fin; o.wc = o.op - o.net - o.dep - o.mat - o.adv; o.free = o.op + o.capex + o.land + o.sat; return o; }
function bs(p, cash) { const b = p.b, a = AS.reduce((x, k) => x + (b[k] || 0), cash), l = b.debt + b.pld + b.adv; return { cash, ppe: b.ppe, land: b.land, sat: b.sat, mat: b.mat, sec: b.sec, a, debt: b.debt, pld: b.pld, adv: b.adv, l, cap: b.cap, re: b.re, e: b.cap + b.re, off: a - l - b.cap - b.re }; }
// 一個業務嘅每件產品一行；共用同未分配嗰行用總數減返，所以合計一定等於損益表
const PA = ['rev', 'cogs', 'rd', 'sga', 'dep', 'gov', 'oth'];
function byProd(p, l) {
  const o = [], rest = {}; for (const a of PA) rest[a] = g(p, a, l); for (const k in p.p || {}) { const i = k.indexOf('|'); if (k.slice(0, i) !== l) continue; const z = p.p[k], r = { k: k.slice(i + 1), u: z.u || 0 }; for (const a of PA) { r[a] = z[a] || 0; rest[a] -= r[a]; } o.push(r); }
  o.sort((x, y) => y.rev - x.rev || x.rd + x.cogs - y.rd - y.cogs); if (PA.some(a => Math.abs(rest[a]) > .005)) o.push(Object.assign({ k: '', u: 0 }, rest)); for (const r of o) { r.gross = r.rev + r.cogs; r.op = PA.reduce((x, a) => x + r[a], 0); } return o;
}
root.Fin = { byProd, units, cur, prod, use, init, post, pay, use1, earn, settle, draw, flow, land, close, snap, add, pl, cf, bs, SEG, bln };
})(typeof window === 'undefined' ? module.exports : window);
