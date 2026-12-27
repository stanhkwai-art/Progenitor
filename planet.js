// 行星：由噪聲即時計出嚟嘅球面，有地形、雲帶同受光面。唔使圖檔。
(function () {
'use strict';
const hs = (x, y, z) => { let h = x * 374761393 + y * 668265263 + z * 1274126177 | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967295; };
const sm = t => t * t * (3 - 2 * t), mx = (a, b, t) => a + (b - a) * t;
function vn(x, y, z) { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = sm(x - X), v = sm(y - Y), w = sm(z - Z), l = (j, k) => mx(hs(X, Y + j, Z + k), hs(X + 1, Y + j, Z + k), u); return mx(mx(l(0, 0), l(1, 0), v), mx(l(0, 1), l(1, 1), v), w); }
const fb = (x, y, z, n) => { let s = 0, a = .5; for (let i = 0; i < n; i++) { s += a * vn(x, y, z); x *= 2.03; y *= 2.03; z *= 2.03; a *= .5; } return s / (1 - Math.pow(.5, n)); };
const st = (a, b, x) => sm(Math.max(0, Math.min(1, (x - a) / (b - a))));
const lp = (a, b, t) => [mx(a[0], b[0], t), mx(a[1], b[1], t), mx(a[2], b[2], t)];
// 每粒星嘅地面：入球面座標，出顏色同高低
const G = {
  mar(x, y, z) { const w = fb(x * 1.6 + 3, y * 1.9, z * 1.6, 5), d = fb(x * 4 + w * 2, y * 4, z * 4 + 9, 4), h = fb(x * 7, y * 7 + 4, z * 7, 3); let c = lp([206, 118, 72], [116, 58, 38], st(.46, .62, w)); c = lp(c, [232, 164, 112], st(.55, .75, d) * .55); const can = Math.abs(y + .12 + (d - .5) * .16) < .022 && x > -.55 && x < .35 ? .5 : 0; c = lp(c, [72, 32, 22], can); const cap = st(.86, .93, Math.abs(y) + (h - .5) * .1); return [lp(c, [240, 236, 230], cap), h * .7 + w * .5]; },
  moo(x, y, z) { const w = fb(x * 1.5 + 8, y * 1.5, z * 1.5, 4), h = fb(x * 9, y * 9, z * 9, 3); return [lp([188, 184, 176], [104, 103, 104], st(.47, .6, w)), h * .9 + w * .3]; },
  ven(x, y, z) { const w = fb(x * 1.2, y * 4 + fb(x * 2, y * 2, z * 2, 3) * 2, z * 1.2, 4); return [lp([240, 214, 150], [196, 146, 78], st(.35, .68, w)), 0]; },
  mer(x, y, z) { const w = fb(x * 3, y * 3 + 2, z * 3, 5), h = fb(x * 11, y * 11, z * 11, 2); return [lp([152, 138, 124], [92, 82, 76], w), h * .9]; },
  jup(x, y, z) { const w = Math.abs(fb(x * 2.4 + 1, y * 2.4, z * 2.4, 4) - .5), v = Math.abs(fb(x * 5, y * 2, z * 5 + 6, 3) - .5); let c = lp([226, 222, 210], [176, 158, 138], st(.1, .3, w)); c = lp(c, [138, 78, 50], (1 - st(0, .022, w)) * .75 + (1 - st(0, .018, v)) * .45); return [c, 0]; },
  cer(x, y, z) { const w = fb(x * 3 + 5, y * 3, z * 3, 5), h = fb(x * 9, y * 9, z * 9, 2); return [lp([140, 134, 126], [82, 80, 80], w), h * .9]; },
  ear(x, y, z) { const w = fb(x * 1.5 + 2, y * 1.6 + 1, z * 1.5, 5), c = fb(x * 2.4, y * 5 + 3, z * 2.4 + 7, 4); let k = w > .53 ? lp([72, 118, 62], [170, 146, 92], st(.55, .68, w)) : lp([18, 62, 116], [30, 104, 148], st(.4, .53, w)); k = lp(k, [238, 243, 246], Math.max(st(.55, .72, c) * .85, st(.88, .95, Math.abs(y)))); return [k, 0]; }
};
const C = {};
// n 係像素直徑；lx, ly 係光嚟嘅方向（畫面座標，向下為正）
window.planet = (id, n, lx, ly) => {
  const a = Math.round(Math.atan2(ly, lx) * 8), key = id + n + '_' + a; if (C[key]) return C[key];
  const c = document.createElement('canvas'), g = c.getContext('2d'), f = G[id] || G.cer, o = g.createImageData(n, n), an = a / 8, L = [Math.cos(an) * .82, Math.sin(an) * .82, .57], air = { ear: [90, 170, 255], ven: [255, 226, 160], mar: [255, 170, 120] }[id]; c.width = c.height = n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = (i + .5) / n * 2 - 1, y = (j + .5) / n * 2 - 1, d = x * x + y * y; if (d > 1) continue; const z = Math.sqrt(1 - d), s = f(x, y, z), k = f(x + 2.5 / n * Math.sign(L[0] || 1), y + 2.5 / n * Math.sign(L[1] || 1), z), b = (s[1] - k[1]) * 5;
    let l = Math.max(0, x * L[0] + y * L[1] + z * L[2]); l = Math.max(.05, Math.pow(l, .8) * (1 + Math.max(-.45, Math.min(.45, b)))); const p = (j * n + i) * 4, r = air ? Math.pow(1 - z, 3) * l * .9 : 0;
    for (let q = 0; q < 3; q++) o.data[p + q] = s[0][q] * l * 1.12 + (air ? air[q] * r : 0); o.data[p + 3] = d > 1 - 4 / n ? 255 * (1 - d) * n / 4 : 255;
  }
  g.putImageData(o, 0, 0); return C[key] = c;
};
})();
