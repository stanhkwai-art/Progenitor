// 介面三：發射、結束回合、開局創造人物、輸入事件。
'use strict';
// ── 發射 ──
function aiming() {
  if (!aim) { $('aim').innerHTML = ''; return; }
  const v = S.veh.find(v => v.id === S.land[aim.c][aim.i].rk.v), o = M.odds(S, v), l = M.landOdds(S, v), Ls = M.loads(S, aim.c, aim.i), idx = {}, col = x => x > .8 ? '#1f6b34' : x > .5 ? '#8a5a00' : '#a62a18', planets = Ls.some(x => D.BODY[x.to]), solar = V.layer === 'solar';
  $('aim').innerHTML = `<div class="pn top">${sp(V.rk({ size: M.calc(S, v).size, hull: v.hull }), 52)}<div><b>${esc(v.name)}</b><small>${cn(aim.c)}</small></div><div><b class="pc" style="color:${col(o)}">${pc(o)}</b><small>${t('入軌', 'Orbit')}</small></div>${l ? `<div><b class="pc" style="color:${col(l)}">${pc(l)}</b><small>${t('回收', 'Landing')}</small></div>` : ''}<button class="b" data-a="noaim">${t('返回', 'Back')}</button></div>` +
    (solar ? planets ? `<label class="pn sup"><input type="checkbox" id="sup" ${tab.sup ? 'checked' : ''}> ${t('加帶補給（貴四成，更安全）', 'Extra supplies (+40% cost, safer)')}</label>` : `<p class="pn sup">${t('呢枚火箭未去得行星。要深空探測器科技同足夠載重。', 'This rocket cannot reach planets yet. It needs probe technology and more payload.')}</p>` : '') +
    Ls.map((x, i) => {
      if ((D.BODY[x.to] ? 'solar' : 'orbit') !== V.layer) return ''; const k = idx[x.to] = (idx[x.to] || 0) + 1, im = { test: 'target', job: 'p_sat', sat: 'p_sat', probe: 'p_sat', cargo: 'r_l_ss', crew: 'p_cap' }[x.k];
      return `<button class="ch ${x.no ? 'no' : ''}" data-a="fly" data-x="${i}" data-to="${x.to}" data-i="${k - 1}">${SPR[im] ? sp(im, 34) : ic(im, 28, 1)}<span>${D.BODY[x.to] ? n(D.BODY[x.to].n) + t('・', ': ') : ''}${n(x.n)}${x.num ? ' ×' + x.num : ''}${x.no ? `<em class="r">${why(x.no)}</em>` : `<em>${x.pay ? '+' + $m(x.pay) : x.k === 'test' ? t('儲數據', 'Gain data') : ''}${x.c ? ' −' + $m(x.c) : ''}${x.ex && x.k === 'job' && v.rec ? t(' 一次性', ' expended') : ''}</em>`}</span></button>`;
    }).join(''); stack();
}
// 目的地標籤互相避開
function stack() {
  const a = [...document.querySelectorAll('#aim .ch')].map(e => { const k = e.dataset.to, [x, y] = D.BODY[k] ? V.sol(k, S.q) : V.orb(k); return { e, x, y: Math.max(130, y - 23 + e.dataset.i * 50), w: e.offsetWidth }; }).sort((p, q) => p.y - q.y), done = [];
  for (const o of a) { const r = o.x + 24 + o.w < V.w - 8; o.l = Math.max(8, Math.min(V.w - o.w - 8, r ? o.x + 24 : o.x - 24 - o.w)); let hit; do { hit = done.find(d => o.l < d.l + d.w + 4 && d.l < o.l + o.w + 4 && Math.abs(d.y - o.y) < 49); if (hit) o.y = hit.y + 50; } while (hit); o.e.style.transform = `translate(${o.l}px,${o.y}px)`; done.push(o); }
}
const play = f => new Promise(r => { f.layer = f.layer || 'earth'; f.end2 = r; if (V.calm) f.d = Math.min(f.d, 300); V.fx.push(f); });
async function fly(i) {
  if (busy || !aim) return; const { c, i: pi } = aim, L0 = M.loads(S, c, pi)[i]; if (!L0) return; if (L0.no) return note('bad', 'lock', n(L0.n), why(L0.no));
  const e = M.launch(S, c, pi, L0, tab.sup && D.BODY[L0.to]), gs = S.gq || [], rv = { size: e.size, hull: e.hull }; S.gq = []; aim = null; V.sel = null; busy = 1; save(); V.goto(c, Math.max(V.cam.s, 15), V.h * -.12); setLayer('earth');
  const fam = e.fail && (e.fail === 'int' ? 'int' : D.PART[e.fail].fam), high = ['avi', 'int', 'cap'].includes(fam), sol = D.BODY[e.to];
  if (e.fail && !high) { const cut = fam === 'hull' ? .3 : .62; await play({ t: 'up', b: c, v: rv, d: 2600 * cut, cut }); await play({ t: 'boom', b: c, d: 1300, up: Math.pow(cut, 2.3) * .75 }); }
  else {
    await play({ t: 'up', b: c, v: rv, d: 2600 }); setLayer('orbit');
    if (e.fail) await play({ t: 'shot', from: 'pad', to: 'leo', d: 1500, layer: 'orbit', col: D.ME.col, ic: 'p_cap', end: 'boom' });
    else { await play({ t: 'shot', from: 'pad', to: sol ? 'geo' : e.to, d: 1500, layer: 'orbit', col: D.ME.col, ic: e.k === 'crew' || e.k === 'cargo' ? 'p_cap' : 'p_sat' }); if (sol) setLayer('solar'); await play({ t: 'opop', b: sol ? 'ear' : e.to, sol: !!sol, d: 1500, layer: sol ? 'solar' : 'orbit', tx: sol ? t('出發！', 'On its way!') : e.pay ? '+' + $m(e.pay) : e.num ? '+' + e.num + t(' 粒衛星', ' satellites') : t('入軌成功', 'In orbit') }); }
    if (e.land && e.land !== 'exp') { setLayer('earth'); await play({ t: 'down', b: c, v: rv, d: 1900 }); if (e.land === 'ok') await play({ t: 'pop', b: c, ic: 'star', d: 1000, col: '#2f7d4f', tx: t('回收成功！', 'Landed!') }); else await play({ t: 'boom', b: c, d: 1100 }); }
  }
  busy = 0; setLayer(e.fail || e.land && e.land !== 'exp' ? 'earth' : V.layer); const dt = t(`　數據 +${Math.round(e.rp)}`, ` Data +${Math.round(e.rp)}`);
  if (e.fail) note('bad', 'fire', t('發射失敗：', 'Launch failed: ') + n(e.x[0]) + dt, n(e.x[1]) + ' ' + (e.fail === 'int' ? t('整合隱患大減。', 'Integration faults are now much lower.') : n(D.PART[e.fail].n) + t('嘅隱患大減。', ' now has far fewer faults.')) + (e.pad ? t('發射台受損，要維修三個月。', ' The pad needs three months of repairs.') : ''));
  else { note('good', 'star', n(e.n) + t('成功', ' succeeded') + dt, e.pay ? t('收到 ', 'Paid ') + $m(e.pay) : ''); if (e.land === 'bad') note('bad', 'fire', t('回收失敗：', 'Landing failed: ') + n(e.lx[0]), n(e.lx[1])); }
  gs.forEach(goalNote); save(); hud();
}
const goalNote = g => { note('good', 'trophy', t('達成目標：', 'Goal reached: ') + n(D.GOAL.find(x => x.id === g.id).n), g.cash ? t('獎金 ', 'Reward ') + $m(g.cash) : ''); if (g.id === 'colony') setTimeout(ending, 600); };

// ── 回合 ──
const RIC = { job: 'p_sat', push: 'flag', lab: 'lab1', car: 'car1', pad: 'pad1', dc: 'dc1', off: 'off1' };
const EVN = {
  tech: e => note('good', 'flask', t('研發完成：', 'Researched: ') + n(D.TECH[e.id].n), n(D.TECH[e.id].d), 'win:tech'),
  part: e => note('good', 'puzzle', n(D.PART[e.id].n) + (e.up ? t('改良完成', ' improved') : t('研發完成', ' ready')), '', 'win:parts:' + D.PART[e.id].fam),
  veh: e => note('good', 'tick', esc(S.veh.find(v => v.id === e.id).name) + t(' 整合完成，可以裝嵌', ' is ready to build'), ''),
  car: e => note('good', 'tick', esc(S.cars.find(v => v.id === e.id).name) + t(' 可以量產', ' is ready for production'), M.live(S, 'car').length ? '' : t('起返間車廠就賣得', 'Build a factory to start selling')),
  built: e => note('good', 'home', n(D.BLD[e.k].n) + t('起好', ' finished'), cn(e.c), 'site:' + e.c),
  goal: e => goalNote(e),
  enter: e => note('', 'flag', n(D.RIV[e.o].n) + t('入場', ' enters the race'), t('總部喺', 'Based in ') + cn(e.c), 'at:' + e.c),
  warn: e => note('bad', 'warn', t('風暴逼近', 'Storm approaching ') + cn(e.c), t('今季唔發射，火箭可能被毀', 'A rocket left on the pad may be destroyed'), 'at:' + e.c),
  storm: e => note('bad', 'warn', t('風暴摧毀咗發射台上嘅火箭', 'The storm destroyed a rocket on the pad'), cn(e.c)),
  late: e => note('bad', 'x', t('合約過期：', 'Contract missed: ') + n(D.JOB[e.k].n), t('聲譽 −10', 'Reputation −10')),
  swf: e => note(e.ok ? 'good' : 'bad', 'coin', e.ok ? t('主權基金對賭過關', 'Sovereign fund deal met') : t('對賭輸咗，再讓 8% 股份', 'Deal missed: 8% more shares gone'), ''),
  margin: () => note('bad', 'coin', t('抵押股份被平倉', 'Pledged shares were sold'), t('估值跌得太多，失去 18% 持股', 'The valuation fell too far. You lost 18% of your holding')),
  red: e => note('bad', 'coin', t('戶口負數！', 'Out of cash!'), t(`仲有 ${dur(e.n)}翻身，即刻集資、停項目或者裁員`, `${dur(e.n)} to recover. Raise money, pause projects or cut staff`), 'win:fin'),
  recall: e => note('bad', 'warn', t('車款要回收維修', 'Car recall'), t(`賠咗 ${$m(e.x)}，不過隱患都搵到咗`, `Cost ${$m(e.x)}, but the fault is found`)),
  quit: () => note('bad', 'people', t('士氣太低，有工程師辭職', 'Morale is too low: engineers are quitting'), '', 'win:ppl'),
  pol: e => note(e.ok ? 'good' : 'bad', 'hand', cn(e.c) + (e.ok ? t('：兌現咗就業承諾', ': jobs promise kept') : t('：做唔到就業承諾', ': jobs promise broken')), e.ok ? t('關係 +12', 'Relations +12') : t('賠償 ', 'Paid back ') + $m(e.x)),
  price: e => note('', 'home', n(e.x), t('留意', 'Watch ') + n(D.MAT[e.m].n) + t('價錢', ' prices'), 'win:trade'),
  ev: e => note('bad', 'warn', cn(e.c) + t('：', ': ') + n(EV[e.k]), '', 'site:' + e.c),
  rend: e => note('', 'home', cn(e.c) + t('供應合約到期', ' supply contract ended'), n(D.MAT[e.m].n), 'at:' + e.c),
  voy: e => voyage(e),
  arrive: e => { const B = D.BODY[e.b]; note(e.ok ? 'good' : 'bad', 'target', n(B.n) + (e.ok ? t('：到咗！', ': arrived!') : t('：失去聯絡', ': contact lost')), e.ok && e.k === 'probe' ? n(B.find) : e.ok ? '' : t('數據會幫到下一次', 'The data will help next time'), 'layer:solar'); }
};
async function end() {
  if (busy || !S || S.over || aim) return; busy = 1; V.sel = null; arm = null; V.unit = null; const was = W, lay = V.layer, quick = was || lay === 'site'; if (!quick && lay !== 'earth') setLayer('earth');
  const st = S.step || 'q', goal = st === 'w' ? S.wk + 1 : st === 'm' ? WM.find(x => x > S.wk) : 13, R = []; let hit = 0, news = 0;
  // 由季頭行足一季就直接結算；否則逐個星期行，有大事就停
  if (st !== 'q' || S.wk) while (!hit && S.wk < Math.min(goal, 12)) { const r = M.week(S); R.push(...r.E); news = r.news; hit = r.E.length || news ? 1 : 0; }
  if (hit || goal < 13) { busy = 0; for (const e of R) if (EVN[e.t]) EVN[e.t](e); if (news && autoP()) W = 'paper'; save(); hud(); return; }
  const b0 = M.books(S), E = M.endTurn(S), P = []; save(); feed = E.filter(e => e.t === 'riv'); let w = 0; hud();
  if (!quick) {
    P.push(play({ t: 'pop', b: S.fd.home, ic: 'coin', d: 1500, col: b0.sum < 0 ? '#a62a18' : '#2f7d4f', tx: sg(b0.sum) }));
    for (const e of E) if (e.t === 'riv') { const col = D.RIV[e.o].col, p = { t: 'pop', b: e.c, ic: RIC[e.ic], d: 1500, col, tx: e.hit > .5 ? t('你 −', 'You −') + Math.round(e.hit) + '%' : '', tc: '#ffb08f' }; P.push(new Promise(r => V.fx.push({ t: 'jet', a: e.from, b: e.c, d: 650, wait: w, layer: 'earth', col, end2: () => { play(p).then(r); } }))); w += 180; }
      else if (e.t === 'launch') { P.push(new Promise(r => V.fx.push({ t: 'up', b: e.c, v: { size: 'm', hull: 'h_al' }, d: 1800, wait: w, layer: 'earth', end2: r }))); w += 180; }
  }
  await Promise.all(P); busy = 0; for (const e of E) if (EVN[e.t]) EVN[e.t](e); save(); hud(); if (S.over) return ending(); if (autoP()) { W = 'paper'; hud(); } else if (E.some(e => e.t === 'tech') && !was) { W = 'tech'; hud(); }
}
// 遠航途中抉擇
function voyage(e) {
  const v = S.voy.find(v => v.b === e.b && v.e === e.k && !v.dn); if (!v) return; const X = M.VEV[e.k]; V.layer = 'solar';
  $('ask').innerHTML = `<div class="pn"><div class="tx"><b>${n(D.BODY[e.b].n)}${t('航線：', ' route: ')}${n(X[0])}</b>${[0, 1].map(i => { const o = X[3 + i]; return `<button class="b" data-a="voy" data-x="${S.voy.indexOf(v)}:${i}">${n(X[1 + i])}<small>${o[0] ? t('平安 ', 'safety ') + (o[0] > 0 ? '+' : '−') + pc(Math.abs(o[0])) : t('安全不變', 'no change in safety')}${o[1] !== 1 ? t('・數據 ×', ' · data ×') + o[1] : ''}</small></button>`; }).join('')}</div></div>`;
}
const RTX = { job: ['搶走合約', ' took a contract'], push: ['推廣市場', ' grew its market'], lab: ['起研究所', ' built a lab'], car: ['起車廠', ' built a factory'], pad: ['起發射台', ' built a pad'], dc: ['起數據中心', ' built a data centre'], off: ['開辦公樓', ' opened an office'] };
function feeds() { $('feed').innerHTML = aim || V.layer !== 'earth' || W ? '' : feed.slice(-3).map(e => `<button data-a="at" data-x="${e.c}"><i style="background:${D.RIV[e.o].col}"></i>${n(D.RIV[e.o].n)}${n(RTX[e.ic])}・${cn(e.c)}</button>`).join(''); }
function note(k, i, a, b, x) { const o = { id: nid++, k, i, a, b, x }; notes.push(o); while (notes.length > 4) notes.shift(); paint(); setTimeout(() => { notes = notes.filter(z => z !== o); paint(); }, 6000 + (b || '').length * 60); }
function paint() { document.body.classList.toggle('msg', !!notes.length); $('note').innerHTML = notes.map(o => `<button class="nt ${o.k}" data-a="note" data-x="${o.id}">${ic(o.i, 24)}<span><b>${o.a}</b>${o.b || ''}</span></button>`).join(''); }
function setLayer(k) { V.layer = k; V.moved = 1; arm = null; if (k !== 'earth') V.sel = null; if (k === 'site' && !V.site) V.site = S.fd.home; hud(); }

// ── 開局創造人物 ──
const NM = [['陳逸天', 'Alex Chan'], ['Robin Vale', 'Robin Vale'], ['何曉嵐', 'Sky Ho'], ['Dana Quill', 'Dana Quill'], ['Sam Okafor', 'Sam Okafor'], ['羅以晴', 'Jamie Law']], PF = 0;
const DIF = { spa: ['難：早期好易破產', 'Hard: easy to go broke early'], car: ['中：起步慢，後勁強', 'Medium: slow start, strong finish'], sw: ['易：早期有穩定收入', 'Easy: steady early income'], chp: ['中：早期利潤薄，2016 後爆發', 'Medium: thin at first, booms after 2016'], ai: ['中：2010 前靠軟件過渡', 'Medium: software carries you until 2010'] };
function create(keep) {
  if (!keep) NEW = { name: n(NM[Date.now() % NM.length]), face: Date.now() % 12, arch: 'first', traits: ['haggle', 'calm'], home: 'lax', line: 'spa', nat: 'us' };
  const N = NEW, o = $('over'), old = o.querySelector('.cr'), sc = old && old.scrollTop, h = D.CITY[N.home], lv = (v, m) => { const k = Math.max(1, Math.min(4, Math.round(v / m * 4))); return `<i class="lv">${'<i class="f"></i>'.repeat(k)}${'<i></i>'.repeat(4 - k)}</i>`; }, on = x => x ? 'on" aria-pressed="true' : '" aria-pressed="false', tr = (a, v) => `<tr><td>${a}</td><td>${v}</td></tr>`;
  o.hidden = false; document.documentElement.lang = L ? 'en' : 'zh-Hant-HK';
  o.innerHTML = `<div class="cr"><div class="crh"><h1>${t('開創者', 'Progenitor')}</h1><p>${t('2002 年。你有一筆錢同一個諗法：將人送上火星。先決定你係邊個。', '2002. You have some money and one idea: put people on Mars. First, decide who you are.')}</p><button class="b" data-a="lang">${L ? '中文' : 'English'}</button></div><div class="cg">
  <section><h2>${t('樣貌同名', 'Face and name')}</h2><div class="me">${face(N.face, 'ceo', 96)}<label><small>${t('名', 'Name')}</small><input id="nm" maxlength="20" value="${esc(N.name)}" autocomplete="off"></label></div><div class="fs">${Array.from({ length: 12 }, (_, i) => `<button class="${on(N.face === i)}" data-a="nf" data-x="${i}" aria-label="${t('樣貌', 'Face')} ${i + 1}">${face(i, 'ceo', 52)}</button>`).join('')}</div></section>
  <section><h2>${t('你係邊種創辦人', 'What kind of founder')}</h2>${Object.keys(D.ARCH).map(k => { const X = D.ARCH[k]; return `<button class="ar ${on(N.arch === k)}" data-a="na" data-x="${k}"><b>${n(X.n)}</b><em>$${X.cash}M</em><br>${n(X.x)}<br><span class="up">${n(X.up)}</span><br><span class="dn">${n(X.dn)}</span></button>`; }).join('')}</section>
  <section><h2>${t('起步業務', 'First line of business')}</h2><p>${t('之後可以隨時開其他線，但呢條會係主力。', 'You can open other lines later, but this one stays your core.')}</p>${Object.keys(D.LINE).map(k => { const X = D.LINE[k]; return `<button class="ar li ${on(N.line === k)}" data-a="nl" data-x="${k}">${sp(X.ic, 46)}<span><b>${n(X.n)}</b>${D.ARCH[N.arch].line.includes(k) ? `<em>${t('啱你', 'Suits you')}</em>` : ''}<br>${n(X.x)}<br><small>${n(DIF[k])}</small></span></button>`; }).join('')}</section>
  <section><h2>${t('兩個性格', 'Two traits')}</h2><div class="trs">${Object.keys(D.TRAIT).map(k => `<button class="ar ${on(N.traits.includes(k))}" data-a="nt" data-x="${k}"><b>${n(D.TRAIT[k].n)}</b><br>${n(D.TRAIT[k].x)}</button>`).join('')}</div></section><section class="w2">${natP(N)}</section></div>
  <div class="cf">${S ? `<button class="b" data-a="nope">${t('返回遊戲', 'Back to game')}</button>` : ''}<button class="b" data-a="svopen">${t('讀取進度', 'Load a game')}</button><button class="b go" data-a="begin">${t('開公司', 'Found the company')}</button></div></div>`;
  if (sc) o.querySelector('.cr').scrollTop = sc; $('nm').addEventListener('input', e => { N.name = e.target.value; });
}
const FIN = { spa: ['由一枚小火箭開始，你將人送到另一個星球。', 'From one small rocket, you put people on another planet.'], car: ['賣車賺嘅錢，最後變成去火星嘅船票。', 'Money from cars became tickets to Mars.'], sw: ['你寫嘅程式，控制住第一艘載人去火星嘅船。', 'Your code flew the first crew to Mars.'], chp: ['去火星嘅船，由頭到尾都係你嘅晶片。', 'Your chips run every system on the ship to Mars.'], ai: ['你嘅 AI 揀咗着陸點，人類踏出第一步。', 'Your AI chose the landing site, and people took the first step.'] };
function ending() {
  const w = S.win; $('over').hidden = false;
  $('over').innerHTML = `<div class="wn sm" style="--c:${w ? '#2f7d4f' : '#a62a18'}"><header><b>${w ? t('人類登陸火星！', 'People have landed on Mars!') : S.over === 'cash' ? t('公司破產', 'Bankrupt') : S.over === 'coup' ? t('失去控制權', 'You lost control') : t('時間到', 'Time is up')}</b></header><div class="bd"><div class="ph">${face(S.fd.face, 'ceo', 64)}<div><b>${esc(S.fd.name)}</b><small>${date(S.q)}・${t('主力：', 'Core: ')}${n(D.LINE[S.core].n)}</small></div></div><p>${w ? n(FIN[S.core]) : S.over === 'coup' ? S.coupBy === 'big' ? t('其他公司持股多過你，成功奪權。下次及早回購，或者同大股東結盟。', 'Another company outgrew your stake and took over. Next time buy back early or make it an ally.') : t('持股太少，又連番失誤，股東投票換走你。', 'You held too little and made too many mistakes. Shareholders voted you out.') : S.over === 'cash' ? t('錢燒完之前要早啲集資，或者少開幾個項目。', 'Raise money earlier, or run fewer projects at once.') : t('火星仲未有人。', 'Mars is still empty.')}</p><p>${t(`發射成功 ${S.st.ok}，失敗 ${S.st.fail}，賣車 ${nn(S.st.cars * 1000)}，衛星 ${nn(S.sats)}`, `${S.st.ok} launches, ${S.st.fail} failures, ${nn(S.st.cars * 1000)} cars, ${nn(S.sats)} satellites`)}</p><div class="rw">${btn('new', '', t('再玩一局', 'Play again'), 0, 'go')}${btn('svopen', '', t('讀取進度', 'Load a game'))}${w ? btn('nope', '', t('繼續睇地圖', 'Keep looking')) : ''}</div></div></div>`;
}
function start(s) { S = s; K.init(S); window.Fin.init(S); window.Wal.init(S); notes = []; feed = []; aim = null; busy = 0; W = null; tab = {}; ps = null; V.fx = []; V.sel = null; V.unit = null; V.layer = 'earth'; V.site = S.fd.home; V.plot = undefined; V.qt = S.q; $('over').hidden = true; $('over').innerHTML = ''; $('ask').innerHTML = ''; paint(); save(); hud(); V.goto(S.fd.home, V.cam.s, 0); if (S.over) ending(); }

// ── 事件 ──
const at = c => { V.sel = c; arm = null; W = null; V.layer = 'earth'; V.goto(c, Math.max(V.cam.s, V.w < 600 ? 11 : 13), V.w < 600 ? 20 : 0); hud(); };
const say = no => { if (no) note('bad', 'lock', why(no), ''); save(); hud(); return !no; };
const twice = (k, a, b) => { if (tab.tw === k) { tab.tw = null; return true; } tab.tw = k; note('bad', 'warn', a, b); return false; };
const set = (o, k, v) => { tab[o] = Object.assign({}, tab[o], { [k]: v }); hud(); }, two = x => { const i = x.indexOf(':'); return [x.slice(0, i), x.slice(i + 1)]; };
const ACT = {
  win: x => { const [k, f] = x.split(':'); if (f !== undefined) { if (f) tab[k] = f; W = k; } else W = W === k ? null : k; V.sel = null; arm = null; if (aim) { aim = null; V.layer = 'earth'; } hud(); },
  step: x => { S.step = x; save(); hud(); }, lang: () => { L = 1 - L; try { localStorage.setItem(LK, L ? 'en' : 'zh'); } catch (e) { } if ($('over').querySelector('.cr')) create(1); hud(); },
  layer: k => { if (busy || k === 'site' && aim) return; if (k === 'earth') aim = null; if (V.w < 900) W = null; $('ask').innerHTML = k === 'solar' ? $('ask').innerHTML : ''; setLayer(k); },
  hint: i => { const h = advAll()[+i || 0]; if (!h) return; if (h.end) { const e = document.querySelector('[data-a=end]'); if (e) { e.classList.remove('nud'); void e.offsetWidth; e.classList.add('nud'); } return; } if (h.hire) { if (say(M.hire(S, h.s, h.hire))) note('ok', 'eng', t('請咗十個工程師', 'Ten engineers hired'), ''); return hud(); } if (h.k) tab.sg = h.k; if (h.w) { if (h.f) tab[h.w] = h.f; W = h.w; hud(); if (h.k) seeT(h.k); } else if (h.s) openSite(h.s); else at(h.c); },
  unit: x => { V.unit = V.unit === +x ? null : +x; V.sel = null; const u = S.un.find(u => u.id === V.unit); if (u) V.goto(u.c, V.cam.s, 0); hud(); }, end, at, site: openSite,
  do: (x, ev) => { const a = options(V.sel).find(z => z.id === x); if (a && !a.no && (x === 'site' || ev.pointerType === 'mouse' || arm === x)) return run(x); arm = x; hud(); }, yes: () => run(arm),
  noaim: () => { const c = aim.c; aim = null; at(c); }, fly: x => fly(+x), aim: x => { const [c, i] = two(x); aim = { c, i: +i }; setLayer('orbit'); },
  note: x => { const o = notes.find(o => o.id === +x); notes = notes.filter(z => z !== o); paint(); if (o && o.x && !busy) { const [a, b] = two(o.x); ACT[a](b); } },
  svc: x => say(M.openSvc(S, x)), rent: x => say(M.rentLand(S, V.site, +x)), own: x => say(M.buyOut(S, V.site, +x)),
  plot: x => { V.plot = x === '' ? undefined : +x; hud(); }, buy: x => say(M.buyLand(S, V.site, +x)), build: x => { const [i, k] = two(x), no = M.build(S, V.site, +i, k); if (!no) V.plot = undefined; say(no); }, up: x => say(M.upgrade(S, V.site, +x)),
  raze: x => { if (twice('rz' + V.site + x, t('再撳一次先會拆', 'Tap again to demolish'), t('攞返三成半造價', 'Returns 35% of the cost'))) say(M.raze(S, V.site, +x)); }, hire: x => say(M.hire(S, V.site, +x)), make: x => { const [i, v] = two(x); say(M.make(S, V.site, +i, +v)); },
  rb: x => { S.rb = +x; say(); }, bud: x => { const [i, b] = two(x); M.setProj(S, +i, { b: +b }); say(); }, pe: x => { const [i, d] = two(x), p = S.proj.find(p => p.id === +i); M.setProj(S, +i, { e: p.e + +d }); say(); }, kill: x => { if (twice('kl' + x, t('再撳一次先會取消', 'Tap again to cancel it'), t('用咗嘅錢攞唔返', 'Money already spent is lost'))) { M.setProj(S, +x, { kill: 1 }); say(); } },
  ptab: x => { tab.parts = x; { const b = (S.base || {})[D.FAMLN[x] || { rkt: 'spa', car: 'car' }[x]]; if (b && S.eng[b] > 0) ps = b; } hud(); }, ps: x => { ps = x; hud(); }, em: x => { tab.em = x; hud(); }, dev: i => { if (say(M.startPart(S, i, ps, tab.em))) note('good', 'gear', t('項目開始：', 'Project started: ') + n(D.PART[i].n), t('去項目部可以調預算同人手', 'Adjust its budget and people under Projects'), 'win:proj:'); },
  test: i => { const r = M.test(S, i); if (r.no) return say(r.no); note(r.boom ? 'bad' : 'good', r.boom ? 'fire' : 'tick', r.boom ? t('測試爆咗：', 'Test failure: ') + n(r.x[0]) : t('測試通過', 'Test passed'), (r.boom ? t('喺地面搵到好過喺天上，隱患減半。', 'Better on the ground than in flight. Faults halved.') : t('隱患減少。', 'Fewer faults.')) + t(` 數據 +${r.n}`, ` Data +${r.n}`)); say(); },
  de: x => set('d', 'eng', x), dn: x => +x > M.maxEng(S) ? say('tech:' + (+x > 9 ? 'c33' : 'c9')) : set('d', 'n', +x), dh: x => set('d', 'hull', x), da: x => set('d', 'avi', x), dr: x => set('d', 'rec', x || null), db: x => set('d', 'bo', +x), cy: x => set('c', 'body', x), cb: x => set('c', 'bat', x), cm: x => set('c', 'mot', x), cd: x => set('c', 'ada', x || null),
  mkv: () => { const k = S.veh.length, d = Object.assign({}, tab.d, { name: n(RNM[k % 7]) + ' ' + (k + 1) }); if (say(M.startVeh(S, d, ps))) note('good', 'gear', d.name + t(' 開始整合', ' integration started'), '', 'win:proj:'); }, mkc: () => { const k = S.cars.length, d = Object.assign({}, tab.c, { name: n(CNM[k % 6]) + ' ' + (k + 1) }); if (say(M.startCar(S, d, ps))) note('good', 'gear', d.name + t(' 開始準備量產', ' heads to production'), '', 'win:proj:'); },
  pr: x => { M.curCar(S).pr = +x; say(); }, scar: x => { S.selCar = +x; say(); }, mb: x => { const [m, k] = two(x); say(M.buyMat(S, m, +k)); }, ms: x => { const [m, k] = two(x); say(M.sellMat(S, m, +k)); }, lead: x => say(M.hireLead(S, x)), doc: x => say(M.setDoc(S, x)),
  res: x => { const no = M.setRes(S, x); tab.tk = x; if (no === 'done') return hud(); if (String(no).startsWith('link:')) return hud(); if (no) return hud(), note('bad', 'lock', n(D.TECH[x].n), why(no)); say(); }, voy: x => { const [i, k] = two(x); M.voyPick(S, S.voy[+i], +k); $('ask').innerHTML = ''; say(); },
  newq: () => { if (twice('nq', t('再撳一次開新局', 'Tap again for a new game'), t('開咗新公司先會取代而家嘅進度', 'Your current game is replaced once you found the new company'))) create(); }, new: () => create(), nope: () => { $('over').hidden = true; $('over').innerHTML = ''; hud(); },
  nf: x => { NEW.face = +x; create(1); }, na: x => { const A = D.ARCH[x]; NEW.arch = x; if (!A.line.includes(NEW.line)) NEW.line = A.line[0]; create(1); }, nl: x => { NEW.line = x; create(1); }, nt: x => { NEW.traits = NEW.traits.includes(x) ? NEW.traits.filter(z => z !== x) : [...NEW.traits.slice(-1), x]; create(1); }, nh: x => { NEW.home = x; create(1); },
  begin: () => { NEW.name = NEW.name.trim() || n(NM[0]); if (newLaw(NEW)) return create(1); start(M.newGame(Date.now() % 1e9 | 0, NEW)); if (S.paper) { W = 'paper'; hud(); } }
};
document.addEventListener('click', ev => { const e = ev.target.closest('[data-a]'); if (e && ACT[e.dataset.a]) ACT[e.dataset.a](e.dataset.x, ev); });
document.addEventListener('change', e => { if (e.target.id === 'sup') tab.sup = e.target.checked; if (e.target.id === 'autop') try { localStorage.setItem('burn-paper', e.target.checked ? '1' : '0'); } catch (x) { } });
$('ring').addEventListener('pointerover', ev => { const e = ev.target.closest('[data-x]'); if (e && ev.pointerType === 'mouse' && arm !== e.dataset.x) { arm = e.dataset.x; info(); for (const z of $('ring').children) z.classList.toggle('arm', z === e); } });
// 電腦上可以拖動視窗
$('win').addEventListener('pointerdown', e => {
  const h = e.target.closest('header'); if (!h || e.target.closest('button') || V.w < 900) return; const w = h.parentNode, r = w.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
  const mv = v => { pos = [Math.max(0, Math.min(V.w - 160, v.clientX - dx)), Math.max(50, Math.min(V.h - 80, v.clientY - dy))]; w.style.left = pos[0] + 'px'; w.style.top = pos[1] + 'px'; }, up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); }; addEventListener('pointermove', mv); addEventListener('pointerup', up);
});
const cv = $('map'), pt = new Map(); let drag = 0, pd = 0, out = 0;
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); drag = 0; pd = 0; V.stopFly(); });
cv.addEventListener('pointermove', e => {
  const p = pt.get(e.pointerId); if (!p) { if (V.layer === 'earth' && !busy && S) { const r = V.hitCity(e.clientX, e.clientY) ? null : V.hitReg(e.clientX, e.clientY); if (r !== V.hot) { V.hot = r; V.moved = 1; } } return; }
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; if (pt.size === 1 && !drag && Math.hypot(dx, dy) < 6) return; drag = 1; if (pt.size === 1 && V.layer === 'earth') { { const a = Terra.un(V, p[0], p[1]), z = Terra.un(V, e.clientX, e.clientY); V.cam.x += a[0] - z[0]; V.cam.y += a[1] - z[1]; } V.clamp(); } pt.set(e.pointerId, [e.clientX, e.clientY]);
  if (pt.size === 2) { const [a, b] = [...pt.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pd) wheel(d / pd, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pd = d; }
});
const lift = e => { const had = pt.delete(e.pointerId); if (had && !drag && !pt.size && e.type === 'pointerup') tap(e.clientX, e.clientY); pd = 0; }; cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
function wheel(k, x, y) { if (busy || !S || V.layer === 'site') return; if (V.layer === 'earth') { if (V.zoom(k, x, y) && k < 1) { out += 1 - k; if (out > .5) { out = 0; setLayer('orbit'); } } else out = 0; } else { out += 1 - k; if (out > .55) { out = 0; if (V.layer === 'orbit') setLayer('solar'); } if (out < -.55) { out = 0; setLayer(V.layer === 'solar' || aim ? 'orbit' : 'earth'); } } }
cv.addEventListener('wheel', e => { e.preventDefault(); wheel(Math.exp(-e.deltaY * .0014), e.clientX, e.clientY); }, { passive: false });
function tap(x, y) {
  if (!S) return; if (busy) { V.fx.forEach(f => { f.d = Math.min(f.d, 350); f.wait = 0; }); return; } if (W && V.w < 900) { W = null; return hud(); }
  if (V.layer === 'site') { const i = V.hitPlot(x, y); V.plot = i < 0 || V.plot === i ? undefined : i; return hud(); }
  if (V.layer !== 'earth') { const s = V.layer === 'solar' && (V.vz || []).find(z => z[0].e && !z[0].dn && Math.hypot(x - z[1], y - z[2]) < 30); if (s) return voyage({ b: s[0].b, k: s[0].e }); const k = V.hitOrb(x, y); if (k && !aim) spot(k); return; }
  const u = V.hitUnit(x, y), c = V.hitCity(x, y); if (u && !c) return ACT.unit(u); if (c && V.sel !== c) return at(c); V.sel = null; arm = null; V.unit = null; hud();
}
const OX = { leo: ['試飛同衛星網嘅位置', 'For test flights and your satellite network'], iss: ['補給同載人合約去呢度', 'Cargo and crew contracts go here'], geo: ['通訊同軍方衛星去呢度', 'Telecom and military satellites go here'], moon: ['要全回收大火箭同軌道加油', 'Needs a fully reusable giant and orbital refuelling'] };
function spot(k) { if (k === 'ear') return setLayer('earth'); const B = D.BODY[k]; if (!B) return note('', 'target', n(D.ORB[k].n), n(OX[k])); note('', 'target', n(B.n), (S.seen[k] ? n(B.find) + ' ' : t('未探索。要深空探測器。', 'Unexplored. Needs a deep-space probe. ')) + (B.ph === undefined ? t(`航程 ${dur(B.t)}`, `Flight time ${dur(B.t)}`) : M.winOpen(k, S.q) ? t('發射窗口開咗！', 'Launch window open!') : t('下次窗口：', 'Next window: ') + date(M.nextWin(k, S.q)))); }
addEventListener('keydown', e => {
  if (!S || !$('over').hidden || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.target.closest && e.target.closest('button') && (e.key === 'Enter' || e.key === ' ')) return; const k = e.key;
  if (k === 'Enter') end(); else if (k === 'Tab' && document.activeElement === cv) { const a = S.un.filter(u => !M.spent(S, u)), i = a.findIndex(u => u.id === V.unit); if (a.length) { e.preventDefault(); V.unit = null; ACT.unit(a[(i + 1) % a.length].id); } }
  else if (k === 'Escape') { if (W) { W = null; hud(); } else if (aim) ACT.noaim(); else if (V.layer === 'site' && V.plot !== undefined) ACT.plot(''); else if (V.layer !== 'earth') ACT.layer('earth'); else { V.sel = V.unit = null; hud(); } }
  else if ('1234'.includes(k)) ACT.layer(['earth', 'orbit', 'solar', 'site'][k - 1]); else { const d = { ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0], ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1] }[k]; if (d && V.layer === 'earth') { V.cam.x += d[0] * 60 / V.cam.s; V.cam.y += d[1] * 60 / V.cam.s; V.clamp(); } }
});
addEventListener('resize', () => hud());
window.__game = { get S() { return S; }, set S(x) { S = x; hud(); }, ACT, V, M, at, hud, get busy() { return busy; }, get W() { return W; }, set W(x) { W = x; hud(); }, get tab() { return tab; } };
