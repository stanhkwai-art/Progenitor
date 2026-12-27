// 聲音：全部即時合成，冇用任何音效檔或者音樂素材，所以冇版權問題。
// 選單可以分開關音效同音樂。電話預設唔播音樂。
(function (root) {
'use strict';
const KEY = 'burn-snd', touch = matchMedia('(pointer:coarse)').matches;
let set = { fx: 1, mu: touch ? 0 : 1, v: .6 }; try { Object.assign(set, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
let C = null, out = null, mus = null, echo = null, tm = 0, last = {};
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function setup(ctx, dest) { // 限幅器防止幾個聲一齊爆
  const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 8; lim.connect(dest); const g = ctx.createGain(); g.gain.value = set.v * 1.7; g.connect(lim); return g; }
function start() { if (C || !(set.fx || set.mu)) return C; const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; try { C = new A(); } catch (e) { return null; } out = setup(C, C.destination); mus = C.createGain(); mus.gain.value = set.mu ? 1 : 0; mus.connect(out);
  echo = delay(C, mus); return C; }
function delay(ctx, to) { const d = ctx.createDelay(1), f = ctx.createGain(), l = ctx.createBiquadFilter(); d.delayTime.value = .42; f.gain.value = .38; l.type = 'lowpass'; l.frequency.value = 1800; d.connect(l); l.connect(f); f.connect(d); l.connect(to); return d; }
// 一粒音：類型、音高、開始、長度、音量
function tone(c, to, ty, f, t, d, v, a, f2) { const o = c.createOscillator(), g = c.createGain(); o.type = ty; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (a || .006)); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(to); o.start(t); o.stop(t + d + .03); }
let NB = null; function hiss(c, to, t, d, v, ty, f, f2, a) { if (!NB || NB.sampleRate !== c.sampleRate) { NB = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const x = NB.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = NB; s.loop = true; b.type = ty; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (a || .01)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b); b.connect(g); g.connect(to); s.start(t); s.stop(t + d + .03); }
const FX = {
  tap: (c, o, t) => tone(c, o, 'triangle', 620, t, .05, .2, .003, 480),
  turn: (c, o, t) => { hiss(c, o, t, .45, .12, 'bandpass', 400, 1900, .16); tone(c, o, 'sine', hz(50), t + .08, .4, .18, .02); },
  good: (c, o, t) => { tone(c, o, 'triangle', hz(76), t, .22, .13); tone(c, o, 'triangle', hz(81), t + .09, .34, .13); },
  bad: (c, o, t) => { tone(c, o, 'triangle', hz(58), t, .24, .2, .01, hz(56)); tone(c, o, 'triangle', hz(53), t + .15, .42, .2, .01, hz(51)); },
  win: (c, o, t) => { [60, 64, 67, 72, 76].forEach((m, i) => { tone(c, o, 'triangle', hz(m), t + i * .085, .5, .15); tone(c, o, 'sine', hz(m + 12), t + i * .085, .5, .05); }); [60, 67, 72, 76].forEach(m => tone(c, o, 'triangle', hz(m), t + .46, 1.5, .1, .03)); hiss(c, o, t + .46, 1, .03, 'highpass', 6000); },
  paper: (c, o, t) => { hiss(c, o, t, .13, .08, 'bandpass', 2600, 4200, .03); hiss(c, o, t + .12, .2, .1, 'bandpass', 3600, 1700, .05); },
  fly: (c, o, t) => { hiss(c, o, t, 3.6, .5, 'lowpass', 90, 520, .7); hiss(c, o, t + .2, 3.2, .1, 'bandpass', 700, 1500, .9); tone(c, o, 'sine', 42, t, 3.2, .35, .4, 60); },
  boom: (c, o, t) => { hiss(c, o, t, 1.6, .7, 'lowpass', 900, 60, .01); tone(c, o, 'sine', 90, t, 1.1, .5, .008, 30); }
};
function play(k) { if (!set.fx || document.hidden) return; const c = start(); if (!c) return; if (c.state === 'suspended') c.resume(); const t = c.currentTime; if (last[k] && t - last[k] < .12) return; last[k] = t; FX[k](c, out, t + .005); }
// 背景音樂：四個慢和弦循環，上面隨機幾粒音，永遠唔會完全重複
const CH = [[45, 52, 59, 60, 64], [41, 48, 57, 60, 64], [48, 55, 59, 64, 67], [43, 50, 57, 59, 62]], SC = [69, 72, 74, 76, 79, 81, 84];
function bar(c, to, ec, t, i) { const L = CH[i % 4]; for (const [j, m] of L.entries()) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 520 + j * 90; f.connect(to); tone(c, f, j ? 'triangle' : 'sine', hz(m), t + j * .12, 9.5, j ? .05 : .13, 3); } const N = 2 + Math.floor(Math.random() * 3); for (let k = 0; k < N; k++) { const at = t + .8 + Math.random() * 6.5, m = SC[Math.floor(Math.random() * SC.length)]; tone(c, to, 'sine', hz(m), at, 1.6, .035, .01); tone(c, ec, 'sine', hz(m), at, 1.2, .035, .01); } }
let nb = 0, nx = 0; function tick() { if (!C || !set.mu || document.hidden || C.state !== 'running') return; const t = C.currentTime; if (nx < t) nx = t + .1; if (nx - t < 3) { bar(C, mus, echo, nx, nb++); nx += 8; } }
function gest() { if (!start()) return; if (C.state === 'suspended') C.resume(); if (!tm) tm = setInterval(tick, 700); }
function put(k, v) { set[k] = v; try { localStorage.setItem(KEY, JSON.stringify(set)); } catch (e) { } if (set.fx || set.mu) gest(); if (C) { out.gain.setTargetAtTime(set.v * 1.7, C.currentTime, .05); mus.gain.setTargetAtTime(set.mu ? 1 : 0, C.currentTime, .3); } if (v && k === 'fx' || k === 'v') play('good'); }
document.addEventListener('visibilitychange', () => { if (C) document.hidden ? C.suspend() : C.resume(); });
root.Snd = { play, put, gest, get: () => set, FX, bar, delay, setup };
})(window);
