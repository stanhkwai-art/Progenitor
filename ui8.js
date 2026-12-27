// 介面八：開場畫面、創辦人同掌舵人、全球首富榜。身家同排名全部由 people.js 計。
const PP = window.Ppl, PIX = Object.fromEntries(D.PFACE.map((k, i) => [k, i])), $b = w => w >= 1000 ? '$' + (w / 1000).toFixed(2) + 'T' : w >= 100 ? '$' + Math.round(w) + 'B' : w >= 1 ? '$' + w.toFixed(1) + 'B' : '$' + Math.max(1, Math.round(w * 1000)) + 'M';
const pf = (id, s) => { const i = PIX[id]; return `<i class="pf" style="width:${s}px;height:${s}px;background-size:${s * 10}px auto;background-position:-${i % 10 * s}px -${Math.floor(i / 10) * s}px"></i>`; };
const wn = id => id === 'me' ? esc(S.fd.name) : n(D.WHO[id].n), yq8 = y => Math.floor(y + 1e-6);
const ROLE = { f: ['創辦人', 'Founder'], h: ['創辦人', 'Founder'], l: ['掌舵人', 'Leader'] };
const cosOf = id => (PP.COS[id] || []), firm = id => { const x = D.RICH[id] && D.RICH[id].x; return x ? n(x) : cosOf(id).map(kn8).join(t('、', ', ')); }, kn8 = c => n((D.STK[c] || D.RIV[c]).n);
const estT = id => D.RICH[id] && D.RICH[id].est ? t('約 ', '~') : '';

// ── 首富榜 ──
function richP() {
  PP.init(S); if (tab.who) return who(tab.who);
  const TT = PP.table(S), T = TT.filter(x => x.on), old = S.rk0 || S.rk || {}, me = TT.find(x => x.id === 'me'), all = tab.rall, L8 = all ? T : T.slice(0, 20), mx = T[0].w, y8 = M.year(S), gate = PP.cut(y8);
  const row = x => { const d = old[x.id] && old[x.id] <= 100 ? old[x.id] - x.r : 0, h = S.wh[x.id], p = h && h.a.length > 1 ? x.w / h.a[Math.max(0, h.a.length - 5)] - 1 : 0; return `<button class="rr ${x.id === 'me' ? 'mine' : ''}" data-a="who" data-x="${x.id}"><span class="nr"><b>${x.r}</b><em class="${d > 0 ? 'up' : 'dn'}">${d > 0 ? '▲' + d : d < 0 ? '▼' + -d : ''}</em></span>${x.id === 'me' ? face(S.fd.face, 'ceo', 44) : pf(x.id, 44)}<span><b>${wn(x.id)}</b><small>${x.id === 'me' ? t('你', 'You') : firm(x.id)}</small><i class="br8"><i style="width:${Math.max(1, x.w / mx * 100)}%"></i></i></span><span class="rv"><b>${estT(x.id)}${$b(x.w)}</b><small class="${cls(p)}">${p ? p1(p) + t(' 一年', ' in a year') : ''}</small></span></button>`; };
  return `${me.on ? `<p>${t(`你排全球第 ${me.r} 位。`, `You are number ${me.r} in the world.`)}</p>` : `<div class="ix5 me8"><b>${t('你未上榜', 'You are not on the list yet')}</b><br>${me.r > 9999 ? t(`榜單上你身家約 ${$b(me.w)}，連十億富豪都未係。`, `The list would put you at about ${$b(me.w)}, short of a billion.`) : t(`榜單上你身家約 ${$b(me.w)}，估計全球第 ${me.r} 位。`, `The list would put you at about ${$b(me.w)}, roughly number ${me.r}.`)}${t(`頭一百名要有 ${$b(gate)}，仲差 ${$b(gate - me.w)}。`, ` The top 100 starts at ${$b(gate)}, so you need ${$b(gate - me.w)} more.`)}${bar(me.w / gate, '#f0562b')}</div>`}<p>${t('全球百大富豪。2026 年之前跟真實榜單，再隨呢局嘅新聞同股價上落。', "The world's 100 richest. Figures follow the real lists to 2026, then move with this game's news and share prices.")}</p><div class="rl">${L8.map(row).join('')}${!all && me.on && me.r > 20 ? '<div class="dots">…</div>' + row(me) : ''}</div><div class="rw">${btn('rall', all ? '' : 1, all ? t('只睇頭 20 名', 'Top 20 only') : t('睇全部', 'Show everyone'))}</div><p class="hn">${t('「約」係公開榜單以外嘅估算。表上只列出同遊戲公司有關嘅人，另加幾位其他行業富豪，中間跳咗嘅名次係其他人，名次係估算。你未上市嘅股份只當一半計，上市後當七成，再同過去三年平均比較取細嗰個。名同頭像都改過，唔係真人。', '“~” marks estimates outside the published lists. Only people from the game’s companies and a few others are shown; the gaps are everyone else, and ranks are estimates. Your unlisted shares count at half value, listed ones at 70%, and never above your three-year average. Names and portraits are altered.')}</p>`;
}
const chart8 = h => { const a = h.a, W8 = 600, H = 150, mx = Math.max(...a) * 1.05, x = i => 44 + i / Math.max(1, a.length - 1) * (W8 - 54), y = v => H - 22 - v / mx * (H - 34), y0 = 2002 + h.q / 4, ti = [0, Math.floor((a.length - 1) / 2), a.length - 1]; return `<svg class="ch8" viewBox="0 0 ${W8} ${H}" role="img" aria-label="${t('身家走勢', 'Net worth over time')}"><path d="M44 ${H - 22}H${W8 - 10}M44 ${y(mx / 2.1)}H${W8 - 10}" class="gl"/><text x="40" y="${y(mx / 1.05) + 4}" text-anchor="end">${$b(mx / 1.05)}</text><text x="40" y="${y(mx / 2.1) + 4}" text-anchor="end">${$b(mx / 2.1)}</text><path class="ar8" d="M44 ${H - 22}${a.map((v, i) => `L${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join('')}L${x(a.length - 1)} ${H - 22}Z"/><polyline points="${a.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}"/>${ti.map((i, k) => `<text x="${x(i)}" y="${H - 5}" text-anchor="${['start', 'middle', 'end'][k]}">${yq8(y0 + i / 4)}</text>`).join('')}</svg>`; };
const rk8 = x => x.on ? t(`全球第 ${x.r} 位`, `World No. ${x.r}`) : t('百大以外', 'Outside the top 100');
function who(id) {
  const T = PP.table(S), x = T.find(z => z.id === id), y = M.year(S), W8 = D.WHO[id], h = S.wh[id], back = btn('who', '', t('返回首富榜', 'Back to the rich list')), gone = W8 && W8.died && y >= W8.died;
  if (id === 'me') return `<div class="rw">${back}</div><div class="ph">${face(S.fd.face, 'ceo', 84)}<div><b class="big">${esc(S.fd.name)}</b><small>${t(`持有自己公司 ${Math.round(S.own)}%`, `Owns ${Math.round(S.own)}% of the company`)}</small></div><b>${$b(x.w)}<br><small>${rk8(x)}</small></b></div>${h && h.a.length > 1 ? chart8(h) : ''}<p>${t('榜單計法保守：未上市股份當一半，上市後當七成。集資會攤薄持股，但公司值錢咗，身家一樣會升。', 'The list counts cautiously: half value for unlisted shares, 70% once listed. Raising money dilutes you, but a more valuable company can still make you richer.')}</p>`;
  const C = cosOf(id), role = C.map(c => { const r = D.HEAD[c].find(z => z[0] === id); return `<button class="lk2" data-a="stk" data-x="${D.STK[c] ? c : ''}">${kn8(c)}</button> ${n(ROLE[r[2]])}`; }).join(t('，', ', '));
  let ev = ''; if (h) { const ws = q => h.a[q - h.q], L8 = PP.why(S, id, Math.max(h.q + 1, S.q - 59), S.q).filter(e => ws(e.q) && ws(e.q - 1)).slice(-14).reverse(); ev = L8.map(e => { const N = D.NEWS[e.n], d = ws(e.q) - ws(e.q - 1); return `<li><small>${date(e.q)}</small><span>${esc(K.story(S, { k: 'real', n: e.n }, L, FMT()).t)}</span><b class="${d > 0 ? 'up' : 'dn'}">${d > 0 ? '+' : '−'}${$b(Math.abs(d))}</b></li>`; }).join(''); }
  return `<div class="rw">${back}</div><div class="ph">${pf(id, 84)}<div><b class="big">${n(W8.n)}</b><small>${C.length ? role : firm(id)}</small></div>${x ? `<b>${estT(id)}${$b(x.w)}<br><small>${rk8(x)}</small></b>` : ''}</div>${gone ? `<p>${t(`${Math.floor(W8.died)} 年離世。`, `Died in ${Math.floor(W8.died)}.`)}</p>` : ''}${h && h.a.length > 1 ? `<h3>${t('身家走勢', 'Net worth')}</h3>${chart8(h)}` : ''}${ev ? `<h3>${t('推動身家嘅真實新聞', 'Real events behind it')}</h3><p class="hn">${t('右邊係嗰季身家總變化，同一季可能有幾單新聞。', 'The figure is the total change that quarter, which may have several causes.')}</p><ul class="ev8">${ev}</ul>` : ''}`;
}
const stock8 = WIN.stock;
WIN.stock = () => { const c = stock8.call(0), rich = tab.stock === 'rich', b = `<button class="${rich ? 'on' : ''}" data-a="wt" data-x="stock:rich">${t('首富榜', 'Rich list')}</button>`; return c.replace('</div><div class="bd">', b + '</div><div class="bd">').replace(/$/, ''); };

// ── 公司頁：創辦人 ──
const one8 = one;
function headP(i) {
  const y = M.year(S), H = PP.heads(i, y).filter(h => !h.yet); if (!H.length) return ''; const T = PP.table(S);
  return `<div class="hd8">${H.map(h => { const w = T.find(x => x.id === h.id), W8 = D.WHO[h.id]; return `<button data-a="who" data-x="${h.id}" class="${h.gone ? 'gone' : ''}">${pf(h.id, 56)}<span><b>${n(W8.n)}</b><small>${n(ROLE[h.role])}${h.gone ? W8.died ? t(`・${Math.floor(W8.died)} 年離世`, `, died ${Math.floor(W8.died)}`) : t('・已離任', ', left') : w ? `・${estT(h.id)}${$b(w.w)}` : ''}</small></span></button>`; }).join('')}</div>`;
}
one = i => { const x = one8(i), k = x.indexOf('<div class="gr2">'); return k < 0 ? headP(i) + x : x.slice(0, k) + headP(i) + x.slice(k); };

// ── 報紙：新聞令邊個身家升跌 ──
function pplChips(h) {
  if (h.k !== 'real') return ''; const c = D.NEWS[h.n][3].c; if (!c) return ''; const T = PP.table(S), o = {};
  for (const i in c) for (const p of D.HEAD[i] || []) { const R = D.RICH[p[0]], x = T.find(z => z.id === p[0]); if (R && x && R.s && x.w > .8) o[p[0]] = (o[p[0]] || 0) + x.w * (Math.exp(R.s * c[i] * .8) - 1); }
  return Object.entries(o).filter(x => Math.abs(x[1]) > .05).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, 2).map(([id, v]) => `<button class="mv wp ${v > 0 ? 'up' : 'dn'}" data-a="who" data-x="${id}">${pf(id, 24)}${wn(id)} ${v > 0 ? '+' : '−'}${$b(Math.abs(v))}</button>`).join('');
}
Object.assign(ACT, { who: x => { tab.who = x || null; tab.stock = 'rich'; W = 'stock'; hud(); const b = document.querySelector('.wn .bd'); if (b) b.scrollTop = 0; }, rall: x => { tab.rall = x; hud(); } });
const wt8 = ACT.wt; ACT.wt = x => { if (x === 'stock:rich') tab.who = null; wt8(x); };

// ── 開場畫面 ──
let onTitle = 0, tRaf = 0;
function title() {
  onTitle = 1; const o = $('over'), has = S && !S.over; o.hidden = false; document.documentElement.lang = L ? 'en' : 'zh-Hant-HK';
  o.innerHTML = `<div class="ttl"><canvas id="tcv" aria-hidden="true"></canvas><div class="tbx"><h1>${t('開創者', 'Progenitor')}</h1><p>${t('由一間小公司，到第一批踏上火星嘅人。', 'From one small company to the first people on Mars.')}</p><div class="tbn">${has ? `<button class="b go" data-a="tcont">${t('繼續', 'Continue')}<small>${esc(S.fd.name)}・${date(S.q, S.wk || 0)}</small></button>` : ''}<button class="b ${has ? '' : 'go'}" data-a="tnew">${t('開新局', 'New game')}</button><button class="b" data-a="svopen">${t('讀取進度', 'Load a game')}</button></div></div><button class="b tlg" data-a="lang">${L ? '中文' : 'English'}</button></div>`;
  scene($('tcv'));
}
// 地球用真實貼圖投影成球面，太陽由左邊照過嚟；一支火箭由地球飛向火星
function scene(c) {
  const im = new Image(); im.src = window.GLOBE; cancelAnimationFrame(tRaf);
  const go = () => {
    if (!c.isConnected) return; const w = innerWidth, h = innerHeight, r = Math.min(devicePixelRatio || 1, 2), g = c.getContext('2d'); c.width = w * r; c.height = h * r; g.setTransform(r, 0, 0, r, 0, 0);
    const tall = w < 700, R = tall ? w * .78 : Math.min(h * .82, w * .46), ex = tall ? w * .5 : w * .2, ey = tall ? h * 1.02 : h * .98, mr = tall ? w * .13 : h * .12, mx = tall ? w * .78 : w * .84, my = tall ? h * .15 : h * .24;
    const bg = document.createElement('canvas'); bg.width = c.width; bg.height = c.height; const b = bg.getContext('2d'); b.setTransform(r, 0, 0, r, 0, 0);
    const sky = b.createLinearGradient(0, 0, w, h); sky.addColorStop(0, '#0a1420'); sky.addColorStop(.6, '#0d1c2c'); sky.addColorStop(1, '#2a1a18'); b.fillStyle = sky; b.fillRect(0, 0, w, h);
    let s = 7; const rn = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < w * h / 2600; i++) { b.globalAlpha = .15 + rn() * .75; b.fillStyle = rn() < .15 ? '#ffd9b0' : '#e8f1ff'; const z = rn() < .06 ? 1.6 : .8; b.fillRect(rn() * w, rn() * h, z, z); } b.globalAlpha = 1;
    // 火星
    const halo = b.createRadialGradient(mx, my, mr * .9, mx, my, mr * 1.8); halo.addColorStop(0, 'rgba(226,120,70,.35)'); halo.addColorStop(1, 'rgba(226,120,70,0)'); b.fillStyle = halo; b.fillRect(mx - mr * 2, my - mr * 2, mr * 4, mr * 4);
    b.imageSmoothingQuality = 'high'; b.drawImage(window.planet('mar', Math.round(mr * 2 * Math.min(r, 1.5)), -1, .15), mx - mr, my - mr, mr * 2, mr * 2);
    // 地球
    const N8 = Math.min(720, Math.round(R * 2 * Math.min(r, 1.5))), gc = document.createElement('canvas'); gc.width = gc.height = N8; const q = gc.getContext('2d'), out = q.createImageData(N8, N8), tc = document.createElement('canvas'); tc.width = im.width; tc.height = im.height; const tg = tc.getContext('2d', { willReadFrequently: true }); tg.drawImage(im, 0, 0); const tx = tg.getImageData(0, 0, im.width, im.height).data, lit = [-.55, -.62, .56], tilt = .5, l0 = 1.95;
    for (let j = 0; j < N8; j++) for (let i = 0; i < N8; i++) { const x = (i + .5) / N8 * 2 - 1, y = (j + .5) / N8 * 2 - 1, d = x * x + y * y; if (d > 1) continue; const z = Math.sqrt(1 - d), Y = -y * Math.cos(tilt) + z * Math.sin(tilt), Z = y * Math.sin(tilt) + z * Math.cos(tilt), lat = Math.asin(Math.max(-1, Math.min(1, Y))), lon = Math.atan2(x, Z) + l0, U = ((lon / 6.2832 + .5) % 1 + 1) % 1 * (im.width - 1), V8 = Math.max(0, Math.min(im.height - 1.01, (.5 - lat / 3.1416) * (im.height - 1))), u = U | 0, v = V8 | 0, fu = U - u, fv = V8 - v, k = (v * im.width + u) * 4, k2 = k + im.width * 4, mx8 = c => (tx[k + c] * (1 - fu) + tx[k + 4 + c] * fu) * (1 - fv) + (tx[k2 + c] * (1 - fu) + tx[k2 + 4 + c] * fu) * fv, sh = Math.max(.035, x * lit[0] + y * lit[1] + z * lit[2]) * 1.25, rim = Math.pow(1 - z, 3) * .8 * Math.max(.1, sh), p = (j * N8 + i) * 4;
      out.data[p] = mx8(0) * sh + 70 * rim; out.data[p + 1] = mx8(1) * sh + 150 * rim; out.data[p + 2] = mx8(2) * sh * 1.05 + 255 * rim; out.data[p + 3] = d > .985 ? 255 * (1 - d) / .015 : 255; }
    q.putImageData(out, 0, 0); const at = b.createRadialGradient(ex, ey, R * .97, ex, ey, R * 1.13); at.addColorStop(0, 'rgba(110,185,255,.55)'); at.addColorStop(1, 'rgba(110,185,255,0)'); b.fillStyle = at; b.beginPath(); b.arc(ex, ey, R * 1.13, 0, 7); b.fill(); b.imageSmoothingQuality = 'high'; b.drawImage(gc, ex - R, ey - R, R * 2, R * 2);
    // 軌跡：貝茲曲線，由發射點去火星
    const a0 = -.95, P = [[ex + Math.cos(a0) * R * .985, ey + Math.sin(a0) * R * .985], [ex + (mx - ex) * (tall ? 1.1 : .62), my + (ey - my) * .12], [mx - mr * 1.15, my + mr * .35]], pt = k => [0, 1].map(d => (1 - k) * (1 - k) * P[0][d] + 2 * k * (1 - k) * P[1][d] + k * k * P[2][d]);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, t0 = performance.now(); let last = 0;
    const fr = now => {
      if (!c.isConnected) return; if (now - last < 30 && !still) { tRaf = requestAnimationFrame(fr); return; } last = now; const k = still ? .62 : ((now - t0) / 15000 + .12) % 1.12, e = Math.min(1, k); g.drawImage(bg, 0, 0, w, h); g.setLineDash([2, 7]); g.strokeStyle = 'rgba(200,220,240,.3)'; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i <= 60; i++) g[i ? 'lineTo' : 'moveTo'](...pt(i / 60)); g.stroke(); g.setLineDash([]);
      if (k <= 1) { for (let i = 0; i < 40; i++) { const f = e - i * .006; if (f < 0) break; g.globalAlpha = (1 - i / 40) * .8; g.strokeStyle = i < 5 ? '#fff3d6' : '#ffae5c'; g.lineWidth = 3.4 * (1 - i / 46); g.beginPath(); g.moveTo(...pt(f)); g.lineTo(...pt(Math.max(0, f - .007))); g.stroke(); } g.globalAlpha = 1; const [x, y] = pt(e), [x2, y2] = pt(Math.max(0, e - .01)), an = Math.atan2(y - y2, x - x2), z = tall ? 7 : 10; g.save(); g.translate(x, y); g.rotate(an); g.fillStyle = '#f4f7fa'; g.beginPath(); g.moveTo(z * 1.7, 0); g.quadraticCurveTo(z * .8, -z * .5, -z, -z * .38); g.lineTo(-z, z * .38); g.quadraticCurveTo(z * .8, z * .5, z * 1.7, 0); g.fill(); g.fillStyle = '#c8452a'; g.beginPath(); g.moveTo(-z * .5, -z * .4); g.lineTo(-z * 1.4, -z); g.lineTo(-z, -z * .3); g.moveTo(-z * .5, z * .4); g.lineTo(-z * 1.4, z); g.lineTo(-z, z * .3); g.fill(); g.restore(); }
      if (!still) tRaf = requestAnimationFrame(fr);
    }; fr(t0 + 40);
  };
  if (im.complete && im.width) go(); else im.onload = go; clearTimeout(scene.t); scene.go = go;
}
addEventListener('resize', () => { if ($('tcv')) { clearTimeout(scene.t); scene.t = setTimeout(() => { cancelAnimationFrame(tRaf); scene.go(); }, 150); } });
const back8 = ACT.svback, lang8 = ACT.lang;
Object.assign(ACT, {
  tcont: () => { onTitle = 0; ACT.nope(); }, tnew: () => { onTitle = 0; create(); }, title: () => { W = null; hud(); title(); },
  svback: () => { if (onTitle) { sv.msg = ''; title(); } else back8(); }, lang: () => { lang8(); if (onTitle && $('tcv')) title(); }
});
const start8 = start; start = s => { onTitle = 0; start8(s); };
if (!/[?&]skip\b/.test(location.search) && !(S && S.over)) title(); // ?skip：自動測試用，直接入遊戲
