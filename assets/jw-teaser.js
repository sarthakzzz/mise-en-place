/* "Coming 15 Dec: Jelly Wobble, plugin #17" teaser card (Autopilot, 30 Nov). Shows only from 2 Dec 00:00Z (after the $29 deal)
   until 15 Dec 00:00Z (launch day, when the plugin page takes over). Put <div data-jwteaser></div> where it should go.
   Preview any time with ?jw=preview. Promise kept: every Full Fridge bought by 1 Dec 23:59 UK gets it free. */
(() => {
  const boxes = document.querySelectorAll('[data-jwteaser]'); if (!boxes.length) return;
  const t = Date.now(), pv = /[?&]jw=preview/.test(location.search);
  if (!pv && (t < Date.parse('2026-12-02T00:00:00Z') || t >= Date.parse('2026-12-15T00:00:00Z'))) return;
  const css = document.createElement('style');
  css.textContent = `.jwt{display:flex;gap:14px;align-items:center;margin:16px auto;max-width:620px;padding:12px;border-radius:20px;background:#2b1d16;color:#f6ead4;text-align:left;font-family:Manrope,system-ui,sans-serif}
.jwt picture{flex:none}.jwt img{display:block;width:150px;height:105px;object-fit:cover;border-radius:14px}
@media (max-width:420px){.jwt{flex-direction:column;align-items:stretch}.jwt img{width:100%;height:auto}}
.jwt .k{display:block;font:800 12px Manrope,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f7c96b}
.jwt b{display:block;font:800 22px/1.15 Fraunces,Georgia,serif;margin:3px 0 4px}
.jwt p{margin:0;font-size:14px;line-height:1.4;opacity:.9}.jwt small{display:block;margin-top:6px;font-size:12px;opacity:.75}`;
  document.head.appendChild(css);
  boxes.forEach(b => { b.className = 'jwt';
    b.innerHTML = `<picture><source srcset="/assets/launch/jelly-wobble-480.webp" type="image/webp"><img src="/assets/launch/jelly-wobble-480.jpg" alt="The Jelly Wobble plugin window: a needle-felt jelly on a dessert board" width="480" height="336" loading="lazy"></picture>
<div><span class="k">Coming 15 Dec · plugin #17</span><b>Jelly Wobble</b><p>Draw a wobble and it pumps your track in time, like sidechain ducking you can shape.</p>
<small>Free for every Full Fridge bought by 1 December. Breakfast Club and Lifetime members get it too.</small></div>`; });
})();
