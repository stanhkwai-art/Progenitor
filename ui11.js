// 介面十一：將聲音接落畫面動作，加埋選單開關
{
  document.addEventListener('pointerdown', () => Snd.gest(), { capture: true });
  document.addEventListener('keydown', () => Snd.gest(), { capture: true });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-a]'); if (!b || b.disabled) return; const a = b.dataset.a; Snd.play(a === 'end' ? 'turn' : a === 'fly' ? 'fly' : 'tap'); }, { capture: true });
  const n0 = note; note = (k, i, a, b, x) => { Snd.play(i === 'fire' ? 'boom' : k === 'bad' ? 'bad' : 'good'); return n0(k, i, a, b, x); };
  new MutationObserver(() => { const o = $('over'); if (!o.hidden && o.querySelector('.cel')) Snd.play('win'); }).observe($('over'), { childList: true });
  let was = null; new MutationObserver(() => { if (W !== was) { was = W; if (W === 'paper') Snd.play('paper'); } }).observe($('win'), { childList: true, subtree: true });
  const menu11 = WIN.menu; WIN.menu = () => { const s = Snd.get(), on = [['1', t('開', 'On')], ['0', t('關', 'Off')]]; return menu11().replace('<div class="bd">', `<div class="bd"><h3>${t('聲音', 'Sound')}</h3>${seg('sfx', on, String(s.fx), t('音效', 'Effects'))}${seg('smu', on, String(s.mu), t('音樂', 'Music'))}${seg('svo', [['0.3', t('細', 'Low')], ['0.6', t('中', 'Medium')], ['1', t('大', 'High')]], String(s.v), t('音量', 'Volume'))}`); };
  Object.assign(ACT, { sfx: x => { Snd.put('fx', +x); hud(); }, smu: x => { Snd.put('mu', +x); hud(); }, svo: x => { Snd.put('v', +x); hud(); } });
}
