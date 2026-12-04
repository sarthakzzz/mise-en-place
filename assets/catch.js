/* Catch the fruit: the first time a visitor scrolls down (then at most once a week), one fruit rolls across
   the page now and then. It dodges the cursor (or hops away from near-miss taps) but tires, so it can be caught.
   Catching it asks our Apps Script for one single-use Moonbase code with a random reward; the basket applies it.
   Settings: CONFIG.catchFruit. Preview: ?catch=test (always shows, gives a fake code, never calls the server). */
(() => {
  const C = (window.CONFIG || {}).catchFruit || {}, qs = new URLSearchParams(location.search), test = qs.get('catch') === 'test';
  if (!C.on && !test) return;
  const KEY = 'pfb-fruit', DAY = 864e5, get = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } },
    put = o => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(get(), o))); } catch (e) {} };
  const REWARDS = C.rewards || {
    plugin50: {line: '50% off any one plugin', fits: id => !/^(fridge|club)$/.test(id)},
    fridge50: {line: '50% off the Full Fridge Bundle', fits: id => id === 'fridge'},
    club30: {line: '30% off the Breakfast Club', fits: id => id === 'club'},
    month50: {line: '50% off your first month of the Breakfast Club', fits: id => id === 'club'}
  };
  for (const k in REWARDS) if (C.rewards && typeof REWARDS[k].fits === 'string') { const ids = REWARDS[k].fits.split(','); REWARDS[k].fits = id => ids.includes(id); }

  /* ---- the basket side: works on every visit while a caught code is saved ---- */
  const held = () => { const s = get(); return s.code && REWARDS[s.reward] && !s.used ? s : null; };
  window.pfbCatch = {
    held,
    // index of the basket item that takes the caught code, or -1
    pick(cart){ const h = held(); return h ? cart.findIndex(REWARDS[h.reward].fits) : -1; },
    get code(){ const h = held(); return h ? h.code : ''; },
    used(){ put({used: Date.now()}); },
    note(cart){ const h = held(); if (!h) return ''; const r = REWARDS[h.reward], on = cart.findIndex(r.fits) >= 0;
      return `<div class="catch-note">🍊 Your caught code <b>${h.code}</b>: ${r.line}. ${on ? 'Use <b>Moonbase checkout</b> and it is applied for you.' : 'Add it to your basket and use Moonbase checkout.'}</div>`; }
  };
  if (!test && held() && Date.now() - (get().caught || 0) < (C.everyDays || 7) * DAY) return;   // already caught this week

  /* ---- when to show the fruit ---- */
  const s0 = get(), first = !s0.seen, due = test || first || Date.now() - s0.seen >= (C.everyDays || 7) * DAY;
  if (!due) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let armed = false;
  // appears straight away (Sarthak 10 Nov): about a second after the page opens
  const arm = () => { if (armed) return; armed = true; put({seen: Date.now()}); setTimeout(pass, 900); };
  // phones (Autopilot 4 Dec): wait until the visitor has scrolled past the first screen, so it never covers the buy button
  if (innerWidth < 760 && !test) { const f = () => { if (scrollY > innerHeight * 1.1) { removeEventListener('scroll', f); arm(); } }; addEventListener('scroll', f, {passive: true}); }
  else { if (document.readyState === 'complete') arm(); else addEventListener('load', arm, {once: true});
    setTimeout(arm, 2500); }   // slow connections: don't wait for every picture

  /* ---- styles (only injected when the fruit is due) ---- */
  const css = document.createElement('style');
  css.textContent = `.cf{position:fixed;left:0;top:0;z-index:44;width:84px;height:84px;margin:-42px 0 0 -42px;touch-action:none;cursor:pointer;will-change:transform;-webkit-tap-highlight-color:transparent}
.cf .cf-ball{position:absolute;inset:10px;filter:drop-shadow(0 8px 6px rgba(70,20,0,.35))}.cf .cf-ball svg{width:100%;height:100%}
.cf-tag{position:fixed;left:0;top:0;z-index:44;transform:translate(-50%,-100%);pointer-events:auto;white-space:nowrap;font:800 13px/1 Manrope,system-ui,sans-serif;background:#2b1d16;color:#ffe08a;padding:8px 10px 8px 12px;border-radius:999px;box-shadow:0 6px 16px -6px rgba(0,0,0,.45);display:flex;gap:8px;align-items:center;will-change:transform}
.cf-tag:after{content:"";position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-bottom:0;border-top-color:#2b1d16}
.cf-tag button{all:unset;cursor:pointer;color:#f6ead4;opacity:.7;font-size:15px;line-height:1;padding:0 2px}.cf-tag button:focus-visible{outline:2px solid #ffe08a}
.cf-win{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);z-index:72;transform:translateX(-50%);width:min(380px,calc(100% - 32px));background:#f6ead4;color:#2b1d16;border-radius:22px;padding:20px 20px 18px;box-shadow:0 24px 60px -20px rgba(0,0,0,.6);text-align:center;font:500 15px/1.45 Manrope,system-ui,sans-serif;animation:cfup .5s cubic-bezier(.3,1.4,.5,1)}
.cf-win h3{font:800 24px/1.1 Fraunces,Georgia,serif;margin:0 0 6px}.cf-win p{margin:0 0 12px}.cf-code{display:inline-block;font:800 20px/1 ui-monospace,Menlo,monospace;letter-spacing:.06em;background:#fff;border:2px dashed #c4532f;border-radius:12px;padding:10px 14px;margin:0 0 12px;user-select:all}
.cf-win .cf-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.cf-win button{font:800 14px/1 Manrope,system-ui,sans-serif;border:0;border-radius:999px;padding:11px 16px;cursor:pointer;background:#2b1d16;color:#ffe08a}.cf-win button.cf-ghost{background:transparent;color:#2b1d16;box-shadow:inset 0 0 0 2px #2b1d16}
.cf-win .cf-mail{display:grid;gap:10px;text-align:left}.cf-win .cf-mail input[type=email]{font:inherit;font-size:16px;padding:12px 14px;border-radius:12px;border:2px solid #e3d2b4;background:#fff;color:#2b1d16}.cf-win .cf-ok{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.4;opacity:.9}.cf-win .cf-ok input{margin-top:2px;accent-color:#c4532f}.cf-win .cf-mail button{justify-self:center}
.cf-win .cf-x{position:absolute;right:10px;top:8px;background:none;color:#2b1d16;padding:6px;font-size:20px;opacity:.6}
.catch-note{margin:10px 0 0;padding:10px 12px;border-radius:14px;background:#fff6dc;font-size:14px;line-height:1.4}
@keyframes cfup{from{transform:translate(-50%,40px);opacity:0}}`;

  const KINDS = ['orange', 'strawberry', 'cherry', 'tomato'];
  let passes = 0, el, tag, raf = 0, done = false;
  const G = n => (window.PFB || {})[n] || null;

  function pass(){
    if (done || passes >= (C.passes || 3) || document.hidden) return;
    passes++; if (!css.isConnected) document.head.appendChild(css);
    const kind = KINDS[Math.floor(Math.random() * KINDS.length)], food = G('FOOD');
    el = document.createElement('div'); el.className = 'cf'; el.setAttribute('role', 'button'); el.tabIndex = 0;
    el.setAttribute('aria-label', 'A rolling fruit. Catch it for 50% off');
    el.innerHTML = `<div class="cf-ball">${food && food[kind] ? food[kind]() : ''}</div>`;
    tag = document.createElement('div'); tag.className = 'cf-tag'; tag.innerHTML = `<span>${C.label || 'Catch me for 50% off!'}</span><button type="button" aria-label="Not now">×</button>`;
    document.body.append(el, tag);

    const W = () => innerWidth, H = () => innerHeight, mob = !fine; let dir = Math.random() < .5 ? 1 : -1;
    const base = (reduce ? 70 : mob ? 150 : 220) * (0.9 + Math.random() * .3);
    const f = {x: dir > 0 ? -50 : W() + 50, y: H() * (.45 + Math.random() * .3), vx: base * dir, vy: 0, a: 0, home: 0, stam: 1, hops: 0, jukes: 6, lastJuke: 0, t0: performance.now()};
    f.home = f.y;
    let px = -1e4, py = -1e4, last = performance.now(), chased = false;
    const move = e => { px = e.clientX; py = e.clientY; };
    const tap = e => { // touch: a near miss makes it hop away (twice at most), a direct hit catches it
      if (e.target.closest('.cf,.cf-tag,.cf-win')) return; const d = Math.hypot(e.clientX - f.x, e.clientY - f.y);
      if (d < 140 && f.hops < 3 && !reduce) hop(e.clientX, e.clientY); };
    const hop = (x, y) => { f.hops++; f.scared = performance.now(); const ang = Math.atan2(f.y - y, f.x - x); f.vx += Math.cos(ang) * 700; f.vy += Math.sin(ang) * 700 - 330; const sx = G('sfx'); if (sx) sx.pop(900, .06, .06); };
    if (fine) addEventListener('pointermove', move, {passive: true}); else addEventListener('pointerdown', tap, {passive: true});

    function step(now){
      const dt = Math.min(.033, (now - last) / 1000); last = now; const w = W(), h = H();
      // roll: drift back to cruising speed and height, with a little bounce
      const want = base * dir;
      f.vx += (want - f.vx) * Math.min(1, dt * (chased ? .6 : 1.4));
      f.vy += ((f.home + Math.sin(now / 260) * 6) - f.y) * dt * 6 - f.vy * dt * 3;
      if (fine && !reduce) { // dodge the cursor, but tire while chased
        const dx = f.x - px, dy = f.y - py, d = Math.hypot(dx, dy), R = 185;
        chased = d < R;
        // close call: a quick side-step (it has a few, and earns one back every few seconds)
        if (d < 95 && f.jukes >= 1 && now - f.lastJuke > 200) { f.jukes--; f.lastJuke = now; const ang = Math.atan2(dy, dx) + (Math.random() < .5 ? 1 : -1) * (.9 + Math.random() * .6);
          f.vx = Math.cos(ang) * 1100; f.vy = Math.sin(ang) * 1100; const sx = G('sfx'); if (sx) sx.pop(1000, .05, .05); }
        f.jukes = Math.min(6, f.jukes + dt * .55);
        if (chased) { const push = (1 - d / R) * 2300 * f.stam * dt / Math.max(.3, d / R); f.vx += dx / (d || 1) * push; f.vy += dy / (d || 1) * push;
          f.stam = Math.max(.38, f.stam - dt * .18); }
        else f.stam = Math.min(1, f.stam + dt * .08);
        const sp = Math.hypot(f.vx, f.vy), max = (now - f.lastJuke < 220 ? 1100 : 340 + 560 * f.stam); if (sp > max) { f.vx *= max / sp; f.vy *= max / sp; }
      }
      f.x += f.vx * dt; f.y += f.vy * dt;
      const m = 46, top = 90, bot = h - m;
      if (f.y < top) { f.y = top; f.vy = Math.abs(f.vy) * .5; } if (f.y > bot) { f.y = bot; f.vy = -Math.abs(f.vy) * .5; }
      f.home = Math.min(bot - 10, Math.max(top + 10, f.home + (f.y - f.home) * dt * .8));
      // it never leaves (Sarthak 10 Nov): once on screen it bounces off both sides and turns round until caught
      if (f.x > m && f.x < w - m) f.in = true;
      if (f.in && f.x < m) { f.x = m; f.vx = Math.abs(f.vx) * .8; dir = 1; }
      if (f.in && f.x > w - m) { f.x = w - m; f.vx = -Math.abs(f.vx) * .8; dir = -1; }
      f.a += f.vx * dt / 32 * 57.3;
      el.style.transform = `translate(${f.x}px,${f.y}px) rotate(${f.a}deg)`;
      tag.style.transform = `translate(calc(${f.x}px - 50%),calc(${f.y - 44}px - 100%))`;
      raf = requestAnimationFrame(step);
    }
    function end(caught){
      cancelAnimationFrame(raf); removeEventListener('pointermove', move); removeEventListener('pointerdown', tap);
      el.remove(); tag.remove();
      if (!caught && !done) setTimeout(pass, (C.gapSeconds || 30) * 1000 * (0.8 + Math.random() * .6));
    }
    const grab = e => { e.preventDefault(); e.stopPropagation(); if (!fine && !reduce && f.hops < 3) { hop(e.clientX - 30 + Math.random() * 60, e.clientY + 20); return; } const r = el.getBoundingClientRect(); const bu = G('burst'), sx = G('sfx'); if (bu) bu(r.left + r.width / 2, r.top + r.height / 2, ['#f39a1e', '#d8344a', '#7fb342', '#ffe08a'], 26, 1, {speed: 520}); if (sx) sx.ding(); done = true; end(true); claim(Math.round(performance.now() - f.t0)); };
    el.addEventListener('pointerdown', grab);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') grab(e); });
    tag.querySelector('button').addEventListener('click', () => { done = true; end(true); });
    raf = requestAnimationFrame(t => { last = t; step(t); });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && armed && !done && !document.querySelector('.cf')) setTimeout(pass, 4000); });

  /* ---- after the catch: ask for a code ---- */
  function card(html){ const old = document.querySelector('.cf-win'); if (old) old.remove(); const w = document.createElement('div'); w.className = 'cf-win'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-live', 'polite');
    w.innerHTML = `<button class="cf-x" type="button" aria-label="Close">×</button>${html}`; document.body.appendChild(w); w.querySelector('.cf-x').onclick = () => w.remove(); return w; }
  function vid(){ let v = get().vid; if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); put({vid: v}); } return v; }
  // The prize goes to an email (the Apps Script 'catch' action emails the code when given one). Joining our list is a
  // separate, unticked opt-in box (autopilot list push, 12 Nov). The code is still shown here and saved for the basket.
  function claim(ms){
    const w = card(`<h3>You caught it!</h3><p>Nice reflexes, chef. Where shall we send your treat?</p>
      <form class="cf-mail" novalidate><input type="email" name="email" placeholder="you@studio.com" autocomplete="email" required aria-label="Your email">
      <label class="cf-ok"><input type="checkbox" name="list"> Also send me the morning menu: new plugins and treats, now and then. Unsubscribe any time.</label>
      <button type="submit">Send my treat</button></form>`);
    const f = w.querySelector('form'), inp = f.querySelector('input[type=email]');
    setTimeout(() => { try { inp.focus({preventScroll: true}); } catch (e) {} }, 300);
    f.addEventListener('submit', e => { e.preventDefault(); const email = inp.value.trim().replace(/^mailto:/i, '');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { inp.style.borderColor = '#c4532f'; inp.focus(); return; }
      const list = f.list.checked;
      if (list && CONFIG.signupEndpoint && !test) fetch(CONFIG.signupEndpoint, {method: 'POST', keepalive: true, headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({email, name: '', source: 'catch-the-fruit', consent: true, website: '', t: Date.now()})}).catch(() => {});
      reveal(ms, email, list); });
  }
  async function reveal(ms, email, list){
    const w = card(`<h3>You caught it!</h3><p>Picking your treat...</p>`);
    let res;
    try {
      if (test) { const ks = Object.keys(REWARDS).filter(k => !(C.off || ['month50']).includes(k)); res = {ok: true, code: 'TEST-' + Math.random().toString(36).slice(2, 8).toUpperCase(), reward: ks[Math.floor(Math.random() * ks.length)]}; await new Promise(r => setTimeout(r, 600)); }
      else { const r = await fetch(C.endpoint || CONFIG.signupEndpoint, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({action: 'catch', vid: vid(), ms, email, list, website: ''})}); res = await r.json(); }
    } catch (e) { res = {ok: false}; }
    if (!res || !res.ok || !res.code || !REWARDS[res.reward]) {
      w.innerHTML = `<button class="cf-x" type="button" aria-label="Close">×</button><h3>So close!</h3><p>${(res && res.error) || 'The kitchen is busy right now. Email chef@pluginsforbreakfast.com and mention the fruit, and we will sort you out.'}</p>`;
      w.querySelector('.cf-x').onclick = () => w.remove(); return; }
    put({code: res.code, reward: res.reward, caught: Date.now(), used: 0});
    const line = REWARDS[res.reward].line;
    w.innerHTML = `<button class="cf-x" type="button" aria-label="Close">×</button><h3>You caught it!</h3><p>Your treat: <b>${line}</b>. We've sent the code to <b>${email.replace(/[<>&"]/g, '')}</b> too.</p><div class="cf-code">${res.code}</div><p style="font-size:13px;opacity:.8">One use only. We saved it in your basket, so it is applied at checkout on this browser.</p><div class="cf-row"><button type="button" data-copy>Copy code</button><button type="button" class="cf-ghost" data-menu>${res.reward === 'plugin50' ? 'Pick a plugin' : 'See the deal'}</button></div>`;
    w.querySelector('.cf-x').onclick = () => w.remove();
    w.querySelector('[data-copy]').onclick = e => { (navigator.clipboard ? navigator.clipboard.writeText(res.code) : Promise.reject()).then(() => e.target.textContent = 'Copied', () => e.target.textContent = res.code); };
    w.querySelector('[data-menu]').onclick = () => { w.remove(); const t = document.querySelector(res.reward === 'plugin50' ? '#oc' : '.tiers'); if (t) t.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}); };
    const rf = G('refresh'); if (rf) try { rf(); } catch (e) {}
  }
})();
