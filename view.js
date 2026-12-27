// 四層畫面：地球、軌道、太陽系、城市地盤。只負責畫同搵撳中咩；規則喺 sim.js。建築、火箭圖係自製 3D 模型渲染，圖示係 Kenney CC0。
(function () {
'use strict';
const { D, Sim: M, SPR, ICO, REGIONS } = window;
const cv = document.getElementById('map'), g = cv.getContext('2d'), base = document.createElement('canvas'), b = base.getContext('2d');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = { layer: 'earth', cam: { x: -98, y: -34, s: 13 }, S: null, sel: null, hint: null, fx: [], hot: null, w: 0, h: 0, zone: {}, target: null, moved: 1, qt: 0, shade: 0 };
const tex = new Image(); tex.onload = () => { V.moved = 1; }; const small = new Image(); small.onload = () => globe(); small.src = window.GLOBE; const sheet = new Image(); sheet.src = 'sprites.webp'; const ico = {}; for (const k in ICO) { ico[k] = new Image(); ico[k].src = ICO[k]; }
const T = window.Terra; T.ready = () => { if (!T.ok && !tex.src) tex.src = window.TT.col; clamp(); }; setTimeout(() => { if (!T.ok) T.ready(); }, 4000);
const P = {}; for (const r in REGIONS) { const q = new Path2D(); for (const poly of REGIONS[r]) for (const ring of poly) { let px = ring[0]; for (let i = 0; i < ring.length; i += 2) { const x = ring[i] + 360 * Math.round((px - ring[i]) / 360); px = x; i ? q.lineTo(x, -ring[i + 1]) : q.moveTo(x, -ring[i + 1]); } q.closePath(); } P[r] = q; }
const colOf = o => o === 'me' ? D.ME.col : D.RIV[o].col;
const LIM = { x0: -180, x1: 180, y0: -80, y1: 60 };
let dpr = 1, fly = null;
function size() { dpr = Math.min(2, devicePixelRatio || 1); V.w = innerWidth; V.h = innerHeight; for (const c of [cv, base]) { c.width = V.w * dpr; c.height = V.h * dpr; } T.q = Math.min(dpr, V.w < 700 ? 1.25 : 1.4); clamp(); }
const minS = () => Math.max(V.w / 360, V.h / 140);
function clamp() { const c = V.cam; c.s = Math.max(minS(), Math.min(46, c.s)); const hh = V.h / 2 / c.s; if (Math.abs(c.x) > 540 && !fly) c.x -= 360 * Math.round(c.x / 360); c.y = Math.max(LIM.y0 + hh, Math.min(LIM.y1 - hh, c.y)); T.cam(V, minS()); V.moved = 1; }
const near = lon => lon + 360 * Math.round((V.cam.x - lon) / 360); // 地圖左右相連：取最近鏡頭嗰份
const X = lon => (near(lon) - V.cam.x) * V.cam.s + V.w / 2, Y = lat => (-lat - V.cam.y) * V.cam.s + V.h / 2;
const cpos = c => { const C = D.CITY[c]; return T.proj(V, C.lon + (C.dx || 0), C.lat + (C.dy || 0)); };
const cs = () => Math.max(.62, Math.min(1.35, V.cam.s / 13));
function goto(c, s, dy) { const C = D.CITY[c]; fly = { t: 0, x0: V.cam.x, y0: V.cam.y, s0: V.cam.s, x1: near(C.lon + (C.dx || 0)), y1: -(C.lat + (C.dy || 0)) + (dy || 0) / (s || V.cam.s), s1: Math.max(s || V.cam.s, minS()) }; if (calm) fly.t = 1; }
function zoom(k, px, py) { const c = V.cam, a = T.un(V, px, py), s0 = c.s; c.s = Math.max(minS(), Math.min(46, c.s * k)); T.cam(V, minS()); const z = T.un(V, px, py); c.x += a[0] - z[0]; c.y += a[1] - z[1]; fly = null; clamp(); return c.s === s0; }

// ── 地球層 ──
const copies = () => { const h = V.w / 2 / V.cam.s, o = []; for (let k = Math.floor((V.cam.x - h + 180) / 360); k <= Math.floor((V.cam.x + h + 180) / 360); k++) o.push(k); return o; };
// 領地圖：喺地面座標畫，再鋪上立體地圖。範圍大過畫面少少，移動時唔使次次重畫
const pol = document.createElement('canvas'), pc = pol.getContext('2d'); let ps = '';
function drawPol(force) {
  const S = V.S, c = V.cam, a = T.un(V, 0, 0), z = T.un(V, V.w, 0), q = T.un(V, V.w / 2, V.h), R = T.rect, sig = V.hot + Object.keys(P).map(r => M.lead(S, r)).join();
  const x0 = Math.min(a[0], c.x - V.w / 2 / c.s), x1 = Math.max(z[0], c.x + V.w / 2 / c.s), y0 = Math.max(-90, a[1]), y1 = Math.min(90, q[1]), inn = x0 >= R[0] && x1 <= R[0] + R[2] && y0 >= R[1] && y1 <= R[1] + R[3], den = pol.width / R[2] / c.s;
  if (!force && sig === ps && inn && den > .72 && den < 2.2) return; ps = sig;
  const mx = Math.min(360, (x1 - x0) * 1.3), my = (y1 - y0) * 1.3, X0 = (x0 + x1) / 2 - mx / 2, Y0 = (y0 + y1) / 2 - my / 2, k = Math.min(c.s, 2048 / mx, 2048 / my); pol.width = Math.ceil(mx * k); pol.height = Math.ceil(my * k); pc.lineJoin = 'round';
  for (let w = Math.floor((X0 + 180) / 360); w <= Math.floor((X0 + mx + 180) / 360); w++) { pc.setTransform(k, 0, 0, k, (w * 360 - X0) * k, -Y0 * k);
    for (const r in P) { const o = M.lead(S, r); if (o) { pc.save(); pc.clip(P[r]); pc.fillStyle = pc.strokeStyle = colOf(o); pc.globalAlpha = .09; pc.fill(P[r]); for (const [lw, al] of [[26, .1], [15, .16], [7, .45]]) { pc.lineWidth = lw / k; pc.globalAlpha = al; pc.stroke(P[r]); } pc.restore(); } }
    pc.globalAlpha = .75; for (const r in P) { pc.lineWidth = 1.3 / k; pc.strokeStyle = '#fff1d0'; pc.stroke(P[r]); } pc.globalAlpha = 1; if (V.hot) { pc.lineWidth = 3.5 / k; pc.strokeStyle = '#ffffff'; pc.stroke(P[V.hot]); } }
  T.setPol(pol, [X0, Y0, mx, my]);
}
function drawBase() {
  const S = V.S, c = V.cam; b.setTransform(1, 0, 0, 1, 0, 0); b.fillStyle = '#12455f'; b.fillRect(0, 0, base.width, base.height); b.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (tex.complete && tex.width) { b.imageSmoothingQuality = 'high'; for (const k of copies()) b.drawImage(tex, (k * 360 - 180 - c.x) * c.s + V.w / 2, Y(90), 360 * c.s + .6, 180 * c.s); b.globalCompositeOperation = 'lighter'; b.globalAlpha = .75; for (const k of copies()) b.drawImage(tex, (k * 360 - 180 - c.x) * c.s + V.w / 2, Y(90), 360 * c.s + .6, 180 * c.s); b.globalAlpha = 1; b.fillStyle = '#04161c'; b.fillRect(0, 0, V.w, V.h); b.globalCompositeOperation = 'source-over'; }
  for (const k of copies()) { b.save(); b.translate(V.w / 2 + (k * 360 - c.x) * c.s, V.h / 2 - c.y * c.s); b.scale(c.s, c.s); b.lineJoin = 'round';
  for (const r in P) { const o = M.lead(S, r); if (o) { b.fillStyle = colOf(o); b.globalAlpha = .2; b.fill(P[r]); b.globalAlpha = 1; } }
  for (const r in P) { b.lineWidth = 1 / c.s; b.strokeStyle = 'rgba(255,247,226,.45)'; b.stroke(P[r]); }
  for (const r in P) { const o = M.lead(S, r); if (o) { b.save(); b.clip(P[r]); b.lineWidth = 6 / c.s; b.strokeStyle = colOf(o); b.globalAlpha = .85; b.stroke(P[r]); b.restore(); } }
  if (V.hot) { b.lineWidth = 3 / c.s; b.strokeStyle = '#ffffff'; b.stroke(P[V.hot]); }
  b.restore(); } b.globalAlpha = 1;
}
function drawNames() {
  const S = V.S, c = V.cam;
  // 地區名同勢力環
  const L = V.lang; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const r in D.REG) { const R = D.REG[r], [x, y] = T.proj(V, R.at[0], R.at[1]); if (x < -80 || x > V.w + 80) continue; const k = Math.max(.75, Math.min(1.25, c.s / 13)), I = S.inf[r];
    g.lineWidth = 6 * k; let a = -Math.PI / 2; g.strokeStyle = 'rgba(20,28,33,.55)'; g.beginPath(); g.arc(x, y - 16 * k, 10 * k, 0, 7); g.stroke();
    for (const o of ['me', ...M.DEV]) if (I[o] > 1) { const e = a + I[o] / 100 * Math.PI * 2; g.strokeStyle = colOf(o); g.beginPath(); g.arc(x, y - 16 * k, 10 * k, a, e); g.stroke(); a = e; }
    g.font = `900 ${Math.round(13 * k)}px "Noto Sans HK",sans-serif`; g.lineWidth = 3.5; g.strokeStyle = 'rgba(20,28,33,.8)'; g.strokeText(R.n[L], x, y + 6 * k); g.fillStyle = '#ffffff'; g.fillText(R.n[L], x, y + 6 * k);
    if (I.me > 1) { g.font = `700 ${Math.round(13 * k)}px "Saira Semi Condensed",sans-serif`; g.strokeText(Math.round(I.me) + '%', x, y + 21 * k); g.fillStyle = '#ffb08f'; g.fillText(Math.round(I.me) + '%', x, y + 21 * k); } }
}
// 圖集：w 係原框闊度縮放後嘅大細，(x, y) 係框中心
// 襯托用嘅灰調貼圖：唔係自己嘅樓退後，自己嘅樓先突出
let dull = null; const grey = () => { if (dull || !sheet.width) return dull || sheet; dull = document.createElement('canvas'); dull.width = sheet.width; dull.height = sheet.height; const c = dull.getContext('2d'); c.drawImage(sheet, 0, 0); c.globalCompositeOperation = 'saturation'; c.fillStyle = 'rgba(128,128,128,.62)'; c.fillRect(0, 0, dull.width, dull.height); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(196,204,214)'; c.fillRect(0, 0, dull.width, dull.height); c.globalCompositeOperation = 'destination-in'; c.drawImage(sheet, 0, 0); return dull; };
const spr = (k, x, y, w, off) => { const q = SPR[k]; if (!q || !sheet.width) return; const z = w / q[6]; g.drawImage(off ? grey() : sheet, q[0], q[1], q[2], q[3], x + q[4] * z, y + q[5] * z, q[2] * z, q[3] * z); };
// 將圖塞入 s×s 方格，中心 (x, y)
const fit = (k, x, y, s) => { const q = SPR[k]; if (q) { if (sheet.width) { const z = s / Math.max(q[2], q[3]); g.drawImage(sheet, q[0], q[1], q[2], q[3], x - q[2] * z / 2, y - q[3] * z / 2, q[2] * z, q[3] * z); } } else if (ico[k] && ico[k].width) g.drawImage(ico[k], x - s / 2, y - s / 2, s, s); };
const rocket = (k, x, foot, h) => { const q = SPR[k]; if (!q || !sheet.width) return; const z = h / q[3]; g.drawImage(sheet, q[0], q[1], q[2], q[3], x - q[2] * z / 2, foot - h, q[2] * z, h); };
const rk = v => 'r_' + v.size + '_' + { h_al: 'al', h_fsw: 'al', h_cf: 'cf', h_ss: 'ss' }[v.hull], RH = { s: 34, m: 48, h: 50, l: 62 };
function flag(x, y, o, s) { g.fillStyle = '#1b2328'; g.fillRect(x, y, 2 * s, 16 * s); g.fillStyle = colOf(o); g.beginPath(); g.moveTo(x + 2 * s, y); g.lineTo(x + 13 * s, y + 4 * s); g.lineTo(x + 2 * s, y + 8 * s); g.fill(); g.strokeStyle = '#1b2328'; g.lineWidth = 1; g.stroke(); }
function label(t, x, y, f, col, bg) { g.font = f; const w = g.measureText(t).width; if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(x - w / 2 - 5, y - 10, w + 10, 20, 6); g.fill(); } else { g.lineJoin = 'round'; g.lineWidth = 3.5; g.strokeStyle = 'rgba(20,28,33,.85)'; g.strokeText(t, x, y); } g.fillStyle = col; g.fillText(t, x, y + .5); }
// 城市名牌：深色底、左邊一條擁有者顏色，自己嘅城市有金邊
const plateW = (n, sub) => { g.font = '700 13px "Noto Sans HK",sans-serif'; const a = g.measureText(n).width; g.font = '500 13px "Noto Sans HK",sans-serif'; return a + 20 + (sub ? g.measureText(sub).width + 7 : 0); };
function plate(n, sub, x, y, col, hi) {
  g.font = '700 13px "Noto Sans HK",sans-serif'; const a = g.measureText(n).width; g.font = '500 13px "Noto Sans HK",sans-serif'; const b = sub ? g.measureText(sub).width + 7 : 0, w = a + b + 20, h = 22, l = x - w / 2, t = y - h / 2;
  g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 7; g.shadowOffsetY = 2; g.fillStyle = hi ? 'rgba(14,26,38,.94)' : 'rgba(18,30,42,.78)'; g.beginPath(); g.roundRect(l, t, w, h, 4); g.fill(); g.restore();
  g.fillStyle = col; g.beginPath(); g.roundRect(l, t, 5, h, [4, 0, 0, 4]); g.fill(); g.lineWidth = 1; g.strokeStyle = hi ? '#f0562b' : 'rgba(243,235,221,.22)'; g.beginPath(); g.roundRect(l + .5, t + .5, w - 1, h - 1, 4); g.stroke();
  g.textAlign = 'left'; g.font = '700 13px "Noto Sans HK",sans-serif'; g.fillStyle = hi ? '#fff6e0' : '#eef3f6'; g.fillText(n, l + 12, y + .5); if (sub) { g.font = '500 13px "Noto Sans HK",sans-serif'; g.fillStyle = '#a9c3d2'; g.fillText(sub, l + 19 + a, y + .5); } g.textAlign = 'center';
}
function drawRoutes(t) {
  const S = V.S; for (const r of S.route) { const a = cpos(r.c), z = cpos(S.fd.home), stop = S.evs.some(e => e.k === 'port'); g.strokeStyle = stop ? 'rgba(232,80,31,.9)' : 'rgba(255,233,160,.85)'; g.lineWidth = 2.5; g.setLineDash([7, 7]); g.lineDashOffset = calm || stop ? 0 : -t / 60; g.beginPath(); for (let i = 0; i <= 24; i++) { const q = arc(a, z, i / 24); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.setLineDash([]); const p = calm || stop ? .5 : (t / 9000 + r.id * .37) % 1, q = arc(a, z, p); fit('v_ship', q[0], q[1], 40); fit('m_' + r.m, q[0], q[1] - 22, 22); }
}
function drawCities(t) {
  const S = V.S, s = cs(), L = V.lang; g.textAlign = 'center'; g.textBaseline = 'middle'; V.zone = {}; drawRoutes(t); const PL = [];
  const ids = Object.keys(D.CITY).sort((a, z) => D.CITY[z].lat - D.CITY[a].lat), sq = Math.max(1, s);
  for (const c of ids) {
    const C = D.CITY[c], [x, y] = cpos(c); if (x < -90 || x > V.w + 90 || y < -90 || y > V.h + 90) continue; const own = M.mine(S, null, c), sel = V.sel === c, hint = V.hint === c, own2 = own.length > 0;
    if (sel || hint) { g.strokeStyle = sel ? '#ffffff' : '#ffd25e'; g.lineWidth = 3; g.setLineDash([9, 6]); g.lineDashOffset = calm ? 0 : -t / 45; g.beginPath(); g.ellipse(x, y + 8 * s, 36 * s, 20 * s, 0, 0, 7); g.stroke(); g.setLineDash([]); }
    if (own2) { g.fillStyle = 'rgba(240,86,43,.4)'; g.strokeStyle = '#f0562b'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, y + 8 * s, 30 * s, 16 * s, 0, 0, 7); g.fill(); g.stroke(); }
    const pads = own.filter(o => o.p.b === 'pad'); spr(C.k === 'pad' && pads.length ? 'pad1' : C.k === 'ind' && own2 && own.some(o => o.p.b === 'hq') ? 'hq2' : 'c_' + C.k, x, y - 2 * s, (C.k === 'pad' ? 100 : 118) * s * (own2 ? 1.18 : .92), !own2);
    pads.forEach((o, i) => { if (o.p.rk) { const v = S.veh.find(z => z.id === o.p.rk.v), z = M.calc(S, v).size; g.globalAlpha = o.p.rk.wait ? .55 : 1; rocket(rk({ size: z, hull: v.hull }), x + (i - (pads.length - 1) / 2) * 15 * s, y + 9 * s, RH[z] * s); g.globalAlpha = 1; } });
    const os = [...new Set(S.fac.filter(f => f.c === c).map(f => f.o))]; if (own2) os.unshift('me'); os.forEach((o, i) => flag(x + (16 + i * 13) * s, y - 32 * s, o, s * .9));
    PL.push([sel ? 3 : own2 ? 2 : os.length ? 1 : 0, C.n[L], sel || own2 && s > .8 || s > 1.12 ? D.CTRY[M.ctry(c)].n[L] : '', x, y + 29 * s, own2 ? D.ME.col : os.length ? colOf(os[0]) : '#8fa3ae', own2 || sel]);
    if (own2 && M.hasSite(c)) { const z = M.site(S, c), bad = z.k < .99, bs = own.filter(o => o.p.left).length; if (bad || bs) { fit(bad ? 'flash' : 'hour', x - 24 * s, y + 12 * s, 18 * sq); } }
    if (C.src && s > .8) fit('m_' + C.src, x + 30 * s, y + 10 * s, 20 * s);
    const J = S.jobs.filter(j => j.c === c && !j.o); J.forEach((j, i) => { const bob = calm ? 0 : Math.sin(t / 420 + i) * 3, jx = x + (i - (J.length - 1) / 2) * 34 * s, jy = y - 50 * s + bob; g.fillStyle = '#f4f7f8'; g.strokeStyle = '#1b2328'; g.lineWidth = 2; g.beginPath(); g.moveTo(jx, jy + 24 * s); g.lineTo(jx - 7 * s, jy + 13 * s); g.arc(jx, jy, 15 * s, 2, 7.42); g.closePath(); g.fill(); g.stroke(); fit('p_sat', jx, jy, 24 * s); if (j.riv) { g.fillStyle = colOf(j.riv); g.beginPath(); g.arc(jx + 12 * s, jy - 11 * s, 5 * s, 0, 7); g.fill(); g.stroke(); } });
    if (S.storm && S.storm.c === c) { g.save(); g.translate(x + 30 * s, y - 22 * s); if (!calm) g.rotate(-t / 500); g.strokeStyle = '#eaf6fa'; g.lineWidth = 5 * s; for (const a of [0, 2.1, 4.2]) { g.beginPath(); g.arc(0, 0, 15 * s, a, a + 1.4); g.stroke(); } g.restore(); }
    for (const e of S.evs) if (e.c === c) fit('warn', x - 26 * s, y - 24 * s, 24 * sq);
    const mk = V.marks && V.marks[c]; if (mk && V.sel !== c) mk.forEach((k, i) => { const mx = x + 26 * s + i * 21, my = y - 14 * s; g.fillStyle = '#2f6f8f'; g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(mx, my, 11, 0, 7); g.fill(); g.stroke(); fit(k, mx, my, 16); });
    V.zone[c] = [x, y, 30 * s];
  }
  // 名牌唔好疊住：自己嘅城市先，其他有位先寫
  const bx = []; for (const q of PL.sort((a, z) => z[0] - a[0])) { const w = plateW(q[1], q[2]) / 2 + 2, x = q[3], y = q[4]; if (q[0] < 2 && bx.some(o => Math.abs(o[0] - x) < o[2] + w && Math.abs(o[1] - y) < 23)) continue; bx.push([x, y, w]); plate(...q.slice(1)); }
  const by = {}; for (const u of S.un) (by[u.c] = by[u.c] || []).push(u); V.uz = {};
  for (const c in by) { const [x, y] = cpos(c); by[c].forEach((u, i) => { if (V.fx.some(f => f.t === 'jet' && f.u === u.id && f.p < 1)) return; const r = 15 * Math.max(.9, s), sp = M.spent(S, u), ux = x - 34 * s - (i % 3) * r * 1.5, uy = y - 8 * s + Math.floor(i / 3) * r * 2 - (V.unit === u.id && !sp && !calm ? Math.abs(Math.sin(t / 220)) * 6 : 0); face(u.f, ux, uy, r, u.k, V.unit === u.id, sp); V.uz[u.id] = [ux, uy, r + 4]; }); }
}
const UC = { ceo: '#d9431e', eng: '#3f6fb0', sal: '#2f7d4f' };
function face(f, x, y, r, k, on, dim) { g.save(); g.globalAlpha = dim ? .55 : 1; g.fillStyle = UC[k]; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.clip(); fit('f' + f, x, y + r * .22, r * 2.1); g.restore(); g.globalAlpha = dim ? .55 : 1; g.lineWidth = on ? 3.5 : 2; g.strokeStyle = on ? '#ffd25e' : '#fff'; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.globalAlpha = 1; }
function arc(a, z, p) { const d = Math.hypot(z[0] - a[0], z[1] - a[1]), h = Math.min(140, d * .28); return [a[0] + (z[0] - a[0]) * p, a[1] + (z[1] - a[1]) * p - Math.sin(p * Math.PI) * h]; }
function flame(x, y, w, h) { const G = g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, '#fffbe0'); G.addColorStop(.3, '#ffc94d'); G.addColorStop(1, 'rgba(232,80,31,0)'); g.fillStyle = G; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * .6, y + h * .6, x, y + h * (.85 + Math.random() * .3)); g.quadraticCurveTo(x + w * .6, y + h * .6, x + w, y); g.fill(); }
function boom(x, y, p, k) { for (let i = 0; i < 18; i++) { const a = i * 2.4, r = (20 + (i * 37) % 50) * k * Math.sqrt(p); g.fillStyle = i % 3 ? `rgba(255,${120 + (i * 29) % 100},50,${1 - p})` : `rgba(70,70,75,${.8 * (1 - p)})`; g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * .8, (13 - i % 5) * k * (.6 + p), 0, 7); g.fill(); } }
function drawFx(dt) {
  dt = Math.max(0, dt);
  for (const f of V.fx) { if (f.wait > 0) { f.wait -= dt; continue; } f.p = Math.min(1, (f.p || 0) + dt / f.d); if (f.p > 0 && !f.on && f.start) { f.on = 1; f.start(); } }
  const s = cs();
  for (const f of V.fx) { if (f.p === undefined || f.wait > 0 || f.layer !== V.layer) continue;
    if (f.t === 'jet') { const a = cpos(f.a), z = cpos(f.b), e = f.p < .5 ? 2 * f.p * f.p : 1 - Math.pow(-2 * f.p + 2, 2) / 2, q = arc(a, z, e), n = arc(a, z, Math.min(1, e + .02)); g.strokeStyle = f.col; g.lineWidth = 3; g.setLineDash([2, 7]); g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 20; i++) { const k = arc(a, z, e * i / 20); i ? g.lineTo(k[0], k[1]) : g.moveTo(k[0], k[1]); } g.stroke(); g.setLineDash([]); g.save(); g.translate(q[0], q[1]); g.rotate(Math.atan2(n[1] - q[1], n[0] - q[0])); g.fillStyle = '#ffffff'; g.strokeStyle = '#1b2328'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(13, 0); g.lineTo(3, -3); g.lineTo(-3, -12); g.lineTo(-6, -12); g.lineTo(-3, -3); g.lineTo(-9, -3); g.lineTo(-12, -7); g.lineTo(-13, 0); g.lineTo(-12, 7); g.lineTo(-9, 3); g.lineTo(-3, 3); g.lineTo(-6, 12); g.lineTo(-3, 12); g.lineTo(3, 3); g.closePath(); g.fill(); g.stroke(); g.restore(); }
    if (f.t === 'pop') { const [x, y] = cpos(f.b), k = Math.min(1, f.p * 5), r = 21 * k, yy = y - 40 * s - f.p * 22; g.globalAlpha = f.p > .75 ? (1 - f.p) * 4 : 1; g.fillStyle = f.col; g.strokeStyle = '#1b2328'; g.lineWidth = 2; g.beginPath(); g.arc(x, yy, r, 0, 7); g.fill(); g.stroke(); if (SPR[f.ic]) { g.fillStyle = '#f4f7f8'; g.beginPath(); g.arc(x, yy, r * .84, 0, 7); g.fill(); } fit(f.ic, x, yy, 27 * k); if (f.tx) label(f.tx, x, yy - 33, '700 16px "Saira Semi Condensed","Noto Sans HK",sans-serif', f.tc || '#ffffff'); g.globalAlpha = 1; }
    if (f.t === 'wave') { const [x, y] = cpos(f.b); g.strokeStyle = f.col; for (let i = 0; i < 3; i++) { const q = f.p * 1.4 - i * .2; if (q > 0 && q < 1) { g.globalAlpha = 1 - q; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, q * 130, q * 80, 0, 0, 7); g.stroke(); } } g.globalAlpha = 1; }
    if (f.t === 'up' || f.t === 'down') { const [x, y] = cpos(f.b), h = RH[f.v.size] * s * 1.35, e = f.t === 'up' ? Math.pow(f.p * (f.cut || 1), 2.3) : Math.pow(1 - f.p, 1.8), H = f.t === 'up' ? V.h * .75 : V.h * .6, fy = y - e * H; g.fillStyle = 'rgba(240,235,222,.5)'; if (f.t === 'up') { g.beginPath(); for (let i = 0; i < 40; i++) { const q = e * i / 40, r = (3 + (e - q) * 9 + (i < 3 ? 9 : 0)) * s * Math.min(1, f.p * 4), px = x + Math.sin(i * 7) * 3 * (e - q + .3), py = y - q * H + 6; g.moveTo(px + r, py); g.arc(px, py, r, 0, 7); } g.fill(); } if (f.t === 'up' || f.p > .35 && f.p < .97) flame(x, fy, h * .09, h * (f.t === 'up' ? 1 : .6)); rocket(rk(f.v), x, fy + h * .05, h); }
    if (f.t === 'boom') { const [x, y] = cpos(f.b); boom(x, y - (f.up || 0) * V.h, f.p, 1.5); }
    if (f.t === 'shot') { const a = orb(f.from), z = orb(f.to), q = [a[0] + (z[0] - a[0]) * f.p, a[1] + (z[1] - a[1]) * f.p - Math.sin(f.p * Math.PI) * V.h * .16]; g.strokeStyle = f.col; g.lineWidth = 3; g.setLineDash([3, 7]); g.beginPath(); for (let i = 0; i <= 24; i++) { const k = f.p * i / 24, x = a[0] + (z[0] - a[0]) * k, y = a[1] + (z[1] - a[1]) * k - Math.sin(k * Math.PI) * V.h * .16; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]); if (f.end === 'boom' && f.p > .97) boom(q[0], q[1], .5, 1); else fit(f.ic || 'p_cap', q[0], q[1], 32); }
    if (f.t === 'opop') { const [x, y] = f.sol ? sol(f.b) : orb(f.b); g.globalAlpha = f.p > .7 ? (1 - f.p) / .3 : 1; label(f.tx, x, y - 34 - f.p * 26, '700 19px "Saira Semi Condensed","Noto Sans HK",sans-serif', f.tc || '#ffd25e'); g.globalAlpha = 1; }
  }
  const done = V.fx.filter(f => f.p >= 1 && !(f.wait > 0)); V.fx = V.fx.filter(f => !done.includes(f)); for (const f of done) f.end2 && f.end2();
}

// ── 軌道層 ──
const stars = Array.from({ length: 240 }, (_, i) => [((i * 7919) % 1000) / 1000, ((i * 104729) % 997) / 997, .5 + (i % 5) / 4]);
function space(top, bot) { const G = g.createLinearGradient(0, 0, 0, V.h); G.addColorStop(0, top); G.addColorStop(1, bot); g.fillStyle = G; g.fillRect(0, 0, V.w, V.h); g.fillStyle = '#ffffff'; for (const [x, y, r] of stars) { g.globalAlpha = .25 + r * .25; g.fillRect(x * V.w, y * V.h, r, r); } g.globalAlpha = 1; }
let gl = null, gd = null, gN = 220, gout = null, gctx = null;
function globe() { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d', { willReadFrequently: true }); try { x.drawImage(small, 0, 0, 1024, 512); gd = x.getImageData(0, 0, 1024, 512).data; } catch (e) { gd = null; } gout = document.createElement('canvas'); gout.width = gout.height = gN; gctx = gout.getContext('2d'); gl = gctx.createImageData(gN, gN); spin(1.7); }
let spun = -1;
function spin(rot) { if (!gd) return; const k = Math.round(rot * 60); if (k === spun) return; spun = k; const o = gl.data, R = gN / 2, tl = .35, ct = Math.cos(tl), stl = Math.sin(tl); let i = 0; for (let y = 0; y < gN; y++) for (let x = 0; x < gN; x++, i += 4) { const nx = (x - R) / R, ny = (R - y) / R, r2 = nx * nx + ny * ny; if (r2 > 1) { o[i + 3] = 0; continue; } const nz = Math.sqrt(1 - r2), y2 = ny * ct + nz * stl, z2 = nz * ct - ny * stl, lon = Math.atan2(nx, z2) + rot, lat = Math.asin(y2); let u = ((lon / 6.28318 + .5) % 1 + 1) % 1 * 1024 | 0, w = (.5 - lat / 3.14159) * 511 | 0; const q = (w * 1024 + u) * 4, l = Math.max(.12, .25 + (nx * -.55 + ny * .5 + nz * .67) * .95); o[i] = gd[q] * l; o[i + 1] = gd[q + 1] * l; o[i + 2] = gd[q + 2] * l + 8; o[i + 3] = r2 > .97 ? 255 * (1 - r2) / .03 : 255; } gctx.putImageData(gl, 0, 0); }
const tall = () => V.w < V.h;
const O0 = () => { const m = Math.min(V.w, V.h); return tall() ? { x: V.w * .5, y: V.h * .5, r: m * .17, k: m * .46 } : { x: V.w * .4, y: V.h * .53, r: m * .17, k: Math.min(V.w * .36, m * .62) }; };
function orb(id) { const o = O0(); if (id === 'pad') return [o.x + o.r * .3, o.y - o.r * .5]; if (id === 'leo') return [o.x + o.k * .53, o.y + o.k * .12]; if (id === 'iss') return [o.x - o.k * .6, o.y + o.k * .2]; if (id === 'geo') return [o.x + o.k * .74, o.y - o.k * .36]; return tall() ? [V.w * .78, V.h * .24] : [Math.min(V.w - 130, o.x + o.k * 1.42), V.h * .3]; }
function drawOrbit(t) {
  const S = V.S, o = O0(), L = V.lang, tt = calm ? 0 : t; space('#0b1521', '#14283a');
  const ring = (f, col, w, dash) => { g.strokeStyle = col; g.lineWidth = w; g.setLineDash(dash || []); g.beginPath(); g.ellipse(o.x, o.y, o.k * f, o.k * f * .42, -.12, 0, 7); g.stroke(); g.setLineDash([]); };
  ring(.95, 'rgba(255,210,94,.55)', 2, [4, 8]); ring(.62, 'rgba(255,247,226,.35)', 1.5); ring(.54, 'rgba(255,247,226,.2)', 1.5);
  const sats = []; const put = (n, c, q) => { const m = Math.min(130, Math.ceil(n / 25)); for (let i = 0; i < m; i++) { const inc = -.9 + (i % 9) * .22 + q, ph = i * 2.399 + tt / 5200 * (1 + q * .1), rr = o.r * (1.3 + q * .1), x = Math.cos(ph) * rr, y = Math.sin(ph) * rr * .35, z = Math.sin(ph); sats.push([o.x + x * Math.cos(inc) - y * Math.sin(inc), o.y + x * Math.sin(inc) + y * Math.cos(inc), z, c]); } };
  put(S.sats, D.ME.col, 0); let q = 1; for (const k of M.DEV) { put(S.rsat[k] || 0, D.RIV[k].col, q++); }
  const dot = a => { g.fillStyle = a[3]; g.fillRect(a[0] - 2, a[1] - 2, 4, 4); }; sats.filter(a => a[2] < 0).forEach(dot);
  g.shadowColor = '#7fb8ff'; g.shadowBlur = 24; g.fillStyle = '#123'; g.beginPath(); g.arc(o.x, o.y, o.r, 0, 7); g.fill(); g.shadowBlur = 0; if (gd) { spin(-1.6 + tt / 26000); g.drawImage(gout, o.x - o.r, o.y - o.r, o.r * 2, o.r * 2); } sats.filter(a => a[2] >= 0).forEach(dot);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const [mx, my] = orb('moon'), mr = o.r * .36; ball('moo', mx, my, mr, { x: mx - 60, y: my + 20 }); if (S.goal.moon) flag(mx, my - mr - 14, 'me', 1.1);
  const [ix, iy] = orb('iss'); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.beginPath(); g.moveTo(ix - 20, iy); g.lineTo(ix + 20, iy); g.stroke(); g.fillStyle = '#d9a441'; for (const d of [-20, -13, 9, 16]) g.fillRect(ix + d, iy - 12, 5, 24); g.fillStyle = '#e9eef0'; g.fillRect(ix - 5, iy - 6, 10, 12);
  const [gx, gy] = orb('geo'); fit('p_sat', gx, gy, 38);
  V.oz = {}; for (const k in D.ORB) { const [x, y] = orb(k); if (k === 'leo') { g.strokeStyle = 'rgba(255,247,226,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 9, 0, 7); g.stroke(); } label(D.ORB[k].n[L], x, y + (k === 'moon' ? mr + 16 : 27), '700 14px "Noto Sans HK",sans-serif', '#ffffff'); V.oz[k] = [x, y, 34]; }
  const cnt = [['me', S.sats], ...M.DEV.map(k => [k, S.rsat[k] || 0])].filter(a => a[1] > 0); const ly = V.h - (tall() ? 250 : 170); cnt.forEach(([k, n], i) => { g.textAlign = 'left'; g.fillStyle = colOf(k); g.fillRect(24, ly + i * 20 - 5, 10, 10); label((k === 'me' ? D.ME : D.RIV[k]).n[L] + '  ' + n.toLocaleString(), 42, ly + i * 20, '700 14px "Saira Semi Condensed","Noto Sans HK",sans-serif', '#ffffff'); }); g.textAlign = 'center';
}

// ── 太陽系層：行星角度用真實平均黃經 ──
const ang = (id, q) => { const t = (q + .5) * 91.31 + 730, B = id === 'ear' ? { L0: 100.46, d: .985647 } : D.BODY[id]; return (B.L0 + B.d * t) * Math.PI / 180; };
const rad = a => Math.pow(a, .48);
const S0 = () => { const k = tall() ? V.w * .47 : Math.min(V.w * .42, V.h * .72); return { x: V.w / 2, y: V.h * (tall() ? .47 : .52), k: k / rad(5.2), f: tall() ? 1.18 : .56 }; };
function sol(id, q) { const o = S0(), a = id === 'ear' ? 1 : D.BODY[id].a, w = ang(id, q === undefined ? V.qt : q); return [o.x + Math.cos(w) * rad(a) * o.k, o.y - Math.sin(w) * rad(a) * o.k * o.f]; }
const ball = (id, x, y, r, o) => { const R = Math.min(2, devicePixelRatio || 1), c = window.planet(id, Math.max(24, Math.round(r * 2 * R)), o.x - x, o.y - y); g.drawImage(c, x - r, y - r, r * 2, r * 2); };
function drawSolar(t) {
  const S = V.S, o = S0(), L = V.lang; space('#0b1521', '#14202e'); g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const id of ['ear', ...Object.keys(D.BODY)]) { const r = rad(id === 'ear' ? 1 : D.BODY[id].a) * o.k; g.strokeStyle = id === 'ear' ? 'rgba(111,208,224,.5)' : 'rgba(255,247,226,.2)'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(o.x, o.y, r, r * o.f, 0, 0, 7); g.stroke(); }
  const G = g.createRadialGradient(o.x, o.y, 14, o.x, o.y, 110); G.addColorStop(0, '#fff8e2'); G.addColorStop(.1, '#ffdf9a'); G.addColorStop(.16, 'rgba(255,170,80,.55)'); G.addColorStop(.45, 'rgba(240,86,43,.16)'); G.addColorStop(1, 'rgba(240,86,43,0)'); g.fillStyle = G; g.beginPath(); g.arc(o.x, o.y, 110, 0, 7); g.fill();
  // 火星窗口
  { const a = sol('ear'), op = M.winOpen('mar', S.q), nx = M.nextWin('mar', S.q), z = sol('mar'); if (op) { g.strokeStyle = '#8fe08a'; g.lineWidth = 3; g.setLineDash([8, 7]); g.lineDashOffset = calm ? 0 : -t / 40; const w0 = ang('ear', S.q), w1 = ang('mar', S.q + 3); path(w0, w1, 1, D.BODY.mar.a, 1); g.stroke(); g.setLineDash([]); } V.win = { op, nx }; }
  V.oz = {}; for (const id of Object.keys(D.BODY)) { const B = D.BODY[id], [x, y] = sol(id), seen = S.seen[id], r = B.r * (tall() ? 2.1 : 2.7); ball(id, x, y, r, o); label(B.n[L], x, y + r + 14, '700 14px "Noto Sans HK",sans-serif', '#f3ebdd'); if (!seen) label(['未探測', 'Unexplored'][L], x, y + r + 31, '500 13px "Noto Sans HK",sans-serif', '#8fa3b3'); if (id === 'mar' && S.mars) for (let i = 0; i < S.mars; i++) flag(x - 6 + i * 9, y - r - 14, 'me', 1); V.oz[id] = [x, y, Math.max(26, r + 8)]; }
  { const [x, y] = sol('ear'), r = tall() ? 16 : 21; ball('ear', x, y, r, o); label(['地球', 'Earth'][L], x, y + r + 14, '700 14px "Noto Sans HK",sans-serif', '#9fe3ef'); V.oz.ear = [x, y, 26]; }
  V.vz = []; for (const v of S.voy) { const w0 = ang('ear', v.q0), w1 = ang(v.b, v.q1), p = Math.max(.04, Math.min(1, (V.qt - v.q0) / (v.q1 - v.q0))); g.strokeStyle = 'rgba(255,90,43,.75)'; g.lineWidth = 2; g.setLineDash([3, 6]); path(w0, w1, 1, D.BODY[v.b].a, 1); g.stroke(); g.setLineDash([]); const q = path(w0, w1, 1, D.BODY[v.b].a, p); fit(v.k === 'probe' ? 'p_sat' : v.k === 'cargo' ? 'r_l_ss' : 'p_cap', q[0], q[1], 36); if (v.e && !v.dn) fit('warn', q[0] + 18, q[1] - 14, 20); V.vz.push([v, q[0], q[1]]); label(Math.max(0, v.q1 - S.q) + ['季', 'q'][L], q[0], q[1] - 24, '700 14px "Saira Semi Condensed","Noto Sans HK",sans-serif', '#ffd25e'); }
}
function path(w0, w1, a0, a1, p) { const o = S0(); let d = ((w1 - w0) % 6.28318 + 6.28318) % 6.28318; if (d < .6) d += 6.28318; g.beginPath(); let q; const n = 40; for (let i = 0; i <= n; i++) { const k = p * i / n, w = w0 + d * k, r = rad(a0 + (a1 - a0) * (1 - Math.cos(k * Math.PI)) / 2) * o.k; q = [o.x + Math.cos(w) * r, o.y - Math.sin(w) * r * o.f]; i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } return q; }


// ── 城市地盤：等角地圖 ──
const LCOL = {}; for (const l in D.LINE) for (const b of { spa: ['rock', 'test', 'pad'], car: ['car', 'batt'], chp: ['fab'], ai: ['dc'], sw: ['off'] }[l] || []) LCOL[b] = D.LINE[l].col;
const SG = c => { const W = M.cols(c), H = M.rowsOf(c), top = V.pt || 60, bot = V.pb || 90, right = V.pr || 0, aw = V.w - right, ah = V.h - top - bot, w = Math.min(aw * .97 / ((W + H) / 2), ah / ((W + H) / 4 + .42), 300); return { W, H, w, x: aw / 2 - (W - H) * w / 4, y: top + (ah - (W + H) * w / 4) / 2 + w * .22 }; };
const tile = (G, c, r) => [G.x + (c - r) * G.w / 2, G.y + (c + r) * G.w / 4];
function drawSite(t) {
  const S = V.S, c = V.site, C = D.CITY[c], G = SG(c), L = M.landOf(S, c), sea = C.k === 'pad'; const bg = g.createLinearGradient(0, 0, 0, V.h); bg.addColorStop(0, sea ? '#3c8ba3' : '#8d8a7c'); bg.addColorStop(1, sea ? '#1f5f7c' : '#5f6a55'); g.fillStyle = bg; g.fillRect(0, 0, V.w, V.h);
  const z = G.w, zz = z * 1.147; V.sz = []; const NL = [];
  // 周圍地形：後面先畫，前面最後畫，樓先唔會俾地盤遮住
  const ring = front => { for (let r = -3; r < G.H + 3; r++) for (let q = -3; q < G.W + 3; q++) { if (r >= 0 && r < G.H && q >= 0 && q < G.W) continue; if ((q >= G.W || r >= G.H) !== front) continue; const [x, y] = tile(G, q, r); if (x < -z || x > V.w + z || y < -z || y > V.h + z) continue; const h = Math.abs((q * 73 + r * 151 + c.charCodeAt(0) * 7 + c.charCodeAt(2)) % 11), edge = Math.max(-q, -r, q - G.W + 1, r - G.H + 1); if (sea) { spr(edge === 1 && (q < 0 || r < 0) ? 't_sand' : 't_sea', x, y, zz, 1); if (edge === 1 && (q < 0 || r < 0) && h % 3 === 0) spr('d_palm', x, y, zz, 1); } else { spr((q * 3 + r * 5 & 3) ? 't_free2' : 't_free', x, y, zz, 1); if (front && edge === 1) { if (h < 5) spr('d_trees', x, y, zz, 1); } else if (h < 4) spr('d_town', x, y, zz, 1); else if (h < 5) spr('d_tower', x, y, zz, 1); else if (h < 8) spr('d_trees', x, y, zz, 1); else if (h < 9) spr('d_rocks', x, y, zz, 1); } } };
  ring(false);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let r = 0; r < G.H; r++) for (let q = 0; q < G.W; q++) { const i = r * G.W + q, p = L[i], [x, y] = tile(G, q, r); spr(p.o === 'me' ? 't_mine' : p.o ? 't_rival' : sea ? 't_sand' : (i * 7 & 3) ? 't_free2' : 't_free', x, y, zz, p.o !== 'me'); V.sz[i] = [x, y + z * .15, z]; if (p.o || V.plot === i) { const k = V.plot === i; dia(x, y + z * .165, z * .455); const lc = p.o === 'me' ? LCOL[p.b] || '#f0562b' : colOf(p.o); if (p.o === 'me' && p.b) { g.globalAlpha = .3; g.fillStyle = lc; g.fill(); g.globalAlpha = 1; } g.lineWidth = k ? 4 : p.o === 'me' ? 3 : 1.5; g.strokeStyle = k ? '#fff3dc' : lc; g.stroke(); } if (!p.o) label('$' + M.landCost(S, c) + 'M', x, y + z * .15, `700 ${Math.max(13, z * .075)}px "Saira Semi Condensed",sans-serif`, '#fff'); else if (p.o === 'me' && !p.b) fit('home', x, y + z * .15, z * .15); }
  for (let r = 0; r < G.H; r++) for (let q = 0; q < G.W; q++) { const i = r * G.W + q, p = L[i], [x, y] = tile(G, q, r); if (!p.b) continue; const B = D.BLD[p.b]; spr(p.left ? 'site1' : p.lv > 1 && B.uic ? B.uic : B.ic, x, y, p.o === 'me' ? zz * 1.06 : zz, p.o !== 'me');
    if (p.rk) { const v = S.veh.find(z => z.id === p.rk.v), sz = M.calc(S, v).size; g.globalAlpha = p.rk.wait ? .6 : 1; rocket(rk({ size: sz, hull: v.hull }), x + z * .02, y + z * .17, z * { s: .42, m: .6, h: .62, l: .82 }[sz]); g.globalAlpha = 1; }
    if (p.left) label(p.left + ['季', 'q'][V.lang], x, y - z * .12, '700 15px "Saira Semi Condensed","Noto Sans HK",sans-serif', '#ffd25e'); if (p.o !== 'me') flag(x, y - z * .3, p.o, 1.1);
    if (p.o === 'me' && !p.left && z > 120) NL.push([B.n[V.lang], x, y + z * .33, LCOL[p.b] || '#f0562b']); const A = p.o === 'me' ? M.adj(S, c, i) : []; if (A.length) fit(A[0][3] < 0 ? 'down' : 'up', x + z * .22, y - z * .02, 20); }
  ring(true); if (!sea) traffic(G, t, z); mood(t); for (const q of NL) plate(q[0], '', q[1], q[2], q[3], 0);
  const st = M.site(S, c); if (st.k < .995 && !calm && Math.floor(t / 500) % 2) for (const o of M.live(S, null, c)) { const [x, y] = V.sz[o.i]; if (D.BLD[o.p.b].p > 0) fit('flash', x, y - z * .3, 26); }
}
// 路面車流：沿地塊之間嘅馬路行，樓會遮住嘅位唔畫
const VC = ['#e9ecee', '#c23a22', '#2f5f8f', '#22292f', '#d9a441', '#8d9aa2'];
function traffic(G, t, z) {
  const T0 = calm ? 0 : t / 1000, k = z * .042; for (let i = 0; i < 46; i++) { const ax = i % 2, ln = (i * 7) % ((ax ? G.W : G.H) + 5) - 2, len = (ax ? G.H : G.W) + 6, dir = i % 4 < 2 ? 1 : -1, v = .1 + (i % 5) * .025, u = ((i * .37 + T0 * v * dir / len * 3) % 1 + 1) % 1 * len - 3, off = dir * .035, q = ax ? ln - .5 + off : u - .5, r = ax ? u - .5 : ln - .5 - off;
    const [x, y0] = tile(G, q, r), y = y0 + z * .165; if (x < -20 || x > V.w + 20 || y < 40 || y > V.h + 20) continue; if (behind(G, x, y, z, q, r)) continue; const dx = ax ? -1 : 1, bx = dx * k * dir, by = k * .5 * dir;
    g.lineCap = 'round'; g.strokeStyle = 'rgba(15,20,28,.4)'; g.lineWidth = k * .95; g.beginPath(); g.moveTo(x - bx * .6 + k * .3, y - by * .6 + k * .3); g.lineTo(x + bx * .6 + k * .3, y + by * .6 + k * .3); g.stroke(); g.strokeStyle = VC[i % 6]; g.lineWidth = k * .85; g.beginPath(); g.moveTo(x - bx * .55, y - by * .55); g.lineTo(x + bx * .55, y + by * .55); g.stroke(); g.strokeStyle = 'rgba(20,30,40,.85)'; g.lineWidth = k * .6; g.beginPath(); g.moveTo(x - bx * .16, y - by * .16 - k * .28); g.lineTo(x + bx * .1, y + by * .1 - k * .28); g.stroke(); }
}
const behind = (G, x, y, z) => { const S = V.S, L = M.landOf(S, V.site); for (let i = 0; i < (V.sz || []).length; i++) { const p = L[i], b = V.sz[i]; if (!p.b || y > b[1] + z * .02 + Math.abs(x - b[0]) * -.5 + z * .22) continue; if (Math.abs(x - b[0]) < z * .4 && y > b[1] - z * .42 && y < b[1] + z * .2 - Math.abs(x - b[0]) * .5) return true; } return false; };
// 光影：雲影慢慢飄過，暖光由左上落嚟，四邊壓暗
function mood(t) {
  const T0 = calm ? 0 : t / 1000; for (let i = 0; i < 4; i++) { const w = V.w * (.34 + i * .07), x = (((i * .31 + T0 * .006) % 1.5) - .25) * V.w, y = V.h * (.18 + i * .24), G = g.createRadialGradient(0, 0, w * .1, 0, 0, w * .5); G.addColorStop(0, 'rgba(14,26,48,.2)'); G.addColorStop(1, 'rgba(14,26,48,0)'); g.save(); g.translate(x, y); g.scale(1, .42); g.fillStyle = G; g.beginPath(); g.arc(0, 0, w * .5, 0, 7); g.fill(); g.restore(); }
  g.save(); g.globalCompositeOperation = 'soft-light'; let G = g.createLinearGradient(0, 0, V.w * .8, V.h); G.addColorStop(0, 'rgba(255,206,130,.55)'); G.addColorStop(.55, 'rgba(255,190,120,.12)'); G.addColorStop(1, 'rgba(30,50,110,.4)'); g.fillStyle = G; g.fillRect(0, 0, V.w, V.h); g.restore();
  const m = Math.max(V.w, V.h); G = g.createRadialGradient(V.w / 2, V.h * .5, m * .3, V.w / 2, V.h * .5, m * .72); G.addColorStop(0, 'rgba(8,14,26,0)'); G.addColorStop(1, 'rgba(8,14,26,.5)'); g.fillStyle = G; g.fillRect(0, 0, V.w, V.h);
}
function dia(x, y, r) { g.beginPath(); g.moveTo(x, y - r / 2); g.lineTo(x + r, y); g.lineTo(x, y + r / 2); g.lineTo(x - r, y); g.closePath(); }
V.hitPlot = (x, y) => { for (let i = 0; i < (V.sz || []).length; i++) { const z = V.sz[i]; if (Math.abs(x - z[0]) / (z[2] / 2) + Math.abs(y - z[1]) / (z[2] / 4) < 1) return i; } return -1; };
let lt = 0;
function frame(t) {
  const dt = Math.min(60, t - lt); lt = t; requestAnimationFrame(frame); if (!V.S) return;
  V.tick(dt);
}
let gd2 = 0, slow = 0;
function drawEarth(t, dt) {
  if (!T.ok) { if (V.moved) { drawBase(); V.moved = 0; } g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(base, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0); return; }
  const lag = V.S.q + (V.S.wk || 0) / 13 - V.qt, nt = calm ? 0 : Math.max(V.nightHold || 0, Math.min(1, Math.max(0, lag * 5 - .25))); if (Math.abs(nt - T.night) > .004) { T.night += (nt - T.night) * Math.min(1, dt / 260); V.moved = 1; }
  // 冇郁嗰陣海浪同雲每秒畫十幾格就夠；部機慢就自動降低解像度
  if (V.moved || !calm && t - gd2 > 66) { slow = slow * .95 + (dt > 42 ? .05 : 0); if (slow > .7 && T.q > .5) { T.q = Math.max(.5, T.q - .2); slow = 0; } if (V.moved) drawPol(V.moved === 2); T.draw(V, calm ? 0 : t); gd2 = t; V.moved = 0; }
  g.imageSmoothingQuality = 'high'; g.drawImage(T.cv, 0, 0, V.w, V.h);
}
V.tick = dt => {
  const t = lt; if (fly) { fly.t = Math.min(1, fly.t + dt / 520); const e = 1 - Math.pow(1 - fly.t, 3); V.cam.x = fly.x0 + (fly.x1 - fly.x0) * e; V.cam.y = fly.y0 + (fly.y1 - fly.y0) * e; V.cam.s = fly.s0 + (fly.s1 - fly.s0) * e; clamp(); if (fly.t >= 1) fly = null; }
  V.qt += (V.S.q + (V.S.wk || 0) / 13 - V.qt) * Math.min(1, dt / 350); g.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (V.layer === 'earth') { drawEarth(t, dt); drawNames(); drawCities(t); } else if (V.layer === 'orbit') drawOrbit(t); else if (V.layer === 'site') drawSite(t); else drawSolar(t);
  drawFx(dt); V.after && V.after();
};
V.hitCity = (x, y) => { let r = null, m = 1e9; for (const c in V.zone) { const z = V.zone[c], d = Math.hypot(x - z[0], y - z[1]); if (d < Math.max(24, z[2]) && d < m) { m = d; r = c; } } return r; };
V.hitUnit = (x, y) => { for (const u in V.uz) { const z = V.uz[u]; if (Math.hypot(x - z[0], y - z[1]) < z[2]) return +u; } return null; };
V.hitOrb = (x, y) => { for (const k in V.oz || {}) { const z = V.oz[k]; if (Math.hypot(x - z[0], y - z[1]) < z[2]) return k; } return null; };
V.hitReg = (x, y) => { const [lon, lat] = T.un(V, x, y); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); let o = null; for (const r in P) if (g.isPointInPath(P[r], lon - 360 * Math.round(lon / 360), lat)) { o = r; break; } g.restore(); return o; };
Object.assign(V, { rk, cpos, goto, zoom, clamp, size, orb, sol, colOf, cs, calm, stopFly: () => { fly = null; } });
addEventListener('resize', size); size(); document.fonts && document.fonts.ready.then(() => { V.moved = 1; });
window.View = V; requestAnimationFrame(frame);
})();
