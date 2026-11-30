/* ==========================================================================
   The Secrets Engine
   Every secret on the site is registered here so the counter knows the total.
   Pages call Secrets.find('id') when someone discovers one.
   Hello, by the way. Reading the source is a perfectly valid strategy.
   ========================================================================== */
(function () {
  'use strict';

  var REGISTRY = {
    // The ranch: find the Glabimals hiding around the site
    r_fropo:    { name: 'Fropo Moved In',      where: 'The Ranch',  hint: 'Fropo is napping on the home page. He won’t go anywhere until he’s awake.' },
    r_babuska:  { name: 'Babuska Moved In',    where: 'The Ranch',  hint: 'Babuska is waiting on the About page. You never visit.' },
    r_chomploot:{ name: 'Chomploot Moved In',  where: 'The Ranch',  hint: 'Chomploot is sitting on the page that doesn’t exist. Click him.' },
    r_grungle:  { name: 'Grungle Moved In',    where: 'The Ranch',  hint: 'Grungle lurks on the page you were told not to click.' },
    r_george:   { name: 'George Moved In',     where: 'The Ranch',  hint: 'There is a bush on the Resume page. His name is George.' },
    r_zippy:    { name: 'Zippy Moved In',      where: 'The Ranch',  hint: 'Zippy naps wherever the secrets are kept.' },
    r_cheezo:   { name: 'Cheezo Moved In',     where: 'The Ranch',  hint: 'Cheezo runs laps through the Arcade. Be quick.' },
    r_flae:     { name: 'Flae Moved In',       where: 'The Ranch',  hint: 'Something warm is locked in the Vault.' },
    stone:      { name: 'Shiny',               where: 'The Ranch',  hint: 'A Glimmerstone glints somewhere in the Forest after dark.' },
    glimmer:    { name: 'Glimmer Time',        where: 'The Ranch',  hint: 'Give Flae something shiny.' },
    fullranch:  { name: 'Full Ranch',          where: 'The Ranch',  hint: 'Find all eight Glabimals and bring them home.' },
    // Everywhere
    lights:     { name: 'Lights!',             where: 'Everywhere', hint: 'Something hangs from the ceiling.' },
    bulb:       { name: 'Burnt Out',           where: 'Everywhere', hint: 'Pull it like you mean it.' },
    away:       { name: 'You Came Back',       where: 'Everywhere', hint: 'Leave. Then come back.' },
    hello:      { name: 'Small Talk',          where: 'Everywhere', hint: 'Just type hello. Not in a box. Anywhere.' },
    surf:       { name: 'Surf’s Up',           where: 'Everywhere', hint: 'Type the thing Ben does in the ocean.' },
    archive:    { name: 'Archaeologist',       where: 'Everywhere', hint: 'The footer remembers a simpler time.' },
    bottom:     { name: 'Bottom Feeder',       where: 'Everywhere', hint: 'There is a dot at the very bottom of every page.' },
    terminal:   { name: 'Hacker',              where: 'Everywhere', hint: 'Press the key above Tab. (On a phone, the © in the footer is not just a symbol.)' },
    sudo:       { name: 'Not in the Sudoers File', where: 'Everywhere', hint: 'Type the word nerds use to say “do it, I’m the boss”: sudo. Anywhere on the site works.' },
    choochoo:   { name: 'Choo Choo',           where: 'Everywhere', hint: 'In the terminal, make the classic typo of ls.' },
    namecall:   { name: 'Name Caller',         where: 'Everywhere', hint: 'Type a Glabimal’s name. Anywhere. They come when called.' },
    rollcall:   { name: 'Roll Call',           where: 'Everywhere', hint: 'Call all eight Glabimals by name.' },
    selectall:  { name: 'Select All',          where: 'Everywhere', hint: 'The keyboard shortcut for “all of it, please.”' },
    copycat:    { name: 'Copycat',             where: 'Everywhere', hint: 'Copy something. Anything.' },
    dance:      { name: 'Dance Party',         where: 'Everywhere', hint: 'Type the thing you do at a party when the music is good.' },
    rage:       { name: 'Rage Clicker',        where: 'Everywhere', hint: 'Click an empty part of the page. Angrily. Many times.' },
    disco:      { name: 'Disco Inferno',       where: 'Everywhere', hint: 'Don’t pull the light cord. Hold it.' },
    glabsay:    { name: 'Ventriloquist',       where: 'Everywhere', hint: 'In the terminal, make a Glabimal say something (glabsay).' },
    matrix:     { name: 'Red Pill',            where: 'Everywhere', hint: 'In the terminal, ask to see the matrix.' },
    snow:       { name: 'Let It Snow',         where: 'Everywhere', hint: 'Type the weather it never, ever does here.' },
    love:       { name: 'Lovebug',             where: 'Everywhere', hint: 'Type the four-letter word that isn’t a swear.' },
    boo:        { name: 'Spooked',             where: 'Everywhere', hint: 'Type what a ghost says.' },
    nap:        { name: 'Nap Time',            where: 'Everywhere', hint: 'Type what the Glabimals do at night.' },
    coffee:     { name: 'Over-Caffeinated',    where: 'Everywhere', hint: 'Type your morning beverage. Assuming it’s the strong one.' },
    triple:     { name: 'Triple Threat',       where: 'Everywhere', hint: 'Some text deserves more than a double-click.' },
    regular:    { name: 'Regular',             where: 'Everywhere', hint: 'Come back five times. Close the tab, come back later. Each return counts as a visit, and you’ll see your progress.' },
    loiter:     { name: 'Loiterer',            where: 'Everywhere', hint: 'Spend ten whole minutes on this website. Total.' },
    grandtour:  { name: 'Grand Tour',          where: 'Everywhere', hint: 'Visit every main page at least once (yes, including the Vault).' },
    rawr:       { name: 'Jurassic',            where: 'Everywhere', hint: 'Type the noise a dinosaur makes.' },
    ufo:        { name: 'Abducted',            where: 'Everywhere', hint: 'Type three letters for a flying saucer.' },
    encounter:  { name: 'Close Encounter',     where: 'Everywhere', hint: 'Spook the flying saucer before it gets away with the logo.' },
    frequent:   { name: 'Frequent Flyer',      where: 'Everywhere', hint: 'Let the logo get abducted three times. It’s fine. It always comes back.' },
    zoom:       { name: 'Enhance',             where: 'Everywhere', hint: 'Type what a camera lens does.' },
    rain:       { name: 'Rainy Day',           where: 'Everywhere', hint: 'Type the weather that ruins a beach day.' },
    shortcuts:  { name: 'Shortcut Seeker',     where: 'Everywhere', hint: 'Press the key you press when you have a question.' },
    vim:        { name: 'Vim Brain',           where: 'Everywhere', hint: 'Scroll like a programmer: j goes down, k goes up.' },
    shake:      { name: 'Mouse Shaker',        where: 'Everywhere', hint: 'Shake your mouse like it owes you money.' },
    exit:       { name: 'Don’t Go',            where: 'Everywhere', hint: 'Head for the exit (move your mouse up off the page, toward the tabs).' },
    pizza:      { name: 'Pizza Party',         where: 'Everywhere', hint: 'Type the best food. (It’s pizza.)' },
    thanks:     { name: 'Good Manners',        where: 'Everywhere', hint: 'Say thank you. Type it, no spaces needed.' },
    lol:        { name: 'LOL',                 where: 'Everywhere', hint: 'Laugh out loud. In three letters.' },
    credits:    { name: 'Roll Credits',        where: 'Everywhere', hint: 'Type what rolls at the end of a movie.' },
    hacker:     { name: 'I’m In',              where: 'Everywhere', hint: 'Type what movie characters are when they wear hoodies and say “I’m in.”' },
    party:      { name: 'Party Animal',        where: 'Everywhere', hint: 'Type the reason to have balloons.' },
    voice:      { name: 'Voice Command',       where: 'Everywhere', hint: 'You can change the theme without the cord. Just type which one you want.' },
    smash:      { name: 'Keyboard Smash',      where: 'Everywhere', hint: 'asdfjkl;asdfjkl; (Mash a lot of keys at once.)' },
    context:    { name: 'Right-Clicker',       where: 'Everywhere', hint: 'Open the right-click menu.' },
    // The pet
    adopt:      { name: 'Adopted',             where: 'The Pet',    hint: 'Type adopt. Anywhere.' },
    snacks:     { name: 'Snack Dispenser',     where: 'The Pet',    hint: 'Press Feed five times. Whether it wants it or not.' },
    overfed:    { name: 'Too Many Snacks',     where: 'The Pet',    hint: 'Feed your Glabimal when it’s already full.' },
    dnd:        { name: 'Do Not Disturb',      where: 'The Pet',    hint: 'Try to play with your Glabimal while it’s napping.' },
    bff:        { name: 'Best Friends',        where: 'The Pet',    hint: 'Get hunger, fun and energy all to 90 or more.' },
    neglect:    { name: 'Where Have You Been', where: 'The Pet',    hint: 'Adopt a Glabimal. Then forget about it for a while.' },
    release:    { name: 'Born Free',           where: 'The Pet',    hint: 'Release your Glabimal into the wild.' },
    ink:        { name: 'Invisible Ink',       where: 'About',      hint: 'Some words on the About page are written in invisible ink. Highlight them.' },
    // Home
    logo:       { name: 'Not Load-Bearing',    where: 'Home',       hint: 'The logo on the home page is held on with tape.' },
    name:       { name: 'Identity Crisis',     where: 'Home',       hint: 'Who is Ben, really?' },
    welcome:    { name: 'The Welcome Mat',     where: 'Home',       hint: 'Make yourself at home. Then keep doing that.' },
    dot:        { name: 'Loose Punctuation',   where: 'Home',       hint: 'Full stop.' },
    idle:       { name: 'Patience',            where: 'Home',       hint: 'Do absolutely nothing on the home page.' },
    peeker:     { name: 'Something Small',     where: 'Home',       hint: 'Someone is napping next to Ben’s email on the home page.' },
    wake:       { name: 'Rude Awakening',      where: 'Home',       hint: 'Fropo is asleep on the home page. Waking him takes a few tries.' },
    waveback:   { name: 'Wave Back',           where: 'Home',       hint: 'Keep waving. Someone will wave back.' },
    // About
    local:      { name: 'Local Knowledge',     where: 'About',      hint: 'Where does Ben live, again?' },
    quack:      { name: 'Go Ducks',            where: 'About',      hint: 'Ben’s college has a duck for a mascot. Click it. (Or fact-check the About page until it admits the duck part.)' },
    gowaves:    { name: 'Go Waves',            where: 'About',      hint: 'Ben did his master’s somewhere with a view. Click it.' },
    build:      { name: 'Under Construction',  where: 'About',      hint: 'Ben builds stuff. Watch him do it.' },
    jam:        { name: 'Jam Session',         where: 'About',      hint: 'Hover over (or tap) the music. Then again. And again.' },
    jumpout:    { name: 'Jump Out',            where: 'About',      hint: 'Hover over (or tap) GLABIMALS. Something lives in there.' },
    rebel:      { name: 'Rule Breaker',        where: 'About',      hint: 'It says don’t click it.' },
    factcheck:  { name: 'Fact Check',          where: 'About',      hint: 'The About page claims to be “mostly true.” Question that.' },
    oldtimes:   { name: 'Back in My Day',      where: 'About',      hint: 'This site was made a long time ago. How long, exactly?' },
    // Glabimals
    credit:     { name: 'Credit Where Due',    where: 'Glabimals',  hint: 'Who really made this game?' },
    boom:       { name: 'Population Boom',     where: 'Glabimals',  hint: 'There are 60+ more. Are you sure?' },
    clawglab:   { name: 'Claw-some',           where: 'Glabimals',  hint: 'The big Glabimals heading is a claw machine too. Win a letter.' },
    // Fireflies
    firefly:    { name: 'Follow the Light',    where: 'Glabimals',  hint: 'One firefly wandered out of the Forest. It’s hanging around the bottom of the Glabimals page.' },
    queen:      { name: 'Long Live the Queen', where: 'Glabimals',  hint: 'One of the fireflies is a queen. She does not want to be in a jar.' },
    jar:        { name: 'Jar Full of Night',   where: 'Glabimals',  hint: 'Catch fifty fireflies in one Firefly Night. Zippy will be very proud.' },
    rares:      { name: 'Rare Find',           where: 'Glabimals',  hint: 'Some fireflies in the Forest are rare. Catch one. Any one.' },
    // The ranch at the top of the Glabimals page
    memory:     { name: 'Memory Lane',         where: 'Glabimals',  hint: 'The ranch sign says when it was established. Jog its memory.' },
    wander:     { name: 'Wanderlust',          where: 'Glabimals',  hint: 'The ranch sign points Elsewhere. Somebody fast has to live on the ranch to go and look.' },
    changelog:  { name: 'Patch Notes',         where: 'Glabimals',  hint: 'There’s a patch in the ranch garden. Every patch has notes.' },
    lostpost:   { name: 'The Lost Post',       where: 'Glabimals',  hint: 'The ranch fence is missing a post. Somebody knows something.' },
    monk:       { name: 'Monk Check',          where: 'Glabimals',  hint: 'Once Fropo lives on the ranch, keep asking how the monk is doing. Not after midnight; he’s asleep.' },
    plane:      { name: 'Frequent Flyer',      where: 'Glabimals',  hint: 'Once Zippy lives on the ranch, tap until it takes off. Quickly. Not after midnight.' },
    ama:        { name: 'Ask Me Anything',     where: 'Glabimals',  hint: 'The ranch has a mailbox. Don’t hesitate to reach out.' },
    // Games
    coin:       { name: 'Free Play',           where: 'Games',      hint: 'The arcade takes coins.' },
    tourist:    { name: 'Arcade Tourist',      where: 'Games',      hint: 'Visit every game. You don’t have to be good at them.' },
    whale:      { name: 'Big Spender',         where: 'Games',      hint: 'Insert way, way too many coins.' },
    study:      { name: 'Study Break',         where: 'Games',      hint: 'These games are from the college days. Which days, exactly?' },
    // Arcade
    longboi:    { name: 'Long Boi',            where: 'Arcade',     hint: 'Get the snake into double digits. It’s not bragging if it’s true.' },
    demolition: { name: 'Demolition Permit',   where: 'Arcade',     hint: 'In Breakout, clear an entire row of bricks. The whole row.' },
    theory:     { name: 'Opening Theory',      where: 'Arcade',     hint: 'Make ten moves against the chess engine. Good moves are optional.' },
    whirlpool:  { name: 'Whirlpool',           where: 'Arcade',     hint: 'Hold down on the fluid and don’t let go. Five Mississippi.' },
    millionaire:{ name: 'Paper Millionaire',   where: 'Arcade',     hint: 'Make a million in the Idle Game. Taxes not included.' },
    // Resume
    hiring:     { name: 'Not Currently Hiring',where: 'Resume',     hint: 'Download the resume.' },
    print:      { name: 'Hard Copy',           where: 'Everywhere', hint: 'Open the print dialog with Cmd/Ctrl+P. You can cancel it.' },
    refs:       { name: 'References Available',where: 'Resume',     hint: 'References are available upon request. Request them.' },
    // Elsewhere
    lost:       { name: 'Lost',                where: 'Nowhere',    hint: 'Go somewhere that doesn’t exist.' },
    nosy:       { name: 'Nosy',                where: 'Secrets',    hint: 'Click on a ??? enough times and see what happens.' },
    shh:        { name: 'Shh',                 where: 'Secrets',    hint: 'Secrets should be quiet. Tell the heading.' },
    reading:    { name: 'Reading Comprehension', where: 'About',    hint: 'The page behind “Don’t click here” asks if you can read. Answer it.' },
    selfaware:  { name: 'Self-Aware',          where: 'Home',       hint: 'The home page says everything is clickable, including that sentence. Check.' },
    prize:      { name: 'Rigged (Mostly)',     where: 'Games',      hint: 'The Games heading is a claw machine. Keep playing. It’s rigged, but not forever.' },
    technically:{ name: 'Technically',         where: 'Resume',     hint: 'It’s a resume. Technically. Press on that.' },
    locksmith:  { name: 'Locksmith',           where: 'Secrets',    hint: 'The Vault mention on the Secrets page says it’s locked. Is it?' },
    status:     { name: 'Status Codes',        where: 'Nowhere',    hint: 'The 404 page has a number on it. Keep clicking it until it changes its mind.' },
    trespass:   { name: 'Trespasser',          where: 'The Vault',  hint: 'The Vault says it’s a restricted area. Negotiate.' },
    vault:      { name: 'Safecracker',         where: 'The Vault',  hint: 'The Secrets page mentions a vault. The combination is three numbers you’ve already seen.' },
    lazy:       { name: 'The Laziest Guess',   where: 'The Vault',  hint: 'Try the combination nobody should ever use.' },
    polished:   { name: 'Polished',            where: 'The Vault',  hint: 'Open the Vault. Then give the trophy a rub. (It’s gold-plated. Don’t tell anyone.)' },
    spoiler:    { name: 'Spoiler Alert',       where: 'The Vault',  hint: 'One of the Vault clues gives away more than it should. Push it.' }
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
  var MILESTONES = { 5: 'the light cord got a tassel', 15: 'your secrets now come with confetti', 25: 'the logo learned to glow', 50: 'your secret counter got a crown', 75: 'the Glabimals know your name now (well, they wave)' };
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

  // Forgetting has to reach the progress that earns secrets too, or a reset ranch never refills.
  var PROGRESS = ['bg-ranch', 'bg-items', 'bg-flae-glimmer', 'bg-called', 'bg-tour', 'bg-games', 'bg-time', 'bg-visits', 'bg-last-visit', 'bg-vault', 'ff-rares'];
  function reset() {
    found = []; save();
    PROGRESS.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
    renderCount(); tiers();
  }

  function hint() {
    var left = Object.keys(REGISTRY).filter(function (id) { return !has(id); });
    if (!left.length) return toast('No hints left. You found everything.');
    var id = left[Math.floor(Math.random() * left.length)];
    toast('Hint <b>(' + REGISTRY[id].where + ')</b>: ' + REGISTRY[id].hint);
  }

  /* ---------- The ranch: Glabimals you find move in ---------- */
  var RANCH_KEY = 'bg-ranch';
  var RANCH = {
    fropo:     { name: 'Fropo',     where: 'Home' },
    babuska:   { name: 'Babuska',   where: 'About' },
    chomploot: { name: 'Chomploot', where: 'a page that doesn’t exist' },
    grungle:   { name: 'Grungle',   where: 'Don’t Click Here' },
    george:    { name: 'George',    where: 'Resume' },
    zippy:     { name: 'Zippy',     where: 'Secrets' },
    cheezo:    { name: 'Cheezo',    where: 'the Arcade' },
    flae:      { name: 'Flae',      where: 'the Vault' }
  };
  function ranch() { try { return (JSON.parse(localStorage.getItem(RANCH_KEY)) || []).filter(function (id) { return RANCH[id]; }); } catch (e) { return []; } }
  function collect(id) {
    if (!RANCH[id]) return false;
    var have = ranch();
    if (have.indexOf(id) !== -1) return false;
    have.push(id);
    try { localStorage.setItem(RANCH_KEY, JSON.stringify(have)); } catch (e) {}
    toast('🏠 <b>' + RANCH[id].name + '</b> moved into your ranch! (' + have.length + '/' + Object.keys(RANCH).length + ')');
    find('r_' + id);
    if (have.length === Object.keys(RANCH).length) {
      setTimeout(function () { toast('🏡 Everyone’s home. <b>Full ranch.</b> Go say hi on the Glabimals page.'); }, 1800);
      find('fullranch');
    }
    return true;
  }

  /* Things you can carry (just the Glimmerstone, for now) */
  var ITEMS_KEY = 'bg-items';
  function items() { try { return JSON.parse(localStorage.getItem(ITEMS_KEY)) || []; } catch (e) { return []; } }
  function hasItem(id) { return items().indexOf(id) !== -1; }
  function giveItem(id) { var it = items(); if (it.indexOf(id) === -1) { it.push(id); try { localStorage.setItem(ITEMS_KEY, JSON.stringify(it)); } catch (e) {} } }
  function useItem(id) { var it = items().filter(function (x) { return x !== id; }); try { localStorage.setItem(ITEMS_KEY, JSON.stringify(it)); } catch (e) {} }
  function flaeGlimmer(on) {
    try { if (on) localStorage.setItem('bg-flae-glimmer', '1'); return localStorage.getItem('bg-flae-glimmer') === '1'; } catch (e) { return false; }
  }

  window.Secrets = { ranch: ranch, collect: collect, ranchInfo: RANCH, hasItem: hasItem, giveItem: giveItem, useItem: useItem, flaeGlimmer: flaeGlimmer, find: find, has: has, count: count, total: total, toast: toast, reset: reset, hint: hint, registry: REGISTRY, retro: function (on) { setRetro(on); } };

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
  /* ---------- Keyboard: typed words ---------- */

  var vimCount = 0;
  var smashKeys = [];
  function showShortcuts() {
    var d = document.querySelector('.shortcuts');
    if (!d) {
      d = document.createElement('dialog');
      d.className = 'shortcuts';
      d.setAttribute('aria-label', 'Keyboard shortcuts');
      d.innerHTML = '<h2>Keyboard shortcuts</h2><dl>' +
        '<dt><kbd>?</kbd></dt><dd>This list</dd>' +
        '<dt><kbd>`</kbd></dt><dd>The terminal</dd>' +
        '<dt><kbd>j</kbd> <kbd>k</kbd></dt><dd>Scroll down and up, like a programmer</dd>' +
        '<dt><kbd>Esc</kbd></dt><dd>Close things, escape 1998</dd>' +
        '<dt>Words</dt><dd>Type some. Anywhere. You’ll see.</dd>' +
        '</dl><p class="muted">There are more. I’m not listing them. That’s the whole point.</p><button class="store-btn" type="button">Got it</button>';
      document.body.appendChild(d);
      d.querySelector('button').addEventListener('click', function () { d.close(); });
      d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    }
    if (!d.open) d.showModal();
    find('shortcuts');
  }
  // A typed word waits a beat (or a space) before it counts, so "book" is never "boo".
  var typed = '', lastKey = 0, pendW = '', pendT;
  function sayWord() { clearTimeout(pendT); if (pendW) { var w = pendW; pendW = ''; typed = ''; WORDS[w](); } }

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
    sudo:  function () { toast('Nice try. You’re not the boss of this website.'); find('sudo'); }
  };

  /* Type a Glabimal's name and it pops up to say hi. */
  var GLABS = {
    fropo: 'you rang?', zippy: 'bzzt! already here!', grungle: '…what.', flae: 'hi!! careful, I’m warm',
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
    var got = called.filter(function (n) { return GLABS[n]; }).length, all = Object.keys(GLABS).length;
    if (got >= all) find('rollcall');
    else if (got > 1 && !has('rollcall')) toast('Roll call: ' + got + '/' + all);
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
  WORDS.snow = function () { rain(['❄', '❅', '❆'], 60, 'snowflake', 6000); toast('❄ It’s snowing. Here. Somebody call the news.'); find('snow'); };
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
  WORDS.rawr = function () {
    if (!document.body) return;
    var d = document.createElement('div'); d.className = 'dino'; d.innerHTML = '<span>🦖</span>';
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 6500);
    toast('🦖 RAWR. (It means “hello” in dinosaur.)');
    find('rawr');
  };
  /* ---------- The UFO: scrolls you up, beams the logo away, brings it back (eventually) ---------- */
  var ufoBusy = false;
  var UFO_SVG = '<svg viewBox="0 0 84 44" aria-hidden="true">' +
    '<ellipse class="ufo-dome" cx="42" cy="17" rx="15" ry="14"/>' +
    '<g class="ufo-alien"><ellipse cx="42" cy="17" rx="6.5" ry="7" fill="#8fd16a"/><ellipse cx="39.4" cy="16" rx="1.6" ry="2.3" fill="#1b1f16"/><ellipse cx="44.6" cy="16" rx="1.6" ry="2.3" fill="#1b1f16"/><path d="M37 9 L35 4 M47 9 L49 4" stroke="#8fd16a" stroke-width="1.6" stroke-linecap="round"/><circle cx="35" cy="4" r="1.5" fill="#d4a017"/><circle cx="49" cy="4" r="1.5" fill="#d4a017"/></g>' +
    '<ellipse cx="42" cy="28" rx="40" ry="10" fill="#8d96a0"/><ellipse cx="42" cy="25.5" rx="38" ry="6" fill="#c4cbd2"/>' +
    '<ellipse cx="42" cy="33" rx="14" ry="3.5" fill="#5d6570"/>' +
    '<g class="ufo-lights"><circle cx="12" cy="28" r="2.4"/><circle cx="25" cy="30.5" r="2.4"/><circle cx="42" cy="31.5" r="2.4"/><circle cx="59" cy="30.5" r="2.4"/><circle cx="72" cy="28" r="2.4"/></g></svg>';
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function fly(el, frames, ms, ease) {
    return el.animate(frames, { duration: ms, easing: ease || 'ease-in-out', fill: 'forwards' }).finished.catch(function () {});
  }
  function scrollHome() {
    if (scrollY < 4) return Promise.resolve();
    toast('📡 Something is approaching your logo. Taking you there.');
    scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
    return new Promise(function (res) {
      var t0 = Date.now();
      (function check() { if (scrollY < 4 || Date.now() - t0 > 1600) res(); else requestAnimationFrame(check); })();
    });
  }
  WORDS.ufo = function () {
    if (!document.body || ufoBusy) return;
    ufoBusy = true;
    find('ufo');
    var logo = document.querySelector('.logo');
    var gone = !logo || logo.style.visibility === 'hidden' || !logo.offsetWidth;
    if (logo) logo.classList.add('ufo-held');
    scrollHome().then(function () { return gone ? ufoNoLogo(logo) : ufoAbduct(logo); })
      .catch(function () {}).then(function () { ufoBusy = false; if (logo) logo.classList.remove('ufo-held'); });
  };

  function makeShip() {
    var s = document.createElement('div');
    s.className = 'ufo';
    s.innerHTML = '<div class="ufo-beam"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ufo-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="ufo-g1"/><stop offset=".8" class="ufo-g2"/><stop offset="1" class="ufo-g3"/></linearGradient></defs><polygon points="34,0 66,0 100,100 0,100" fill="url(#ufo-g)"/></svg></div><button class="ufo-ship" type="button" aria-label="A flying saucer. Click it.">' + UFO_SVG + '</button>';
    document.body.appendChild(s);
    return s;
  }
  // Where the saucer hovers: centered over the logo, belly just above it.
  function hoverSpot(logo) {
    var r = logo.getBoundingClientRect(), on = logo.querySelector('.lv.on');
    var t = on ? on.getBoundingClientRect() : r;
    if (!t.width) t = r;
    // r stays the logo's box (what moves); the saucer lines up with the letters you can see.
    var mid = t.left + t.width / 2;
    return { x: mid - 42, y: Math.max(-12, t.top - 40), r: { left: mid - t.width / 2, width: t.width, top: t.top, bottom: t.bottom, height: t.height }, box: r };
  }
  function beam(ship, on, r, hy) {
    var b = ship.querySelector('.ufo-beam');
    if (on) {
      b.style.height = Math.max(40, r.bottom - hy - 34 + 16) + 'px';
      b.style.width = Math.max(90, r.width + 36) + 'px';
    }
    return fly(b, on ? [{ transform: 'translateX(-50%) scaleY(0)', opacity: 0 }, { transform: 'translateX(-50%) scaleY(1)', opacity: 1 }]
                     : [{ transform: 'translateX(-50%) scaleY(1)', opacity: 1 }, { transform: 'translateX(-50%) scaleY(0)', opacity: 0 }], 320, 'ease-out');
  }

  function ufoNoLogo(logo) {
    var ship = makeShip(), hx = innerWidth * .2, hy = 10;
    if (logo) { var h = hoverSpot(logo); hx = h.x; hy = h.y; }
    return fly(ship, [{ transform: 'translate(' + (innerWidth + 60) + 'px,' + (hy - 30) + 'px)' }, { transform: 'translate(' + hx + 'px,' + hy + 'px)' }], 1300, 'cubic-bezier(.2,.8,.3,1)')
      .then(function () { ship.classList.add('hovering'); return wait(900); })
      .then(function () { toast('🛸 The UFO came for your logo. Someone already broke it. It looks disappointed.'); return wait(900); })
      .then(function () { ship.classList.remove('hovering'); return fly(ship, [{ transform: 'translate(' + hx + 'px,' + hy + 'px)' }, { transform: 'translate(' + (hx - 60) + 'px,-140px)' }], 700, 'ease-in'); })
      .then(function () { ship.remove(); });
  }

  function ufoAbduct(logo) {
    var calmMode = calm();
    var ship = makeShip(), spot = hoverSpot(logo), hx = spot.x, hy = spot.y, r = spot.r, box = spot.box;
    logo.style.transformOrigin = (r.left + r.width / 2 - box.left) + 'px ' + (r.top + r.height / 2 - box.top) + 'px';
    function settle() { logo.getAnimations().forEach(function (a) { a.cancel(); }); logo.style.pointerEvents = ''; logo.style.transformOrigin = ''; }
    var at = 'translate(' + hx + 'px,' + hy + 'px)';
    var phase = 'arrive', spooked = false, logoAnim = null;
    var btn = ship.querySelector('.ufo-ship');
    btn.addEventListener('click', function () {
      if (phase === 'grab' && !spooked) {
        spooked = true;
        if (logoAnim) logoAnim.cancel();
        return;
      }
      btn.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg)' }, { transform: 'rotate(10deg)' }, { transform: 'rotate(0)' }], { duration: 400 });
    });
    function cx() { return 'translate(' + (hx + 42 - (r.left + r.width / 2)) + 'px,' + (hy + 26 - (r.top + r.height / 2)) + 'px)'; }

    if (calmMode) {
      logo.style.transition = 'opacity .6s';
      ship.style.transform = at;
      logo.style.opacity = '0';
      toast('🛸 Your logo has been abducted.');
      return wait(2600).then(function () {
        logo.style.opacity = '';
        logo.style.transformOrigin = '';
        ship.remove();
        toast('The logo has been returned. It doesn’t want to talk about it.');
        tally();
      });
    }

    return fly(ship, [
      { transform: 'translate(' + (innerWidth + 90) + 'px,' + (hy + 60) + 'px) rotate(-8deg)' },
      { transform: 'translate(' + (hx + 70) + 'px,' + (hy - 8) + 'px) rotate(6deg)', offset: .75 },
      { transform: at + ' rotate(0)' }
    ], 1500, 'cubic-bezier(.25,.8,.35,1)')
      .then(function () { ship.classList.add('hovering'); return beam(ship, true, r, hy); })
      .then(function () {
        phase = 'grab';
        logo.style.pointerEvents = 'none';
        // A nervous wobble, then up it goes.
        return fly(logo, [{ transform: 'rotate(0)' }, { transform: 'rotate(-4deg) translateY(-2px)' }, { transform: 'rotate(4deg) translateY(-4px)' }, { transform: 'rotate(-3deg) translateY(-6px)' }, { transform: 'rotate(0) translateY(-6px)' }], 700);
      })
      .then(function () {
        if (spooked) return;
        logoAnim = logo.animate([
          { transform: 'translateY(-6px)', opacity: 1 },
          { transform: 'translateY(-18px) rotate(-8deg) scale(.9)', opacity: 1, offset: .35 },
          { transform: cx() + ' rotate(25deg) scale(.12)', opacity: 0 }
        ], { duration: 1500, easing: 'cubic-bezier(.5,0,.75,1)', fill: 'forwards' });
        return logoAnim.finished.catch(function () {});
      })
      .then(function () {
        if (spooked) return rescue();
        phase = 'gone';
        ship.querySelector('.ufo-ship').animate([{ transform: 'scale(1,1)' }, { transform: 'scale(1.12,.86)' }, { transform: 'scale(.94,1.08)' }, { transform: 'scale(1,1)' }], { duration: 420 });
        return beam(ship, false).then(function () { return wait(350); }).then(getaway);
      });

    // You clicked the saucer mid-beam. It panics and drops the logo.
    function rescue() {
      phase = 'spooked';
      ship.classList.remove('hovering');
      ship.classList.add('spooked');
      beam(ship, false);
      toast('👽 You spooked it! It dropped the logo and ran.');
      find('encounter');
      fly(logo, [{ transform: 'translateY(-14px)' }, { transform: 'translateY(4px)', offset: .6 }, { transform: 'translateY(-3px)', offset: .8 }, { transform: 'none' }], 600, 'ease-in');
      return fly(ship, [{ transform: at }, { transform: 'translate(' + (hx - 10) + 'px,' + (hy - 6) + 'px) rotate(-12deg)', offset: .2 }, { transform: 'translate(' + (innerWidth + 120) + 'px,-160px) rotate(20deg)' }], 900, 'ease-in')
        .then(function () { ship.remove(); settle(); });
    }

    function getaway() {
      ship.classList.remove('hovering');
      var scorch = document.createElement('div');
      scorch.className = 'ufo-scorch';
      scorch.style.left = (r.left + scrollX + r.width / 2) + 'px';
      scorch.style.top = (r.top + scrollY + r.height / 2) + 'px';
      scorch.innerHTML = '<span>logo was here</span>';
      document.body.appendChild(scorch);
      toast('🛸 Your logo has been abducted.');
      return fly(ship, [{ transform: at }, { transform: 'translate(' + (hx + 20) + 'px,' + (hy + 6) + 'px)', offset: .25 }, { transform: 'translate(-140px,-120px) rotate(-14deg)' }], 650, 'cubic-bezier(.6,0,.9,.4)')
        .then(function () { phase = 'away'; return wait(2600); })
        .then(function () {
          // It's back. From the other side, obviously.
          return fly(ship, [{ transform: 'translate(-140px,-120px) rotate(10deg)' }, { transform: at + ' rotate(0)' }], 1100, 'cubic-bezier(.2,.8,.3,1)');
        })
        .then(function () { ship.classList.add('hovering'); return beam(ship, true, r, hy); })
        .then(function () {
          // Returned upside down. Of course it was.
          var down = fly(logo, [{ transform: cx() + ' rotate(180deg) scale(.12)', opacity: 0 }, { transform: 'translateY(-10px) rotate(180deg) scale(1)', opacity: 1, offset: .8 }, { transform: 'rotate(180deg)', opacity: 1 }], 1000, 'ease-out');
          fly(scorch, [{ opacity: 1 }, { opacity: 0 }], 900).then(function () { scorch.remove(); });
          return down;
        })
        .then(function () { return beam(ship, false); })
        .then(function () {
          ship.classList.remove('hovering');
          return fly(ship, [{ transform: at }, { transform: 'translate(' + (innerWidth + 120) + 'px,-180px) rotate(18deg)' }], 700, 'ease-in');
        })
        .then(function () {
          ship.remove();
          return wait(900);
        })
        .then(function () {
          return fly(logo, [{ transform: 'rotate(180deg)' }, { transform: 'rotate(170deg)' }, { transform: 'rotate(190deg)' }, { transform: 'rotate(-20deg) translateY(-8px)', offset: .7 }, { transform: 'rotate(6deg)', offset: .85 }, { transform: 'rotate(0)' }], 900, 'ease-in-out');
        })
        .then(function () {
          settle();
          toast('The logo has been returned. It doesn’t want to talk about it.');
          tally();
        });
    }
  }
  function tally() {
    var n = 0;
    try { n = +(localStorage.getItem('bg-ufo') || 0) + 1; localStorage.setItem('bg-ufo', n); } catch (e) {}
    if (n >= 3) setTimeout(function () { find('frequent'); }, 1200);
  }
  WORDS.zoom = function () {
    if (!calm()) page().animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 1600, easing: 'ease-in-out' });
    toast('🔍 ENHANCE.');
    find('zoom');
  };
  WORDS.rain = function () { storm(); toast('🌧 Beach day cancelled.'); find('rain'); };
  /* A real rain shower: slanted streaks that splash at the bottom of the screen. */
  function storm() {
    if (!document.body || calm() || document.querySelector('.storm')) return;
    var c = document.createElement('canvas'), x = c.getContext('2d');
    if (!x) return;
    c.className = 'storm';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var dpr = Math.min(devicePixelRatio || 1, 2), W, H;
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var light = root.dataset.theme === 'light';
    var ink = light ? '64,92,128' : '178,204,232', wind = 0.16, DUR = 5600;
    var drops = [], splats = [], t0 = performance.now(), last = t0;
    function spawn(k) {
      for (var i = 0; i < k; i++) {
        var z = 0.35 + Math.random() * 0.65;
        drops.push({ x: Math.random() * (W + H * wind), y: -30 - Math.random() * 60, z: z, v: 700 + z * 700, len: 10 + z * 20, floor: H - Math.random() * 10 * z });
      }
    }
    function frame(now) {
      var dt = Math.min((now - last) / 1000, 0.05), age = now - t0; last = now;
      // Ease in, pour, ease out.
      var amt = age < 900 ? age / 900 : age > DUR - 1400 ? Math.max(0, (DUR - age) / 1400) : 1;
      if (age < DUR) spawn(Math.round(amt * (W / 1280) * 9 + amt * 2));
      x.clearRect(0, 0, W, H);
      x.fillStyle = 'rgba(' + (light ? '60,80,110' : '8,14,24') + ',' + (0.14 * amt) + ')';
      x.fillRect(0, 0, W, H);
      x.lineCap = 'round';
      for (var i = drops.length - 1; i >= 0; i--) {
        var d = drops[i];
        d.y += d.v * dt; d.x -= d.v * wind * dt;
        if (d.y >= d.floor) {
          splats.push({ x: d.x, y: d.floor, z: d.z, t: 0, bits: [[-1, -1.6], [1, -1.4], [0.3, -2]].map(function (b) { return { x: d.x, y: d.floor, vx: b[0] * (40 + Math.random() * 40) * d.z, vy: b[1] * (60 + Math.random() * 50) * d.z }; }) });
          drops.splice(i, 1); continue;
        }
        x.strokeStyle = 'rgba(' + ink + ',' + (0.25 + d.z * 0.45) + ')';
        x.lineWidth = 0.6 + d.z * 0.9;
        x.beginPath(); x.moveTo(d.x, d.y); x.lineTo(d.x + d.len * wind, d.y - d.len); x.stroke();
      }
      for (var j = splats.length - 1; j >= 0; j--) {
        var s = splats[j]; s.t += dt;
        if (s.t > 0.45) { splats.splice(j, 1); continue; }
        var a = (1 - s.t / 0.45) * (0.35 + s.z * 0.4);
        x.strokeStyle = 'rgba(' + ink + ',' + a + ')'; x.lineWidth = 1;
        x.beginPath(); x.ellipse(s.x, s.y, 2 + s.t * 26 * s.z, 0.8 + s.t * 5 * s.z, 0, 0, Math.PI * 2); x.stroke();
        x.fillStyle = 'rgba(' + ink + ',' + a + ')';
        s.bits.forEach(function (b) { b.x += b.vx * dt; b.vy += 600 * dt; b.y += b.vy * dt; if (b.y < s.y) { x.beginPath(); x.arc(b.x, b.y, 0.6 + s.z * 0.8, 0, Math.PI * 2); x.fill(); } });
      }
      if (age < DUR || drops.length || splats.length) requestAnimationFrame(frame);
      else { removeEventListener('resize', size); c.remove(); }
    }
    requestAnimationFrame(frame);
  }
  WORDS.pizza = function () { rain(['🍕'], 30, 'snowflake pizza', 5000); toast('🍕 Pizza party. Babuska is upset you didn’t ask her.'); find('pizza'); };
  WORDS.thanks = WORDS.thankyou = function () { toast('You’re welcome! (For what? Doesn’t matter.)'); find('thanks'); };
  WORDS.lol = function () {
    if (!calm()) page().animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }, { transform: 'translateY(-4px)' }, { transform: 'translateY(0)' }], { duration: 500, iterations: 2 });
    toast('😂 Glad one of us is having fun.');
    find('lol');
  };
  WORDS.party = function () { sparkle(); setTimeout(sparkle, 350); setTimeout(sparkle, 700); toast('🎉 PARTY. (Type “dance” for the afterparty.)'); find('party'); };
  function setTheme(t) { root.dataset.theme = t; try { localStorage.setItem('theme', t); } catch (e) {} find('voice'); }
  WORDS.dark = function () { setTheme('dark'); toast('🌙 As you wish.'); };
  WORDS.light = function () { setTheme('light'); toast('☀️ As you wish.'); };
  WORDS.adopt = function () { toast('🏠 Heading to the adoption center…'); setTimeout(function () { location.href = '/pet/'; }, 700); };
  WORDS.credits = function () {
    if (!document.body || document.querySelector('.credits-roll')) return;
    var c = document.createElement('div');
    c.className = 'credits-roll';
    c.innerHTML = '<div class="credits-inner">' +
      '<h2>bglabman.github.io</h2><p class="muted">A website in one act</p>' +
      '<h3>Starring</h3><p>Fropo · Zippy · Grungle · Flae<br>Chomploot · Babuska · Cheezo · George</p>' +
      '<h3>Written, directed and over-engineered by</h3><p>Ben Glabman</p>' +
      '<h3>Catering</h3><p>Babuska (soup)</p><h3>Stunt bush</h3><p>George</p><h3>Light cord</h3><p>Itself</p>' +
      '<h3>Special thanks</h3><p>You, for clicking on everything</p>' +
      '<p class="muted">No Glabimals were harmed in the making of this website.<br>Several were petted excessively.</p>' +
      '<p class="muted">(click anywhere to skip)</p></div>';
    document.body.appendChild(c);
    function end() { c.remove(); }
    c.addEventListener('click', end);
    setTimeout(end, 16000);
    find('credits');
  };
  WORDS.hacker = function () {
    if (!Secrets.terminal || !Secrets.termPrint) { toast('I’m in.'); find('hacker'); return; }
    Secrets.terminal(true);
    var lines = ['Bypassing firewall…', 'Decrypting mainframe…', 'Reticulating splines…', 'Downloading more RAM…', 'Enhancing…', '<b>ACCESS GRANTED.</b>', 'You now have full access to: a personal website. Use this power wisely.'];
    lines.forEach(function (l, i) { setTimeout(function () { Secrets.termPrint(l); }, 350 * (i + 1)); });
    find('hacker');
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
    var etag = (e.target && e.target.tagName) || '';
    var typing = /INPUT|TEXTAREA|SELECT/.test(etag);
    if (!typing && e.key.length === 1) {
      var tnow = Date.now();
      smashKeys = smashKeys.filter(function (k) { return tnow - k.t < 1500; });
      smashKeys.push({ k: e.key.toLowerCase(), t: tnow });
      var distinct = {}; smashKeys.forEach(function (k) { distinct[k.k] = 1; });
      if (Object.keys(distinct).length >= 12) { smashKeys = []; if (find('smash')) setTimeout(function () { toast('asdfjkl; (Are you okay?)'); }, 500); }
    }
    if (!typing && document.querySelector('.site-footer')) {
      if (e.key === '?') { showShortcuts(); }
      if ((e.key === 'j' || e.key === 'k') && !e.metaKey && !e.ctrlKey) {
        scrollBy({ top: e.key === 'j' ? 90 : -90, behavior: calm() ? 'auto' : 'smooth' });
        if (++vimCount === 10 && find('vim')) setTimeout(function () { toast(':wq'); }, 600);
      }
    }

    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    var tag = (e.target && e.target.tagName) || '';
    if ((e.metaKey || e.ctrlKey) && key === 'a' && !/INPUT|TEXTAREA|SELECT/.test(tag)) {
      if (find('selectall')) setTimeout(function () { toast('Selecting everything? Bold. Respect.'); }, 600);
      return;
    }
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (Date.now() - lastKey > 2000) typed += '|';
    lastKey = Date.now();
    if (/^[a-z]$/.test(key)) {
      clearTimeout(pendT); pendW = '';
      typed = (typed + key).slice(-24);
      var letters = typed.replace(/\|/g, '');
      for (var w in WORDS) {
        if (letters.slice(-w.length) !== w) continue;
        for (var n = w.length, i = typed.length; n && i--;) if (typed[i] !== '|') n--;
        if (i > 0 && typed[i - 1] !== '|') continue;
        pendW = w; pendT = setTimeout(sayWord, 700); break;
      }
    } else if (key.length === 1 || key === 'Enter') { sayWord(); typed += '|'; }
  });

  /* ---------- Copying ---------- */

  document.addEventListener('copy', function () {
    if (find('copycat')) setTimeout(function () { toast('Plagiarism detected. (It’s fine. Take whatever you want.)'); }, 600);
  });
  // The ranch's Glabimals sleep between midnight and 5am.
  window.Secrets.isNight = new Date().getHours() < 5;

  /* ---------- Some anger ---------- */

  var rageClicks = [];
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a, button, input, label, select, textarea, canvas, video, .term, dialog, .ranch')) return;
    var now = Date.now();
    rageClicks = rageClicks.filter(function (t) { return now - t < 2500; });
    rageClicks.push(now);
    if (rageClicks.length >= 8) {
      rageClicks = [];
      if (find('rage')) setTimeout(function () { toast('Everything okay? Do you want to talk about it?'); }, 600);
    }
  });

  /* ---------- Shaking and leaving ---------- */

  var lastX = null, lastDir = 0, flips = [];
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    if (lastX !== null) {
      var dx = e.clientX - lastX;
      if (Math.abs(dx) > 12) {
        var dir = dx > 0 ? 1 : -1;
        if (dir !== lastDir) {
          var now = Date.now();
          flips = flips.filter(function (t) { return now - t < 1200; });
          flips.push(now);
          if (flips.length >= 12 && find('shake')) setTimeout(function () { toast('Whoa. Easy. Everything’s fine.'); }, 500);
          lastDir = dir;
        }
      }
    }
    lastX = e.clientX;
  });

  document.addEventListener('contextmenu', function () {
    if (find('context')) setTimeout(function () { toast('Right-clicking? Looking for something? (It’s probably a secret.)'); }, 300);
  });

  var exited = false;
  document.addEventListener('mouseout', function (e) {
    if (exited || e.relatedTarget || e.clientY > 0) return;
    exited = true;
    toast('Leaving so soon? (Kidding. Go wherever you want.)');
    find('exit');
  });

  /* ---------- Triple-clicks, loyalty, and the grand tour ---------- */

  document.addEventListener('click', function (e) {
    if (e.detail === 3 && !(e.target.closest && e.target.closest('button, a, input, canvas, .ranch'))) {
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
        sessionStorage.setItem('bg-counted', '1');
        if (Date.now() - (Number(localStorage.getItem('bg-last-visit')) || 0) > 6e5) {
          localStorage.setItem('bg-visits', ++visits);
          localStorage.setItem('bg-last-visit', Date.now());
          if (visits > 1 && visits < 5 && count()) setTimeout(function () { toast('👋 Welcome back! Visit ' + visits + ' of 5.'); }, 1500);
        }
      }
      if (visits >= 5) find('regular');
    } catch (e) {}
    var TOUR = ['/', '/about/', '/glabimals/', '/games/', '/cv/', '/secrets.html', '/vault/'];
    try {
      var path = location.pathname.replace(/index\.html$/, '').replace(/^\/secrets$/, '/secrets.html');
      var toured = JSON.parse(localStorage.getItem('bg-tour')) || [];
      if (TOUR.indexOf(path) !== -1 && toured.indexOf(path) === -1) { toured.push(path); localStorage.setItem('bg-tour', JSON.stringify(toured)); }
      if (TOUR.every(function (t) { return toured.indexOf(t) !== -1; })) find('grandtour');
    } catch (e) {}
  }

  /* ---------- Hard Copy: print any page (or just open the dialog) ---------- */
  addEventListener('beforeprint', function () { find('print'); });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && (e.key === 'p' || e.key === 'P')) find('print');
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
  console.log('There are ' + total() + ' secrets on this site. Stuck? Type hint() and press enter.');
  window.hint = function () { hint(); return 'Look at the page.'; };

  function wire() {
  /* ---------- Items lying around (the Glimmerstone) ---------- */
  document.querySelectorAll('[data-item]').forEach(function (el) {
    var id = el.dataset.item;
    if (hasItem(id) || (id === 'glimmerstone' && flaeGlimmer())) { el.remove(); return; }
    el.addEventListener('click', function () {
      giveItem(id);
      toast('✨ You picked up a <b>Glimmerstone</b>. Someone warm on the ranch might like it.');
      find('stone');
      el.classList.add('picked');
      setTimeout(function () { el.remove(); }, 700);
    });
  });

  /* ---------- Glabimals hiding around the site ---------- */
  document.querySelectorAll('[data-glab-hide]').forEach(function (el) {
    var id = el.dataset.glabHide, stay = el.hasAttribute('data-stay');
    if (ranch().indexOf(id) !== -1) { if (!stay) el.remove(); return; }
    var inner = el.querySelector('.glab-inner') || el;
    if (el.hasAttribute('data-runner')) {
      var img = el.querySelector('img'), f = 0, stepper;
      var run = function () {
        if (!el.isConnected || el.classList.contains('caught')) return;
        el.classList.remove('running'); void el.offsetWidth; el.classList.add('running');
        clearInterval(stepper);
        stepper = setInterval(function () { img.src = '/assets/glab/' + id + '_' + (f++ % 2 ? 3 : 2) + '.png'; }, 120);
        setTimeout(function () { clearInterval(stepper); }, 2700);
        setTimeout(run, 6000 + Math.random() * 4000);
      };
      setTimeout(run, 2500 + Math.random() * 2000);
    }
    el.addEventListener('click', function () {
      if (ranch().indexOf(id) !== -1) return;
      if (el.hasAttribute('data-runner')) {
        var tr = getComputedStyle(el).transform;
        el.classList.add('caught'); el.classList.remove('running'); el.style.transform = tr;
      }
      collect(id);
      if (stay) return;
      inner.classList.add('moving-out');
      setTimeout(function () { el.remove(); }, 950);
    });
  });

  /* ---------- Cyclers: click text, it changes, the last line is a secret ---------- */
  /* Hover the music: notes float out. Hover GLABIMALS: one jumps out. */
  var noteHovers = 0;
  try { noteHovers = Number(sessionStorage.getItem('bg-jam')) || 0; } catch (e) {}
  document.querySelectorAll('[data-hover="notes"]').forEach(function (el) {
    el.addEventListener('pointerenter', function (e) {
      var r = el.getBoundingClientRect();
      if (!calm()) for (var i = 0; i < 6; i++) (function (i) {
        setTimeout(function () {
          var n = document.createElement('span');
          n.className = 'hover-note';
          n.textContent = ['♪', '♫', '♬', '♩'][Math.floor(Math.random() * 4)];
          n.style.left = (r.left + scrollX + Math.random() * r.width) + 'px';
          n.style.top = (r.top + scrollY - 6) + 'px';
          n.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px');
          n.style.fontSize = (16 + Math.random() * 12) + 'px';
          document.body.appendChild(n);
          setTimeout(function () { n.remove(); }, 1600);
        }, i * 110);
      })(i);
      try { sessionStorage.setItem('bg-jam', noteHovers + 1); } catch (e) {}
      if (++noteHovers === 4 && find('jam')) setTimeout(function () { toast('♫ Jam session. Hear the real stuff on Spotify.'); }, 500);
    });
  });
  var GLAB_IDS = ['fropo', 'zippy', 'grungle', 'flae', 'chomploot', 'babuska', 'cheezo', 'george'];
  document.querySelectorAll('[data-hover="glab"]').forEach(function (el) {
    var busy = false;
    el.addEventListener('pointerenter', function (e) {
      if (busy) return;
      busy = true;
      var r = el.getBoundingClientRect();
      var g = document.createElement('img');
      g.className = 'jump-glab';
      g.alt = '';
      g.src = '/assets/glab/' + GLAB_IDS[Math.floor(Math.random() * GLAB_IDS.length)] + '_' + (Math.random() < .5 ? 2 : 9) + '.png';
      g.style.left = (r.left + scrollX + r.width / 2 - 28) + 'px';
      g.style.top = (r.top + scrollY - 46) + 'px';
      document.body.appendChild(g);
      setTimeout(function () { g.remove(); busy = false; }, calm() ? 900 : 1300);
      find('jumpout');
    });
  });

  document.querySelectorAll('[data-cycle]').forEach(function (el) {
    var lines;
    try { lines = [el.textContent].concat(JSON.parse(el.dataset.cycle)); } catch (e) { return; }
    var i = 0;
    el.addEventListener('click', function () {
      i = (i + 1) % lines.length;
      var m = 'aside' in el.dataset && /^(.*?) (\(.*\))$/.exec(lines[i]);
      if (m) {
        /* "Title (aside)": the aside is whispered smaller and never splits across lines. */
        var small = document.createElement('small');
        small.className = 'cycle-aside';
        small.textContent = m[2];
        el.replaceChildren(m[1] + ' ', small);
      } else {
        el.textContent = lines[i];
      }
      if (i === lines.length - 1 && el.dataset.secret) find(el.dataset.secret);
    });
  });

  /* ---------- Light cord: theme toggle, and what happens if you abuse it ---------- */

  var cord = document.querySelector('.cord');
  var pulls = [];
  var blackout = null;

  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return 'dark';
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
  if (logo) {
    var lvs = logo.querySelectorAll('.lv'), cur = 0, hovering = false;
    try { cur = (Number(sessionStorage.getItem('bg-logo')) || 0) % lvs.length; } catch (e) {}
    if (calm()) cur = Math.floor(Math.random() * lvs.length);
    function showLogo(i) {
      lvs.forEach(function (v, k) { v.classList.toggle('on', k === i); });
      try { sessionStorage.setItem('bg-logo', i); } catch (e) {}
    }
    showLogo(cur);
    logo.addEventListener('pointerenter', function () { hovering = true; });
    logo.addEventListener('pointerleave', function () { hovering = false; });
    if (!calm()) setInterval(function () {
      if (hovering || document.hidden || logo.classList.contains('ufo-held')) return;
      cur = (cur + 1) % lvs.length;
      showLogo(cur);
    }, 3200);
  }
  var onHome = location.pathname === '/' || location.pathname === '/index.html';
  if (logo && onHome) {
    var hits = 0, stage = logo.querySelector('.logo-stage');
    logo.addEventListener('click', function (e) {
      e.preventDefault();
      hits++;
      if (hits < 5) {
        stage.style.transform = 'rotate(' + (hits % 2 ? -1 : 1) * hits * 6 + 'deg) translateY(' + hits * 2 + 'px)';
      } else if (hits === 5) {
        shatterLogo(logo);
        find('logo');
        setTimeout(function () { toast('You broke the logo. It’ll be back when you reload.'); }, 1100);
      }
    });
  }

  /* Every logo breaks into its letters and pieces, and they all fall. */
  function shatterLogo(logo) {
    var stage = logo.querySelector('.logo-stage');
    if (calm()) { logo.style.visibility = 'hidden'; return; }
    var pieces = [];
    logo.querySelectorAll('.lv.on').forEach(function (v) {
      v.querySelectorAll('.lv4 i, svg').forEach(function (el) { pieces.push(el); });
      v.querySelectorAll('mark').forEach(function (m) {
        var r = m.getBoundingClientRect(), bar = document.createElement('span');
        bar.className = 'shard-bar';
        bar.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + (r.top + r.height * .58) + 'px;width:' + r.width + 'px;height:' + (r.height * .42) + 'px;background:' + getComputedStyle(document.documentElement).getPropertyValue('--pop');
        document.body.appendChild(bar);
        pieces.push(bar);
      });
      var walk = document.createTreeWalker(v, NodeFilter.SHOW_TEXT), texts = [];
      while (walk.nextNode()) if (!walk.currentNode.parentNode.closest('.lv4 i') && walk.currentNode.textContent.trim()) texts.push(walk.currentNode);
      texts.forEach(function (t) {
        var frag = document.createDocumentFragment();
        t.textContent.split('').forEach(function (ch) {
          var sp = document.createElement('span');
          sp.textContent = ch;
          frag.appendChild(sp);
          if (ch.trim()) pieces.push(sp);
        });
        t.parentNode.replaceChild(frag, t);
      });
    });
    var floor = innerHeight;
    pieces.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      var clone;
      if (el.classList && el.classList.contains('shard-bar')) clone = el;
      else {
        clone = el.cloneNode(true);
        var cs = getComputedStyle(el);
        ['font', 'color', 'letterSpacing', 'background', 'borderRadius', 'display', 'placeItems', 'webkitTextStroke', 'textShadow', 'boxShadow', 'padding', 'fontStyle'].forEach(function (k) { try { clone.style[k] = cs[k]; } catch (e) {} });
        if (el.tagName.toLowerCase() === 'svg') {
          var src = el.querySelectorAll('path'), dst = clone.querySelectorAll('path');
          src.forEach(function (pth, k) { var ps = getComputedStyle(pth); dst[k].setAttribute('stroke', ps.stroke); dst[k].setAttribute('stroke-width', ps.strokeWidth); dst[k].setAttribute('fill', 'none'); dst[k].setAttribute('stroke-linecap', 'round'); });
        }
        clone.style.position = 'fixed';
        clone.style.left = r.left + 'px';
        clone.style.top = r.top + 'px';
        clone.style.width = r.width + 'px';
        clone.style.height = r.height + 'px';
        clone.style.margin = '0';
        clone.style.opacity = '1';
        clone.style.lineHeight = r.height + 'px';
        document.body.appendChild(clone);
      }
      clone.classList.add('shard');
      var drop = floor - r.bottom - Math.random() * 6;
      var dx = (Math.random() * 2 - 1) * 160, rot = (Math.random() * 2 - 1) * 540;
      var anim = clone.animate([
        { transform: 'translate(0,0) rotate(0)' },
        { transform: 'translate(' + dx * .4 + 'px,-' + (20 + Math.random() * 50) + 'px) rotate(' + rot * .2 + 'deg)', offset: .18 },
        { transform: 'translate(' + dx + 'px,' + drop + 'px) rotate(' + rot + 'deg)', offset: .78 },
        { transform: 'translate(' + dx * 1.05 + 'px,' + (drop - 14) + 'px) rotate(' + rot * 1.02 + 'deg)', offset: .88 },
        { transform: 'translate(' + dx * 1.08 + 'px,' + drop + 'px) rotate(' + rot * 1.03 + 'deg)' }
      ], { duration: 1300 + Math.random() * 700, delay: i * 18 + Math.random() * 120, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' });
      anim.finished.then(function () {
        setTimeout(function () { clone.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: 'forwards' }).finished.then(function () { clone.remove(); }); }, 2600);
      });
    });
    logo.style.visibility = 'hidden';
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
