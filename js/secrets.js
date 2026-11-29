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
    choochoo:   { name: 'Choo Choo',           where: 'Everywhere', hint: 'In the terminal, make the classic typo of ls.' },
    namecall:   { name: 'Name Caller',         where: 'Everywhere', hint: 'Type a Glabimal’s name. Anywhere. They come when called.' },
    rollcall:   { name: 'Roll Call',           where: 'Everywhere', hint: 'Call all nine Glabimals by name.' },
    night:      { name: 'Night Owl',           where: 'Everywhere', hint: 'Visit between midnight and 5am. The Glabimals will be asleep.' },
    selectall:  { name: 'Select All',          where: 'Everywhere', hint: 'The keyboard shortcut for “all of it, please.”' },
    copycat:    { name: 'Copycat',             where: 'Everywhere', hint: 'Copy something. Anything.' },
    offline:    { name: 'Unplugged',           where: 'Everywhere', hint: 'Lose your internet connection while you’re here.' },
    tabs:       { name: 'Tab Hoarder',         where: 'Everywhere', hint: 'Open this website in three tabs at once.' },
    shrink:     { name: 'Shrink Ray',          where: 'Everywhere', hint: 'On a computer, squish the browser window as narrow as it goes.' },
    dance:      { name: 'Dance Party',         where: 'Everywhere', hint: 'Type the thing you do at a party when the music is good.' },
    rage:       { name: 'Rage Clicker',        where: 'Everywhere', hint: 'Click an empty part of the page. Angrily. Many times.' },
    disco:      { name: 'Disco Inferno',       where: 'Everywhere', hint: 'Don’t pull the light cord. Hold it.' },
    glabsay:    { name: 'Ventriloquist',       where: 'Everywhere', hint: 'In the terminal, make a Glabimal say something (glabsay).' },
    matrix:     { name: 'Red Pill',            where: 'Everywhere', hint: 'In the terminal, ask to see the matrix.' },
    barrel:     { name: 'Do a Barrel Roll',    where: 'Everywhere', hint: 'Type the thing a certain search engine does when asked nicely. No spaces.' },
    askew:      { name: 'Askew',               where: 'Everywhere', hint: 'Type a word that means “a bit crooked.”' },
    gravity:    { name: 'Newton',              where: 'Everywhere', hint: 'Type the force that keeps you on the ground.' },
    snow:       { name: 'Let It Snow',         where: 'Everywhere', hint: 'Type the weather Newport Beach never gets.' },
    love:       { name: 'Lovebug',             where: 'Everywhere', hint: 'Type the four-letter word that isn’t a swear.' },
    boo:        { name: 'Spooked',             where: 'Everywhere', hint: 'Type what a ghost says.' },
    nap:        { name: 'Nap Time',            where: 'Everywhere', hint: 'Type what the Glabimals do at night.' },
    coffee:     { name: 'Over-Caffeinated',    where: 'Everywhere', hint: 'Type your morning beverage. Assuming it’s the strong one.' },
    flip:       { name: 'Mirror World',        where: 'Everywhere', hint: 'Type what a pancake does.' },
    comic:      { name: 'Font Crime',          where: 'Everywhere', hint: 'Type the name of the most controversial font. No spaces.' },
    xyzzy:      { name: 'Nothing Happens',     where: 'Everywhere', hint: 'Type the magic word from the very first text adventure.' },
    magic:      { name: 'Magician',            where: 'Everywhere', hint: 'Type what a magician says right before the rabbit appears.' },
    ekonami:    { name: 'Edoc Imanok',         where: 'Everywhere', hint: 'You know the code. Now do it backwards.' },
    triple:     { name: 'Triple Threat',       where: 'Everywhere', hint: 'Some text deserves more than a double-click.' },
    regular:    { name: 'Regular',             where: 'Everywhere', hint: 'Come back. A lot. Ten visits should do it.' },
    loiter:     { name: 'Loiterer',            where: 'Everywhere', hint: 'Spend ten whole minutes on this website. Total.' },
    grandtour:  { name: 'Grand Tour',          where: 'Everywhere', hint: 'Visit every main page at least once (yes, including the Vault).' },
    ink:        { name: 'Invisible Ink',       where: 'About',      hint: 'Some words on the About page are written in invisible ink. Highlight them.' },
    // Home
    logo:       { name: 'Not Load-Bearing',    where: 'Home',       hint: 'The logo on the home page is held on with tape.' },
    name:       { name: 'Identity Crisis',     where: 'Home',       hint: 'Who is Ben, really?' },
    welcome:    { name: 'The Welcome Mat',     where: 'Home',       hint: 'Make yourself at home. Then keep doing that.' },
    dot:        { name: 'Loose Punctuation',   where: 'Home',       hint: 'Full stop.' },
    idle:       { name: 'Patience',            where: 'Home',       hint: 'Do absolutely nothing on the home page.' },
    peeker:     { name: 'Something Small',     where: 'Home',       hint: 'Look down.' },
    wake:       { name: 'Rude Awakening',      where: 'Home',       hint: 'Poke the little one until it falls asleep. Then keep poking.' },
    waveback:   { name: 'Wave Back',           where: 'Home',       hint: 'Keep waving. Someone will wave back.' },
    // About
    local:      { name: 'Local Knowledge',     where: 'About',      hint: 'Where did Ben grow up, again?' },
    quack:      { name: 'Go Ducks',            where: 'About',      hint: 'University of Oregon has a mascot.' },
    jam:        { name: 'Jam Session',         where: 'About',      hint: 'Ben makes music. Ask nicely, several times.' },
    plane:      { name: 'Frequent Flyer',      where: 'About',      hint: 'Ben likes to travel.' },
    book:       { name: 'Bookworm',            where: 'About',      hint: 'Ben likes to read. Read what he likes to read.' },
    rebel:      { name: 'Rule Breaker',        where: 'About',      hint: 'It says don’t click it.' },
    factcheck:  { name: 'Fact Check',          where: 'About',      hint: 'The About page claims to be “mostly true.” Question that.' },
    wander:     { name: 'Wanderlust',          where: 'About',      hint: 'Where exactly is “Elsewhere”?' },
    ama:        { name: 'Ask Me Anything',     where: 'About',      hint: 'Ben said not to hesitate to reach out. Don’t hesitate.' },
    // Glabimals
    pets:       { name: 'Petted Them All',     where: 'Glabimals',  hint: 'Every Glabimal deserves a pat.' },
    chomp:      { name: 'Very Confusing',      where: 'Glabimals',  hint: 'Chomploot is a treasure chest. Treasure chests can be opened.' },
    tv:         { name: 'Couch Potato',        where: 'Glabimals',  hint: 'Glab TV has more than one channel.' },
    quiz:       { name: 'Know Thyself',        where: 'Glabimals',  hint: 'Which Glabimal are you today?' },
    places:     { name: 'Went Everywhere',     where: 'Glabimals',  hint: 'Scroll the places all the way to the end.' },
    static:     { name: 'Test Pattern',        where: 'Glabimals',  hint: 'Glab TV has a channel below channel one.' },
    george:     { name: 'Enlightenment',       where: 'Glabimals',  hint: 'Pet George. Keep petting George.' },
    audio:      { name: 'Audiophile',          where: 'Glabimals',  hint: 'Glab TV has a sound button.' },
    credit:     { name: 'Credit Where Due',    where: 'Glabimals',  hint: 'Who really made this game?' },
    peer:       { name: 'Peer Review',         where: 'Glabimals',  hint: 'The quiz claims to be scientifically meaningless. Check its sources.' },
    upgrade:    { name: 'Upgrade',             where: 'Glabimals',  hint: 'The TV has a model number. Models can be upgraded.' },
    // Fireflies
    firefly:    { name: 'Follow the Light',    where: 'Glabimals',  hint: 'One firefly wandered out of the Forest. It’s near the places.' },
    queen:      { name: 'Long Live the Queen', where: 'Glabimals',  hint: 'One of the fireflies is a queen. She does not want to be in a jar.' },
    jar:        { name: 'Jar Full of Night',   where: 'Glabimals',  hint: 'Fill the jar. Really fill it. Fifty should do it.' },
    // Games
    coin:       { name: 'Free Play',           where: 'Games',      hint: 'The arcade takes coins.' },
    tourist:    { name: 'Arcade Tourist',      where: 'Games',      hint: 'Visit every game. You don’t have to be good at them.' },
    whale:      { name: 'Big Spender',         where: 'Games',      hint: 'Insert way, way too many coins.' },
    house:      { name: 'The House Always Wins', where: 'Games',    hint: 'The Arcade page mentions a toad. Ask about the toad.' },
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
    overachiever: { name: 'Overachiever',      where: 'Resume',     hint: 'The objective was achieved. Achieve it harder.' },
    ducks:      { name: 'School Spirit',       where: 'Resume',     hint: 'Go Ducks. Louder.' },
    versions:   { name: 'Version Control',     where: 'Resume',     hint: 'Every musician has a file called final_final. Open it.' },
    // Elsewhere
    lost:       { name: 'Lost',                where: 'Nowhere',    hint: 'Go somewhere that doesn’t exist.' },
    ptooey:     { name: 'Ptooey',              where: 'Nowhere',    hint: 'Make Chomploot give back what it ate.' },
    nosy:       { name: 'Nosy',                where: 'Secrets',    hint: 'Click on a ??? enough times and see what happens.' },
    shh:        { name: 'Shh',                 where: 'Secrets',    hint: 'Secrets should be quiet. Tell the heading.' },
    reading:    { name: 'Reading Comprehension', where: 'About',    hint: 'The page behind “Don’t click here” asks if you can read. Answer it.' },
    changelog:  { name: 'Patch Notes',         where: 'Changelog',  hint: 'Every changelog has a version nobody talks about.' },
    slither:    { name: 'Sssssecret',          where: 'Changelog',  hint: 'Version 1.2 added a snake. Where is it now?' },
    lostpost:   { name: 'The Lost Post',       where: 'Changelog',  hint: 'The blog had zero posts. Allegedly.' },
    vault:      { name: 'Safecracker',         where: 'The Vault',  hint: 'The Secrets page mentions a vault. The combination is three numbers you’ve already seen.' },
    lazy:       { name: 'The Laziest Guess',   where: 'The Vault',  hint: 'Try the combination nobody should ever use.' },
    polished:   { name: 'Polished',            where: 'The Vault',  hint: 'Open the Vault. Then give the trophy a rub. (It’s gold-plated. Don’t tell anyone.)' }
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
    el.textContent = (n >= 50 ? '👑 ' : '🔍 ') + n + ' / ' + total() + ' secrets';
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
  var MILESTONES = { 5: 'the light cord got a tassel', 15: 'your secrets now come with confetti', 25: 'the logo learned to shimmer', 50: 'your secret counter got a crown', 75: 'the Glabimals know your name now (well, they wave)' };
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
  var RKONAMI = ['a', 'b', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp'];
  var rpos = 0;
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

  /* Type a Glabimal's name and it pops up to say hi. */
  var GLABS = {
    wee: 'blub!', fropo: 'you rang?', zippy: 'bzzt! already here!', grungle: '…what.', flae: 'hi!! careful, I’m warm',
    chomploot: '*creak* you called?', babuska: 'finally you call', cheezo: 'I came as fast as I could (6 seconds)', george: '*rustle*'
  };
  var called = [];
  try { called = JSON.parse(localStorage.getItem('bg-called')) || []; } catch (e) {}
  function popGlab(name, text, fr) {
    if (!document.body) return;
    var old = document.querySelector('.glab-pop'); if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'glab-pop';
    el.innerHTML = '<span class="glab-pop-bubble"></span><img alt="" width="108" height="108">';
    el.querySelector('img').src = '/assets/glab/' + name + '_' + (fr || 2) + '.png';
    el.querySelector('img').alt = name;
    el.querySelector('.glab-pop-bubble').textContent = text || GLABS[name];
    el.style.left = (10 + Math.random() * 70) + '%';
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('leaving'); }, 2400);
    setTimeout(function () { el.remove(); }, 3100);
    if (text) return;
    find('namecall');
    if (called.indexOf(name) === -1) {
      called.push(name);
      try { localStorage.setItem('bg-called', JSON.stringify(called)); } catch (e) {}
    }
    if (called.length >= Object.keys(GLABS).length) find('rollcall');
    else if (called.length > 1 && !has('rollcall')) toast('Roll call: ' + called.length + '/9');
  }
  Object.keys(GLABS).forEach(function (n) { WORDS[n] = function () { popGlab(n); }; });
  window.Secrets.popGlab = popGlab;

  function calm() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function page() { return document.querySelector('.page') || document.body; }
  function rain(chars, n, cls, ms) {
    if (!document.body || calm()) return;
    for (var i = 0; i < n; i++) {
      var f = document.createElement('span');
      f.className = 'rainer ' + cls;
      f.textContent = chars[i % chars.length];
      f.style.left = Math.random() * 100 + 'vw';
      f.style.animationDuration = (ms / 1000) * (0.6 + Math.random() * 0.6) + 's';
      f.style.animationDelay = Math.random() * 1.2 + 's';
      f.style.fontSize = (14 + Math.random() * 18) + 'px';
      document.body.appendChild(f);
      setTimeout(f.remove.bind(f), ms * 1.4 + 1300);
    }
  }
  WORDS.barrelroll = function () {
    if (!calm()) page().animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 1200, easing: 'ease-in-out' });
    find('barrel');
  };
  WORDS.askew = function () { page().classList.toggle('askew'); find('askew'); };
  WORDS.gravity = function () {
    if (!calm()) Array.prototype.forEach.call(page().children, function (el, i) {
      var r = (Math.random() * 40 - 20);
      el.animate([{ transform: 'none' }, { transform: 'translateY(110vh) rotate(' + r + 'deg)', offset: .4 }, { transform: 'translateY(110vh) rotate(' + r + 'deg)', offset: .7 }, { transform: 'none' }],
        { duration: 3200, delay: i * 60, easing: 'cubic-bezier(.5,0,.5,1)' });
    });
    toast('🍎 Gravity: on. Everything fell. It’s coming back, relax.');
    find('gravity');
  };
  WORDS.snow = function () { rain(['❄', '❅', '❆'], 60, 'snowflake', 6000); toast('❄ It’s snowing. In Newport Beach. Call the news.'); find('snow'); };
  WORDS.love = function () { rain(['♥', '💛', '💙', '💜'], 30, 'heart', 4000); find('love'); };
  WORDS.boo = function () {
    if (document.body) {
      var g = document.createElement('div'); g.className = 'ghost'; g.textContent = '👻';
      document.body.appendChild(g); setTimeout(function () { g.remove(); }, 4000);
      if (!calm()) document.body.animate([{ opacity: 1 }, { opacity: .3 }, { opacity: 1 }, { opacity: .5 }, { opacity: 1 }], { duration: 700 });
    }
    toast('👻 Boo. (The real haunted house is in the app.)');
    find('boo');
  };
  WORDS.sleep = function () {
    if (!document.body || document.querySelector('.nap')) return;
    var n = document.createElement('div'); n.className = 'nap'; n.innerHTML = '<span>z</span><span>z</span><span>z</span><p>The website is napping. Press any key or click to wake it.</p>';
    document.body.appendChild(n);
    function wake() { n.remove(); removeEventListener('keydown', wake, true); removeEventListener('pointerdown', wake, true); }
    setTimeout(function () { addEventListener('keydown', wake, true); addEventListener('pointerdown', wake, true); }, 300);
    find('nap');
  };
  WORDS.coffee = function () {
    if (!calm()) document.body.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(2px,-1px)' }, { transform: 'translate(-2px,1px)' }, { transform: 'translate(1px,2px)' }, { transform: 'translate(0,0)' }], { duration: 120, iterations: 14 });
    toast('☕ Too much coffee. Everything is vibrating. This is fine.');
    find('coffee');
  };
  WORDS.flip = function () { page().classList.toggle('mirrored'); find('flip'); };
  WORDS.comicsans = function () { root.classList.toggle('comic'); find('comic'); };
  WORDS.xyzzy = function () { toast('Nothing happens.'); find('xyzzy'); };
  WORDS.abracadabra = function () {
    var names = Object.keys(GLABS);
    popGlab(names[Math.floor(Math.random() * names.length)], '✨ ta-da ✨', 9);
    find('magic');
  };

  /* Type "dance". */
  WORDS.dance = function () {
    if (!document.body || document.querySelector('.dance-floor')) return;
    var floor = document.createElement('div');
    floor.className = 'dance-floor';
    Object.keys(GLABS).forEach(function (n, i) {
      var img = document.createElement('img');
      img.src = '/assets/glab/' + n + '_1.png'; img.alt = ''; img.width = 108; img.height = 108;
      img.style.animationDelay = (i * 0.08) + 's';
      floor.appendChild(img);
    });
    document.body.appendChild(floor);
    document.body.classList.add('dancing');
    var t = 0, imgs = floor.querySelectorAll('img'), names = Object.keys(GLABS);
    var iv = setInterval(function () {
      t++;
      imgs.forEach(function (img, i) { img.src = '/assets/glab/' + names[i] + '_' + (t % 2 ? 3 : 2) + '.png'; });
    }, 300);
    setTimeout(function () {
      clearInterval(iv); floor.classList.add('leaving'); document.body.classList.remove('dancing');
      setTimeout(function () { floor.remove(); }, 600);
    }, 4200);
    find('dance');
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('retro')) { setRetro(false); return; }

    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    rpos = key === RKONAMI[rpos] ? rpos + 1 : (key === RKONAMI[0] ? 1 : 0);
    if (rpos === RKONAMI.length) { rpos = 0; toast('ɘboɔ imɒnoʞ ɘʜT. Nothing happened, but backwards.'); find('ekonami'); }
    pos = key === KONAMI[pos] ? pos + 1 : (key === KONAMI[0] ? 1 : 0);
    if (pos === KONAMI.length) {
      pos = 0;
      var on = !root.classList.contains('retro');
      setRetro(on);
      if (on) find('konami');
    }

    var tag = (e.target && e.target.tagName) || '';
    if ((e.metaKey || e.ctrlKey) && key === 'a' && !/INPUT|TEXTAREA|SELECT/.test(tag)) {
      if (find('selectall')) setTimeout(function () { toast('Selecting everything? Bold. Respect.'); }, 600);
      return;
    }
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[a-z]$/.test(key)) {
      typed = (typed + key).slice(-12);
      for (var w in WORDS) {
        if (typed.slice(-w.length) === w) { WORDS[w](); typed = ''; break; }
      }
    }
  });

  /* ---------- Copying, going offline, staying up late ---------- */

  document.addEventListener('copy', function () {
    if (find('copycat')) setTimeout(function () { toast('Plagiarism detected. (It’s fine. Take whatever you want.)'); }, 600);
  });
  addEventListener('offline', function () {
    toast('You went offline. The website is still here. It’s loyal like that.');
    find('offline');
  });
  var hour = new Date().getHours();
  window.Secrets.isNight = hour < 5;
  if (hour < 5) {
    setTimeout(function () {
      if (find('night')) setTimeout(function () { toast('It’s late. The Glabimals are asleep. Shouldn’t you be?'); }, 700);
    }, 1500);
  }

  /* ---------- Three tabs, a tiny window, and some anger ---------- */

  try {
    var me = Math.random().toString(36).slice(2), others = {};
    var bc = new BroadcastChannel('bg-tabs');
    bc.onmessage = function (e) {
      if (!e.data || e.data.id === me) return;
      others[e.data.id] = true;
      if (e.data.type === 'hello') bc.postMessage({ type: 'here', id: me });
      if (Object.keys(others).length >= 2 && find('tabs')) setTimeout(function () { toast('Three tabs of this website? I’m flattered.'); }, 600);
    };
    bc.postMessage({ type: 'hello', id: me });
  } catch (e) {}

  var widest = innerWidth;
  addEventListener('resize', function () {
    widest = Math.max(widest, innerWidth);
    if (widest >= 900 && innerWidth <= 420 && find('shrink')) setTimeout(function () { toast('Honey, I shrunk the website.'); }, 500);
  });

  var rageClicks = [];
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a, button, input, label, select, textarea, canvas, video, .term, dialog')) return;
    var now = Date.now();
    rageClicks = rageClicks.filter(function (t) { return now - t < 2500; });
    rageClicks.push(now);
    if (rageClicks.length >= 8) {
      rageClicks = [];
      if (find('rage')) setTimeout(function () { toast('Everything okay? Do you want to talk about it?'); }, 600);
    }
  });

  /* ---------- Triple-clicks, loyalty, and the grand tour ---------- */

  document.addEventListener('click', function (e) {
    if (e.detail === 3 && !(e.target.closest && e.target.closest('button, a, input, canvas'))) {
      if (find('triple')) setTimeout(function () { toast('Three clicks. Committed.'); }, 600);
    }
  });

  setInterval(function () {
    if (document.hidden) return;
    try {
      var secs = (Number(localStorage.getItem('bg-time')) || 0) + 5;
      localStorage.setItem('bg-time', secs);
      if (secs >= 600 && find('loiter')) setTimeout(function () { toast('Ten minutes on this website. Total. I’m touched. Also: drink some water.'); }, 600);
    } catch (e) {}
  }, 5000);

  function loyalty() {
    try {
      var visits = Number(localStorage.getItem('bg-visits')) || 0;
      if (!sessionStorage.getItem('bg-counted')) {
        visits++;
        localStorage.setItem('bg-visits', visits);
        sessionStorage.setItem('bg-counted', '1');
      }
      if (visits >= 10) find('regular');
    } catch (e) {}
    var TOUR = ['/', '/about/', '/glabimals/', '/games/', '/cv/', '/changelog/', '/secrets.html', '/vault/'];
    try {
      var path = location.pathname.replace(/index\.html$/, '');
      var toured = JSON.parse(localStorage.getItem('bg-tour')) || [];
      if (TOUR.indexOf(path) !== -1 && toured.indexOf(path) === -1) { toured.push(path); localStorage.setItem('bg-tour', JSON.stringify(toured)); }
      if (TOUR.every(function (t) { return toured.indexOf(t) !== -1; })) find('grandtour');
    } catch (e) {}
  }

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
  /* ---------- Cyclers: click text, it changes, the last line is a secret ---------- */
  document.querySelectorAll('[data-cycle]').forEach(function (el) {
    var lines;
    try { lines = [el.textContent].concat(JSON.parse(el.dataset.cycle)); } catch (e) { return; }
    var i = 0;
    el.addEventListener('click', function () {
      i = (i + 1) % lines.length;
      el.textContent = lines[i];
      if (i === lines.length - 1 && el.dataset.secret) find(el.dataset.secret);
    });
  });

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
    var holdTimer, swallow = false;
    cord.addEventListener('pointerdown', function () {
      holdTimer = setTimeout(function () {
        swallow = true;
        root.classList.add('disco');
        toast('🪩 <b>Disco mode.</b> You held the cord. What did you think would happen?');
        find('disco');
        setTimeout(function () { root.classList.remove('disco'); }, 5000);
      }, 1500);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { cord.addEventListener(ev, function () { clearTimeout(holdTimer); }); });
    cord.addEventListener('click', function () {
      if (swallow) { swallow = false; return; }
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

  loyalty();
  renderCount(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
