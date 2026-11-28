/* ==========================================================================
   The Secrets Engine
   Every secret on the site is registered here so the counter knows the total.
   Pages call Secrets.find('id') when someone discovers one.
   ========================================================================== */
(function () {
  'use strict';

  var REGISTRY = {
    // Sitewide
    lights:  { name: 'Lights!',            hint: 'Something hangs from the ceiling.' },
    bulb:    { name: 'Burnt Out',          hint: 'Pull it like you mean it.' },
    konami:  { name: 'It’s 1998',     hint: '↑ ↑ ↓ ↓ ← → ← → B A' },
    away:    { name: 'You Came Back',      hint: 'Leave. Then come back.' },
    console: { name: 'Whisperer',          hint: 'For people who open the developer tools.' },
    logo:    { name: 'Not Load-Bearing',   hint: 'The logo on the home page is held on with tape.' },
    // Home
    name:    { name: 'Identity Crisis',    hint: 'Who is Ben, really?' },
    welcome: { name: 'The Welcome Mat',    hint: 'Make yourself at home. Then keep doing that.' },
    dot:     { name: 'Loose Punctuation',  hint: 'Full stop.' },
    idle:    { name: 'Patience',           hint: 'Do absolutely nothing on the home page.' },
    peeker:  { name: 'Something Small',    hint: 'Look down.' }
  };

  var KEY = 'bg-secrets';
  var found = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(found)); } catch (e) {}
  }
  function total() { return Object.keys(REGISTRY).length; }
  function count() { return found.filter(function (id) { return REGISTRY[id]; }).length; }
  function has(id) { return found.indexOf(id) !== -1; }

  function toast(html) {
    var shelf = document.querySelector('.toast-shelf');
    if (!shelf) return;
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = html;
    shelf.appendChild(t);
    setTimeout(function () { t.remove(); }, 4200);
  }

  function renderCount(bump) {
    var el = document.querySelector('.secret-count');
    if (!el) return;
    var n = count();
    if (!n) { el.hidden = true; return; }
    el.hidden = false;
    el.textContent = '🔍 ' + n + ' / ' + total() + ' secrets';
    el.title = n === total() ? 'You found everything. Go outside.' : 'Keep clicking things.';
    if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }

  function find(id) {
    if (!REGISTRY[id]) { console.warn('Unregistered secret:', id); return false; }
    if (has(id)) return false;
    found.push(id);
    save();
    toast('Secret found: <b>' + REGISTRY[id].name + '</b> · ' + count() + '/' + total());
    renderCount(true);
    if (count() === total()) {
      setTimeout(function () { toast('That’s all of them. I’m genuinely impressed. <b>Go outside.</b>'); }, 1500);
    }
    return true;
  }

  function reset() { found = []; save(); renderCount(); }

  window.Secrets = { find: find, has: has, count: count, total: total, toast: toast, reset: reset, registry: REGISTRY };

  /* ---------- Light cord: theme toggle, and what happens if you abuse it ---------- */

  var root = document.documentElement;
  var cord = document.querySelector('.cord');
  var pulls = [];
  var blackout = null;

  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function startBlackout() {
    blackout = document.createElement('div');
    blackout.className = 'blackout';
    document.body.appendChild(blackout);
    document.addEventListener('pointermove', moveLight);
    toast('<b>*pop*</b> You burnt out the bulb.');
    find('bulb');
  }
  function moveLight(e) {
    if (!blackout) return;
    blackout.style.setProperty('--x', e.clientX + 'px');
    blackout.style.setProperty('--y', e.clientY + 'px');
  }
  function endBlackout() {
    blackout.remove();
    blackout = null;
    document.removeEventListener('pointermove', moveLight);
    toast('New bulb installed. Please be gentle with this one.');
  }

  if (cord) {
    cord.addEventListener('click', function () {
      cord.classList.remove('pulled'); void cord.offsetWidth; cord.classList.add('pulled');
      if (blackout) { endBlackout(); return; }

      var now = Date.now();
      pulls = pulls.filter(function (t) { return now - t < 3000; });
      pulls.push(now);
      if (pulls.length >= 7) { pulls = []; startBlackout(); return; }

      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      find('lights');
    });
  }

  /* ---------- Konami code: 1998 mode ---------- */

  var KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  var pos = 0;

  function setRetro(on) {
    root.classList.toggle('retro', on);
    try { on ? sessionStorage.setItem('retro', '1') : sessionStorage.removeItem('retro'); } catch (e) {}
    document.querySelectorAll('.retro-banner, .retro-hits').forEach(function (el) { el.remove(); });
    if (!on) return;
    var banner = document.createElement('div');
    banner.className = 'retro-banner';
    banner.innerHTML = '<span>★ WELCOME 2 BEN\'S HOMEPAGE ON THE INFORMATION SUPERHIGHWAY ★ BEST VIEWED IN NETSCAPE NAVIGATOR AT 800×600 ★ SIGN MY GUESTBOOK ★ PRESS ESC TO RETURN TO THE FUTURE ★</span>';
    document.body.prepend(banner);
    var hits = document.createElement('div');
    hits.className = 'retro-hits';
    hits.innerHTML = 'You are visitor number <b>' + String(19980000 + Math.floor(Math.random() * 9999)) + '</b><br>This page is under construction 🚧';
    document.body.appendChild(hits);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('retro')) { setRetro(false); return; }
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = key === KONAMI[pos] ? pos + 1 : (key === KONAMI[0] ? 1 : 0);
    if (pos === KONAMI.length) {
      pos = 0;
      var on = !root.classList.contains('retro');
      setRetro(on);
      if (on) find('konami');
    }
  });

  try { if (sessionStorage.getItem('retro')) setRetro(true); } catch (e) {}

  /* ---------- Leave the tab, come back ---------- */

  var realTitle = document.title;
  var leftAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      leftAt = Date.now();
      document.title = 'come back :(';
    } else {
      document.title = realTitle;
      if (leftAt && Date.now() - leftAt > 1500) {
        if (find('away')) toast('Oh good, you’re back. I didn’t touch anything.');
      }
    }
  });

  /* ---------- For people who open the console ---------- */

  console.log('%cHello, fellow view-sourcer.', 'font: 600 16px Georgia, serif; color: #c2410c');
  console.log('There are secrets all over this site. Here’s a free one: type whisper() and press enter.');
  window.whisper = function () {
    find('console');
    return 'shhh. there are ' + (total() - count()) + ' left.';
  };

  /* ---------- The logo is not load-bearing (home page only) ---------- */

  var logo = document.querySelector('[data-logo]');
  var onHome = location.pathname === '/' || location.pathname === '/index.html';
  if (logo && onHome) {
    var hits = 0;
    logo.addEventListener('click', function (e) {
      e.preventDefault();
      hits++;
      var letters = logo.querySelectorAll('span');
      if (hits < 5) {
        letters[0].style.transform = 'rotate(' + (hits % 2 ? -12 : 10) * hits + 'deg)';
        letters[1].style.transform = 'translateY(' + hits * 2 + 'px) rotate(' + (hits % 2 ? 15 : -8) * hits + 'deg)';
      } else {
        logo.classList.add('falling');
        find('logo');
        setTimeout(function () { toast('You broke the logo. It’ll be back when you reload.'); }, 900);
      }
    });
  }

  renderCount(false);
})();
