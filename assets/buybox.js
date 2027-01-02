/* Plugin-page buy box (buyer-path fixes, 2 Jan 2027). Loaded by config.js on /plugins/<slug>/ pages.
   1. Price next to the buy button on the first screen (reads CONFIG.flatPrices / CONFIG.pwyw, so it follows the price switch).
   2. "Add to basket" (which sent buyers to the long home page) becomes "Buy now": straight to this plugin's Gumroad checkout,
      as an overlay on desktop, in the same tab on phones and in in-app browsers (config.js pfbWebview).
   3. Phones: the Mac/Windows trial downloads can't run there, so they become "Send the trial to my computer" (share sheet / copy link),
      with "Buy on your phone, install later on your computer" under the button.
   4. The installer notes (right-click > Open, SmartScreen) stay hidden until someone actually downloads a trial. */
(() => { const run = () => { try {
  const C = window.CONFIG || {}, G = C.gumroad, cta = document.querySelector('main .cta'); if (!cta || !G) return;
  const buy = cta.querySelector('a.btn:not(.ghost)'); if (!buy) return;
  const m = (buy.getAttribute('href') || '').match(/[?&]add=([a-z]+)|#([a-z]{2})$/), id = m && (m[1] || m[2]); if (!id || id === 'bs') return;
  const P = Object.assign({jw: 'jelly-wobble'}, G.products || {});
  for (const x of ((window.PFB_NEW || {}).slots || [])) if (x.id && x.gum) P[x.id] = x.gum;
  const slug = P[id]; if (!slug) return;
  let src = ''; try { src = sessionStorage.getItem('pfb-src') || ''; } catch (e) {}
  let mdc = ''; try { const M = C.maitredDiscount || {}, s = JSON.parse(localStorage.getItem('pfb-md') || '{}'); if (M.on && M.code && s.code === M.code) mdc = '/' + encodeURIComponent(M.code); } catch (e) {}
  const url = G.base + slug + mdc + (G.query || '').replace(/([?&])src=[^&]*/, '$1src=' + encodeURIComponent('site-page' + (src ? '-' + src.replace(/[^a-z0-9_:-]/gi, '').slice(0, 30) : '')));
  const F = C.flatPrices || {}, one = F.plugin || 9, phone = matchMedia('(pointer: coarse)').matches && innerWidth < 820;
  const css = document.createElement('style');
  css.textContent = '.bb-price{margin:14px 0 6px;font:700 22px/1.2 Fraunces,Georgia,serif}.bb-price small{font:500 15px/1.3 Inter,system-ui,sans-serif;opacity:.8}.bb-later{margin:6px 0 0;font-size:14px;opacity:.8}.bb-copied{font-size:14px;margin:6px 0 0}.bb-top{margin:-4px 0 14px;font-size:17px}.bb-top a{font-weight:700}';
  document.head.appendChild(css);
  const pr = document.createElement('p'); pr.className = 'bb-price';
  pr.innerHTML = C.pwyw ? `Pay what you want, from $${one} <small>(suggested $9) · yours forever, free updates</small>` : `$${one} <small>· yours forever, free updates</small>`;
  cta.before(pr);
  const lead = document.querySelector('main .lead');
  if (lead) { const t = document.createElement('p'); t.className = 'bb-top';
    t.innerHTML = (C.pwyw ? `<b>From $${one}</b>, pay what you want` : `<b>$${one}</b>, yours forever`) + ' · <a href="#" role="button">Buy now</a>';
    t.querySelector('a').onclick = e => { e.preventDefault(); buy.click(); }; lead.after(t); }
  // Buy now -> Gumroad
  buy.textContent = 'Buy now'; buy.href = url; buy.removeAttribute('target');
  if (!phone && !window.pfbWebview) buy.setAttribute('data-gumroad-overlay-checkout', 'true');
  let ready = false;
  buy.addEventListener('click', e => {
    try { window.pfbEvent && pfbEvent('buy-page-' + id); } catch (x) {}
    try { sessionStorage.setItem('pfb-buyclick', '1'); } catch (x) {}
    if (phone || window.pfbWebview || ready) return;               // same tab (phones, FB/IG apps), or gumroad.js is handling it
    e.preventDefault();
    const go = () => { ready = true; setTimeout(() => buy.click(), 300); };
    if (window.GumroadOverlay) return go();
    const s = document.createElement('script'); s.src = 'https://gumroad.com/js/gumroad.js'; s.async = true; s.onload = go;
    s.onerror = () => { location.href = url; }; document.head.appendChild(s);
    setTimeout(() => { if (!ready) location.href = url; }, 5000);
  });
  // installer notes: only after a trial download
  const notes = []; for (let n = cta.nextElementSibling; n && n.matches('p.note'); n = n.nextElementSibling) if (/right-click|SmartScreen|installer/i.test(n.textContent)) notes.push(n);
  notes.forEach(n => n.hidden = true);
  const dls = [...cta.querySelectorAll('a.ghost')].filter(a => /\.(pkg|exe|zip|dmg)(\?|$)/.test(a.href));
  dls.forEach(a => a.addEventListener('click', () => notes.forEach(n => n.hidden = false)));
  if (phone && dls.length) {
    dls.forEach(a => a.remove());
    const name = (document.querySelector('h1') || {}).textContent || 'this plugin', link = location.origin + location.pathname + '?src=send-trial';
    const b = Object.assign(document.createElement('button'), {type: 'button', className: 'btn ghost', textContent: 'Send the free trial to my computer'});
    b.onclick = async () => { try { window.pfbEvent && pfbEvent('send-trial-' + id); } catch (x) {}
      try { if (navigator.share) { await navigator.share({title: name + ' free trial', text: `${name}: free 3-day trial for your computer. Open this on your computer:`, url: link}); return; } } catch (x) { if (x && x.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(link); } catch (x) {}
      let t = cta.parentNode.querySelector('.bb-copied'); if (!t) { t = document.createElement('p'); t.className = 'bb-copied'; cta.after(t); }
      t.textContent = 'Link copied. Open it on your Mac or PC (email or message it to yourself) to download the trial.'; };
    cta.appendChild(b);
  }
  if (phone) { const l = document.createElement('p'); l.className = 'bb-later'; l.textContent = 'Buy on your phone, install later on your computer. The download link comes by email.'; cta.after(l); }
} catch (e) {} };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', run) : run(); })();
