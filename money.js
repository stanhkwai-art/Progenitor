// 資金：公司嘅錢同創辦人自己嘅錢分開兩本帳。冇畫面，金額百萬美元，利率以季計。
// 公司：信貸評級、貸款、債券、可換股債、回購、股息、用股份收購、現金預測、股價升跌原因。
// 個人（S.me）：人工、股息、買賣自己公司股份、股份抵押貸款、私人投資、注資公司、捐款。
(function (root) {
'use strict';
const D = root.D || require('./data.js').D, Fin = root.Fin || require('./fin.js').Fin, pay = Fin.pay;
let X = null, K = null; const use = (x, k) => { X = x; K = k; };
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sum = (a, f) => a.reduce((x, y) => x + f(y), 0), r1 = v => Math.round(v * 10) / 10;

// 美國聯邦基金利率年均（約數，%），係所有借貸嘅底
const BASE = [[2002, 1.7], [2003, 1.1], [2004, 1.3], [2005, 3.2], [2006, 5], [2007, 5], [2008, 1.9], [2009, .2], [2015, .2], [2016, .4], [2017, 1], [2018, 1.8], [2019, 2.2], [2020, .4], [2021, .1], [2022, 1.7], [2023, 5], [2024, 5.1], [2025, 4.2], [2026, 3.7], [2028, 3.2]];
const base = y => { if (y <= 2002) return 1.7; for (let i = 1; i < BASE.length; i++) if (y < BASE[i][0]) { const [a, p] = BASE[i - 1], [b, q] = BASE[i]; return p + (q - p) * (y - a) / (b - a); } return 3.2; };
// 評級：[名, 最低分, 息差 %, 借貸上限佔股東價值]
const RATE = [['AAA', 82, .7, .34], ['AA', 70, .9, .31], ['A', 58, 1.2, .28], ['BBB', 46, 1.8, .24], ['BB', 33, 3.2, .18], ['B', 18, 5, .12], ['CCC', 4, 9, .05], ['D', -999, 14, 0]];
// 個人稅：[人工, 股息同賣股利得]，約數
const PTAX = { us: [.37, .2], uk: [.45, .24], cn: [.45, .2], jp: [.5, .2], tw: [.4, .05], kr: [.45, .22], de: [.45, .26], fr: [.45, .3], nl: [.49, .27], in: [.36, .12], ru: [.13, .13] };
const ptax = S => PTAX[X.ctry(S.fd.home)] || [.35, .2];
const cap = S => S.list ? K.myCap(S) : X.value(S), debt = S => sum(S.ln || [], l => l.v);
const COIN = { first: 6, chip: 4, turn: 14, vent: 22, sale: 9 };

function init(S) {
  if (!S.ln) { S.ln = []; if (S.debt > 0) S.ln.push({ id: S.id++, k: 'bond', v: S.debt, r: .02, due: S.q + 16 }); if (S.pledge) { S.ln.push({ id: S.id++, k: 'bond', v: S.pledge.v, r: .025, due: S.q + 12 }); if (S.fin) { S.fin.b.pld -= S.pledge.v; S.fin.b.debt += S.pledge.v; } S.pledge = null; } S.debt = debt(S); }
  if (!S.me) S.me = { cash: S.q > 1 ? 5 + S.q * .4 : COIN[S.fd.arch] || 8, sal: 1, loan: 0, lent: 0, bs: S.q > 1 ? 20 : 5, pf: {}, h: [], log: [], put: 0, mq: -1, mt: 0, plan: null, gift: 0 };
  if (S.dvp === undefined) S.dvp = 0; if (S.list && !S.shn) S.shn = r1(Math.max(5, cap(S) / 24)); if (S.vp === undefined) S.vp = null;
}
const price = S => S.list && S.shn ? K.myCap(S) / S.shn : 0;

// ── 信貸評級：分數由五樣嘢加埋，畫面照樣列出 ──
function rating(S, b) {
  init(S); b = b || X.books(S); const E = cap(S), d = debt(S), lev = d / (d + E || 1), ebit = (b.op - b.int + -b.proj * .5) * 4, burn = Math.max(0, -b.sum), run = burn > .05 ? S.cash / burn : 99;
  const P = [['lev', 34 - lev * 170], ['earn', ebit > 0 ? cl(ebit / (E || 1) * 380, 0, 24) : cl(ebit / (E || 1) * 90, -22, 0)], ['run', run > 12 ? 14 : run > 6 ? 6 : run > 3 ? -4 : -18], ['size', cl(Math.log10(E / 60) * 7, 0, 22)], ['rep', cl((S.rep - 45) / 6, -7, 8)], ['stk', S.list ? cl(S.os * 26, -14, 8) : -4]];
  if (S.def > S.q) P.push(['def', -30]); const pt = Math.round(sum(P, x => x[1])), R = RATE.find(z => pt >= z[1]), room = R[3] * E;
  return { n: R[0], i: RATE.indexOf(R), pt, P, lev, d, E, max: room, free: Math.max(0, room - d), rate: (base(X.year(S)) + R[2]) / 100, spread: R[2], base: base(X.year(S)), up: RATE.indexOf(R) ? RATE[RATE.indexOf(R) - 1][1] - pt : 0 };
}
const TERM = { rc: 0, bond: 20, cb: 20 };
function offer(S, k, R) { R = R || rating(S); const o = { k, r: k === 'cb' ? Math.max(.002, R.rate * .3 / 4) : k === 'rc' ? (R.rate + .004) / 4 : R.rate / 4, max: Math.floor(k === 'rc' ? Math.max(0, Math.min(R.free, R.max * .4 - sum(S.ln.filter(l => l.k === 'rc'), l => l.v))) : R.free), fee: k === 'rc' ? 0 : k === 'cb' ? .02 : .01, no: null }; if (k === 'cb') o.max = Math.floor(Math.max(0, Math.min(o.max, cap(S) * .08 - sum(S.ln.filter(l => l.k === 'cb'), l => l.v))));
  if (k === 'cb' && !S.list) o.no = 'list'; else if (k !== 'rc' && (S.cd['ln' + k] || 0) > S.q) o.no = 'wait:' + (S.cd['ln' + k] - S.q); else if (o.max < (k === 'rc' ? 1 : 5)) o.no = 'debt'; if (k === 'cb') o.strike = 1.3; return o; }
function borrow(S, k, v, free) { const o = offer(S, k); if (o.no && !(free && o.no !== 'debt')) return o.no; v = Math.min(v, o.max); if (v < 1) return 'debt'; const L = { id: S.id++, k, v, r: o.r, due: k === 'rc' ? 0 : S.q + TERM[k] }; if (k === 'cb') L.st = K.myCap(S) / S.shn * 1.3; const was = S.ln.find(l => l.k === 'rc'); if (k === 'rc' && was) { was.v += v; was.r = o.r; } else S.ln.push(L); S.debt = debt(S); pay(S, v, 'debt'); if (o.fee) pay(S, -v * o.fee, 'int'); if (k !== 'rc') { S.cd['ln' + k] = S.q + 2; S.hl.push({ k: 'loan', x: k, amt: v, f: L.r * 4 }); if (v > cap(S) * .1) K.bump(S, -.02, 'debt'); } return null; }
function repay(S, id, v) { const l = S.ln.find(z => z.id === id); if (!l) return 'none'; v = Math.min(l.v, v === undefined ? l.v : v, S.cash); if (v < .01) return 'cash'; pay(S, -v, 'debt'); l.v -= v; if (l.v < .01) S.ln = S.ln.filter(z => z !== l); S.debt = debt(S); return null; }
const interest = S => S.ln ? sum(S.ln, l => l.v * l.r) : S.debt * .02;

// ── 公司對股票做嘅事 ──
// 回購：公司出錢買入再註銷，所有股東比例一齊升。配售：發新股，全部人攤薄
const imp = p => Math.sign(p) * .035 * Math.sqrt(Math.abs(p));
const coPay = (S, p) => Math.abs(p) / 100 * K.myCap(S) * Math.exp(imp(p) / 2) * (p > 0 ? 1.01 : .97);
function coNo(S, p) { if (!S.list) return 'unlisted'; if (Math.abs((S.mq === S.q ? S.mt : 0) + p) > 5.01) return 'five'; if (p > 0) { if (S.own / (1 - p / 100) > 95) return 'max'; if (coPay(S, p) > S.cash) return 'cash'; } else if (S.own * (1 + p / 100) < 2) return 'own10'; return null; }
function shrink(S, p) { const f = 1 - p / 100; S.own = Math.min(100, S.own / f); for (const i in S.sh) S.sh[i] /= f; if (S.shn) S.shn *= f; }
function coTrade(S, p) { const no = coNo(S, p); if (no) return { no }; const k = coPay(S, p), pr = price(S); pay(S, -Math.sign(p) * k, 'cap'); if (p > 0) shrink(S, p); else { const o = S.own; K.dilute(S, -p); if (o < 45) rivalIn(S, -p * .4); } S.mt = (S.mq === S.q ? S.mt : 0) + p; S.mq = S.q; K.bump(S, imp(p), p > 0 ? 'back' : 'place'); S.hl.push({ k: p > 0 ? 'back' : 'place', amt: k, f: S.own }); return { k, p0: pr, p1: price(S) }; }
function rivalIn(S, v) { const T = K.top(S), L = K.IDS.filter(i => K.listed(S, i) && !K.friend(S, i) && K.secLn(D.STK[i].sec) === S.core), i = T ? T[0] : L.length ? X.pick(S, L) : null; if (i) S.sh[i] = (S.sh[i] || 0) + v; }
const DIV = [0, .15, .3, .5];
function setDiv(S, i) { if (i === S.dvp) return null; if ((S.cd.dv || 0) > S.q) return 'wait:' + (S.cd.dv - S.q); const up = i > S.dvp; S.dvp = i; S.cd.dv = S.q + 4; if (S.list) { K.bump(S, up ? .025 : -.05, 'div'); S.hl.push({ k: 'dvp', x: up ? 1 : 0, f: DIV[i] }); } return null; }
// 用自己股份收購：唔使現金，股價愈高就讓愈少股份
function swapNo(S, i) { const no = K.tenderNo(S, i); if (!S.list) return 'list'; if (no && no !== 'cash') return no; const p = swapPct(S, i); if (S.own * (1 - p / 100) < 15) return 'own15'; if (p > 45) return 'swap'; return null; }
const swapPct = (S, i) => { const c = K.tenderCost(S, i); return c / (c + K.myCap(S)) * 100; };
function swap(S, i) { const no = swapNo(S, i); if (no) return no; const c = K.tenderCost(S, i), p = swapPct(S, i); K.dilute(S, p); if (S.fin) { S.fin.b.sec += c; S.fin.b.cap += c; } K.bid(S, i, c, p); return null; }
function unswap(S, b) { shrink(S, b.sp); if (S.fin) { S.fin.b.sec -= b.c; S.fin.b.cap -= b.c; } }

// ── 創辦人自己嘅錢 ──
const stake = S => S.own / 100 * cap(S), pfv = S => sum(Object.keys(S.me.pf), i => S.me.pf[i].f * K.capN(S, i));
const net = S => stake(S) + S.me.cash + pfv(S) + S.me.lent - S.me.loan;
const PAY = [0, 1, 4], infl = S => 1 + Math.max(0, X.year(S) - 2002) * .035;
const wage = (S, i) => PAY[i === undefined ? S.me.sal : i] * .06 * infl(S) * (1 + Math.max(0, Math.log10(cap(S) / 100)) * 1.2);
const mlog = (S, k, v, x) => { S.me.log.push({ q: S.q, k, v: +v.toFixed(3), x }); if (S.me.log.length > 40) S.me.log.shift(); };
const mine = (S, v, k, x) => { S.me.cash += v; mlog(S, k, v, x); };
function setSal(S, i) { S.me.sal = i; return null; }
// 二手市場買賣自己公司股份：錢入自己袋，唔關公司事
const quiet = S => (S.wk || 0) >= 11;
function meNo(S, p) { if (!S.list) return 'unlisted'; if (S.q - S.list.q < 2) return 'lock'; if (quiet(S)) return 'quiet'; const m = S.me; if (Math.abs((m.mq === S.q ? m.mt : 0) + p) > 5.01) return 'five'; if (p > 0) { if (S.own + p + sum(Object.values(S.sh), x => x) > 95) return 'max'; if (mePay(S, p) > m.cash) return 'mcash'; } else if (S.own + p < 1) return 'own10'; return null; }
const mePay = (S, p) => Math.abs(p) / 100 * K.myCap(S) * Math.exp(imp(p) / 2) * (p > 0 ? 1.005 : .99);
function meTax(S, p) { if (p >= 0) return 0; const got = mePay(S, p), bs = S.me.bs * -p / S.own; return Math.max(0, got - bs) * ptax(S)[1]; }
function meTrade(S, p, soft) { const no = soft ? null : meNo(S, p); if (no) return { no }; const m = S.me, k = mePay(S, p), tx = meTax(S, p), was = S.own; if (p > 0) m.bs += k; else m.bs -= m.bs * -p / S.own; S.own += p; mine(S, p > 0 ? -k : k - tx, p > 0 ? 'buyme' : 'sellme', Math.abs(p)); m.mt = (m.mq === S.q ? m.mt : 0) + p; m.mq = S.q; if (p < 0 && was < 45) rivalIn(S, -p * .4); K.bump(S, (imp(p) + (p > 0 ? .008 : -.012)) * (soft ? .5 : 1), p > 0 ? 'inbuy' : 'insell'); if (!soft) S.hl.push({ k: p > 0 ? 'mbuy' : 'msell', amt: k, f: S.own }); return { k, tx }; }
// 預先公布嘅賣股計劃：一年內每季賣一點，對股價衝擊減半
function setPlan(S, p) { if (!S.list) return 'unlisted'; if (!p) { S.me.plan = null; return null; } if (S.me.plan) return 'busy'; S.me.plan = { p, n: 4 }; S.hl.push({ k: 'plan', f: p }); return null; }
// 股份抵押：最多借持股市值 25%；跌到貸款超過持股市值 45% 就會被強制賣股
const LTV = S => S.list ? .25 : .06, loanRate = S => (base(X.year(S)) + (S.list ? 2.5 : 6)) / 400, loanMax = S => Math.max(0, stake(S) * LTV(S) - S.me.loan), ltv = S => S.me.loan / (stake(S) || 1);
function meBorrow(S, v) { if (v > loanMax(S) + .01) return 'pled'; S.me.loan += v; mine(S, v, 'loan'); return null; }
function meRepay(S, v) { v = Math.min(v, S.me.loan, S.me.cash); if (v <= 0) return 'mcash'; S.me.loan -= v; if (S.me.loan < .005) S.me.loan = 0; mine(S, -v, 'unloan'); return null; }
// 私人錢落公司：入股（按現價換股份）或者借俾公司（免息，公司有錢隨時還）
const eqPct = (S, v) => { const E = cap(S) * (S.list ? 1 : 1); return S.own >= 99.99 ? 0 : (S.own / 100 * E + v) / (E + v) * 100 - S.own; };
// 每季注資上限：平時係市值 2%（細公司最少 $20M），公司冇錢出糧時放寬到 12%。冇上限就可以不停賣股再注資，變相印錢
const injRed = S => S.red > 0 || S.cash < 0, injMax = S => Math.max(0, Math.max(20, cap(S) * (injRed(S) ? .12 : .02)) - (S.me.iq === S.q ? S.me.ia : 0));
function inject(S, v, k) { const m = S.me; if (v > m.cash) return 'mcash'; if (v <= 0) return 'none'; if (v > injMax(S) + .01) return 'injm'; m.ia = (m.iq === S.q ? m.ia : 0) + v; m.iq = S.q; const red = injRed(S); if (k === 'ln') { m.lent += v; pay(S, v, 'debt'); } else { const E = cap(S), p = v / (E + v) * 100; K.dilute(S, p); S.own = Math.min(100, S.own + p); m.bs += v; pay(S, v, 'cap'); } mine(S, -v, k === 'ln' ? 'lend' : 'put'); m.put += v; if (S.list) K.bump(S, Math.min(.05, v / cap(S)), 'inject'); if (v > .02 * cap(S) || red) { S.mor = cl(S.mor + (red ? 5 : 2), 0, 100); S.hl.push({ k: 'inj', amt: v, x: k, r: red ? 1 : 0 }); } return null; }
function back(S, v) { const m = S.me; v = Math.min(v === undefined ? m.lent : v, m.lent, S.cash); if (v <= 0) return 'cash'; m.lent -= v; pay(S, -v, 'debt'); mine(S, v, 'got'); return null; }
// 私人投資其他公司。公司同季買賣過嘅股票，自己唔可以掂
function pbuyNo(S, i, v) { if (!K.listed(S, i)) return 'none'; if (v > S.me.cash) return 'mcash'; if (S.bid.some(b => b.id === i) || S.hl.some(h => (h.k === 'buy' || h.k === 'sell') && h.id === i && !h.my)) return 'conf'; if (((S.me.pf[i] || {}).f || 0) + v / K.capN(S, i) > .05) return 'p5'; const no = K.buyNo(S, i, 0); return no && no.startsWith('law') ? no : null; }
function pbuy(S, i, v) { const no = pbuyNo(S, i, v); if (no) return { no }; const c = K.capN(S, i), d = K.push(S, i, v / c), z = S.me.pf[i] = S.me.pf[i] || { f: 0, paid: 0 }, f = v / c / Math.exp(d / 2) * (.995 - K.duty(i)); z.f += f; z.paid += v; S.flow[i] = (S.flow[i] || 0) + v / c; K.apply(S, K.shockTo(S, i, d, .01)); mine(S, -v, 'pbuy', i); return { d }; }
function psell(S, i, part) { const z = S.me.pf[i]; if (!z) return { no: 'none' }; if (S.bid.some(b => b.id === i) || S.hl.some(h => (h.k === 'buy' || h.k === 'sell') && h.id === i)) return { no: 'conf' }; const f = z.f * part, d = K.push(S, i, -f), got = f * K.capN(S, i) * Math.exp(d / 2) * .995, bs = z.paid * part, tx = Math.max(0, got - bs) * ptax(S)[1]; z.f -= f; z.paid -= bs; if (part >= 1) delete S.me.pf[i]; S.flow[i] = (S.flow[i] || 0) - f; K.apply(S, K.shockTo(S, i, d, .01)); mine(S, got - tx, 'psell', i); return { got, tx }; }
const giftUp = (S, v) => r1(cl(1.7 * Math.log(1 + v / (1.5 * infl(S))), 0, 8));
function gift(S, v) { if (v > S.me.cash) return 'mcash'; if ((S.cd.gift || 0) > S.q) return 'wait:' + (S.cd.gift - S.q); S.rep = cl(S.rep + giftUp(S, v), 0, 100); S.cd.gift = S.q + 4; S.me.gift += v; mine(S, -v, 'gift'); if (v >= 5) S.hl.push({ k: 'gift', amt: v }); return null; }

// ── 現金預測：照而家嘅收支行落去，加埋債務到期同項目完成 ──
function forecast(S, n) {
  const b = X.books(S), P = S.proj.map(p => [X.burn(p), X.eta(S, p)]), o = []; let c = S.cash;
  for (let k = 1; k <= (n || 8); k++) { const free = sum(P, ([v, e]) => e < k ? v * Math.min(1, k - e) : 0), due = S.ln.filter(l => l.due === S.q + k), d = sum(due, l => l.v), dv = Math.max(0, b.sum + free) * DIV[S.dvp]; c += b.sum + free - d - dv; o.push({ q: S.q + k, op: b.sum + free, due: d, dv, c }); }
  return o;
}

// ── 每季 ──
function quarter(S, E, b) {
  init(S); const m = S.me, T = ptax(S), y = X.year(S);
  // 浮息跟市況；銀行額度縮水就要還返多出嘅部分
  const R = rating(S, b); for (const l of S.ln) if (l.k === 'rc') l.r = (R.rate + .004) / 4;
  const rc = S.ln.find(l => l.k === 'rc'), lim = Math.max(R.max * .4, 0); if (rc && rc.v > lim * 1.15 + 1) { if (S.call) { const x = Math.min(rc.v, rc.v - lim); pay(S, -x, 'debt'); rc.v -= x; if (rc.v < .01) S.ln = S.ln.filter(l => l !== rc); S.call = 0; E.push({ t: 'called', x }); S.hl.push({ k: 'call', amt: x }); } else { S.call = 1; E.push({ t: 'call', x: rc.v - lim }); } } else S.call = 0;
  for (const l of S.ln.filter(l => l.due && l.due <= S.q)) {
    if (l.k === 'cb' && S.list && price(S) >= l.st) { const n = l.v / l.st, p = n / (S.shn + n) * 100; K.dilute(S, p); if (S.fin) { S.fin.b.debt -= l.v; S.fin.b.cap += l.v; } S.ln = S.ln.filter(z => z !== l); S.hl.push({ k: 'cbc', amt: l.v, f: p }); E.push({ t: 'conv', x: l.v, p }); }
    else if (S.cash >= l.v) { pay(S, -l.v, 'debt'); S.ln = S.ln.filter(z => z !== l); E.push({ t: 'paid', x: l.v }); }
    else if (l.bad) { S.over = 'cash'; } else { l.bad = 1; l.k = 'bond'; l.due = S.q + 2; l.r = .045; S.def = S.q + 12; S.rep = cl(S.rep - 12, 0, 100); K.bump(S, -.22, 'def'); S.slip.push({ k: 'dflt', q: S.q }); S.hl.push({ k: 'dflt', amt: l.v }); E.push({ t: 'dflt', x: l.v }); }
  }
  for (const l of S.ln) if (l.due && (l.due - S.q === 2 || l.due - S.q === 1) && S.cash + forecast(S, l.due - S.q).slice(-1)[0].op * (l.due - S.q) < l.v && !(l.k === 'cb' && price(S) >= l.st)) E.push({ t: 'due', x: l.v, n: l.due - S.q });
  S.debt = debt(S); if (S.rn !== undefined && S.rn !== R.i && S.q > 8 && debt(S) > 0) S.hl.push({ k: 'rate', x: R.i < S.rn ? 1 : 0, f: R.n }); S.rn = R.i;
  // 股息：由上一季淨利潤派
  const h = S.fin && S.fin.h[S.fin.h.length - 1], np = b.sum; let dv = 0; if (S.dvp && np > 0 && S.cash > np) { dv = np * DIV[S.dvp]; pay(S, -dv, 'div'); mine(S, dv * S.own / 100 * (1 - T[1]), 'div'); if (S.list) K.bump(S, .006 * S.dvp, 'div'); } S.ldv = dv;
  // 人工
  const w = wage(S); if (w && S.cash > w) { pay(S, -w, 'sga', 'corp', 'lead'); mine(S, w * (1 - T[0]), 'sal'); } if (m.sal === 0) S.mor = cl(S.mor + .5, 0, 100); if (m.sal === 2) { S.mor = cl(S.mor - .7, 0, 100); if (S.list && b.sum < 0) K.bump(S, -.012, 'greed'); }
  // 私人投資股息、貸款利息
  const pd = sum(Object.keys(m.pf), i => K.listed(S, i) ? m.pf[i].f * K.capN(S, i) * .003 : 0) * (1 - T[1]); if (pd) mine(S, pd, 'pdiv'); for (const i of Object.keys(m.pf)) if (!K.listed(S, i)) { mine(S, m.pf[i].f * K.capN(S, i) * 1.2 || m.pf[i].paid, 'psell', i); delete m.pf[i]; }
  if (m.loan) { const x = m.loan * loanRate(S); if (m.cash >= x) mine(S, -x, 'mint'); else m.loan += x; }
  if (m.plan && S.list) { if (S.own > m.plan.p + 5) meTrade(S, -m.plan.p, 1); if (--m.plan.n <= 0) m.plan = null; }
  // 追收孖展：先用現金，再強制賣股，直到貸款跌返到持股市值四分一
  if (m.loan && ltv(S) > .45) { const c = Math.min(m.cash, m.loan - stake(S) * .25); if (c > 0) meRepay(S, c); if (ltv(S) > .3) { const V = stake(S), x = Math.min(m.loan, (m.loan - .25 * V) / (1 - .25 / .88)), p = Math.min(S.own - 1, x / .88 / cap(S) * 100); m.bs *= 1 - p / S.own; S.own -= p; m.loan = Math.max(0, m.loan - p / 100 * cap(S) * .88); if (S.own < 45) rivalIn(S, p * .4); K.bump(S, -.06, 'mgn'); S.hl.push({ k: 'mgn', amt: x, f: S.own }); E.push({ t: 'mgn', p, x }); } } else if (m.loan && ltv(S) > .36) E.push({ t: 'mwarn', x: ltv(S) });
  m.h.push(+net(S).toPrecision(5)); if (m.h.length > 40) m.h.shift();
}

// ── 股價點解郁：將市值變動拆返做幾項 ──
function snapVal(S) { S.vp = { p: X.parts(S), os: S.os, cap: cap(S), q: S.q }; S.osl = {}; }
function whyCap(S) {
  const a = S.vp; if (!a) return null; const p = X.parts(S), V = sum(Object.values(a.p.v), x => x) * a.p.m || 1, o = []; for (const k of new Set([...Object.keys(a.p.v), ...Object.keys(p.v)])) { const d = ((p.v[k] || 0) - (a.p.v[k] || 0)) * p.m; if (Math.abs(d) / V > .002) o.push(['v', k, d / V]); }
  for (const k in p.x) { const d = p.x[k] - (a.p.x[k] || 0); if (Math.abs(d) / V > .002) o.push(['v', k, d / V]); }
  if (Math.abs(p.m / a.p.m - 1) > .004) o.push(['v', 'mult', p.m / a.p.m - 1]); if (S.list) for (const k in S.osl || {}) if (Math.abs(S.osl[k]) > .003) o.push(['o', k, S.osl[k]]);
  return { L: o.sort((x, y) => Math.abs(y[2]) - Math.abs(x[2])), was: a.cap, now: cap(S), q: a.q };
}
root.Wal = { use, init, base, rating, RATE, offer, borrow, repay, debt, interest, price, cap, coNo, coPay, coTrade, shrink, setDiv, DIV, swapNo, swapPct, swap, unswap, ptax, stake, pfv, net, wage, PAY, setSal, injMax, meNo, mePay, meTax, meTrade, setPlan, LTV, loanRate, loanMax, ltv, meBorrow, meRepay, eqPct, inject, back, pbuyNo, pbuy, psell, giftUp, gift, forecast, quarter, snapVal, whyCap, quiet };
})(typeof window === 'undefined' ? module.exports : window);
