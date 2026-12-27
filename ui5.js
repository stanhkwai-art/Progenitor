// 介面五：存檔。自動儲存一份（KEY），另有三個手動存檔位，仲可以匯出成文字或者檔案，搬去另一部機。
'use strict';
// 電腦版由檔案直接開，冇瀏覽器
const DESK = location.protocol === 'file:';
const SLOT = i => 'burn-slot-' + i, BADK = 'burn-corp-bad', MAXS = 8e6;
DEPT.saves = ['saves', 'menu', ['儲存同讀取', 'Save and load'], '#3a464c'];
let sv = { code: '', msg: '', bad: 0 }, dl = null;
if (window.claude && window.claude.use) window.claude.use('downloads').then(d => { dl = d; svDraw(); }, () => { });
const canFile = () => dl || !window.claude;

// ── 檢查同清洗：匯入嘅存檔可能係其他人俾嘅，唔可以信入面嘅文字 ──
const clean = v => typeof v === 'string' ? v.replace(/[<>"`]/g, '') : Array.isArray(v) ? v.map(clean) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [clean(k), clean(x)])) : v;
function check(o) {
  const s = clean(o), ok = s && (s.v === 4 || s.v === 5) && [s.q, s.cash, s.own].every(Number.isFinite) && s.fd && D.CITY[s.fd.home] && D.ARCH[s.fd.arch] && D.LINE[s.core] && Array.isArray(s.un) && Array.isArray(s.fac) && typeof s.fd.name === 'string';
  if (!ok) return null;
  s.fd.name = s.fd.name.slice(0, 20); s.fd.face = Math.max(0, Math.min(11, s.fd.face | 0));
  try { const c = JSON.parse(JSON.stringify(s)); K.init(c); M.books(c); if (!c.over) M.endTurn(c); } catch (e) { return null; }
  return s;
}
// 讀取失敗就返去原本嗰局，唔會兩頭唔到岸
function load(o) {
  const s = check(o); if (!s) return false; const prev = S && JSON.stringify(S);
  try { start(s); return true; } catch (e) { if (prev) start(JSON.parse(prev)); return false; }
}

// ── 匯出碼：BURN1. = 壓縮，BURN0. = 冇壓縮 ──
const b64 = u => { let r = ''; for (let i = 0; i < u.length; i += 32768) r += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(r); }, un64 = x => Uint8Array.from(atob(x), c => c.charCodeAt(0));
async function pipe(u, T) {
  const r = new Blob([u]).stream().pipeThrough(T).getReader(), a = []; let len = 0;
  for (;;) { const { done, value } = await r.read(); if (done) break; len += value.length; if (len > MAXS) { r.cancel(); throw new Error('size'); } a.push(value); }
  const o = new Uint8Array(len); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o;
}
async function pack(o) {
  const u = new TextEncoder().encode(JSON.stringify(o));
  try { return 'BURN1.' + b64(await pipe(u, new CompressionStream('gzip'))); } catch (e) { return 'BURN0.' + b64(u); }
}
async function unpack(x) {
  x = x.trim(); if (!x || x.length > MAXS) return null;
  try {
    if (x[0] === '{') return JSON.parse(x);
    const h = x.slice(0, 6), u = un64(x.slice(6).replace(/\s+/g, ''));
    return h === 'BURN1.' ? JSON.parse(new TextDecoder().decode(await pipe(u, new DecompressionStream('gzip')))) : h === 'BURN0.' ? JSON.parse(new TextDecoder().decode(u)) : null;
  } catch (e) { return null; }
}

// ── 畫面 ──
const getS = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const when = at => new Date(at).toLocaleString(L ? 'en-GB' : 'zh-HK', { dateStyle: 'medium', timeStyle: 'short' });
const brief = s => `${esc(s.fd.name)}・${date(s.q, s.wk || 0)}・${$m(s.cash)}`;
function svHtml() {
  const row = i => { const o = getS(SLOT(i)), has = o && o.s && o.s.fd; return `<div class="row"><span><b>${t(`存檔 ${i}`, `Slot ${i}`)}</b><br><small>${has ? brief(o.s) + '<br>' + t('儲存於 ', 'Saved ') + when(o.at) : t('空', 'Empty')}</small></span>${S && !S.over ? btn('svput', i, t('存入', 'Save here')) : ''}${has ? btn('svget', i, t('讀取', 'Load')) : ''}</div>`; };
  return `<div class="bd svp"><h3>${t('自動儲存', 'Autosave')}</h3><p class="${saveBad ? 'wa' : ''}">${saveBad ? t('而家儲存唔到。瀏覽器可能用緊私密模式、封鎖咗儲存，或者空間滿咗。閂頁之前，用下面「匯出」留低進度。', 'Saving is not working. The browser may be in private mode, blocking storage, or full. Export your game below before you close this page.') : DESK ? t('每次行動之後都會自動存喺呢部電腦，下次打開會接住玩。', 'The game saves on this computer after every action and picks up where you left off.') : t('每次行動之後都會自動存喺呢個瀏覽器，下次打開會接住玩。', 'The game saves in this browser after every action and picks up where you left off.')}</p>
  <h3>${t('存檔位', 'Save slots')}</h3>${[1, 2, 3].map(row).join('')}<p class="hn">${DESK ? t('存檔放喺呢部電腦，更新遊戲或者解除安裝都唔會刪走。轉電腦就要匯出。', 'Saves stay on this computer, and updating or uninstalling the game does not remove them. Export them to move to another computer.') : t('存檔只喺呢部機嘅呢個瀏覽器。清除瀏覽資料會一齊冇咗，有啲瀏覽器耐冇開都會自動清走。重要進度記得匯出。', 'Saves stay in this browser on this device. Clearing browsing data removes them, and some browsers clear them after a long break. Export any game you care about.')}</p>
  <h3>${t('搬去另一部機', 'Move to another device')}</h3>${S ? `<div class="rw">${canFile() ? btn('svfile', '', t('匯出成檔案', 'Export to a file'), 0, 'go') : ''}${btn('svcode', '', t('匯出成文字碼', 'Export as a code'))}</div>` : ''}
  <label for="svt">${t('匯入：貼上文字碼，或者揀檔案', 'Import: paste a code or choose a file')}</label><textarea id="svt" rows="4" spellcheck="false" autocomplete="off" autocapitalize="off">${esc(sv.code)}</textarea>
  <div class="rw">${btn('svin', '', t('匯入呢段碼', 'Import this code'))}<label class="b fl">${t('揀檔案', 'Choose a file')}<input type="file" id="svf" accept=".txt,.json,text/plain"></label></div><p class="${sv.bad ? 'wa' : 'ok'}" role="status" id="svm">${sv.msg}</p>
  ${getBad() ? `<div class="row"><span>${t('有一份舊進度讀唔到，原文仲留住。', 'One older save could not be read. Its raw text is kept.')}</span>${btn('svbad', '', t('顯示原文', 'Show it'))}</div>` : ''}</div>`;
}
const getBad = () => { try { return localStorage.getItem(BADK); } catch (e) { return null; } };
WIN.saves = svHtml;
const inOver = () => !!$('over').querySelector('.svp');
function svOver() { $('over').hidden = false; $('over').innerHTML = `<div class="wn sm" style="--c:#3a464c"><header><b>${n(DEPT.saves[2])}</b></header>${svHtml()}<div class="rw svb">${btn('svback', '', t('返回', 'Back'))}</div></div>`; }
function svDraw() { const e = $('svt'); if (e) sv.code = e.value; const o = $('over').querySelector('.svp'), y = o && o.scrollTop; if (inOver()) { svOver(); $('over').querySelector('.svp').scrollTop = y; } else if (W === 'saves') hud(); }
const tell = (m, bad) => { const e = $('svt'); sv.msg = m; sv.bad = bad ? 1 : 0; svDraw(); if (!e) note(bad ? 'bad' : 'good', bad ? 'warn' : 'tick', m, ''); };
const setT = x => { const e = $('svt'); sv.code = x; if (e) e.value = x; };
async function bring(x) {
  const o = await unpack(x); if (!o || !check(o)) return tell(t('讀唔到呢份存檔。可能漏咗一截，或者唔係呢隻遊戲嘅存檔。你而家嘅進度冇變。', 'This save could not be read. Part of it may be missing, or it is from another game. Your current game is unchanged.'), 1);
  if (S && !twice('svin' + x.length, t('再撳一次先會匯入', 'Tap again to import'), t('會取代而家玩緊嗰局。想留住，先存入一個存檔位。', 'It replaces the game you are playing. Save that to a slot first if you want to keep it.'))) return setT(x);
  if (load(o)) { sv = { code: '', msg: '', bad: 0 }; note('good', 'tick', t('匯入成功', 'Game imported'), brief(S)); } else tell(t('讀唔到呢份存檔，你而家嘅進度冇變。', 'This save could not be loaded. Your current game is unchanged.'), 1);
}
Object.assign(ACT, {
  svopen: () => svOver(), svback: () => { sv.msg = ''; if (S && S.over) ending(); else create(1); },
  svput: i => {
    if (getS(SLOT(i)) && !twice('sp' + i, t('再撳一次先會覆蓋', 'Tap again to overwrite'), t(`存檔 ${i} 入面嘅舊進度會冇咗`, `The game in slot ${i} will be replaced`))) return;
    try { localStorage.setItem(SLOT(i), JSON.stringify({ at: Date.now(), s: S })); sv.msg = ''; svDraw(); note('good', 'tick', t(`已經存入存檔 ${i}`, `Saved to slot ${i}`), brief(S)); } catch (e) { note('bad', 'warn', t('存唔到', 'Could not save'), t('瀏覽器唔俾或者空間滿咗，可以改用匯出', 'The browser refused or is full. Export the game instead')); }
  },
  svget: i => {
    const o = getS(SLOT(i)); if (!o) return;
    if (S && !S.over && !twice('sg' + i, t('再撳一次先會讀取', 'Tap again to load'), t('會取代而家玩緊嗰局。想留住，先存入另一個位。', 'It replaces the game you are playing. Save that to another slot first if you want to keep it.'))) return;
    if (load(o.s)) note('good', 'tick', t(`讀取咗存檔 ${i}`, `Slot ${i} loaded`), brief(S)); else tell(t('呢個存檔讀唔到，你而家嘅進度冇變。', 'This slot could not be loaded. Your current game is unchanged.'), 1);
  },
  svcode: async () => {
    const x = await pack(S); setT(x); let ok = 0; try { await navigator.clipboard.writeText(x); ok = 1; } catch (e) { }
    tell(ok ? t('已經複製。喺另一部機打開遊戲，貼入呢個格再撳「匯入呢段碼」。', 'Copied. Open the game on the other device, paste it here and press Import.') : t('請全選下面段碼再複製。', 'Select all of the code in the box and copy it.'));
    if (!ok && $('svt')) { $('svt').focus(); $('svt').select(); }
  },
  svfile: async () => {
    const f = `progenitor-${2002 + Math.floor(S.q / 4)}-Q${S.q % 4 + 1}.txt`, B = new Blob([await pack(S)], { type: 'text/plain' });
    try { if (dl) await dl.save({ filename: f, data: B }); else { const a = document.createElement('a'), u = URL.createObjectURL(B); a.href = u; a.download = f; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); } tell(DESK ? t(`揀個位置儲存 ${f}`, `Choose where to save ${f}.`) : t(`已經交俾瀏覽器下載：${f}`, `Sent to your browser as ${f}.`)); }
    catch (e) { tell(t('檔案未有儲存。可以改用文字碼。', 'The file was not saved. Try the code instead.'), 1); }
  },
  svin: () => { const x = $('svt').value; if (!x.trim()) return tell(t('未貼上任何嘢。', 'Nothing has been pasted yet.'), 1); return bring(x); },
  svbad: () => { setT(getBad() || ''); if ($('svt')) $('svt').select(); }
});
document.addEventListener('change', async e => { if (e.target.id !== 'svf') return; const f = e.target.files[0]; if (!f) return; if (f.size > MAXS) return tell(t('檔案太大，唔似係存檔。', 'That file is too large to be a save.'), 1); const x = await f.text(); e.target.value = ''; setT(x); bring(x); });

// ── 開機 ──
V.cam.s = innerWidth < 700 ? 11 : 14; V.clamp();
{
  let raw = null; try { raw = localStorage.getItem(KEY); localStorage.setItem('burn-try', '1'); localStorage.removeItem('burn-try'); } catch (e) { saveBad = 1; }
  let s = null, ok = 0; try { s = raw && JSON.parse(raw); if (s && (s.v === 4 || s.v === 5)) { start(s); ok = 1; } } catch (e) { S = null; }
  if (!ok) { if (raw) { try { localStorage.setItem(BADK, raw); } catch (e) { } } create(); if (raw) note('bad', 'warn', t('上次嘅進度讀唔到', 'Your last game could not be read'), t('原文留咗喺「讀取進度」入面', 'Its raw text is kept under Load a game')); }
  if (saveBad) note('bad', 'warn', t('呢個瀏覽器儲存唔到進度', 'This browser cannot save your game'), t('閂頁之前要去選單匯出', 'Export it from the menu before you close the page'));
}
