/* "Coming 15 Dec: Jelly Wobble, plugin #17" teaser card (Autopilot, 30 Nov). Shows only from 2 Dec 00:00Z (after the $29 deal)
   until 15 Dec 00:00Z (launch day, when the plugin page takes over). Put <div data-jwteaser></div> where it should go.
   Preview any time with ?jw=preview. Promise kept: every Full Fridge bought by 1 Dec 23:59 UK gets it free. */
(() => {
  const boxes = document.querySelectorAll('[data-jwteaser]'); if (!boxes.length) return;
  const t = Date.now(), pv = /[?&]jw=preview/.test(location.search);
  if (!pv && (t < Date.parse('2026-12-02T00:00:00Z') || t >= Date.parse('2026-12-15T00:00:00Z'))) return;
  const css = document.createElement('style');
  css.textContent = `.jwt{display:flex;gap:18px;align-items:stretch;margin:16px auto;max-width:620px;padding:14px;border-radius:22px;background:#2b1d16;color:#f6ead4;text-align:left;font-family:Manrope,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.18)}
.jwt picture{flex:0 0 42%;display:block}.jwt img{display:block;width:100%;height:100%;min-height:130px;object-fit:cover;border-radius:14px}
.jwt>div{display:flex;flex-direction:column;justify-content:center;padding:4px 6px 4px 0}
@media (max-width:480px){.jwt{flex-direction:column}.jwt picture{flex-basis:auto}.jwt img{height:auto;aspect-ratio:10/7}.jwt>div{padding:2px 4px 4px}}
.jwt .k{display:block;font:800 11px Manrope,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f7c96b}
.jwt b{display:block;font:800 26px/1.1 Fraunces,Georgia,serif;margin:6px 0 6px}
.jwt p{margin:0;font-size:15px;line-height:1.45;opacity:.92}.jwt small{display:block;margin-top:10px;font-size:12.5px;line-height:1.4;opacity:.7}`;
  document.head.appendChild(css);
  boxes.forEach(b => { b.className = 'jwt';
    b.innerHTML = `<picture><source srcset="/assets/launch/jelly-wobble-leopard-480.webp" type="image/webp"><img src="/assets/launch/jelly-wobble-leopard-480.jpg" alt="The Jelly Wobble plugin window: a leopard-spotted jelly under a pink wobble you draw" width="480" height="336" loading="lazy"></picture>
<div><span class="k">Coming 15 Dec · plugin #17</span><b>Jelly Wobble</b><p>Draw a wobble and it pumps your track in time, like sidechain ducking you can shape.</p>
<small>Free for every Full Fridge bought by 1 December, and for Lifetime Pass holders.</small></div>`; });
})();
