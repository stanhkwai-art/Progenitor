// 介面一：共用工具、頂欄、部門列、地圖行動環、城市地盤。ui1 至 ui3 共用同一個頂層範圍。
'use strict';
const { D, Sim: M, Mkt: K, View: V, SPR, ICO } = window, $ = s => document.getElementById(s);
const KEY = 'burn-corp-1', LK = 'burn-lang', AW = 2048, AH = 2912;
let L = 0; try { L = localStorage.getItem(LK) === 'en' ? 1 : 0; } catch (e) { }
const t = (z, e) => L ? e : z, n = a => a[L], low = a => L ? /^[A-Z]{2}/.test(a[1]) ? a[1] : a[1][0].toLowerCase() + a[1].slice(1) : a[0];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let S = null, busy = 0, arm = null, aim = null, feed = [], notes = [], nid = 1, W = null, tab = {}, pos = null, ps = null, NEW = null;
let saveBad = 0, warnAt = 0;
// 儲存失敗唔可以靜靜地過：出提示，每分鐘最多一次
const save = () => { if (!S) return; try { localStorage.setItem(KEY, JSON.stringify(S)); saveBad = 0; } catch (e) { saveBad = 1; if (Date.now() - warnAt > 6e4) { warnAt = Date.now(); note('bad', 'warn', t('進度儲存唔到！', 'Your game is not being saved!'), t('撳呢度匯出，咁閂頁都唔會冇咗', 'Tap here to export it so you do not lose it'), 'win:saves'); } } };
const $m = v => { const a = Math.abs(v), s = v < -.04 ? '−$' : '$'; return a >= 1e5 ? s + (a / 1e3).toFixed(0) + 'B' : a >= 1e4 ? s + (a / 1e3).toFixed(1) + 'B' : a >= 1e3 ? s + (a / 1e3).toFixed(2) + 'B' : a >= 20 || a < .05 ? s + Math.round(a) + 'M' : s + a.toFixed(1).replace(/\.0$/, '') + 'M'; };
const sg = v => (v > .04 ? '+' : '') + $m(v), nn = v => Math.round(v).toLocaleString(), pc = x => Math.round(x * 100) + '%', cn = c => n(D.CITY[c].n), cnc = c => cn(c) + t('・', ', ') + n(D.CTRY[M.ctry(c)].n);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WM = [0, 5, 9, 13];
// 年、月、星期：一季三個月，分別有 5、4、4 個星期
const date = (q, w) => { const y = 2002 + Math.floor(q / 4), k = (w || 0) < 5 ? 0 : w < 9 ? 1 : 2, m = q % 4 * 3 + k; return (L ? `${MON[m]} ${y}` : `${y} 年 ${m + 1} 月`) + (w === undefined ? '' : L ? `, wk ${w - WM[k] + 1}` : `第 ${w - WM[k] + 1} 週`); };
const now = () => date(S.q, S.wk || 0);
const dur = k => { const m = Math.max(1, Math.round(k * 3)); return m >= 24 && m % 12 === 0 ? t(`${m / 12} 年`, `${m / 12} years`) : t(`${m} 個月`, m === 1 ? '1 month' : `${m} months`); };
const wks = w => w < 9 ? t(`${w} 個星期`, w === 1 ? '1 week' : `${w} weeks`) : dur(w / 13), till = q => wks(Math.max(1, (q - S.q) * 13 - (S.wk || 0)));
// 圖：sp 用圖集，ic 係白色圖示
const ic = (k, s, d) => `<img class="ic${d ? ' dk' : ''}" src="${ICO[k] || ICO.star}" width="${s}" height="${s}" alt="">`;
const sp = (k, s) => { const q = SPR[k]; if (!q) return ic(k, s, 1); const z = s / Math.max(q[2], q[3]); return `<i class="sp" style="width:${s}px;height:${s}px"><i style="width:${q[2] * z}px;height:${q[3] * z}px;background-position:${-q[0] * z}px ${-q[1] * z}px;background-size:${AW * z}px ${AH * z}px"></i></i>`; };
const face = (f, k, s) => `<i class="fc ${k}" style="width:${s}px;height:${s}px">${sp('f' + f, s * 1.02)}</i>`;
const bar = (v, c) => `<i class="mt"><i style="width:${Math.max(0, Math.min(100, v * 100))}%;background:${c || '#2f6f8f'}"></i></i>`;
const btn = (a, x, h, no, cls) => `<button class="b ${cls || ''} ${no ? 'no' : ''}" data-a="${a}" data-x="${x === undefined ? '' : x}" ${no ? `aria-disabled="true" title="${esc(why(no))}"` : ''}>${h}</button>`;

const UN = { ceo: ['創辦人', 'Founder'], eng: ['工程主管', 'Engineering lead'], sal: ['商務主管', 'Commercial lead'], law: ['政府關係總監', 'Government affairs'] };
const uName = u => u.k === 'ceo' ? S.fd.name : n(D.NAMES[u.nm]), uRole = u => u.k === 'ceo' ? n(UN.ceo) : n(D.LEAD[u.sp].n);
const FN = { vc: ['創投基金', 'Venture capital'], ipo: ['上市集資', 'Go public'], bond: ['發行債券', 'Issue bonds'], swf: ['主權基金', 'Sovereign fund'] };
const FD = { vc: ['賣出股份換現金', 'Sell shares for cash'], ipo: ['喺交易所賣股份，之後可以再增發', 'Sell shares on the exchange; issue more later'], bond: ['借錢唔使讓股，但每季 2% 利息', 'No shares given up, but 2% interest a quarter'], swf: ['大額投資，但兩年內要完成一個目標，否則再輸 8% 股份', 'Big cheque, but reach a goal within two years or lose another 8%'] };
const DK = { land: ['免費地皮', 'Free land'], util: ['水電優惠', 'Power and water'], tax: ['稅務優惠', 'Tax break'], grant: ['現金資助', 'Cash grant'] };
const DX = { land: ['三塊地免費', 'Three plots at no cost'], util: ['額外 45 MW 電同 30 水，水電費平四成', 'Extra 45 MW and 30 water, bills 40% cheaper'], tax: ['八年利得稅減六成', 'Profit tax cut 60% for eight years'], grant: ['即時收現金', 'Cash today'] };
const EV = { dry: ['旱災，供水減半', 'Drought: water halved'], grid: ['電網緊張，供電減四成', 'Grid strain: power down 40%'], port: ['港口罷工，貨運停頓', 'Port strike: shipments halted'], strike: ['員工罷工，產能大跌', 'Staff strike: output slumps'] };

const WHY = {
  cash: ['唔夠錢', 'Not enough cash'], own: ['外國公司唔可以喺度買地', 'Foreign firms cannot buy land here'], taken: ['已經有嘢', 'Already occupied'], one: ['唔可以拆或者重複起', 'Cannot duplicate or remove this'], where: ['唔可以起喺呢類地方', 'Cannot be built at this kind of site'], land: ['要先買地', 'Buy the plot first'], max: ['已經去到上限', 'Limit reached'], slot: ['方針位滿咗', 'No free policy slot'],
  seat: ['冇座位，要起辦公樓或者研究所', 'No seats: build an office or lab'], pool: ['當地人才請晒，可以起宿舍或者去第二個城市', 'Local talent is used up: build housing or try another city'], none: ['冇晒', 'None left'], busy: ['做緊', 'Already under way'], sup: ['外購零件，唔使研發', 'Bought in, no development'], noeng: ['呢個城市冇得閒嘅工程師', 'No free engineers in this city'],
  stand: ['今季試車台用晒', 'Test stands are full this quarter'], stand0: ['要先起試車台', 'Build a test stand first'], miss: ['未揀齊零件', 'Pick every part first'], dev: ['整合項目未完成', 'Integration is not finished'], pad2: ['要二級發射台', 'Needs a level 2 pad'], power: ['發射場水電不足', 'Site lacks power or water'], weak: ['火箭載重唔夠', 'Rocket too small'], caps: ['要合適嘅太空艙', 'Needs the right capsule'],
  ice: ['要先派探測船搵到冰', 'Send a probe to find ice first'], own15: ['你嘅持股太少', 'You own too little to sell more'], debt: ['借貸額度用盡', 'Credit limit reached'], store: ['倉庫唔夠位', 'Not enough storage'], done: ['今季做過', 'Already done'], here: ['已經喺度', 'Already here'], rk: ['要先發射台上嘅火箭', 'Launch the rocket first'], data: ['數據未夠', 'Not enough data'], refurb: ['翻新緊，下季先飛得', 'Being refurbished until next quarter'],
  tender: ['持股過三成就要全面收購', 'Above 30% you must bid for the whole company'], fund40: ['投資唔可以多過公司資產四成，否則會被當成投資基金監管', 'Investments may not exceed 40% of the company, or it is regulated as a fund'], five: ['每季最多買賣自己 5%', 'At most 5% of your own shares a quarter'], unlisted: ['上市之後先可以買賣自己公司', 'Your own shares trade only after listing'], alty: ['呢門業務已經有同類合作', 'This business already has a deal of that type'], cond: ['仲有條件未達到', 'Some conditions are not met'], own10: ['你已經冇乜股份可以賣', 'You have almost no shares left to sell'], list: ['要先上市', 'List the company first'], small: ['規模未達交易所門檻', 'Below the exchange’s minimum size'], ipoq: ['公司要營運滿兩年', 'The company needs two years of operations'], ipor: ['產品要賣到錢先：年收入要有 2,000 萬', 'Sell something first: revenue must reach $20M a year'], phone: ['要先研發手機直連衛星', 'Develop a direct-to-phone satellite first'], svc: ['未有衛星網', 'No satellite network yet'], cnonly: ['只限中國公司', 'Chinese companies only'], float: ['集資額太細，未達公眾持股要求', 'Too small an offer for the public float rule'], rival: ['你已經做緊佢死對頭生意', 'You already supply its bitter rival']
};
function why(x) {
  if (!x) return ''; const [k, v] = String(x).split(':'); if (WHY[k]) return n(WHY[k]);
  switch (k) {
    case 'tech': return t('要先研發「', 'Needs ') + n(D.TECH[v].n) + t('」', '');
    case 'law': return n(D.LAW[v]);
    case 'line': return t('要先開設', 'Open this division first: ') + n(D.LINE[v].n) + t('部門', '');
    case 'link': return t('要連接「', 'Needs a link to ') + n(D.TECH[v].n) + t('」：自己研發、結盟或者買專利', ': research it, find an ally or buy a licence');
    case 'pro': return t('要先請', 'Hire first: ') + n(D.PRO[v].n);
    case 'gen': return t(`要第 ${v} 代產品`, `Needs a generation ${v} product`);
    case 'rep': return t('聲譽要 ', 'Needs reputation ') + v;
    case 'rel': return t('同當地政府關係要 ', 'Needs government relations of ') + v;
    case 'wait': return t('要再等 ', 'Wait ') + dur(+v);
    case 'win': return t('窗口未開，下次 ', 'Window closed, next ') + date(M.nextWin(v, S.q));
    case 'val': return t('估值要到 ', 'Needs a valuation of ') + $m(+v);
    case 'year': return t('要到 ', 'Not before ') + v + t(' 年', '');
    case 'unit': return t('要', 'Needs ') + v.split(',').map(u => n(UN[u])).join(t('或', ' or ')) + t('，今季冇人得閒', ', nobody free this quarter');
  } return x;
}
const AN = { push: ['推廣市場', 'Grow market'], poach: ['挖角', 'Poach staff'], repay: ['還債', 'Repay debt'], unpledge: ['贖回股份', 'Redeem shares'], pledge: ['抵押股份', 'Pledge shares'], spin: ['分拆衛星網', 'Spin off satellites'], lobby: ['政府公關', 'Lobby'], boost: ['親身督工', 'Push projects'], move: ['調去呢度', 'Move here'], site: ['進入地盤', 'Open site'], go: ['發射', 'Launch'], ipo: ['申請上市', 'Go public'] };
const faithT = f => t(`上次集資後進展少，投資者只肯出 ${pc(f)}。做到新產品、科技或者里程碑先會加返`, `Little progress since your last round, so investors offer ${pc(f)} of the usual sum. New products, technology or milestones restore it`);
const actName = a => { const [k, v] = a.id.split(':'); return k === 'sign' ? n(a.n) : k === 'fund' ? n(FN[a.fd.f]) : k === 'deal' ? n(DK[v]) : k === 'route' ? n(D.MAT[a.m].n) + ' ×' + a.num : n(AN[k]); };
const actIc = a => ({ job: 'p_sat', cash: 'coin', repay: 'coin', pledge: 'lock', spin: 'p_sat', lobby: 'c_gov', push: 'flag', deal: 'hand', route: a.m && 'm_' + a.m, boost: 'gear', poach: 'people', move: 'pointer', site: 'hq1', rk: 'r_m_al' }[a.ic]);
function actInfo(a, c) {
  const k = a.id.split(':')[0], C = D.CITY[c];
  if (k === 'sign') { const J = D.JOB[a.j.k]; return t('目的地：', 'To: ') + n(D.ORB[J.to].n) + t(`，要載 ${J.t} 噸，三年內完成`, `, ${J.t} t, within 12 quarters`) + (J.adv ? t('。簽約即收 ', '. Upfront ') + $m(J.adv) : '') + (a.j.riv ? t('。同', '. Bidding against ') + n(D.RIV[a.j.riv].n) + t(' 競投，勝算 ', ', odds ') + pc(a.od) : ''); }
  if (k === 'fund') return (a.fd.ft && a.fd.ft < .99 ? faithT(a.fd.ft) + t('。', '. ') : '') + n(FD[a.fd.f]) + (a.fd.pct ? t(`。讓出 ${a.fd.pct}% 股份`, `. Gives up ${a.fd.pct}%`) : '');
  if (k === 'deal') return n(DX[a.dk]) + t(`。條件：兩年內呢度要有 ${a.req} 個員工，做唔到要賠錢兼傷關係`, `. In return, employ ${a.req} people here within two years or pay it back and lose goodwill`);
  if (k === 'route') return t(`三年合約，每季 ${a.num} 單位，每單位 ${$m(a.p)}（市價 ${$m(M.price(S, a.m))}）。鎖定價錢，之後跌價都要照付`, `Three-year contract, ${a.num} units a quarter at ${$m(a.p)} each (market ${$m(M.price(S, a.m))}). The price is fixed even if the market falls`);
  switch (k) {
    case 'push': return n(D.REG[C.r].n) + t(` 勢力 +${a.g}%，先搶空白，再搶對手。每季會自然流失少少`, ` influence +${a.g}%, from open market first, then rivals. It fades a little each quarter`);
    case 'poach': return t('搶', 'Takes staff from ') + n(D.RIV[a.o].n) + t('嘅人：得到研究數據，對手停半年', ': data for you, and the rival stalls six months');
    case 'repay': return t('以後冇利息', 'No more interest');
    case 'unpledge': return t('還錢攞返股份', 'Pay back and get your shares back');
    case 'pledge': return t('用自己股份借錢，唔使讓股。但估值跌四成就會被強制平倉', 'Borrow against your own shares. If the valuation falls 40% they are sold');
    case 'spin': return t('賣三成衛星網，即刻收現金，之後收入少三成', 'Sell 30% of the satellite business: cash now, 30% less income later');
    case 'lobby': return n(D.CTRY[a.cy].n) + t(' 關係 +12。關係好先傾到優惠，競投亦易贏', ' relations +12. Better terms and better bids');
    case 'boost': return t('呢個城市所有項目即刻推進 12%', 'All projects in this city jump 12% ahead');
    case 'move': return t('主管要喺項目所在城市先有加成', 'Leads only help projects in the city they are in');
    case 'site': return t('買地、起廠、請人、睇水電', 'Buy land, build, hire, and manage power and water');
    case 'ipo': return t('睇門檻、揀集資規模，再遞交申請', 'Check the requirements, choose a size and apply');
    case 'go': return t('揀貨物同目的地', 'Pick a payload and destination');
  } return '';
}

// ── 主畫面 ──
const DEP = [['proj', 'gear', ['項目', 'Projects'], '#8a4b2a'], ['parts', 'puzzle', ['零件', 'Parts'], '#3f5f8f'], ['tech', 'flask', ['科技', 'Tech'], '#2c7a78'], ['prod', 'cart', ['業務', 'Business'], '#2f7d4f'], ['trade', 'home', ['貿易', 'Trade'], '#7a6420'], ['fin', 'coin', ['財務', 'Finance'], '#4a5a2a'], ['ppl', 'people', ['人事', 'People'], '#7a4a7a'], ['pol', 'book', ['方針', 'Policy'], '#5a4a9a'], ['goals', 'trophy', ['目標', 'Goals'], '#9a3a2a'], ['stock', 'chart', ['股市', 'Stocks'], '#1f5c66'], ['paper', 'news', ['報紙', 'News'], '#6b6252']];
const openTech = () => !S.res && Object.keys(D.TECH).some(k => !M.techNo(S, k));
function hud() {
  if (!S) return; V.S = S; V.lang = L; V.moved = 1; document.documentElement.lang = L ? 'en' : 'zh-Hant-HK'; document.title = t('開創者', 'Progenitor');
  const b = M.books(S), site = V.layer === 'site'; if (!ps || !S.eng[ps]) ps = Object.keys(S.eng).sort((a, z) => S.eng[z] - S.eng[a])[0];
  $('bar').innerHTML = `<div class="d">${innerWidth < 560 && (S.step || "q") === "q" ? date(S.q) : now()}</div><button class="st" data-a="win" data-x="fin" title="${t('資金', 'Cash')}">${ic('coin', 20)}<b class="${S.cash < 0 ? 'dn' : ''}">${$m(S.cash)}</b><small class="${b.sum < 0 ? 'dn' : 'up'}">${sg(b.sum)}</small></button><button class="st me9" data-a="win" data-x="wal" title="${t('我自己嘅錢', 'My own money')}">${face(S.fd.face, 'ceo', 26)}<b>${$m(S.me.cash)}</b></button><button class="st rd" data-a="win" data-x="tech" title="${t('研究點', 'Research')}">${ic('flask', 20)}<b>${nn(S.rp)}</b><small>+${M.research(S).toFixed(1)}</small></button><div class="st rep" title="${t('聲譽', 'Reputation')}">${ic('star', 19)}<b>${Math.round(S.rep)}</b></div><button class="st mor" data-a="win" data-x="ppl" title="${t('士氣', 'Morale')}">${ic('people', 19)}<b class="${S.mor < 35 ? 'dn' : ''}">${Math.round(S.mor)}</b></button><div class="st own" title="${t('你嘅持股', 'Your shares')}"><small>${t('持股', 'Own')}</small><b>${Math.round(S.own)}%</b></div><span class="gap"></span><button class="st lg lng" data-a="lang">${L ? '中' : 'EN'}</button><button class="st lg" data-a="win" data-x="menu" aria-label="${t('選單', 'Menu')}">${ic('menu', 20)}</button>`;
  const cnt = { proj: S.proj.length, tech: openTech() ? '!' : 0, pol: S.doc.length < M.docSlots(S) ? '!' : 0, goals: S.jobs.filter(j => j.o === 'me').length, paper: dcount(), stock: S.list && K.danger(S) ? '!' : S.ord.filter(o => !o.on).length, ppl: S.raid ? '!' : 0 };
  $('dock').innerHTML = DEP.map(([k, i, x, c]) => `<button data-a="win" data-x="${k}" class="${W === k ? 'on' : ''}" style="--c:${c}" aria-pressed="${W === k}">${ic(i, 26)}<span>${n(x)}</span>${cnt[k] ? `<em>${cnt[k]}</em>` : ''}</button>`).join('');
  const hp = !aim && !busy && !W && advice(); V.hint = hp && hp.c || null; $('tip').innerHTML = hp ? `<small>${t('今季可以做', 'This quarter')}</small>` + advAll().map((h, i) => `<button data-a="hint" data-x="${i}"><i></i><span>${h.t}</span></button>`).join('') : '';
  const Ls = aim ? M.loads(S, aim.c, aim.i).filter(x => !x.no) : [], ct = { orbit: Ls.filter(x => !D.BODY[x.to]).length, solar: Ls.filter(x => D.BODY[x.to]).length };
  $('layers').innerHTML = [['solar', t('行星', 'Planets')], ['orbit', t('軌道', 'Orbit')], ['earth', t('地球', 'Earth')], ['site', t('地盤', 'Sites')]].map(([k, x]) => `<button class="${V.layer === k ? 'on' : ''}" data-a="layer" data-x="${k}" aria-pressed="${V.layer === k}">${x}${aim && ct[k] ? `<em>${ct[k]}</em>` : ''}</button>`).join('');
  $('tray').hidden = !!aim || site; $('tray').innerHTML = S.un.map(u => { const s = M.spent(S, u), a = esc(uName(u)) + ' ' + uRole(u); return `<button class="${s ? 'off' : ''} ${V.unit === u.id ? 'on' : ''}" data-a="unit" data-x="${u.id}" title="${a}" aria-label="${a}${s ? t('（已行動）', ' (used)') : ''}">${face(u.f, u.k, 46)}</button>`; }).join('');
  const id = S.un.filter(u => !M.spent(S, u) && u.k !== 'eng').length; $('turn').hidden = !!aim; $('turn').innerHTML = `<div class="stp" role="group" aria-label="${t('每次行幾耐', 'Time per turn')}">${[['w', t('星期', 'Week')], ['m', t('月', 'Month')], ['q', t('季', 'Quarter')]].map(([k, x]) => `<button class="${(S.step || 'q') === k ? 'on' : ''}" data-a="step" data-x="${k}" aria-pressed="${(S.step || 'q') === k}">${x}</button>`).join('')}</div><button class="go" data-a="end" ${busy ? 'disabled' : ''}>${{ w: t('下一星期', 'Next week'), m: t('下一個月', 'Next month'), q: t('下一季', 'Next quarter') }[S.step || 'q']}<small>${id ? t(`${id} 人未行動`, `${id} idle`) : t('全部行動咗', 'All done')}</small></button>`;
  document.body.className = [V.sel ? 'sel' : '', aim ? 'aim' : '', site ? 'site' : '', W ? 'win' : '', notes.length ? 'msg' : ''].join(' ');
  marks(); ring(); aiming(); info(); feeds(); side(); draw();
}
// 下一步提示：由目前狀態推斷，唔係固定教學
// 今季可以做嘅事，由急到慢；畫面只顯示頭三項
const DN1 = { P: ['推力數據', 'thrust data'], M: ['物料數據', 'materials data'], A: ['航電數據', 'avionics data'], E: ['能源數據', 'energy data'] };
function* advs() {
  const idle = k => S.un.some(u => !M.spent(S, u) && u.k === k), av = (c, id) => { const a = M.acts(S, c).find(x => x.id === id); return a && !a.no; };
  const h = S.fd.home, hs = M.site(S, h), b = M.books(S), P = S.parts, ready = S.veh.some(v => v.ok), pads = M.pads(S), rk = pads.find(x => x.p.rk && !x.p.rk.wait);
  if (idle('ceo') && S.cash < 25 - b.sum * 2.5) { const c = ['sfo', 'nyc', 'hkg', 'ruh', 'sin', 'lon'].find(c => av(c, 'fund')); if (c) yield { t: t(`錢就用完，派創辦人去${cn(c)}集資`, `Cash is low: raise money in ${cn(c)}`), c }; }
  if (hs.k < .9) yield { t: t('總部水電唔夠，去地盤加電廠或者淨水廠', 'Headquarters lacks power or water. Add a plant'), s: h };
  if (rk) yield { t: t('火箭準備好，撳發射場', 'Rocket ready: tap the launch site'), c: rk.c };
  const fp = !rk && !S.goal.orbit && pads.find(x => !x.p.rk && S.veh.some(v => !M.makeNo(S, x.c, x.i, v))); if (fp) yield { t: t(`去${cn(fp.c)}裝嵌火箭，試飛一次`, `Assemble a rocket at ${cn(fp.c)} and try a flight`), s: fp.c };
  const tk = openTech() && sugT(); if (tk) yield { t: t('研究：', 'Research: ') + n(D.TECH[tk].n), w: 'tech', k: tk };
  const p = { spa: ['e_k1'], car: ['b_1', 'm_1', 'y_1'], sw: ['w_1'], chp: ['x_1'], ai: ['w_1'] }[S.core].find(i => !P[i] && !M.partNo(S, i));
  if (p && !S.proj.some(z => z.part === p) && S.proj.length < 3 && hs.idle > 4) yield { t: t('開一個研發項目：', 'Start a project: ') + n(D.PART[p].n), w: 'parts', f: D.PART[p].fam };
  { const m = K.need(S, S.core).find(x => x.on && !x.have); if (m && S.cash > K.huntCost(S, m.k) * 3) yield { t: t('你缺', 'You lack a ') + low(D.PRO[m.k].n) + t('，去請一個', ': hire one'), w: 'ppl', f: 'need' }; }
  if (P.b_1 && P.m_1 && P.y_1 && !S.cars.length) yield { t: t('零件齊，設計第一架車', 'Parts are ready. Design your first car'), w: 'parts', f: 'car' };
  if (P.e_k1 && P.h_al && P.a_1 && !S.veh.length) yield { t: t('零件齊，設計第一枚火箭', 'Parts are ready. Design your first rocket'), w: 'parts', f: 'rkt' };
  // 瓜加林平，但水電少，只夠起步；錢夠就直接去卡納維拉爾角
  const need = c => M.landCost(S, c) + M.bldCost(S, 'pad'), big = c => S.cash > need(c) + 12;
  if (ready && !M.mine(S, 'pad').length) { const c = K.isCN(S) ? 'wen' : K.co(S) === 'in' ? 'shr' : !M.ownNo(S, 'cap') && big('cap') ? 'cap' : 'kwa'; yield { t: t(`去${cn(c)}買地起發射台`, `Buy land at ${cn(c)} and build a launch pad`), s: c }; }
  if (M.mine(S, 'pad').length && M.mine(S, 'pad').every(x => x.c === 'kwa') && M.site(S, 'kwa').k < .9 && !M.ownNo(S, 'cap') && S.cash > need('cap') * 1.5) yield { t: t('瓜加林水電唔夠大火箭用，去卡納維拉爾角加個發射台', 'Kwajalein lacks power for bigger rockets. Add a pad at Cape Canaveral'), s: 'cap' };
  // 增長：座位滿就起研究所或者辦公室；有客冇貨就加產能
  const bld = (k, m) => { const c = M.bldCost(S, k, 1, h), L0 = M.landOf(S, h), own = L0.some(x => x.o === 'me' && !x.b), fr = own || L0.some(x => !x.o); return fr && !M.canBuild(S, h, k) && !L0.some(x => x.b === k && x.left) && S.cash > (c + (own ? 0 : M.landCost(S, h))) * m; };
  if (S.core === 'car' && b.cars.cap && b.cars.want > b.cars.cap * 1.25 && b.cars.m > 0 && bld('car', 2)) yield { t: t(`有客冇車交：每季想買 ${nn(b.cars.want * 1000)} 架，只造到 ${nn(b.cars.cap * 1000)} 架。起多間車廠`, `Buyers want ${nn(b.cars.want * 1000)} cars a quarter and you can build ${nn(b.cars.cap * 1000)}. Add a factory`), s: h };
  if (S.core === 'sw' && b.L.sw.g && b.L.sw.want > b.L.sw.cap * 1.2 && bld('off', 2)) yield { t: t('軟件有人買但唔夠人手，起多棟辦公室', 'Demand for your software exceeds your team. Build another office'), s: h };
  if (S.core === 'ai' && b.L.ai.g && b.L.ai.want > b.L.ai.cap * 1.2 && bld('dc', 1.6)) yield { t: t('算力唔夠接單，起數據中心', 'You lack computing power for new orders. Build a data centre'), s: h };
  if (hs.eng >= hs.seat - 4 && b.sum > -Math.max(8, S.cash / 12) && bld('lab', 2.6)) yield { t: t('座位坐滿晒：起研究所，先請到多啲工程師，科技快好多', 'Every seat is taken. A laboratory makes room for engineers and speeds up research'), s: h };
  // 有咗首件產品之後：下一代產品、儲研究點、開新市場
  const FA = { spa: ['eng', 'avi', 'hull', 'rec'], car: ['bat', 'mot', 'body', 'ada'], sw: ['sw'], chp: ['chp'], ai: ['ai', 'sw'] }[S.core], nx = p ? null : Object.keys(D.PART).filter(i => FA.includes(D.PART[i].fam) && !P[i] && !/_buy$/.test(i) && !M.partNo(S, i) && !S.proj.some(z => z.part === i) && D.PART[i].c * 1.6 < S.cash).sort((a, z) => D.PART[a].c - D.PART[z].c)[0];
  if (nx && S.proj.length < 2 && hs.idle > 4) yield { t: t('開發下一代：', 'Develop the next product: ') + n(D.PART[nx].n), w: 'parts', f: D.PART[nx].fam };
  const fm = { car: 'car', sw: 'sw', chp: 'chp', ai: 'ai' }[S.core], mk = fm && b.sum > -12 && (fm === 'car' ? b.cars.n : b.L[fm].rev) > 0 && window.Trd && S.mk && Object.keys(D.MK).filter(m => S.mk[fm][m] === undefined && !TR.openNo(S, fm, m) && TR.setup(S, fm, m) * 5 < S.cash).map(m => [m, TR.forecast(S, fm, m)]).filter(x => x[1] && x[1].d > .3).sort((a, z) => z[1].d - a[1].d)[0];
  if (mk) yield { t: t(`打開${mkn(mk[0])}市場，多個地方賣`, `Open the ${mkn(mk[0])} market for more sales`), w: 'prod', f: 'mk' };
  const ep = pads.find(x => !x.p.rk); if (!fp && ep && S.jobs.some(j => j.o === 'me') && S.veh.some(v => !M.makeNo(S, ep.c, ep.i, v))) yield { t: t('有合約喺手，裝嵌火箭', 'You have a contract: assemble a rocket'), s: ep.c };
  if (hs.eng < hs.max - 4 && S.cash > 40 && b.sum > -Math.max(6, S.cash / 14)) yield { t: t('總部仲有座位，請十個工程師', 'Headquarters has empty seats. Hire ten engineers'), s: h, hire: 10 };
  const j = ready && idle('ceo') && S.jobs.find(j => !j.o && av(j.c, 'sign:' + j.id)); if (j) yield { t: t(`派創辦人去${cn(j.c)}簽合約`, `Send the founder to ${cn(j.c)} to sign a contract`), c: j.c };
  if ((b.L.sw.g || b.L.chp.g || b.L.ai.g || b.cars.cap) && S.cash > 25 && (idle('sal') || idle('ceo'))) { const w = c => D.REG[D.CITY[c].r].w * (1 - M.infl(S, D.CITY[c].r, 'me') / 50), c = Object.keys(D.CITY).filter(c => D.CITY[c].r && av(c, 'push')).sort((a, z) => w(z) - w(a))[0]; if (c) yield { t: t(`去${cn(c)}推廣市場，多啲人買`, `Grow your market in ${cn(c)}`), c }; }
  // 冇急事：俾個去向，唔好留低空白
  const sg = window.Saga; if (S.goal.orbit && S.mp && !S.mp.sg && sg.sctList(S).some(x => S.cash > x.c * 3 && !sg.sctNo(S, x.id))) yield { t: t('派一次探路任務，減低火星計劃造價', 'Send a scouting mission to cut the cost of the Mars programme'), w: 'goals', f: 'mp' };
  const held = K.IDS.some(i => S.stk[i].me > 0); if (!held && S.cash > 45 && b.sum > -5) yield { t: t('手上有閒錢，可以買少少股票', 'Spare cash: consider buying a few shares'), w: 'stock' };
  if (!S.res) { const BR = { spa: 'PAM', car: 'EF', sw: 'S', chp: 'H', ai: 'I' }[S.core], w = Object.keys(D.TECH).filter(k => BR.includes(D.TECH[k].b) && M.techNo(S, k) === 'data').sort((a, z) => D.TECH[a].c - D.TECH[z].c)[0], g = w && M.gate(S, w)[0]; if (g) yield { t: t(`「${n(D.TECH[w].n)}」仲差 ${Math.ceil(g[1] - S.data[g[0]])} 點${DN1[g[0]][0]}，賣產品同做測試都會累積`, `${n(D.TECH[w].n)} needs ${Math.ceil(g[1] - S.data[g[0]])} more ${DN1[g[0]][1]}, which comes from sales and tests`), w: 'tech', k: w }; }
  if (S.proj.length) yield { t: t('研發要時間，可以直接過季', 'Projects need time. You can end the quarter'), end: 1 };
}
const advAll = () => { const o = []; for (const a of advs()) { o.push(a); if (o.length > 2) break; } return o; };
const advice = () => advs().next().value || null;
// 建議科技：自己開咗嘅行業先，數據夠先，平先
function sugT() { const BR = { spa: 'PAM', car: 'EF', sw: 'S', chp: 'H', ai: 'I' }, c = BR[S.core]; return Object.keys(D.TECH).filter(k => M.canTech(S, k)).sort((a, b) => { const w = k => M.techCost(S, k) * (c.includes(D.TECH[k].b) ? 1 : 2.5) + (M.gate(S, k).length ? 400 : 0); return w(a) - w(b); })[0]; }
function marks() { V.marks = {}; const u = S.un.find(u => u.id === V.unit); if (!u || M.spent(S, u) || aim) return; for (const c in D.CITY) { const a = M.acts(S, c, u.id).filter(a => a.ic !== 'move' && M.fits(a, u) && !a.no && (u.k === 'sal' || a.ic !== 'push')); if (a.length) V.marks[c] = [...new Set(a.map(actIc))].slice(0, 3); } }

// ── 行動環 ──
function options(c) {
  const u = S.un.find(u => u.id === V.unit), A = M.acts(S, c, V.unit).filter(a => a.id !== 'move' || u && !M.spent(S, u) && u.c !== c);
  for (const a of A) if (!a.no && !M.idle(S, a, V.unit)) a.no = 'unit:' + a.u.filter(x => UN[x]).join(',');
  for (const x of M.pads(S).filter(x => x.c === c && x.p.rk)) A.unshift({ id: 'go:' + x.i, u: [], cost: 0, ic: 'rk', no: x.p.rk.wait ? 'refurb' : null });
  if (M.hasSite(c)) A.unshift({ id: 'site', u: [], cost: 0, ic: 'site', no: null }); return A;
}
function ring() {
  const c = V.sel; if (!c || V.layer !== 'earth' || aim || busy) { $('ring').innerHTML = ''; V.rn = 0; return; }
  const o = options(c); V.rn = o.length;
  $('ring').innerHTML = o.map(a => { const m = a.get ? `<em class="g">+${$m(a.get)}</em>` : a.pay ? `<em class="g">${$m(a.pay)}</em>` : a.cost ? `<em>${$m(a.cost)}</em>` : '', i = actIc(a); return `<button class="${a.no ? 'no' : ''} ${arm === a.id ? 'arm' : ''}" data-a="do" data-x="${a.id}"><span class="bt">${SPR[i] ? sp(i, 42) : ic(i, 32)}</span><span class="lb">${actName(a)}${m}</span></button>`; }).join(''); place();
}
function place() {
  const c = V.sel; if (!c || !V.rn || V.layer !== 'earth') return;
  const [x, y] = V.cpos(c), N = V.rn, nar = V.w < 600, R = N > 8 ? 146 : N > 5 ? 122 : 100, rx = nar ? Math.min(R, V.w / 2 - 46) : R * (N > 8 ? 1.25 : 1), ry = nar && N > 7 ? 1.55 : N > 8 ? 1.12 : 1;
  [...$('ring').children].forEach((e, i) => { const a = -Math.PI / 2 + (i + (N % 2 ? 0 : .5)) * 2 * Math.PI / N; e.style.transform = `translate(${x + Math.cos(a) * rx}px,${y + Math.sin(a) * R * ry}px)`; });
}
V.after = place;
function info() {
  const c = V.sel, a = arm && c && V.layer === 'earth' && !aim && options(c).find(x => x.id === arm);
  if (!a) { const u = !c && !aim && V.layer === 'earth' && S.un.find(u => u.id === V.unit); $('info').innerHTML = u ? `<div class="pn"><div class="tx"><b>${esc(uName(u))}・${uRole(u)}</b>${u.k === 'ceo' ? n(D.ARCH[S.fd.arch].up) : n(D.LEAD[u.sp].x)}${t('。', '. ')}${M.spent(S, u) ? t('今季行動咗。', 'Used this quarter.') : t('撳有標記嘅城市派佢去。', 'Tap a marked city to send them.')}</div></div>` : ''; return; }
  $('info').innerHTML = `<div class="pn"><div class="tx"><b>${actName(a)}${a.cost ? '　' + $m(a.cost) : ''}</b>${actInfo(a, c)}${a.no ? `<div class="r">${why(a.no)}</div>` : ''}</div>${a.no ? '' : `<button class="b go" data-a="yes">${a.id.startsWith('go') ? t('揀目的地', 'Choose') : a.id === 'site' ? t('進入', 'Open') : t('執行', 'Do it')}</button>`}</div>`;
}
function run(id) {
  const c = V.sel, a = options(c).find(x => x.id === id); if (!a || a.no || busy) return; arm = null;
  if (id === 'site') return openSite(c); if (id === 'ipo') { tab.stock = 'me'; tab.ipo = Object.assign({}, tab.ipo, { ex: c === 'hkg' ? 'hk' : 'ny' }); W = 'stock'; V.sel = null; return hud(); } if (id.startsWith('go')) { aim = { c, i: +id.split(':')[1] }; return setLayer('orbit'); }
  const e = M.act(S, c, id, V.unit); if (!e) return; const k = id.split(':')[0];
  const done = () => {
    let tx = '', bad = 0; if (k === 'push') { tx = '+' + Math.round(e.g) + '%'; V.fx.push({ t: 'wave', b: c, d: 1000, layer: 'earth', col: D.ME.col }); }
    if (e.pay) tx = '+' + $m(e.pay); if (e.rp) tx = t('數據 +', 'Data +') + Math.round(e.rp); if (k === 'lobby') tx = t('關係 +12', 'Relations +12'); if (k === 'route') tx = t('合約簽咗', 'Contract signed'); if (k === 'boost') tx = '+12%'; if (k === 'deal' && !e.pay) tx = t('傾掂', 'Agreed');
    if (k === 'sign') { if (e.won) tx = t('簽咗！', 'Signed!') + (e.pay ? ' +' + $m(e.pay) : ''); else { tx = t('輸咗', 'Lost the bid'); bad = 1; } }
    if (k !== 'move') V.fx.push({ t: 'pop', b: c, ic: actIc(a), d: 1500, layer: 'earth', col: bad ? D.RIV[e.riv].col : D.ME.col, tx, tc: bad ? '#ffb08f' : '#ffffff' });
  };
  if (e.from !== c) V.fx.push({ t: 'jet', u: e.u, a: e.from, b: c, d: 750, layer: 'earth', col: D.ME.col, end2: done }); else done();
  const nx = S.un.find(u => u.id === V.unit); if (nx && M.spent(S, nx)) V.unit = null; save(); hud();
}

// ── 城市地盤 ──
function openSite(c) { if (busy) return; V.site = c; V.plot = undefined; W = null; M.landOf(S, c); if (S.eng[c] === undefined) S.eng[c] = 0; setLayer('site'); }
function side() {
  const el = $('side'); if (V.layer !== 'site') { el.innerHTML = ''; V.pr = 0; return; }
  const c = V.site, C = D.CITY[c], s = M.site(S, c), wide = V.w >= 900, cy = M.ctry(c), i = V.plot, P = S.pol[c]; V.pr = wide ? 372 : 0; V.pt = wide ? 60 : 104; V.pb = wide ? 24 : Math.min(V.h * .46, 360) + 62;
  const own = M.sites(S); if (!own.includes(c)) own.push(c); const ob = el.querySelector('.bd'), os = ob ? ob.scrollTop : 0;
  const m = (k, a, z, v, g) => `<div class="mr"><span>${ic(k, 18, 1)}${a}</span>${bar(z ? v / z : 0, v > z + .01 ? '#c0392b' : '#2f7d4f')}<b>${nn(v)} / ${nn(z)}${g ? ' ' + g : ''}</b></div>`;
  const h = i !== undefined ? plot(c, i) : S.evs.filter(e => e.c === c).map(e => `<p class="wa">${n(EV[e.k])}（${till(e.q)}）</p>`).join('') + m('flash', t('電力', 'Power'), s.grid + s.gen, s.use, 'MW') + m('fire', t('用水', 'Water'), s.tap + s.wgen, s.wat) + m('people', t('工程師', 'Engineers'), s.max, s.eng) +
    `<div class="rw">${btn('hire', -10, '−10', s.eng ? 0 : 'none')}${btn('hire', 5, '+5')}${btn('hire', 20, '+20')}<small>${t(`人才庫 ${Math.max(0, s.pool)}・座位 ${nn(s.seat)}・得閒 ${nn(s.idle)}`, `Pool ${Math.max(0, s.pool)} · seats ${nn(s.seat)} · free ${nn(s.idle)}`)}</small></div>` + (s.k < .995 ? `<p class="wa">${t(`水電不足，全部產能得返 ${pc(s.k)}`, `Short of power or water: everything runs at ${pc(s.k)}`)}</p>` : '') +
    `<table class="tb"><tr><td>${t('工程師人工', 'Engineer pay')}</td><td>${$m(s.wage)}</td></tr><tr><td>${t(`工人人工（${nn(s.wk)} 人）`, `Worker pay (${nn(s.wk)})`)}</td><td>${$m(s.wwage)}</td></tr><tr><td>${t('水電費', 'Utilities')}</td><td>${$m(s.cost)}</td></tr><tr><td>${t('設施維持', 'Upkeep')}</td><td>${$m(s.up)}</td></tr></table>` +
    `<p class="ct"><b>${n(D.CTRY[cy].n)}</b>　${t('關係', 'Relations')} ${Math.round(S.rel[cy])}・${t('利得稅', 'Profit tax')} ${pc(D.CTRY[cy].tax)}・${t('入口車關稅', 'Car tariff')} ${pc(D.CTRY[cy].tar)}<br>${P ? t('優惠：', 'Deal: ') + n(DK[P.k]) + '・' + (P.ok ? t('已兌現承諾', 'promise kept') : t(`要有 ${P.req} 員工，而家 ${M.heads(S, c)}，限期 `, `needs ${P.req} staff, now ${M.heads(S, c)}, due `) + date(P.q)) : t('喺世界地圖派創辦人嚟，可以傾土地、水電或者資助', 'Send the founder here on the world map to negotiate land, power or a grant')}</p>${K.law(S, 'spa', c) ? `<p class="wa">${why('law:' + K.law(S, 'spa', c))}</p>` : ''}${K.jv(S, c, 'car') ? `<p>${t('外國公司喺度起車廠要同本地合資：造價一半，產量都係一半（2018 年放寬）。', 'Foreign carmakers need a local partner here: half the cost, half the output. The rule eases in 2018.')}</p>` : ''}${sitePol(c)}<p class="hn">${t('撳一塊地買地或者起嘢。相鄰嘅設施會互相加成。', 'Tap a plot to buy or build. Neighbouring buildings help each other.')}</p>`;
  el.innerHTML = `<div class="wn" style="--c:#4a5a5f"><header><b>${cnc(c)}・${n(D.KIND[C.k])}</b><button class="x" data-a="layer" data-x="earth" aria-label="${t('返回地圖', 'Back to map')}">${ic('x', 18)}</button></header>${own.length > 1 ? `<div class="tabs">${own.map(k => `<button class="${k === c ? 'on' : ''}" data-a="site" data-x="${k}">${cnc(k)}</button>`).join('')}</div>` : ''}<div class="bd">${h}</div></div>`;
  if (el.dataset.k === c + i) el.querySelector('.bd').scrollTop = os; el.dataset.k = c + i;
}
const PADOK = ['pad', 'gas', 'sol', 'wind', 'water', 'dorm', 'dish', 'store', 'test', 'rock'];
function plot(c, i) {
  const p = M.landOf(S, c)[i], C = D.CITY[c], back = btn('plot', '', t('返回總覽', 'Overview'));
  if (p.o && p.o !== 'me') return `<p><b>${n(D.RIV[p.o].n)}</b>${t(' 嘅地。對手越多，當地人才越少，地價越高。', ' owns this plot. Rivals here mean fewer engineers and dearer land.')}</p>` + back;
  if (!p.o) { const P = S.pol[c], fr = P && P.free > 0, k = M.landCost(S, c); return `<p class="big">${fr ? t(`免費地皮（剩 ${P.free} 塊）`, `Free plot (${P.free} left)`) : t('地價 ', 'Land price ') + $m(k)}</p><p>${t('同一個城市買得越多，下一塊越貴。', 'Each plot you buy here makes the next one dearer.')}</p><div class="rw">${btn('buy', i, t('買地', 'Buy plot'), M.ownNo(S, c) ? 'own' : !fr && S.cash < k ? 'cash' : 0, 'go')}${fr ? '' : btn('rent', i, t('租地 ', 'Rent ') + $m(M.landRent(S, c)) + t('/季', '/qtr'), M.ownNo(S, c) ? 'own' : 0)}${back}</div><p><small>${t('租地唔使一次過俾錢，租金簽約時鎖定，但唔計入公司資產。', 'Renting needs no cash up front and the rent is fixed, but the land adds nothing to your valuation.')}</small></p>`; }
  const rt = p.r ? `<div class="rw"><small>${t('租地，每季 ', 'Rented at ')}${$m(p.r)}${t('', ' a quarter')}</small>${btn('own', i, t('買斷 ', 'Buy outright ') + $m(M.landCost(S, c)), S.cash < M.landCost(S, c) ? 'cash' : 0)}</div>` : '';
  if (p.b) {
    const B = D.BLD[p.b], z = p.lv > 1 ? 2.6 : 1, un = M.upNo(S, c, i), st = [[B.p > 0 ? t('用電', 'Power used') : t('發電', 'Power made'), nn(Math.abs(B.p * z)) + ' MW', B.p], [B.h > 0 ? t('用水', 'Water used') : t('供水', 'Water supplied'), nn(Math.abs(B.h * z)), B.h], [t('工人', 'Workers'), nn(B.w * z), B.w], [t('座位', 'Seats'), nn(B.s * z), B.s], [t('維持費', 'Upkeep'), $m(B.u * z), 1]].filter(x => x[2]).map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('');
    return rt + `<div class="hd2">${sp(p.left ? 'site1' : p.lv > 1 && B.uic ? B.uic : B.ic, 74)}<div><b>${n(B.n)}${p.lv > 1 ? t('（二級）', ' (level 2)') : ''}</b><br>${p.left ? t(`起緊，仲有 ${dur(p.left)}`, `Under construction, ${dur(p.left)} left`) : n(B.d)}</div></div>${p.b === 'pad' && !p.left ? padBox(c, i, p) : ''}<table class="tb">${st}</table>${M.adj(S, c, i).map(a => `<p class="${a[3] < 0 ? 'wa' : 'ok'}">${t('旁邊有', 'Next to ')}${low(D.BLD[a[1]].n)}${t('：', ': ')}${n(a[2])}</p>`).join('')}<div class="rw">${B.up && p.lv < 2 && !p.left ? btn('up', i, t('升級 ', 'Upgrade ') + $m(M.bldCost(S, p.b, 2, c)), un) : ''}${p.b !== 'hq' ? btn('raze', i, t('拆卸', 'Demolish'), p.rk ? 'rk' : 0) : ''}${back}</div>${un && B.up && p.lv < 2 ? `<small>${why(un)}</small>` : ''}`;
  }
  const ks = Object.keys(D.BLD).filter(k => !D.BLD[k].one && M.canBuild(S, c, k) !== 'where' && (C.k !== 'pad' || PADOK.includes(k))), rank = k => { const no = M.canBuild(S, c, k); return no && no.startsWith('tech') ? 2 : no ? 1 : 0; };
  return `<p><b>${t('喺呢塊地起：', 'Build here:')}</b></p>${ks.sort((a, z) => rank(a) - rank(z)).map(k => { const B = D.BLD[k], no = M.canBuild(S, c, k), nb = D.ADJ.filter(a => a[3] > 0 && (a[0] === k || a[1] === k)).map(a => n(D.BLD[a[0] === k ? a[1] : a[0]].n)), u = [B.p > 0 ? t('用電 ', 'power ') + B.p : B.p ? t('發電 ', 'makes ') + -B.p : '', B.h > 0 ? t('用水 ', 'water ') + B.h : B.h ? t('供水 ', 'supplies ') + -B.h : '', nb.length ? t('旁邊宜有', 'best beside ') + nb.join(t('、', ', ')) : ''].filter(Boolean).join('・'); return `<button class="bi ${no ? 'no' : ''}" data-a="build" data-x="${i}:${k}" ${no ? 'aria-disabled="true"' : ''}>${sp(B.ic, 58)}<span><b>${n(B.n)}</b><em>${$m(M.bldCost(S, k, 1, c))}・${dur(B.t)}</em><br>${n(B.d)}<br><small>${u}</small>${no ? `<br><small class="r">${why(no)}</small>` : ''}</span></button>`; }).join('')}<div class="rw">${back}</div>`;
}
function padBox(c, i, p) {
  if (p.rk) { const v = S.veh.find(v => v.id === p.rk.v); return `<div class="rk">${sp(V.rk({ size: M.calc(S, v).size, hull: v.hull }), 96)}<div><b>${esc(v.name)}</b><br>${t('入軌機會 ', 'Orbit odds ')}${pc(M.odds(S, v))}${v.rec ? '・' + t('回收 ', 'landing ') + pc(M.landOdds(S, v)) : ''}${p.rk.used ? '<br>' + t(`已飛 ${p.rk.used} 次`, `Flown ${p.rk.used} times`) : ''}</div></div>${btn('aim', c + ':' + i, t('揀貨物同目的地', 'Choose payload and target'), p.rk.wait ? 'refurb' : 0, 'go')}`; }
  if (!S.veh.length) return `<p>${t('未有火箭設計。', 'No rocket design yet.')}</p>${btn('win', 'parts:rkt', t('去設計火箭', 'Design a rocket'), 0, 'go')}`;
  return `<p><b>${t('裝嵌火箭：', 'Assemble a rocket:')}</b></p>${S.veh.slice().reverse().map(v => { const no = M.makeNo(S, c, i, v), x = M.calc(S, v); return `<button class="bi ${no ? 'no' : ''}" data-a="make" data-x="${i}:${v.id}">${sp(V.rk({ size: x.size, hull: v.hull }), 58)}<span><b>${esc(v.name)}</b><em>${$m(M.buildCost(S, v))}</em><br>${t('低軌 ', 'Low orbit ')}${x.ex.leo.toFixed(1)} t・${t('入軌機會 ', 'odds ')}${pc(M.odds(S, v))}${no ? `<br><small class="r">${why(no)}</small>` : ''}</span></button>`; }).join('')}`;
}
