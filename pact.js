// 第二十二版：策略聯盟。每個聯盟有行業、類型、雙方條件同實際好處；開放年代同規模跟真實個案。冇畫面。
// 效果只經 fx() 讀，sim.js、sales.js 同 saga.js 唔使知有幾多種類型。真實個案來源見 SOURCES.md「第二十二版」。
(function (root) {
'use strict';
const D = root.D || (require('./mkt.js'), require('./data.js').D), K = root.Mkt || require('./mkt.js').Mkt, Fin = root.Fin || require('./fin.js').Fin;
const X = () => root.Sim || require('./sim.js').Sim;
const cl = (x, a, b) => Math.max(a, Math.min(b, x)), sum = (a, f) => a.reduce((x, y) => x + f(y), 0);
// 公司規模：初創、成長、中型、大型、巨企
const SIZE = [['初創', 'Startup'], ['成長期', 'Growing'], ['中型', 'Mid-sized'], ['大型', 'Large'], ['巨企', 'Giant']];
// 一次過比較成百個合作時，公司估值同年收入只計一次
let memo = null;
const val = S => memo ? memo.v : X().value(S), rev1 = S => memo ? memo.r : K.annual(S).r;
function batch(S, f) { if (memo) return f(); const v = X().value(S), r = K.annual(S).r; memo = { v, r }; try { return f(); } finally { memo = null; } }
const stage = S => { const v = val(S); return v < 150 ? 0 : v < 1e3 ? 1 : v < 1e4 ? 2 : v < 1e5 ? 3 : 4; };
const slots = S => [2, 3, 4, 5, 5][stage(S)];
const FAMS = { spa: ['eng', 'hull', 'avi'], car: ['bat', 'mot', 'body'], sw: ['sw'], chp: ['chp'], ai: ['ai'] };
const partN = (S, l) => Object.keys(S.parts).filter(p => S.parts[p].lv >= 1 && D.PART[p] && D.FAMLN[D.PART[p].fam] === l).length;
const techN = S => Object.keys(S.tech).length;
// need：[條件, 數值]。fx：sale 需求、cost 單位成本、rd 研發費、cap AI 產能、job 發射合約收入，全部係比例
// cash 即時收錢（佔估值）、eq 要俾嘅股份 %、pay 每季收錢（佔估值）、put 自己要投入（佔估值）、rp 每季研究點
const TY = {
  inc: { n: ['創業扶持計劃', 'Startup programme'], w: ['大公司送軟件、算力同導師俾初創，換你用佢嘅平台。', 'A big company gives startups software, computing time and mentors, and you build on its platform.'], by: { spa: ['ai', 'sw', 'spa'], car: ['ai', 'chp', 'sw'], sw: ['ai', 'sw'], chp: ['chp', 'ai'], ai: ['ai', 'chp', 'sw'] }, from: 2002, T: 8, big: 200, need: [['vmax', 400], ['pcap', 2e4]], rp: 3, fx: { rd: .08 }, re: ['2008 年，微硬向細軟件公司免費提供開發工具', 'In 2008 Macrosoft gave small software firms its developer tools for free'] },
  tec: { n: ['技術服務合約', 'Engineering contract'], w: ['大公司出錢請你開發零件。初創最穩陣嘅收入。', 'A big company pays you to develop parts for it. Steady income for a small firm.'], by: { spa: ['spa', 'sat'], car: ['car'], sw: ['sw', 'sat', 'car'], chp: ['chp', 'ai', 'car'], ai: ['ai', 'sw', 'car'] }, from: 2002, T: 8, big: 5, need: [['part', 1], ['rep', 25]], pay: .011, re: ['2011 年，豐川以一億美元請特斯啦造電動越野車動力系統', 'In 2011 Toyola paid Teslar $100M for the drivetrain of an electric SUV'] },
  fund: { n: ['策略入股', 'Strategic investment'], w: ['大公司出現金買你少數股份，亦會幫你介紹客戶。', 'A big company buys a small stake for cash and opens doors for you.'], by: { spa: ['ai', 'spa', 'sat'], car: ['car', 'ai', 'bat'], sw: ['ai', 'sw'], chp: ['chp', 'ai', 'car'], ai: ['ai', 'chp', 'sw'] }, from: 2002, T: 16, big: 8, need: [['part', 2], ['vmin', 30], ['rep', 30], ['own', 30]], cash: .075, eq: 7, fx: { sale: .03 }, re: ['2009 年，平致以約五千萬美元買入特斯啦近一成股份', 'In 2009 Mercedez-Bends bought nearly 10% of Teslar for about $50M'] },
  rd: { n: ['聯合研發', 'Joint research'], w: ['兩間公司夾錢夾人，一齊開發新技術。', 'Two companies share money and people to develop new technology.'], by: { spa: ['spa', 'chp', 'car'], car: ['car', 'bat', 'chp', 'ai'], sw: ['sw', 'ai'], chp: ['chp', 'ai'], ai: ['ai', 'chp', 'sw'] }, from: 2002, T: 12, need: [['tech', 8], ['vmin', 60], ['rep', 35]], rp: 5, fx: { rd: .12 }, re: ['2001 年，索尼亞、國際商機同另一間日本廠夾四億美元開發遊戲機處理器', 'In 2001 Sonny, IBN and another Japanese maker put $400M into a game console processor'] },
  lic: { n: ['技術授權', 'Technology licence'], w: ['用對方嘅專利。跨行業科技唔使自己由頭研究。', 'Use the partner’s patents, so cross-industry technology need not be built from scratch.'], by: { spa: ['chp', 'ai', 'car', 'bat'], car: ['bat', 'chp', 'ai', 'sw'], sw: ['ai', 'chp'], chp: ['chp', 'ai', 'sw'], ai: ['chp', 'sw', 'car'] }, from: 2002, T: 16, need: [['tech', 10], ['vmin', 100], ['rel', 35]], put: .012, fx: { cost: .04, rd: .05 }, link: 1, re: ['2023 年，福德向寧得時代買電池技術授權，自己喺密歇根州設廠', 'In 2023 Fjord licensed battery technology from Catle for its own plant in Michigan'] },
  sup: { n: ['長期供應協議', 'Long-term supply deal'], w: ['預先鎖定幾年嘅零件，換取平價同優先交貨。', 'Lock in years of parts for a lower price and priority delivery.'], by: { spa: ['spa', 'chp'], car: ['bat', 'chp'], sw: ['ai', 'sw'], chp: ['chp'], ai: ['chp'] }, from: 2002, T: 16, need: [['part', 2], ['rev', 10]], fx: { cost: .07 }, re: ['2011 年，松上同特斯啦簽四年電池供應，夠八萬架車用', 'In 2011 Panasonik agreed to supply Teslar with cells for 80,000 cars over four years'] },
  fab: { n: ['代工夥伴', 'Manufacturing partner'], w: ['對方替你生產，你專心設計。', 'The partner builds it so that you can focus on design.'], by: { car: ['car', 'ai'], chp: ['chp'], ai: ['ai', 'chp'] }, from: 2002, T: 16, ids: { chp: ['pek', 'han', 'shj', 'cor'], ai: ['fox', 'ibm', 'fuj', 'crw', 'pek'], car: ['fox', 'mbz', 'hon', 'hyu', 'gly', 'uni'] }, need: [['part', 2], ['rev', 25], ['rep', 35]], fx: { cost: .08, cap: .1 }, re: ['1998 年起，台積晶代工輝偉達嘅繪圖晶片', 'From 1998 Taisemi made Nvidium’s graphics chips under contract'] },
  dist: { n: ['聯合銷售', 'Joint selling'], w: ['用對方嘅店舖同客戶名單賣你嘅產品。', 'Sell through the partner’s shops and customer list.'], by: { spa: ['sat'], car: ['car', 'sw'], sw: ['ai', 'sw', 'sat'], chp: ['ai', 'sw'], ai: ['ai', 'sw', 'sat'] }, from: 2003, T: 12, need: [['mkt', 2], ['rev', 40], ['rep', 40]], fx: { sale: .1 }, re: ['2022 年，T 流動同太空探索X 合作，用衛星補手機收唔到嘅地方', 'In 2022 Tee-Mobile and SpaceZ teamed up to reach phones where towers cannot'] },
  lau: { n: ['發射長約', 'Multi-launch contract'], w: ['衛星公司一次過包起你幾年嘅火箭，每季付訂金。', 'A satellite company books years of your rockets and pays a deposit every quarter.'], by: { spa: ['sat', 'ai'] }, from: 2003, T: 12, need: [['fly', 1], ['rep', 35]], pay: .012, fx: { job: .05 }, re: ['2010 年，銥衛同太空探索X 簽 4.92 億美元合約，當時新火箭只飛過一次', 'In 2010 Iridiom signed a $492M deal with SpaceZ, whose new rocket had flown once'] },
  cld: { n: ['算力換股權', 'Computing for equity'], w: ['雲端公司出錢出算力，換股份同獨家供應。', 'A cloud company brings cash and computing power in return for shares and exclusivity.'], by: { ai: ['ai', 'sw'], sw: ['ai'] }, from: 2014, T: 20, big: 5, need: [['part', 1], ['tech', 14], ['vmin', 200], ['own', 28]], cash: .09, eq: 8, fx: { cap: .25, rd: .05 }, re: ['2019 年，微硬向一間 AI 實驗室投資十億美元，成為佢獨家雲端', 'In 2019 Macrosoft put $1B into an AI lab and became its exclusive cloud'] },
  jv: { n: ['合資廠', 'Joint-venture plant'], w: ['雙方出錢起同一間廠，成本同風險一人一半。', 'Both sides pay for one plant and split the cost and the risk.'], by: { car: ['bat', 'car'], chp: ['chp', 'car'], ai: ['chp', 'sw'], spa: ['spa'] }, from: 2004, T: 24, rmax: 300, need: [['vmin', 1500], ['rev', 300], ['rep', 45], ['rel', 45]], put: .03, fx: { cost: .12, sale: .04 }, re: ['2019 年，通勇同一間南韓電池廠夾 23 億美元起電池廠', 'In 2019 Genial Motors and a Korean battery maker put $2.3B into a shared cell plant'] },
  std: { n: ['標準聯盟', 'Shared standard'], w: ['同行採用你嘅規格，客戶用得更方便。', 'Rivals adopt your format, which makes life easier for customers.'], by: { car: ['car'], sw: ['sw', 'ai'], chp: ['chp'], ai: ['ai'] }, from: 2010, T: 16, rmax: 100, need: [['vmin', 4000], ['mkt', 5], ['share', 3], ['rep', 50]], fx: { sale: .13 }, re: ['2023 年，福德同通勇先後採用特斯啦嘅充電插頭', 'In 2023 Fjord and then Genial Motors adopted Teslar’s charging plug'] },
  con: { n: ['聯合投標', 'Joint bid'], w: ['幾間公司合組一隊，搶政府大型太空項目。', 'Several firms bid as one team for large government space work.'], by: { spa: ['spa'] }, from: 2005, T: 16, rmax: 100, need: [['vmin', 2500], ['fly', 10], ['rep', 50], ['rel', 50]], fx: { job: .15, cost: .05 }, re: ['2019 年，藍源、洛馬田同諾斯羅普曼合組一隊投標登月船', 'In 2019 Blue Origami, Lockhead Marvin and Northrup Gruman bid together for a Moon lander'] }
};
const IDS = Object.keys(TY), lnOf = s => K.secLn(s);
const ratio = (S, i) => K.capN(S, i) / Math.max(5, val(S));
const $ = v => v >= 1e6 ? '$' + (v / 1e6).toFixed(1) + 'T' : v >= 1e3 ? '$' + (v / 1e3).toFixed(v >= 1e4 ? 0 : 1) + 'B' : '$' + (v < 10 ? +v.toFixed(1) : Math.round(v)) + 'M';
const mkN = S => Object.keys(S.inf).filter(r => (S.inf[r].me || 0) > 4).length, shr = (S, l) => { const H = S.ms && S.ms[S.ms.length - 1]; return H ? Math.max(0, ...Object.keys(D.IND).filter(k => D.IND[k].ln === l).map(k => H[k] ? H[k].me : 0)) : 0; };
// 逐條條件：[過唔過, 中文, English]
function checks(S, i, ty, l) {
  const Z = TY[ty], s = D.STK[i], y = X().year(S), v = val(S), o = [], add = (ok, zh, en) => o.push({ ok: !!ok, n: [zh, en] }), cy = D.CTRY[s.cy].n, r = ratio(S, i);
  if (y < Z.from) add(0, `${Z.from} 年之後先有呢類合作`, `Deals like this start in ${Z.from}`);
  for (const [k, q] of Z.need) {
    if (k === 'vmin') add(v >= q, `你公司估值 ${$(q)} 或以上（而家 ${$(v)}）`, `Your company is worth ${$(q)} or more (now ${$(v)})`);
    if (k === 'vmax') add(v < q, `你公司估值低過 ${$(q)}`, `Your company is worth under ${$(q)}`);
    if (k === 'pcap') add(K.capN(S, i) >= q, `對方市值 ${$(q)} 或以上`, `The partner is worth ${$(q)} or more`);
    if (k === 'rep') add(S.rep >= q, `聲譽 ${q}（而家 ${Math.round(S.rep)}）`, `Reputation ${q} (now ${Math.round(S.rep)})`);
    if (k === 'part') add(partN(S, l) >= q, `${D.LINE[l].n[0]}有 ${q} 款自家零件或產品（而家 ${partN(S, l)}）`, `${q} finished ${q > 1 ? 'parts or products' : 'part or product'} in ${low(D.LINE[l].n[1])} (now ${partN(S, l)})`);
    if (k === 'tech') add(techN(S) >= q, `${q} 項科技（而家 ${techN(S)}）`, `${q} technologies (now ${techN(S)})`);
    if (k === 'rev') { const a = rev1(S); add(a >= q, `年收入 ${$(q)}（而家 ${$(Math.max(0, a))}）`, `Yearly revenue of ${$(q)} (now ${$(Math.max(0, a))})`); }
    if (k === 'mkt') add(mkN(S) >= q, `喺 ${q} 個地區有客戶（而家 ${mkN(S)}）`, `Customers in ${q} regions (now ${mkN(S)})`);
    if (k === 'share') add(shr(S, l) >= q, `市場佔有率 ${q}%（而家 ${shr(S, l).toFixed(1)}%）`, `A ${q}% market share (now ${shr(S, l).toFixed(1)}%)`);
    if (k === 'fly') add(S.st.ok >= q, `成功發射 ${q} 次（而家 ${S.st.ok}）`, `${q} successful ${q > 1 ? 'launches' : 'launch'} (now ${S.st.ok})`);
    if (k === 'rel') add((S.rel[s.cy] || 30) >= q, `同${cy[0]}關係 ${q}（而家 ${Math.round(S.rel[s.cy] || 30)}）`, `Relations with ${the(s.cy, cy[1])} at ${q} (now ${Math.round(S.rel[s.cy] || 30)})`);
    if (k === 'own') add(S.own - Z.eq >= q - 1e-6, `簽約後你仍然持股 ${q}% 或以上`, `You still own ${q}% or more afterwards`);
  }
  if (Z.big) add(r >= Z.big, `對方要大過你 ${Z.big} 倍以上`, `The partner is at least ${Z.big} times your size`);
  if (Z.rmax) add(r <= Z.rmax, `對方唔可以大過你 ${Z.rmax} 倍（而家 ${r < 10 ? r.toFixed(1) : Math.round(r)} 倍）`, `The partner is no more than ${Z.rmax} times your size (now ${r < 10 ? r.toFixed(1) : Math.round(r)})`);
  const riv = K.peers(i).find(k => S.ally.some(a => a.id === k)); if (riv) add(0, `你同佢對手${D.STK[riv].n[0]}有合作`, `You already work with its rival, ${D.STK[riv].n[1]}`);
  return o;
}
const low = s => /^[A-Z]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1), the = (c, s) => /^(us|uk|nl|sa)$/.test(c) && !/^the /i.test(s) ? 'the ' + s : s;
// 好處大細：跟你規模、對方規模同聲譽
const force = (S, i) => cl(.75 + stage(S) * .08 + (K.capN(S, i) > 1e5 ? .15 : 0) + (S.rep - 50) / 250, .6, 1.4);
function terms(S, i, ty, l) {
  const Z = TY[ty], v = val(S), k = force(S, i), t = { ty, ln: l, T: Z.T, fx: {} }; for (const f in Z.fx || {}) t.fx[f] = +(Z.fx[f] * k).toFixed(3);
  if (Z.rp) t.rp = Math.round(Z.rp * k * (1 + (X().year(S) - 2002) * .12)); if (Z.cash) { t.cash = Math.round(Math.min(K.capN(S, i) * .02, Math.max(2, v * Z.cash * (.8 + k * .3)))); t.eq = Z.eq; } if (Z.pay) t.pay = +Math.min(900, Math.max(.5, v * Z.pay * k)).toFixed(1); if (Z.put) t.put = Math.max(1, Math.round(v * Z.put)); return t;
}
const PC = x => (x * 100).toFixed(x < .1 ? 1 : 0).replace('.0', '') + '%';
const G = { sale: x => [`產品需求 +${PC(x)}`, `Demand +${PC(x)}`], cost: x => [`單位成本 −${PC(x)}`, `Unit cost −${PC(x)}`], rd: x => [`研發費 −${PC(x)}`, `Development cost −${PC(x)}`], cap: x => [`產能 +${PC(x)}`, `Output capacity +${PC(x)}`], job: x => [`發射合約收入 +${PC(x)}`, `Launch contract pay +${PC(x)}`] };
function gives(t) { const o = []; if (t.cash) o.push([`即收 ${$(t.cash)}`, `${$(t.cash)} in cash now`]); if (t.pay) o.push([`每季收 ${$(t.pay)}`, `${$(t.pay)} every quarter`]); for (const f in t.fx) o.push(G[f](t.fx[f])); if (t.rp) o.push([`每季研究點 +${t.rp}`, `+${t.rp} research points a quarter`]); if (TY[t.ty].link) o.push(['可以用對方行業嘅連接科技', 'Access to linking technology in their field']); return o; }
function asks(S, t) { const o = [[`律師同談判費 ${$(fee(S))}`, `${$(fee(S))} in legal and negotiation costs`]]; if (t.eq) o.push([`俾對方 ${t.eq}% 股份`, `${t.eq}% of your shares`]); if (t.put) o.push([`你投入 ${$(t.put)}`, `${$(t.put)} from you`]); return o; }
const fee = S => { const v = val(S); return +Math.min(80, Math.max(.3, v * .003)).toFixed(1); };
const lines = S => S.lines && S.lines.length ? S.lines : [S.core];
// 某間公司可以傾邊幾種：揀返自己有做嘅業務
function kinds(S, i) { const s = D.STK[i].sec, o = []; for (const ty of IDS) for (const l of lines(S)) { const Z = TY[ty]; if (!Z.by[l] || !Z.by[l].includes(s)) continue; if (Z.ids && Z.ids[l] && !Z.ids[l].includes(i)) continue; if (Z.ty === 'x') continue; o.push({ ty, ln: l }); break; } return o; }
function no(S, i, ty, l) {
  if (!K.listed(S, i)) return 'none'; if (S.ally.some(a => a.id === i)) return 'done'; if (S.ally.length >= slots(S)) return 'max'; if ((S.cd['al' + i] || 0) > S.q) return 'wait:' + (S.cd['al' + i] - S.q); if (K.sanc(S) && ['us', 'uk', 'de', 'fr', 'nl', 'jp', 'kr', 'tw', 'au', 'ca'].includes(D.STK[i].cy)) return 'law:sanc';
  if (ty && S.ally.some(a => a.ty === ty && a.ln === l)) return 'alty'; const t = ty && terms(S, i, ty, l); if (S.cash < fee(S) + (t && t.put || 0)) return 'cash'; if (ty && checks(S, i, ty, l).some(c => !c.ok)) return 'cond'; return null;
}
function odds(S, i, ty) {
  const s = D.STK[i], cn = K.isCN(S), cross = cn !== (s.cy === 'cn'), r = ratio(S, i), Z = TY[ty || 'sup'], z = S.stk[i], over = Z.big ? 0 : Math.max(0, Math.log10(Math.max(1, r)) - 1.5) * .1;
  return cl(.42 + S.rep / 260 + ((S.rel[s.cy] || 30) - 40) / 350 + (z.me >= .1 ? .2 : z.me >= .02 ? .1 : 0) + (S.list ? .05 : 0) + (S.back && S.back.includes(i) ? .2 : 0) - over - (cross ? S.geo / 220 : 0), .05, .95);
}
const best = (S, i) => batch(S, () => best0(S, i));
const best0 = (S, i) => { const L = kinds(S, i).filter(k => !no(S, i, k.ty, k.ln)); return L.length ? L[L.length - 1] : null; };
function ask(S, i, ty, l) {
  if (!ty) { const b = best(S, i); if (!b) return { no: no(S, i) || 'cond' }; ty = b.ty; l = b.ln; } const n = no(S, i, ty, l); if (n) return { no: n };
  Fin.pay(S, -fee(S), 'sga'); S.cd['al' + i] = S.q + 3; if (X().rnd(S) >= odds(S, i, ty)) return { ok: false };
  const t = terms(S, i, ty, l), a = Object.assign({ id: i, q: S.q + t.T, q0: S.q, got: 0 }, t); if (t.put) Fin.pay(S, -t.put, 'oth', l, 'pact:' + i);
  if (t.cash) { Fin.pay(S, t.cash, 'cap'); a.got += t.cash; K.dilute(S, t.eq); S.sh[i] = (S.sh[i] || 0) + t.eq; }
  S.ally.push(a); K.bump(S, .03 + (t.cash ? .02 : 0), 'ally'); K.apply(S, { [i]: .02 }); S.hl.push({ k: 'ally', id: i, ty, ln: l }); S.st.pact = (S.st.pact || 0) + 1; return { ok: true, a };
}
// 總效果。同一種好處有上限，免得疊到離譜
const CAP = { sale: .3, cost: .2, rd: .25, cap: .4, job: .25 };
const fx = (S, f, l) => Math.min(CAP[f], sum(S.ally, a => a.fx && a.fx[f] && (!l || a.ln === l) ? a.fx[f] : 0));
// 每季：收錢、收研究點；條件唔再成立就提早拆夥
function quarter(S) { for (const a of S.ally.slice()) { if (!a.ty) continue; if (a.pay) { Fin.pay(S, a.pay, 'rev', a.ln, 'pact:' + a.id); a.got += a.pay; } if (a.rp) S.rp += a.rp; if (S.rep < 15 && X().rnd(S) < .25) { S.ally = S.ally.filter(z => z !== a); S.hl.push({ k: 'split', id: a.id, x: 'rep' }); } } }
const income = S => sum(S.ally, a => a.pay || 0);
// 推介：而家簽得成嘅先，之後係差一個條件嘅
const offers = (S, sec, nmax) => batch(S, () => offers0(S, sec, nmax));
function offers0(S, sec, nmax) { const o = []; for (const i of K.IDS) { if (!K.listed(S, i) || S.ally.some(a => a.id === i) || (sec && sec !== 'all' && D.STK[i].sec !== sec)) continue; for (const k of kinds(S, i)) { const c = checks(S, i, k.ty, k.ln), miss = c.filter(x => !x.ok).length; o.push({ i, ty: k.ty, ln: k.ln, c, miss, od: odds(S, i, k.ty), x: K.hash(S.seed ^ (S.q >> 2), i + k.ty) }); } } return o.sort((a, b) => a.miss - b.miss || (b.od + b.x * .3) - (a.od + a.x * .3)).slice(0, nmax || 200); }
root.Pact = { batch, TY, IDS, SIZE, stage, slots, checks, terms, gives, asks, fee, kinds, no, odds, best, ask, fx, quarter, income, offers, partN, techN, mkN, shr, $ };
K.askAlly = ask; K.allyOdds = odds; K.allyNo = no; K.allyCost = fee;
})(typeof window === 'undefined' ? module.exports : window);
