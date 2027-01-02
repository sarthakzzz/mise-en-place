// Everything the site needs to know about the store and the launch. Change values here, not in index.html.
window.CONFIG = {
  store: 'https://escae-studios.moonbase.sh',
  // How the store panels look and behave on our pages (no store branding). Checkout: overlay on desktop and tablet, full-page secure checkout on phones
  // ('auto', the store's own default since 24 Nov: the overlay can't show Apple Pay / Google Pay and is cramped inside in-app browsers like Facebook's).
  storeOptions: {
    toolbar: { enabled: false, show: { cart: false, account: false, moonbase: false } },
    checkout: { redirect: 'auto' },
    activation: { websiteLink: { enabled: false } },
    theme: {
      dark: false,
      colors: { primary: '#c4532f', background: '#f6ead4' },
      fonts: { heading: { family: 'Fraunces', stylesheet: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600..800&family=Manrope:wght@400;600;800&display=swap' }, body: { family: 'Manrope', stylesheet: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600..800&family=Manrope:wght@400;600;800&display=swap' } },
      corners: 'round', buttons: 'light', cards: 'shadow'
    }
  },
  supportEmail: 'chef@pluginsforbreakfast.com',

  // Waitlist mode (countdown, sign-ups, no selling) until launch. Times are India time (+05:30).
  launch: '2026-11-15T00:00:00+05:30',
  salesOpen: true,  // true opens the store on the site straight away (ignores the dates)
  earlyAccess: '2026-11-12T00:00:00+05:30',
  // Waitlist members get https://<site>/?menu=<earlyKey> on 12 November; it unlocks the basket on their browser.
  // Moonbase decides what can really be bought, so this only changes what the page shows.
  earlyKey: 'first-bite',
  earlyCode: '',                   // no separate early-access code: early buyers get the step price automatically

  // Moonbase product IDs (from the Moonbase dashboard).
  products: {
    oc: 'orange-crusher', pc: 'popping-candy', bs: 'butter-spread', ss: 'spice-shelf', ps: 'popcorn-sandwich',
    sd: 'spaghetti-delay', ff: 'food-fight', bo: 'bread-oven', ct: 'cherry-on-the-top', gp: 'ghost-pepper',
    hp: 'hot-o-pan', gg: 'gummy-gate', mc: 'milkshake-chorus', bt: 'burnt-toast', nf: 'noodle-filter',
    mg: 'muesli-granular'
  },
  // Optional Moonbase variation id per item (e.g. oc: 'regular'); sent with each checkout item when set
  variations: { oc: 'regularregular', pc: 'regular', ss: 'regular', ps: 'regular', sd: 'regular', ff: 'regular', bo: 'regular', ct: 'regular', gp: 'regular', hp: 'regular', gg: 'regular', mc: 'regular', bt: 'regular', nf: 'regular', mg: 'regular', bs: 'free', fridge: 'full-fridge' },
  bundle: 'full-fridge',          // Full Fridge Bundle, $90 one time
  // Price steps (US$): prices rise after every 100 licences sold, until they reach the full $29 / $90.
  // The checkout applies the Moonbase coupon for the current step (STEP19..STEP27, FRIDGE49..FRIDGE85).
  // Sold counts live in sold.js; update it as licences sell.
  priceSteps: {
    plugin: { start: 19, step: 2, every: 100, max: 29, coupon: 'STEP' },
    bundle: { start: 49, step: 6, every: 100, max: 90, coupon: 'FRIDGE' }
  },
  stepsFrom: '2026-11-12T00:00:00+05:30',     // STEP/FRIDGE coupons are live in the store from this moment
  // Simple dynamic prices (Sarthak 10 Nov): each item steps up after every 100 of THAT item sold (counts: SOLD.items in sold.js).
  // The store charges the current step as its list price (no coupons); the site shows the final price struck through and 'X left at this price'.
  // simplePricing: true switches the site over (no STEP/FRIDGE coupons, Lifetime Pass on, Yearly Pass off). Flip together with the store.
  simplePricing: true,
  // Full Fridge bonus line (black-friday page, home Full Fridge card, basket): false hides it
  bfBonus: '',  // Sarthak said yes 14 Nov
  bfBonusUntil: '2026-12-01T23:59:00Z',  // hidden everywhere from this moment
  ladders: { every: 100, plugin: [19, 21, 23, 25, 27, 29], monthly: [7, 7.5, 8, 8.5, 9, 10], fridge: [50, 60, 70, 80, 90, 100], club: [75, 90, 105, 120, 135, 150], lifetime: [150, 170, 190, 210, 230, 250] },
  // THREE PLANS (Sarthak 2 Dec): only singles $9, Full Fridge $29 and Lifetime $49 on the site, one fixed price each, nothing crossed out.
  // The rest is hidden, not deleted: set club / monthly to true to bring them back; drop flatPrices to restore the "rising as we sell" ladder.
  plans: { club: false, monthly: false },   // lifetimeBuy: false shows 'Opening soon' on the Lifetime button instead of selling it
  // GUMROAD (2 Dec, Autopilot): main checkout, overlay on our page, card / Apple Pay / Google Pay, no address. Moonbase stays as the second option and for trials.
  // Lifetime ($49) sells only on Gumroad: Moonbase still has the old lifetime price, so the Moonbase button hides when Lifetime is in the basket.
  gumroad: { base: 'https://breakfastplugins.gumroad.com/l/', query: '?wanted=true&src=site', products: { fridge: 'full-fridge', lifetime: 'lifetime',
    oc: 'orange-crusher', pc: 'popping-candy', ss: 'spice-shelf-eq', ps: 'popcorn-sandwich-compressor', sd: 'spaghetti-delay', ff: 'food-fight', bo: 'bread-oven-reverb',
    ct: 'cherry-on-the-top-mastering', gp: 'ghost-pepper-clipper', hp: 'hot-o-pan', gg: 'gummy-gate', mc: 'milkshake-chorus', bt: 'burnt-toast-tape-machine', nf: 'noodle-filter', mg: 'muesli-granular' } },
  flatPrices: { plugin: 3, fridge: 29, lifetime: 49 },  pwyw: true,   // PWYW singles from $3 (suggested $9), 1 Jan 2027
    // PRICE RESET (Sarthak 8 Dec + 16 Dec "Fix that please"): was 19 / 50 / 99, matches Gumroad
  moonbaseCheckout: false,                     // Moonbase still has the old prices: paid baskets check out on Gumroad only. Free Butter Spread still uses Moonbase.
  basketDeal: false,                          // hides the 2/3/4+ plugins 10/15/20% basket discount line; true shows it again
  clubPrice: 90,                              // Breakfast Club price (a promotion, renewals also $90; shown as $150 struck through)
  clubVariation: 'breakfast-club',            // Breakfast Club: the yearly ($150) price's variation ID on the full-fridge bundle

  // Newsletter: our own list. Sign-ups POST to this Google Apps Script web app (owned by pluginsforbreakfast@gmail.com),
  // which saves them to our Google Sheet and emails a confirmation from The Chef. Also used by /confirm/ and /unsubscribe/.
  signupEndpoint: 'https://script.google.com/macros/s/AKfycbxJIiLH-Q_huphSw9bz8F8nHEBEanzNBISOMjuulfHxjAPZQxhx2o7eBMLAXgE-J3GGCQ/exec',

  // If Moonbase can't load, the Butter Spread button falls back to the open-source release page
  butterSpreadFallback: 'https://github.com/sarthakzzz/butter-spread/releases/latest',
  // The Butter Spread page (/butter-spread/) downloads this file directly when the store can't load
  butterSpreadInstaller: 'https://github.com/sarthakzzz/butter-spread/releases/download/v1.0.0/Butter-Spread-1.0.0-mac.zip',
  // Visitor counter: GoatCounter (free, no cookies). Put the site code here once the account exists, e.g. 'pluginsforbreakfast'.
  goatcounter: '',
  // Tag the Chef: post a video with any plugin, tag us, pick one plugin free (India time). Shown on the pricing scene in this window.
  tagTheChef: { from: '2026-11-15T00:00:00+05:30', until: '2027-02-01T00:00:00+05:30' },
  // Catch the fruit (assets/catch.js): a fruit rolls across the page on a visitor's first scroll, then at most once a week.
  // Catching it gets one single-use Moonbase code with a random reward, handed out by our Apps Script ("Catch codes" tab).
  // on: false keeps it hidden (preview any time with ?catch=test). Rewards: plugin50, fridge50, month50 (first month of the Club, once that exists).
  retention: { on: true, variation: 'monthly-pass', price: 5 },   // $5 stay offer on cancel: STAY codes from the Apps Script 'stay' action (live 10 Nov); off = email The Chef
  partingGift: { on: true },   // 6-month plugin gift when someone cancels anyway: GIFT codes via the Apps Script 'parting' action, always a one-plugin checkout (live 10 Nov)
  maitredDiscount: { on: true, code: 'CHEF-MAITRED' },   // 2 Jan 2027: one shared Gumroad offer code (10% off everything). The old single-use Moonbase codes are ignored.
     // Maître D' 10% code from the Apps Script 'maitred' action (live 10 Nov)
  // Follow us, get 10% off (home page, above the footer). Honour system; hands out the visitor's one Maître D' code.
  followOffer: { on: true, profiles: [['Instagram', 'https://www.instagram.com/pluginsforbreakfast'], ['TikTok', 'https://www.tiktok.com/@pluginsforbreakfast'], ['YouTube', 'https://www.youtube.com/@pluginsforbreakfast'], ['X', 'https://x.com/PFBAudio'], ['Threads', 'https://www.threads.com/@pluginsforbreakfast'], ['Pinterest', 'https://www.pinterest.com/pluginsforbreakfast']] },
  catchFruit: { on: false,   // OFF 1 Jan 2027: its codes only work on Moonbase, and checkout is Gumroad only
  everyDays: 7, passes: 3, gapSeconds: 30, label: 'Catch me for a treat!' },   // 4 Dec: no fixed % in the label (the reward is random, and codes work on Moonbase checkout only)
  // Free Butter Spread downloads: each zip holds the installer plus a READ ME FIRST for the security warning
  butterSpread: {
    mac: 'https://github.com/sarthakzzz/butter-spread/releases/download/v1.0.0/Butter-Spread-1.0.0-mac.zip',
    win: 'https://github.com/sarthakzzz/butter-spread/releases/download/v1.0.0/Butter-Spread-1.0.0-windows.zip',
    readme: '/butter-spread/read-me-first/'
  }
};
// flatPrices: every ladder becomes one fixed step, so no page shows 'Rising to' or a later price
(() => { const C = window.CONFIG, F = C.flatPrices; if (F && C.ladders) for (const k in F) C.ladders[k] = [F[k]]; })();

// Visitor counter (no cookies): loads only when CONFIG.goatcounter is set, and never on local test pages.
(() => { const c = window.CONFIG.goatcounter; if (!c || !/pluginsforbreakfast\.com$/.test(location.hostname)) return;
  const s = document.createElement('script'); s.async = true; s.src = 'https://gc.zgo.at/count.js'; s.dataset.goatcounter = `https://${c}.goatcounter.com/count`;
  (document.head || document.documentElement).appendChild(s); })();
// Our own page-view counter (no cookies, no personal data): one tiny beacon per page view to our Apps Script ('visit' action),
// counted per day in the Sheet's Visits tab; daily totals at <signupEndpoint>?a=visits. Sends: path, referrer domain, time zone
// (a rough country), language, and whether this browser has visited before. Skips bots, local tests and our own ?notrack browsers.
// Bot / team filter (1 Jan 2027): no logging for automated browsers, crawlers that run JS, or our own browsers.
// Mark a team browser once by opening any page with ?team=1 (sets localStorage pfb_team=1); ?team=0 clears it.
window.pfbSkip = () => { try { const q = new URLSearchParams(location.search);
  if (q.get('team') === '1') localStorage.setItem('pfb_team', '1'); else if (q.get('team') === '0') localStorage.removeItem('pfb_team');
  if (q.has('notrack')) localStorage.setItem('pfb-notrack', '1');
  return !!navigator.webdriver || /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|render/i.test(navigator.userAgent || '')
    || localStorage.getItem('pfb_team') === '1' || localStorage.getItem('pfb-notrack') === '1' || q.has('notrack'); } catch (e) { return true; } };
(() => { try {
  if (window.__pfbVisit || !/pluginsforbreakfast\.com$/.test(location.hostname) || pfbSkip()) return; window.__pfbVisit = 1;
  const q = new URLSearchParams(location.search); if (q.has('notrack')) localStorage.setItem('pfb-notrack', '1');
  if (localStorage.getItem('pfb-notrack') === '1') return;
  let ref = ''; try { const r = new URL(document.referrer); ref = r.hostname === location.hostname ? '' : r.hostname.replace(/^www\./, ''); } catch (e) {}
  try { const src = (q.get('utm_source') || q.get('src') || '').slice(0, 40); if (src) sessionStorage.setItem('pfb-src', src); else if (ref && !sessionStorage.getItem('pfb-src')) sessionStorage.setItem('pfb-src', 'ref:' + ref.slice(0, 34)); } catch (e) {}
  const seen = localStorage.getItem('pfb-seen'); if (!seen) localStorage.setItem('pfb-seen', '1');
  const body = JSON.stringify({action: 'visit', path: location.pathname.slice(0, 120), ref: ref.slice(0, 80), utm: (q.get('utm_source') || q.get('src') || '').slice(0, 40),
    tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || '').slice(0, 40), lang: (navigator.language || '').slice(0, 12), new: !seen, mobile: matchMedia('(max-width: 820px)').matches});
  const ep = window.CONFIG.signupEndpoint; if (!ep) return;
  const blob = new Blob([body], {type: 'text/plain;charset=utf-8'});
  if (!(navigator.sendBeacon && navigator.sendBeacon(ep, blob))) fetch(ep, {method: 'POST', mode: 'no-cors', keepalive: true, headers: {'Content-Type': 'text/plain;charset=utf-8'}, body});
} catch (e) {} })();

// Click events for A/B checks: logged as Visit rows with path /event/<name> (same Apps Script 'visit' action, live site only, respects ?notrack)
window.pfbEvent = name => { try { if (!/pluginsforbreakfast\.com$/.test(location.hostname) || (window.pfbSkip && pfbSkip())) return;
  const ep = window.CONFIG.signupEndpoint, body = JSON.stringify({action: 'visit', path: '/event/' + String(name).slice(0, 40), ref: location.pathname.slice(0, 80), utm: (() => { try { return sessionStorage.getItem('pfb-src') || ''; } catch (e) { return ''; } })(), tz: '', lang: '', new: false, mobile: matchMedia('(max-width: 820px)').matches});
  if (ep && !(navigator.sendBeacon && navigator.sendBeacon(ep, new Blob([body], {type: 'text/plain;charset=utf-8'})))) fetch(ep, {method: 'POST', mode: 'no-cors', keepalive: true, headers: {'Content-Type': 'text/plain;charset=utf-8'}, body}); } catch (e) {} };
// Next-plugin credits (autopilot tactic 12, 23 Nov): the first 25 Full Fridge buyers get their name in the next plugin's credits. Spots left = 25 - Full Fridge sold (sold.js).
// Hidden once 25 have sold, once the deal ends, or from 15 Dec . Elements with data-credits get the line.
window.pfbCredits = () => { try { if (!window.SOLD) return null; const S = window.SOLD, n = +((S.items || {}).fridge || 0) + (+((S.steps || {}).fridge || 0)) * 100, left = 25 - n;
  return left > 0 && Date.now() < Date.parse('2026-12-15T00:00:00Z') && window.pfbFlash && pfbFlash() ? left : null; } catch (e) { return null; } };
window.pfbCreditsFill = () => { const l = window.pfbCredits(); document.querySelectorAll('[data-credits]').forEach(e => { if (l) { e.textContent = "First 25 buyers get their name in our next plugin's credits · " + l + (l === 1 ? ' spot' : ' spots') + ' left'; e.hidden = false; } else e.hidden = true; }); };
// Every link that adds something (/?add=...) logs /event/cta-<where>-<id> with the visit's source (data-ev names the spot, else the page)
document.addEventListener('click', e => { try { const l = e.target.closest && e.target.closest('a[href*="?add="]'); if (!l || !window.pfbEvent) return; const id = (l.getAttribute('href').match(/add=([a-z]+)/) || [])[1] || '';
  pfbEvent('cta-' + (l.dataset.ev || (location.pathname.split('/').filter(Boolean)[0] || 'home')) + '-' + id); } catch (x) {} }, true);
// Full Fridge launch deal, $29 (Sarthak OK 14 Nov, extended to 1 Dec on 16 Nov): set until to the exact UTC end time the store uses; '' keeps it off.
// While on: Full Fridge shows $price (was $29, the real one-off store price) on home, basket and /black-friday/, and the strip becomes a countdown to /?add=fridge#order.
// Preview any time with ?flash=preview (shows a pretend 72h countdown).
// One-time BF reminder box (assets/remind.js, tactic 16): true once Newsletter's Remind.gs is deployed (action 'remind').
window.CONFIG.bfRemind = false;
window.CONFIG.fridgeFlash = { off: true, price: 29, until: '2026-12-01T23:59:00Z' };   // ENDED 1 Dec 23:59Z, switched off 2 Dec (Autopilot). Kept for history.   // Moonbase promo started 2026-11-14T12:52Z; extended to 1 Dec 23:59 UTC (Sarthak 16 Nov, store confirmed)
window.pfbFlash = () => { try { const f = window.CONFIG.fridgeFlash || {}, pv = new URLSearchParams(location.search).get('flash') === 'preview';
  const end = pv ? (window.__pfbFlashPv = window.__pfbFlashPv || Date.now() + 72 * 3600e3) : Date.parse(f.until || '');
  return !f.off && end && Date.now() < end && f.price ? {price: f.price, end} : null; } catch (e) { return null; } };
// Creator codes (tactic 17, 25 Nov): ?code=NAME29 or ?src=NAME29 is kept in localStorage (14 days) and rides on the checkout as the coupon,
// so the creator gets credit without the buyer typing it. Only codes matching CREATOR_CODE pass; other src tags (fb-deal-a etc.) never do.
window.CONFIG.creatorCode = /^[A-Z][A-Z0-9]{1,19}29$/;
window.pfbCode = () => { try { const o = JSON.parse(localStorage.getItem('pfb-code') || 'null'); return o && o.c && Date.now() - o.t < 14 * 864e5 && window.CONFIG.creatorCode.test(o.c) ? o.c : ''; } catch (e) { return ''; } };
(() => { try { const q = new URLSearchParams(location.search), c = String(q.get('code') || q.get('src') || '').trim().toUpperCase();
  if (c && window.CONFIG.creatorCode.test(c)) { localStorage.setItem('pfb-code', JSON.stringify({c, t: Date.now()})); window.pfbEvent && setTimeout(() => pfbEvent('code-' + c), 1500); } } catch (e) {} })();
// Black Friday strip on every page (offer live 14 Nov to 1 Dec 23:59 UTC), linking /black-friday/. Preview any time with ?bf=preview.
(() => { try {
  const t = Date.now(), pv = new URLSearchParams(location.search).get('bf') === 'preview';
  if (!pv && !window.pfbFlash() && (t < Date.parse('2026-11-14T00:00:00Z') || t > Date.parse('2026-12-01T23:59:00Z'))) return;
  const go = () => { if (document.getElementById('bfStrip')) return; const a = document.createElement('a'); a.id = 'bfStrip'; const F = window.pfbFlash();
    a.style.cssText = 'display:block;position:relative;z-index:60;background:#2b1d16;color:#f7c96b;text-align:center;font:800 14px/1.35 Manrope,system-ui,sans-serif;padding:9px 16px;text-decoration:none';
    if (F) { a.href = '/?add=fridge&go=1#order'; a.dataset.ev = 'strip';
      const tick = () => { let s = Math.max(0, Math.floor((F.end - Date.now()) / 1000)); if (!s) { a.hidden = true; return; } const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60, day = new Date(F.end).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', timeZone: 'UTC'});
        a.innerHTML = `Launch deal: the whole fridge, all 17 plugins, <s style="opacity:.6">$29</s> $${F.price} till ${day}. <span style="font-variant-numeric:tabular-nums;opacity:.85">${d ? d + 'd ' : ''}${h}h ${String(m).padStart(2, '0')}m${d ? '' : ' ' + String(x).padStart(2, '0') + 's'} left</span> →${window.pfbCode && pfbCode() ? `<small style="display:block;font-weight:800;font-size:12px;color:#fff">Code ${pfbCode()} applied ✓</small>` : ''}${window.pfbCredits && pfbCredits() ? `<small style="display:block;font-weight:600;opacity:.8;font-size:12px">First 25 buyers get their name in our next plugin's credits · ${pfbCredits()} left</small>` : ''}`; };
      tick(); setInterval(tick, 1000);
    } else { if (location.pathname.startsWith('/black-friday')) return; a.href = '/black-friday/'; a.textContent = 'Black Friday: all 17 plugins for $29, Until 1 Dec →'; }
    const top = document.querySelector('header.top'); if (top) { a.style.position = 'relative'; a.style.zIndex = '1'; top.prepend(a); } else document.body.prepend(a); };
  document.body ? go() : addEventListener('DOMContentLoaded', go);
} catch (e) {} })();

// CONVERSION NUDGES (29 Dec, Autopilot campaign items 2-4):
// - India price line: Gumroad purchasing power parity is on, so Indian buyers pay less. Shown only when the browser's time zone is India.
// - Butter Spread upsell box on /plugins/butter-spread/ and /butter-spread/ (src=bs-upsell).
// No crossed-out prices, no countdowns.
(() => { try {
  const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || ''), india = /^Asia\/(Kolkata|Calcutta)$/.test(tz) || /[?&]inr=preview/.test(location.search);
  const INR = {fridge: 'about ₹1,282', plugin: 'from about ₹120'};
  const line = amt => Object.assign(document.createElement('small'), {className: 'pfb-inr', textContent: `In India? It's ${amt} at checkout, GST included.`});
  const go = () => {
    if (!document.getElementById('pfbNudgeCss')) { const st = document.createElement('style'); st.id = 'pfbNudgeCss';
      st.textContent = '.pfb-inr{display:block;font-size:13px;opacity:.85;margin:4px 0 8px}.pfb-bsup{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:16px 0;padding:14px 16px;border-radius:16px;background:#2b1d16;color:#f6ead4;font:600 15px/1.4 Manrope,system-ui,sans-serif}.pfb-bsup b{color:#f7c96b}.pfb-bsup a{flex:none;background:#f7c96b;color:#2b1d16;font-weight:800;text-decoration:none;border-radius:12px;padding:10px 16px}';
      document.head.appendChild(st); }
    const path = location.pathname;
    if (india) {
      const hp = document.querySelector('.hero-price'); if (hp && !hp.nextElementSibling?.classList.contains('pfb-inr')) hp.after(line(INR.fridge));
      const pp = document.querySelector('main p.price');
      if (pp && !document.querySelector('.pfb-inr')) { if (path.startsWith('/plugins/full-fridge-bundle')) pp.after(line(INR.fridge)); else if (/^\/plugins\/[a-z0-9-]+\/$/.test(path) && /\$3\b/.test(pp.textContent)) pp.after(line(INR.plugin)); }
    }
    if (/^\/(plugins\/)?butter-spread\/$/.test(path) && !document.querySelector('.pfb-bsup')) {
      const box = document.createElement('div'); box.className = 'pfb-bsup';
      box.innerHTML = '<span><b>Liked Butter Spread?</b> The other 16 are $29 together.</span><a href="/plugins/full-fridge-bundle/?src=bs-upsell">See the Full Fridge</a>';
      const at = document.querySelector('main p.price') || document.getElementById('dlLead') || document.querySelector('main h1');
      if (at) at.after(box);
    }
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go();
} catch (e) {} })();

// One-question poll (assets/poll.js): 'What stopped you today?' Answers land as /event/poll-<answer>.
(() => { try { const s = document.createElement('script'); s.src = '/assets/poll.js?v=20270101'; s.defer = true; (document.head || document.documentElement).appendChild(s); } catch (e) {} })();

// In-app browsers (Facebook, Instagram, Line...): new windows and overlays are unreliable there, so Gumroad links open in the same tab (2 Jan 2027).
window.pfbWebview = /FBAN|FBAV|FB_IAB|FBIOS|Instagram|Line\/|; wv\)/i.test(navigator.userAgent || '');
document.addEventListener('click', e => { try { if (!window.pfbWebview) return; const a = e.target.closest && e.target.closest('a[href*="gumroad.com/l/"]'); if (!a) return;
  e.preventDefault(); const u = a.href; try { window.pfbEvent && pfbEvent('webview-gumroad'); } catch (x) {} setTimeout(() => { location.href = u; }, 150); } catch (x) {} }, true);
// Plugin pages: price + Buy now + phone trial handling (assets/buybox.js)
if (/^\/plugins\/(?!for\/)[a-z0-9-]+\/$/.test(location.pathname)) (() => { const s = document.createElement('script'); s.src = '/assets/buybox.js?v=20270102'; s.defer = true; (document.head || document.documentElement).appendChild(s); })();
