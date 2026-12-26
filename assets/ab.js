/* Before / after player (26 Dec, marketing review): one tap plays a mix before mastering, then flips to after Cherry on the Top Mastering.
   Both tracks play in sync and only one is heard (muted, which iOS respects), so Before/After switches instantly at the same spot.
   Drop <div data-ab></div> where it should go. Logs /event/ab-play, ab-before, ab-after. */
(() => {
  const boxes = document.querySelectorAll('[data-ab]'); if (!boxes.length) return;
  const css = document.createElement('style');
  css.textContent = `.ab{display:flex;align-items:center;gap:12px;max-width:440px;margin:14px auto 0;background:rgba(43,29,22,.88);color:#f6ead4;border-radius:999px;padding:6px 8px 6px 6px;font-family:Manrope,system-ui,sans-serif;text-align:left}
.ab .abp{flex:none;width:46px;height:46px;border-radius:50%;border:0;background:#f7c96b;color:#2b1d16;display:grid;place-items:center;cursor:pointer}.ab .abp svg{width:22px;height:22px}
.ab .abt{flex:1;min-width:0;line-height:1.25}.ab .abt b{display:block;font-size:14px}.ab .abt small{display:block;font-size:12px;opacity:.8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ab .abs{flex:none;display:flex;background:rgba(246,234,212,.14);border-radius:999px;padding:3px}
.ab .abs button{border:0;background:transparent;color:inherit;font:800 13px Manrope,sans-serif;padding:8px 12px;border-radius:999px;cursor:pointer}
.ab .abs button[aria-pressed="true"]{background:#f6ead4;color:#2b1d16}
@media (max-width:420px){.ab .abt small{display:none}.ab .abs button{padding:8px 10px}}`;
  document.head.appendChild(css);
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
  const ev = n => { try { window.pfbEvent && pfbEvent(n); } catch (e) {} };
  const A = {before: new Audio(), after: new Audio()}; A.before.preload = A.after.preload = 'none';
  let loaded = false, side = 'before', touched = false, flip = null;
  const set = s => { side = s; A.before.muted = s !== 'before'; A.after.muted = s !== 'after'; paint(); };
  const paint = () => boxes.forEach(b => { const on = !A.before.paused;
    b.querySelector('.abp').innerHTML = on ? PAUSE : PLAY; b.querySelector('.abp').setAttribute('aria-label', on ? 'Pause' : 'Play before and after');
    b.querySelectorAll('.abs button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.s === side)));
    b.querySelector('small').textContent = on ? (side === 'before' ? 'Before: the raw mix' : 'After: Cherry on the Top Mastering') : 'Tap play, sound on · tap Before / After'; });
  const play = () => { if (!loaded) { A.before.src = '/assets/ab/mastering-before.m4a'; A.after.src = '/assets/ab/mastering-after.m4a'; loaded = true; }
    A.after.currentTime = A.before.currentTime; set(side); A.before.play().catch(() => {}); A.after.play().catch(() => {}); ev('ab-play');
    if (!touched && !flip) flip = setTimeout(() => { if (!touched && !A.before.paused) set('after'); }, 4000); };
  const pause = () => { A.before.pause(); A.after.pause(); paint(); };
  // keep the two tracks together
  A.before.addEventListener('timeupdate', () => { if (Math.abs(A.after.currentTime - A.before.currentTime) > 0.12) A.after.currentTime = A.before.currentTime; });
  ['play', 'pause'].forEach(e => A.before.addEventListener(e, paint));
  A.before.addEventListener('ended', () => { A.after.pause(); A.before.currentTime = A.after.currentTime = 0; touched = false; flip = null; side = 'before'; paint(); });
  boxes.forEach(b => {
    b.innerHTML = `<div class="ab" role="group" aria-label="Before and after mastering"><button class="abp" type="button" aria-label="Play before and after">${PLAY}</button><span class="abt"><b>Hear the difference</b><small>Tap play, sound on · tap Before / After</small></span><span class="abs"><button type="button" data-s="before" aria-pressed="true">Before</button><button type="button" data-s="after" aria-pressed="false">After</button></span></div>`;
    b.querySelector('.abp').addEventListener('click', () => A.before.paused ? play() : pause());
    b.querySelectorAll('.abs button').forEach(x => x.addEventListener('click', () => { touched = true; set(x.dataset.s); ev('ab-' + x.dataset.s); if (A.before.paused) play(); }));
  });
})();
