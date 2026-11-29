/* "Producers are saying" strip (29 Nov). REAL words only: every entry must be a genuine public comment or message, copied verbatim,
   with where it came from. Never invent or polish a quote. Empty list = nothing shows.
   Put <div data-proof></div> where it should appear and load this file. */
(() => {
  const SAY = [
    // {text: 'exact words', who: '@handle', where: 'Instagram comment', url: 'https://... (optional, public link)'}
    // @greymouth_music, Instagram DM 26 Nov; OK to quote with handle given 29 Nov 15:02Z (Growth, dm-screens/2026-11-29/praise.csv). Keep verbatim.
    {text: 'Much appreciated 🙏 I love the way the UI looks I\'d be happy to check them out and will spread the word!', who: '@greymouth_music', where: 'Instagram, 26 Nov'},
  ];
  const VIDEO = null;   // {url: 'https://www.instagram.com/reel/...', who: '@handle', label: 'Watch the collab'}
  const boxes = document.querySelectorAll('[data-proof]'); if (!boxes.length || (!SAY.length && !VIDEO)) return;
  const E = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
  const css = document.createElement('style');
  css.textContent = `.proof-say{margin:12px auto 0;max-width:620px;text-align:left;font-family:Manrope,system-ui,sans-serif}
.proof-say h4{margin:0 0 6px;font:800 12px Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:.75}
.proof-say ul{list-style:none;margin:0;padding:0;display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:4px}
.proof-say li{flex:0 0 min(78%,260px);scroll-snap-align:start;background:rgba(127,127,127,.12);border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.35}
.proof-say .one li{flex-basis:100%}.proof-say q{display:block;font-weight:700}.proof-say small{display:block;margin-top:4px;font-size:12px;opacity:.7}
.proof-say a{color:inherit}.proof-say .vid{display:inline-block;margin-top:8px;font-weight:800;font-size:14px}`;
  document.head.appendChild(css);
  const li = q => `<li><q>${E(q.text)}</q><small>${q.url ? `<a href="${E(q.url)}" target="_blank" rel="noopener">${E(q.who)}</a>` : E(q.who)} · ${E(q.where)}</small></li>`;
  boxes.forEach(b => { b.className = 'proof-say';
    b.innerHTML = `<h4>${SAY.length > 1 ? 'Producers are saying' : 'A producer says'}</h4>${SAY.length > 1 ? `<ul>${SAY.map(li).join('')}</ul>` : SAY.length ? `<ul class="one">${li(SAY[0])}</ul>` : ''}` +
      (VIDEO ? `<a class="vid" href="${E(VIDEO.url)}" target="_blank" rel="noopener">▶ ${E(VIDEO.label || 'Watch')} with ${E(VIDEO.who)}</a>` : ''); });
})();
