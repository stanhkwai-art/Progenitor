// 第十四版：科技樹加厚（AI、智能製造、晶片、軟件）同工廠自動化。冇畫面。
// 每項科技都有真實根據（D.TB）同效果（D.EFF）；標住 pj 嘅係推算，現實未做到。
(function (root) {
'use strict';
const D = root.D || (require('./data5.js'), require('./bloc.js'), require('./data.js').D);
const OLD = { P: 0, M: 2, A: 4, E: 6, S: 8, H: 9, I: 10 }; D.BY = { I: 0, F: 2, H: 4, S: 6, E: 8, M: 10, P: 12, A: 14 };
D.BR.F = ['智能製造', 'Smart manufacturing']; D.BL.F = ['car', 'chp', 'spa', 'ai', 'sw'];
for (const k in D.TECH) { const T = D.TECH[k]; T.y = D.BY[T.b] + T.y - OLD[T.b]; }
const T = (id, b, n, x, r, c, g, pre, lk, yr, d, y0) => { D.TECH[id] = { b, n, x, y: D.BY[b] + r, c, g, pre, lk, yr, d }; if (y0) D.TECH[id].y0 = y0; };
// ── 人工智能 ──
T('ml', 'I', ['機器學習', 'Machine learning'], 0, 0, 14, {}, [], [], 1997, ['研究快 4%', 'Research 4% faster']);
T('big', 'I', ['大數據平台', 'Big data platform'], 2, 0, 60, { A: 8 }, ['ml'], [], 2006, ['研究快 5%，軟件收入 +4%', 'Research 5% faster, software income +4%']);
T('spk', 'I', ['語音同翻譯', 'Speech and translation'], 3, 1, 110, { A: 20 }, ['ml'], [], 2011, ['AI 同軟件收入 +5%', 'AI and software income +5%']);
T('gd', 'I', ['生成式設計', 'Generative design'], 4, 1, 180, { A: 30 }, ['big'], ['s3'], 2016, ['所有研發項目快 8%', 'All development 8% faster']);
T('tfm', 'I', ['注意力架構', 'Transformer models'], 5, 0, 240, { A: 55 }, ['a1'], [], 2017, ['AI 收入 +6%，打開大型模型', 'AI income +6%, opens large models'], 2016);
T('rl2', 'I', ['強化學習', 'Reinforcement learning'], 5, 1, 230, { A: 60 }, ['a1'], [], 2016, ['火箭着陸機會 +3%，AI 收入 +5%', 'Landing odds +3%, AI income +5%'], 2013);
T('sci', 'I', ['AI 做科學', 'AI for science'], 7, 1, 420, { A: 110 }, ['rl2', 'a2'], [], 2020, ['研究快 15%', 'Research 15% faster'], 2018);
T('wm', 'I', ['世界模型', 'World models'], 8, 1, 700, { A: 180, E: 90 }, ['hum'], ['h3c'], 2027, ['機械人收入 +20%，可以自己喺陌生地方做嘢', 'Robot income +20%; robots cope in unknown places'], 2024);
T('odc', 'I', ['軌道數據中心', 'Orbital data centres'], 8, 0, 820, { A: 220, E: 120 }, ['a3'], ['net'], 2030, ['有 500 粒衛星以上，AI 收入 +25%', 'With 500+ satellites, AI income +25%'], 2025);
// ── 智能製造 ──
D.TECH.rob = Object.assign(D.TECH.rob, { b: 'F', n: ['工業機械臂', 'Industrial robot arms'], x: 1, y: D.BY.F, c: 45, g: { M: 8 }, pre: ['ltn'], lk: [], yr: 1961, d: ['工廠可以升到自動化一級', 'Plants can reach automation level 1'] });
T('ltn', 'F', ['精益生產', 'Lean production'], 0, 0, 12, {}, [], [], 1990, ['所有工廠產量 +5%', 'All plants make 5% more']);
T('mes', 'F', ['製造執行系統', 'Factory control software'], 2, 1, 65, { M: 10 }, ['ltn'], [], 1992, ['所有工廠產量 +5%', 'All plants make 5% more']);
T('mv', 'F', ['機器視覺檢測', 'Machine vision'], 2, 0, 80, { M: 14, A: 10 }, ['rob'], [], 1981, ['自動化二級；車款隱患 −10%', 'Automation level 2; car faults −10%']);
T('agv', 'F', ['自主搬運車', 'Mobile robots'], 3, 0, 120, { M: 22, A: 18 }, ['mv', 'mes'], [], 2012, ['自動化三級', 'Automation level 3']);
T('cob', 'F', ['協作機械人', 'Collaborative robots'], 4, 0, 150, { M: 30 }, ['rob'], [], 2008, ['所有工廠工人 −8%', 'All plants need 8% fewer workers']);
T('dtw', 'F', ['數碼孿生工廠', 'Factory digital twin'], 4, 1, 210, { M: 40, A: 30 }, ['mes'], ['s3'], 2012, ['自動化改造唔會早過頭；產量 +5%', 'Automation upgrades never come too early; output +5%']);
T('pmt', 'F', ['預測性維修', 'Predictive maintenance'], 5, 1, 260, { M: 55, A: 40 }, ['dtw'], ['ml'], 2015, ['所有工廠產量 +8%', 'All plants make 8% more']);
T('drk', 'F', ['熄燈工廠', 'Lights-out factory'], 5, 0, 330, { M: 75, A: 55 }, ['agv'], ['a1'], 2001, ['自動化四級，夜晚冇人都開工', 'Automation level 4: runs all night unstaffed']);
T('hfac', 'F', ['人形機械人上產線', 'Humanoids on the line'], 7, 0, 560, { M: 120, A: 120 }, ['drk'], ['hum'], 2024, ['自動化五級', 'Automation level 5'], 2022);
T('slf', 'F', ['自我複製工廠', 'Self-building factory'], 8, 0, 800, { M: 190, A: 170 }, ['hfac'], ['a3'], 2034, ['自動化改造平一半；火星建設都用到', 'Automation upgrades cost half; useful on Mars too'], 2027);
// ── 晶片 ──
D.TECH.rad.y = D.BY.H + 1;
T('imm', 'H', ['浸沒式光刻', 'Immersion lithography'], 3, 0, 140, { A: 22, M: 12 }, ['h2c'], [], 2006, ['晶片收入 +6%', 'Chip income +6%']);
T('fin', 'H', ['鰭式電晶體', 'FinFET transistors'], 4, 0, 200, { A: 38, M: 25 }, ['imm'], [], 2011, ['晶片收入 +8%', 'Chip income +8%']);
T('rv', 'H', ['開放指令集', 'Open instruction set'], 4, 1, 110, { A: 20 }, ['h1c'], [], 2010, ['晶片研發平 12%', 'Chip development 12% cheaper']);
T('hbm', 'H', ['高頻寬記憶體', 'High-bandwidth memory'], 5, 1, 250, { A: 55 }, ['fin'], [], 2013, ['AI 收入 +8%', 'AI income +8%']);
T('euv', 'H', ['極紫外光刻', 'EUV lithography'], 6, 0, 460, { A: 100, M: 60 }, ['fin'], [], 2019, ['晶片收入 +12%', 'Chip income +12%']);
T('pho', 'H', ['矽光互連', 'Silicon photonics'], 8, 0, 640, { A: 150 }, ['h4c'], [], 2025, ['AI 同晶片收入 +8%', 'AI and chip income +8%'], 2022);
T('qnt', 'H', ['量子處理器', 'Quantum processor'], 8, 1, 760, { A: 200, M: 80 }, ['hbm'], ['a2'], 2031, ['研究快 12%', 'Research 12% faster'], 2019);
// ── 軟件 ──
T('saas', 'S', ['訂閱軟件', 'Software as a service'], 1, 0, 35, { A: 4 }, ['s1'], [], 1999, ['軟件收入 +6%', 'Software income +6%']);
T('agl', 'S', ['敏捷開發', 'Agile development'], 1, 1, 40, { A: 6 }, ['s1'], [], 2001, ['所有研發項目快 4%', 'All development 4% faster']);
T('ops', 'S', ['持續部署', 'Continuous delivery'], 3, 1, 120, { A: 22 }, ['s2', 'agl'], [], 2009, ['軟件收入 +6%', 'Software income +6%']);
T('ota', 'S', ['遙距更新', 'Over-the-air updates'], 5, 0, 220, { A: 45 }, ['s2'], [], 2012, ['車款隱患 −15%，汽車需求 +4%', 'Car faults −15%, car demand +4%']);
T('sec', 'S', ['零信任資安', 'Zero-trust security'], 5, 1, 230, { A: 50 }, ['ops'], [], 2014, ['軟件收入 +6%，聲譽每年 +2', 'Software income +6%, reputation +2 a year']);
T('cpl', 'S', ['AI 編程助手', 'AI coding assistant'], 7, 1, 420, { A: 110 }, ['ops'], ['a2'], 2021, ['所有研發項目快 12%', 'All development 12% faster'], 2020);
// 拆細咗嘅科技，原本嗰項減返研究點
Object.assign(D.TECH.a1, { pre: ['ml'], c: 185 }); Object.assign(D.TECH.a2, { pre: ['tfm'], c: 330 }); Object.assign(D.TECH.hum, { x: 6, y: D.BY.I + 1 }); D.TECH.cast.pre = ['rob', 'b3']; D.TECH.cast.lk = D.TECH.cast.lk.filter(p => p !== 'rob'); D.TECH.h4c.pre = ['h3c', 'fin'];

D.EFF = { ml: { rnd: .04 }, big: { rnd: .05, sw: .04 }, spk: { ai: .05, sw: .05 }, gd: { spd: .08 }, tfm: { ai: .06 }, rl2: { land: .03, ai: .05 }, sci: { rnd: .15 }, wm: { bot: .2 }, odc: { orb: .25 }, ltn: { out: .05 }, mes: { out: .05 }, mv: { flt: .1 }, cob: { wk: .08 }, dtw: { out: .05 }, pmt: { out: .08 }, imm: { chp: .06 }, fin: { chp: .08 }, rv: { dchp: .12 }, hbm: { ai: .08 }, euv: { chp: .12 }, pho: { ai: .08, chp: .08 }, qnt: { rnd: .12 }, saas: { sw: .06 }, agl: { spd: .04 }, ops: { sw: .06 }, ota: { flt: .15, car: .04 }, sec: { sw: .06, rep: .5 }, cpl: { spd: .12 } };
let memo = null, mk = null, mn = -1;
const eff = (S, k) => { const c = Object.keys(S.tech).length; if (mk !== S || mn !== c) { mk = S; mn = c; memo = {}; for (const t in S.tech) for (const e in D.EFF[t] || {}) memo[e] = (memo[e] || 0) + D.EFF[t][e]; } return (memo[k] || 0) + (k === 'ai' && S.sats >= 500 ? memo.orb || 0 : 0); };

// ── 工廠自動化 ──
// 每條製造線一個等級。要有對應科技；經驗未夠就硬上會跌入「生產地獄」（參考 2018 年電動車廠過度自動化）
const LN = { car: ['car', 'batt'], chp: ['fab'], spa: ['rock', 'part'] }, OF = {}; for (const l in LN) for (const b of LN[l]) OF[b] = l;
const AU = [null, { t: 'rob', n: ['機械臂', 'Robot arms'], x: 2 }, { t: 'mv', n: ['視覺檢測', 'Machine vision'], x: 6 }, { t: 'agv', n: ['自主物流', 'Self-driving logistics'], x: 11 }, { t: 'drk', n: ['熄燈生產', 'Lights-out running'], x: 18 }, { t: 'hfac', n: ['人形機械人班組', 'Humanoid crews'], x: 26 }];
const OUT = [1, 1.15, 1.35, 1.6, 2, 2.7], WK = [1, .84, .68, .52, .35, .18], CU = [0, .03, .06, .1, .15, .21], PW = [1, 1.08, 1.16, 1.28, 1.45, 1.65], CK = [0, 1, 1.7, 2.6, 4.2, 7], BASE = { car: 9, chp: 45, spa: 7 };
const F = root.Fin || require('./fin.js').Fin; let X = null, K = null; const use = (x, k) => { X = x; K = k; };
function init(S) { if (S.au) return; S.au = {}; for (const l in LN) S.au[l] = { lv: 0, x: 0 }; if (S.tech.rob && S.q > 1) { for (const l in LN) if (X.live(S, LN[l][0]).length) S.au[l] = { lv: 1, x: 6 }; } if (S.tech.a1 && !S.tech.ml) S.tech.ml = S.q; if (S.tech.a2 && !S.tech.tfm) S.tech.tfm = S.q; if (S.tech.rob && !S.tech.ltn) S.tech.ltn = S.q; if (S.tech.h4c && !S.tech.fin) { S.tech.fin = S.q; S.tech.imm = S.q; } mk = null; }
const A = (S, l) => S.au && S.au[l] || { lv: 0, x: 0 }, busy = a => a.rd > 0;
const dip = a => busy(a) ? a.hell ? .62 : .88 : 1;
const out = (S, l) => OUT[A(S, l).lv] * dip(A(S, l)) * (1 + eff(S, 'out')), cut = (S, l) => CU[A(S, l).lv], wk = (S, b) => (OF[b] ? WK[A(S, OF[b]).lv] : 1) * (1 - eff(S, 'wk')), pw = (S, b) => OF[b] ? PW[A(S, OF[b]).lv] : 1;
const size = (S, l) => LN[l].reduce((a, b) => a + X.live(S, b).reduce((z, x) => z + (x.p.lv > 1 ? 3 : 1) * (b === LN[l][0] ? 1 : .6), 0), 0);
const own = S => ['o_1', 'o_2', 'o_3'].filter(k => S.parts[k]).length;
const cost = (S, l, tr) => Math.round(BASE[l] * CK[A(S, l).lv + 1] * Math.max(1, size(S, l)) * (1 + Math.max(0, X.year(S) - 2005) * .03) * (1 - .15 * own(S)) * (S.tech.slf ? .5 : 1) * (tr ? 1.25 : 1));
const early = (S, l) => { const a = A(S, l), N = AU[a.lv + 1]; return !!N && !S.tech.dtw && a.x < N.x; };
function no(S, l, tr) { const a = A(S, l), N = AU[a.lv + 1]; if (!N) return 'max'; if (busy(a)) return 'wait:' + a.rd; if (!size(S, l)) return 'none'; if (!S.tech[N.t]) return 'tech:' + N.t; return cost(S, l, tr) > S.cash ? 'cash' : null; }
// tr：同時出錢幫工人轉職，唔會影響士氣同當地關係
function go(S, l, tr) { const n = no(S, l, tr); if (n) return n; const a = S.au[l], c = cost(S, l, tr), e = early(S, l); F.pay(S, -c, 'ppe', l); a.lv++; a.rd = e ? 4 : 2; a.hell = e ? 1 : 0; if (!tr) { S.mor = Math.max(0, S.mor - 5); for (const x of X.live(S, LN[l][0])) { const y = X.ctry(x.c); S.rel[y] = Math.max(0, S.rel[y] - 3); } } S.hl.push({ k: 'auto', x: l, f: a.lv, r: e ? 1 : 0, tr: tr ? 1 : 0, amt: c }); return null; }
function quarter(S, b, E) { init(S); const on = { car: b.cars.n > 0, chp: b.L.chp.rev > 0, spa: X.live(S, 'rock').length + X.live(S, 'part').length > 0 && (S.st.ok + S.st.fail > 0 || S.proj.some(p => p.c)) }; for (const l in LN) { const a = S.au[l]; if (on[l]) a.x++; if (a.rd > 0 && !--a.rd) { E.push({ t: 'auto', l, lv: a.lv }); if (a.hell) { a.x += 6; a.hell = 0; } } } if (eff(S, 'rep')) S.rep = Math.min(100, S.rep + eff(S, 'rep')); }

root.Aut = { use, init, eff, LN, AU, OUT, WK, CU, PW, out, cut, wk, pw, cost, early, no, go, quarter, size, own, A, dip };
if (typeof module !== 'undefined') module.exports = { Aut: root.Aut };
})(typeof window === 'undefined' ? global : window);
