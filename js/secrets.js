/* ==========================================================================
   The Secrets Engine
   Every secret on the site is registered here so the counter knows the total.
   Pages call Secrets.find('id') when someone discovers one.
   Hello, by the way. Reading the source is a perfectly valid strategy.
   ========================================================================== */
(function () {
  'use strict';

  var REGISTRY = {
    // Everywhere
    lights:     { name: 'Lights!',             where: 'Everywhere', hint: 'Something hangs from the ceiling.' },
    bulb:       { name: 'Burnt Out',           where: 'Everywhere', hint: 'Pull it like you mean it.' },
    konami:     { name: 'It’s 1998',           where: 'Everywhere', hint: '↑ ↑ ↓ ↓ ← → ← → B A' },
    away:       { name: 'You Came Back',       where: 'Everywhere', hint: 'Leave. Then come back.' },
    console:    { name: 'Whisperer',           where: 'Everywhere', hint: 'For people who open the developer tools.' },
    hello:      { name: 'Small Talk',          where: 'Everywhere', hint: 'Just type hello. Not in a box. Anywhere.' },
    surf:       { name: 'Surf’s Up',           where: 'Everywhere', hint: 'Type the thing Ben does in the ocean.' },
    archive:    { name: 'Archaeologist',       where: 'Everywhere', hint: 'The footer remembers a simpler time.' },
    bottom:     { name: 'Bottom Feeder',       where: 'Everywhere', hint: 'There is a dot at the very bottom of every page.' },
    terminal:   { name: 'Hacker',              where: 'Everywhere', hint: 'Press the key above Tab. (On a phone, the © in the footer is not just a symbol.)' },
    sudo:       { name: 'Not in the Sudoers File', where: 'Everywhere', hint: 'Once you’re in the terminal, try to take charge.' },
    ink:        { name: 'Invisible Ink',       where: 'About',      hint: 'Some words on the About page are written in invisible ink. Highlight them.' },
    // Home
    logo:       { name: 'Not Load-Bearing',    where: 'Home',       hint: 'The logo on the home page is held on with tape.' },
    name:       { name: 'Identity Crisis',     where: 'Home',       hint: 'Who is Ben, really?' },
    welcome:    { name: 'The Welcome Mat',     where: 'Home',       hint: 'Make yourself at home. Then keep doing that.' },
    dot:        { name: 'Loose Punctuation',   where: 'Home',       hint: 'Full stop.' },
    idle:       { name: 'Patience',            where: 'Home',       hint: 'Do absolutely nothing on the home page.' },
    // peeker: { name: 'Something Small', where: 'Home', hint: 'Look down.' },  // re-enable once the real game sprites are in assets/glab/
    // About
    local:      { name: 'Local Knowledge',     where: 'About',      hint: 'Where did Ben grow up, again?' },
    quack:      { name: 'Go Ducks',            where: 'About',      hint: 'University of Oregon has a mascot.' },
    jam:        { name: 'Jam Session',         where: 'About',      hint: 'Ben makes music. Ask nicely, several times.' },
    plane:      { name: 'Frequent Flyer',      where: 'About',      hint: 'Ben likes to travel.' },
    book:       { name: 'Bookworm',            where: 'About',      hint: 'Ben likes to read. Read what he likes to read.' },
    rebel:      { name: 'Rule Breaker',        where: 'About',      hint: 'It says don’t click it.' },
    // Glabimals
    pets:       { name: 'Petted Them All',     where: 'Glabimals',  hint: 'Every Glabimal deserves a pat.' },
    chomp:      { name: 'Very Confusing',      where: 'Glabimals',  hint: 'Chomploot is a treasure chest. Treasure chests can be opened.' },
    tv:         { name: 'Couch Potato',        where: 'Glabimals',  hint: 'Glab TV has more than one channel.' },
    quiz:       { name: 'Know Thyself',        where: 'Glabimals',  hint: 'Which Glabimal are you today?' },
    // Fireflies
    firefly:    { name: 'Follow the Light',    where: 'Glabimals',  hint: 'One firefly wandered out of the Forest. It’s near the places.' },
    queen:      { name: 'Long Live the Queen', where: 'Glabimals',  hint: 'One of the fireflies is a queen. She does not want to be in a jar.' },
    jar:        { name: 'Jar Full of Night',   where: 'Glabimals',  hint: 'Fill the jar. Really fill it. Fifty should do it.' },
    // Games
    coin:       { name: 'Free Play',           where: 'Games',      hint: 'The arcade takes coins.' },
    tourist:    { name: 'Arcade Tourist',      where: 'Games',      hint: 'Visit every game. You don’t have to be good at them.' },
    // Arcade
    longboi:    { name: 'Long Boi',            where: 'Arcade',     hint: 'Get the snake into double digits. It’s not bragging if it’s true.' },
    demolition: { name: 'Demolition Permit',   where: 'Arcade',     hint: 'In Breakout, clear an entire row of bricks. The whole row.' },
    theory:     { name: 'Opening Theory',      where: 'Arcade',     hint: 'Make ten moves against the chess engine. Good moves are optional.' },
    whirlpool:  { name: 'Whirlpool',           where: 'Arcade',     hint: 'Hold down on the fluid and don’t let go. Five Mississippi.' },
    millionaire:{ name: 'Paper Millionaire',   where: 'Arcade',     hint: 'Make a million in the Idle Game. Taxes not included.' },
    // Resume
    hiring:     { name: 'Not Currently Hiring',where: 'Resume',     hint: 'Download the resume.' },
    skills:     { name: 'Skill Issue',         where: 'Resume',     hint: 'Skills can be improved with practice.' },
    print:      { name: 'Hard Copy',           where: 'Resume',     hint: 'Some people still print things.' },
    // Elsewhere
    lost:       { name: 'Lost',                where: 'Nowhere',    hint: 'Go somewhere that doesn’t exist.' },
    changelog:  { name: 'Patch Notes',         where: 'Changelog',  hint: 'Every changelog has a version nobody talks about.' },
    vault:      { name: 'Safecracker',         where: 'The Vault',  hint: 'The Secrets page mentions a vault. The combination is three numbers you’ve already seen.' }
  };

  var thisScript = document.currentScript;
  var KEY = 'bg-secrets';
  var found = load();
  var root = document.documentElement;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(found)); } catch (e) {}
  }
  function total() { return Object.keys(REGISTRY).length; }
  function count() { return found.filter(function (id) { return REGISTRY[id]; }).length; }
  function has(id) { return found.indexOf(id) !== -1; }

  /* ---------- Toasts (self-sufficient, so the game pages get them too) ---------- */

  function shelf() {
    var s = document.querySelector('.toast-shelf');
    if (s) return s;
    s = document.createElement('div');
    s.className = 'toast-shelf';
    s.setAttribute('aria-live', 'polite');
    document.body.appendChild(s);
    if (!getComputedStyle(root).getPropertyValue('--ink')) {
      var st = document.createElement('style');
      st.textContent =
        '.toast-shelf{position:fixed;left:50%;bottom:1.25rem;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:.5rem;z-index:9999;pointer-events:none;max-width:calc(100vw - 2rem)}' +
        '.toast{background:#1d1b19;color:#faf8f3;padding:.6rem 1rem;border-radius:999px;font:500 14px/1.3 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3);text-align:center;animation:tin .4s,tout .4s 3.6s forwards}' +
        '.toast b{color:#ffb547}@keyframes tin{from{opacity:0;transform:translateY(12px)}}@keyframes tout{to{opacity:0}}';
      document.head.appendChild(st);
    }
    return s;
  }

  function toast(html) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = html;
    var sh = shelf();
    sh.appendChild(t);
    while (sh.children.length > 3) sh.firstChild.remove();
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
    var m = MILESTONES[count()];
    if (m) setTimeout(function () { toast('🔓 Unlocked: <b>' + m + '</b>'); }, 1200);
    tiers();
    if (root.classList.contains('tier-2')) sparkle();
    if (count() === total()) {
      setTimeout(function () { toast('That’s all of them. I’m genuinely impressed. <b>Go outside.</b>'); }, 2600);
    }
    return true;
  }

  // The site gets fancier the more you find.
  var MILESTONES = { 5: 'the light cord got a tassel', 15: 'your secrets now come with confetti', 25: 'the logo learned to shimmer' };
  function tiers() {
    var n = count();
    root.classList.toggle('tier-1', n >= 5);
    root.classList.toggle('tier-2', n >= 15);
    root.classList.toggle('tier-3', n >= 25);
    root.classList.toggle('completionist', n === total());
  }
  function sparkle() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body) return;
    var s = document.createElement('div');
    s.className = 'sparkle-burst';
    for (var i = 0; i < 24; i++) {
      var b = document.createElement('i');
      b.style.setProperty('--dx', (Math.random() * 2 - 1) * 180 + 'px');
      b.style.setProperty('--dy', (-Math.random() * 220 - 40) + 'px');
      b.style.setProperty('--h', Math.floor(Math.random() * 360));
      b.style.animationDelay = Math.random() * .15 + 's';
      s.appendChild(b);
    }
    document.body.appendChild(s);
    setTimeout(function () { s.remove(); }, 1600);
  }

  function reset() { found = []; save(); renderCount(); tiers(); }

  function hint() {
    var left = Object.keys(REGISTRY).filter(function (id) { return !has(id); });
    if (!left.length) return toast('No hints left. You found everything.');
    var id = left[Math.floor(Math.random() * left.length)];
    toast('Hint <b>(' + REGISTRY[id].where + ')</b>: ' + REGISTRY[id].hint);
  }

  window.Secrets = { find: find, has: has, count: count, total: total, toast: toast, reset: reset, hint: hint, registry: REGISTRY, retro: function (on) { setRetro(on); } };

  tiers();

  function setRetro(on) {
    root.classList.toggle('retro', on);
    try { on ? sessionStorage.setItem('retro', '1') : sessionStorage.removeItem('retro'); } catch (e) {}
    document.querySelectorAll('.retro-banner, .retro-hits').forEach(function (el) { el.remove(); });
    if (!on || !document.querySelector('.site-footer')) return;
    var banner = document.createElement('div');
    banner.className = 'retro-banner';
    banner.innerHTML = '<span>★ WELCOME 2 BEN\'S HOMEPAGE ON THE INFORMATION SUPERHIGHWAY ★ BEST VIEWED IN NETSCAPE NAVIGATOR AT 800×600 ★ SIGN MY GUESTBOOK ★ NO RIGHT-CLICKING MY GRAPHICS ★ PRESS ESC TO RETURN TO THE FUTURE ★</span>';
    document.body.prepend(banner);
    var hits = document.createElement('div');
    hits.className = 'retro-hits';
    hits.innerHTML = 'You are visitor number <b>' + String(19980000 + Math.floor(Math.random() * 9999)) + '</b><br>This page is under construction 🚧';
    document.body.appendChild(hits);
  }
  /* ---------- Keyboard: Konami code and typed words ---------- */

  var KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  var pos = 0;
  var typed = '';

  var WORDS = {
    hello: function () { toast('Oh! Hello yourself. 👋'); find('hello'); },
    help:  function () { hint(); },
    hint:  function () { hint(); },
    surf:  function () {
      document.body.classList.remove('surfing'); void document.body.offsetWidth; document.body.classList.add('surfing');
      setTimeout(function () { document.body.classList.remove('surfing'); }, 2600);
      find('surf');
    },
    ben:   function () { toast('That’s me!'); },
    glab:  function () { toast('Glab is not a word. It is a <b>lifestyle</b>.'); },
    secret: function () { toast('Shhhhh.'); },
    sudo:  function () { toast('Nice try.'); }
  };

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

    var tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[a-z]$/.test(key)) {
      typed = (typed + key).slice(-12);
      for (var w in WORDS) {
        if (typed.slice(-w.length) === w) { WORDS[w](); typed = ''; break; }
      }
    }
  });

  /* ---------- Leave the tab, come back ---------- */

  var realTitle = document.title;
  var leftAt = 0;
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      leftAt = Date.now();
      document.title = 'come back :(';
    } else {
      document.title = realTitle;
      if (leftAt && Date.now() - leftAt > 1500 && find('away')) {
        setTimeout(function () { toast('Oh good, you’re back. I didn’t touch anything.'); }, 600);
      }
    }
  });

  /* ---------- For people who open the console ---------- */

  console.log('%cHello, fellow view-sourcer.', 'font: 600 16px Georgia, serif; color: #c2410c');
  console.log('There are ' + total() + ' secrets on this site. Here’s a free one: type whisper() and press enter.');
  window.whisper = function () {
    find('console');
    return 'shhh. there are ' + (total() - count()) + ' left. try hint() if you’re stuck.';
  };

  function wire() {
  /* ---------- Light cord: theme toggle, and what happens if you abuse it ---------- */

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
    toast('<b>*pop*</b> You burnt out the bulb. Pull the cord to replace it.');
    find('bulb');
  }
  function moveLight(e) {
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

  /* ---------- 1998 mode ---------- */

  try { if (sessionStorage.getItem('retro')) setRetro(true); } catch (e) {}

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

  /* ---------- Footer: the archive, and the bottom of the page ---------- */

  var archiveBtn = document.querySelector('.archive-year');
  var archive = document.querySelector('.archive');
  if (archiveBtn && archive) {
    archiveBtn.addEventListener('click', function () {
      archive.showModal();
      find('archive');
    });
    archive.addEventListener('click', function (e) { if (e.target === archive || e.target.closest('[data-close]')) archive.close(); });
    var mat = archive.querySelector('.archive-welcome');
    if (mat) mat.addEventListener('click', function () { mat.textContent = 'Make yourself at home!'; mat.style.color = '#000'; });
  }

  var bottom = document.querySelector('.bottom-dot');
  if (bottom) {
    bottom.addEventListener('click', function () {
      if (!find('bottom')) toast('Still just a dot.');
      else setTimeout(function () { toast('You found the very bottom. There’s nothing down here but this dot.'); }, 600);
    });
  }

  /* ---------- Invisible ink: highlight it to read it ---------- */

  var inks = document.querySelectorAll('.ink');
  if (inks.length) {
    document.addEventListener('selectionchange', function () {
      var sel = getSelection();
      if (!sel || sel.isCollapsed) return;
      inks.forEach(function (el) {
        if (!el.classList.contains('revealed') && sel.containsNode(el, true)) {
          el.classList.add('revealed');
          find('ink');
        }
      });
    });
  }

  /* ---------- Games: arcade tourism ---------- */

  var game = (thisScript && thisScript.dataset.game) || (document.body && document.body.dataset.game);
  if (game) {
    var GAMES = ['chess', 'snake', 'fluid', 'breakout', 'idle'];
    var seen = [];
    try { seen = JSON.parse(localStorage.getItem('bg-games')) || []; } catch (e) {}
    if (seen.indexOf(game) === -1) seen.push(game);
    try { localStorage.setItem('bg-games', JSON.stringify(seen)); } catch (e) {}
    var left = GAMES.filter(function (g) { return seen.indexOf(g) === -1; });
    if (!left.length) find('tourist');
    else if (seen.length > 1 && !has('tourist')) setTimeout(function () { toast('Arcade passport: ' + seen.length + '/' + GAMES.length + ' games visited'); }, 800);
  }

  renderCount(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
