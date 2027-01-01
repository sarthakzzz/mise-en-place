// One-question poll "What stopped you today?" (two-month plan, Part 1, 30 Dec 2026).
// Shown once per visitor: 60 s on a plugin page, or after someone comes back from checkout without paying.
// Answers go to the visits sheet as /event/poll-<answer> (no personal details). Dismiss = /event/poll-x.
(() => { try {
  const KEY = 'pfb-poll', done = () => { try { return !!localStorage.getItem(KEY); } catch (e) { return true; } };
  const ev = n => { try { window.pfbEvent && pfbEvent(n); } catch (e) {} };
  const OPTS = [['price', 'The price'], ['daw', 'Not sure it works in my DAW'], ['try', 'I want to try it first'], ['trust', "I don't know your brand yet"], ['looking', 'Just looking']];
  const HELP = {try: ['Every plugin has a free trial', '/?src=poll#trial'], daw: ['See which DAWs and formats we support', '/support.html?src=poll#daws']};
  let shown = false;
  const busy = () => document.querySelector('iframe[src*="gumroad"]:not([hidden]), .gumroad-overlay-iframe') || (document.getElementById('cart') && !document.getElementById('cart').hidden);
  window.pfbPoll = why => {
    if (shown || done() || busy()) return; shown = true;
    const css = document.createElement('style');
    css.textContent = '.pfb-poll{position:fixed;left:16px;bottom:16px;z-index:9998;max-width:320px;background:#fffaf2;color:#2b1d14;border:2px solid #2b1d14;border-radius:16px;padding:14px 16px 12px;box-shadow:0 8px 28px rgba(0,0,0,.18);font:15px/1.35 system-ui,-apple-system,Segoe UI,sans-serif}.pfb-poll b{display:block;font-size:16px;margin:0 26px 8px 0}.pfb-poll .po{display:block;width:100%;text-align:left;margin:5px 0;padding:8px 10px;border:1.5px solid #2b1d14;border-radius:10px;background:#fff;color:inherit;font:inherit;cursor:pointer}.pfb-poll .po:hover,.pfb-poll .po:focus{background:#ffe7c2}.pfb-poll .px{position:absolute;top:6px;right:8px;border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:inherit;padding:4px}.pfb-poll small{display:block;margin-top:6px;opacity:.7;font-size:12px}.pfb-poll a{color:#b3411f;font-weight:600}@media(max-width:520px){.pfb-poll{left:8px;right:8px;bottom:8px;max-width:none;padding:12px 12px 10px}.pfb-poll .po{margin:4px 0;padding:6px 10px}}';
    document.head.appendChild(css);
    const box = document.createElement('div'); box.className = 'pfb-poll'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Quick question');
    box.innerHTML = '<button class="px" type="button" aria-label="Close">×</button><b>Quick one: what stopped you today?</b>' + OPTS.map(([k, t]) => '<button class="po" type="button" data-k="' + k + '">' + t + '</button>').join('') + '<small>One tap, no email, totally anonymous.</small>';
    const save = v => { try { localStorage.setItem(KEY, v + '|' + Date.now()); } catch (e) {} };
    box.querySelector('.px').onclick = () => { save('x'); ev('poll-x'); box.remove(); };
    box.querySelectorAll('.po').forEach(b => b.onclick = () => {
      const k = b.dataset.k; save(k); ev('poll-' + k);
      const h = HELP[k];
      box.innerHTML = '<button class="px" type="button" aria-label="Close">×</button><b>Thank you, that really helps us.</b>' + (h ? '<a href="' + h[1] + '">' + h[0] + ' →</a>' : '');
      box.querySelector('.px').onclick = () => box.remove();
      setTimeout(() => box.isConnected && !h && box.remove(), 4000);
    });
    document.body.appendChild(box); ev('poll-shown-' + (why || 'page'));
  };
  if (done() || (window.pfbSkip && pfbSkip() && !/[?&]poll=preview/.test(location.search))) return;
  // Plugin pages: 60 s of the tab being visible. Not if they already clicked buy this visit.
  const p = location.pathname, plug = /^\/(plugins\/(?!for\/)[a-z-]+\/|[a-z-]+\/)$/.test(p) && !/^\/(guides|install|support|work-with-us|free-plugins|plugins)\/$/.test(p);
  if (plug) { let t = 0; const iv = setInterval(() => { if (document.visibilityState !== 'visible') return; if (++t >= 60) { clearInterval(iv); try { if (sessionStorage.getItem('pfb-buyclick')) return; } catch (e) {} pfbPoll('page'); } }, 1000); }
  // Home page (1 Jan): after 25 s of the tab being visible, or on exit intent (desktop: mouse leaves through the top) once they've scrolled past the price.
  if (p === '/' || p === '/index.html') {
    let t = 0; const iv = setInterval(() => { if (document.visibilityState !== 'visible') return; if (++t >= 25) { clearInterval(iv); try { if (sessionStorage.getItem('pfb-buyclick')) return; } catch (e) {} pfbPoll('home'); } }, 1000);
    let past = false; addEventListener('scroll', () => { const h = document.querySelector('.hero-price'); if (h && h.getBoundingClientRect().bottom < 0) past = true; }, {passive: true});
    document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0 && past && matchMedia('(pointer:fine)').matches) { try { if (sessionStorage.getItem('pfb-buyclick')) return; } catch (x) {} pfbPoll('exit'); } });
  }
  document.addEventListener('click', e => { try { if (e.target.closest && e.target.closest('a[href*="gumroad"],a[href*="?add="],[data-gumroad],.buy,.add')) sessionStorage.setItem('pfb-buyclick', '1'); } catch (x) {} }, true);
} catch (e) {} })();
