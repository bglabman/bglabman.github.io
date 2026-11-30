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
    shrink:     { name: 'Shrink Ray',          where: 'Everywhere', hint: 'Squish the browser window as narrow as it goes. (On a phone: load it sideways, then turn it upright.)' },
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
    regular:    { name: 'Regular',             where: 'Everywhere', hint: 'Come back. A lot. Ten separate visits should do it.' },
    loiter:     { name: 'Loiterer',            where: 'Everywhere', hint: 'Spend ten whole minutes on this website. Total.' },
    grandtour:  { name: 'Grand Tour',          where: 'Everywhere', hint: 'Visit every main page at least once (yes, including the Vault).' },
    rawr:       { name: 'Jurassic',            where: 'Everywhere', hint: 'Type the noise a dinosaur makes.' },
    ufo:        { name: 'Abducted',            where: 'Everywhere', hint: 'Type three letters for a flying saucer.' },
    quake:      { name: 'The Big One',         where: 'Everywhere', hint: 'It’s California. Type the thing everyone’s waiting for.' },
    balloon:    { name: '99 Balloons',         where: 'Everywhere', hint: 'Type a party decoration that floats.' },
    fireworks:  { name: 'Grand Finale',        where: 'Everywhere', hint: 'Type what goes off on the Fourth of July.' },
    zoom:       { name: 'Enhance',             where: 'Everywhere', hint: 'Type what a camera lens does.' },
    upside:     { name: 'Australia Mode',      where: 'Everywhere', hint: 'Type which way is down, but wrong. No spaces.' },
    invert:     { name: 'Negative',            where: 'Everywhere', hint: 'Type the word for swapping light and dark, photo-style.' },
    rain:       { name: 'Rainy Day',           where: 'Everywhere', hint: 'Type the weather that ruins a beach day.' },
    literal:    { name: 'Literalist',          where: 'Everywhere', hint: 'Instead of entering the famous code, just type its name.' },
    shortcuts:  { name: 'Shortcut Seeker',     where: 'Everywhere', hint: 'Press the key you press when you have a question.' },
    vim:        { name: 'Vim Brain',           where: 'Everywhere', hint: 'Scroll like a programmer: j goes down, k goes up.' },
    shake:      { name: 'Mouse Shaker',        where: 'Everywhere', hint: 'Shake your mouse like it owes you money.' },
    exit:       { name: 'Don’t Go',            where: 'Everywhere', hint: 'Head for the exit (move your mouse up off the page, toward the tabs).' },
    weekend:    { name: 'Weekend Warrior',     where: 'Everywhere', hint: 'Visit on a Saturday or a Sunday.' },
    stare:      { name: 'Staring Contest',     where: 'Everywhere', hint: 'Rest your pointer on the logo and stare. (On a phone, hold a finger on it.)' },
    pizza:      { name: 'Pizza Party',         where: 'Everywhere', hint: 'Type the best food. (It’s pizza.)' },
    thanks:     { name: 'Good Manners',        where: 'Everywhere', hint: 'Say thank you. Type it, no spaces needed.' },
    sorry:      { name: 'Apology Accepted',    where: 'Everywhere', hint: 'Apologize. Type it.' },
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
    hypno:      { name: 'Hypnotized',          where: 'Glabimals',  hint: 'Rest your pointer on the ranch and just watch them for a while. (On a phone, hold a finger on it.)' },
    // Fireflies
    firefly:    { name: 'Follow the Light',    where: 'Glabimals',  hint: 'One firefly wandered out of the Forest. It’s hanging around the bottom of the Glabimals page.' },
    queen:      { name: 'Long Live the Queen', where: 'Glabimals',  hint: 'One of the fireflies is a queen. She does not want to be in a jar.' },
    jar:        { name: 'Jar Full of Night',   where: 'Glabimals',  hint: 'Catch fifty fireflies in one Firefly Night. Wee will be very proud.' },
    rares:      { name: 'Rare Form',           where: 'Glabimals',  hint: 'There are six rare fireflies in the Forest. Catch every one. Any nights, any order.' },
    // The ranch at the top of the Glabimals page
    memory:     { name: 'Memory Lane',         where: 'Glabimals',  hint: 'The ranch sign says when it was established. Jog its memory.' },
    wander:     { name: 'Wanderlust',          where: 'Glabimals',  hint: 'The ranch sign points Elsewhere. Somebody fast has to live on the ranch to go and look.' },
    changelog:  { name: 'Patch Notes',         where: 'Glabimals',  hint: 'There’s a patch in the ranch garden. Every patch has notes.' },
    slither:    { name: 'Sssssecret',          where: 'Glabimals',  hint: 'Something in the ranch’s tall grass goes sssss. Catch it peeking.' },
    lostpost:   { name: 'The Lost Post',       where: 'Glabimals',  hint: 'The ranch fence is missing a post. Somebody knows something.' },
    monk:       { name: 'Monk Check',          where: 'Glabimals',  hint: 'Once Fropo lives on the ranch, keep asking how the monk is doing. Not after midnight; he’s asleep.' },
    plane:      { name: 'Frequent Flyer',      where: 'Glabimals',  hint: 'Once Zippy lives on the ranch, tap until it takes off. Quickly. Not after midnight.' },
    book:       { name: 'Bookworm',            where: 'Glabimals',  hint: 'Something on the ranch lives in a hole and likes to read.' },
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
  /* ---------- Keyboard: Konami code and typed words ---------- */

  var KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  var keyHist = [];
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
  var RKONAMI = ['a', 'b', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp'];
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
  WORDS.rawr = function () {
    if (!document.body) return;
    var d = document.createElement('div'); d.className = 'dino'; d.innerHTML = '<span>🦖</span>';
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 6500);
    toast('🦖 RAWR. (It means “hello” in dinosaur.)');
    find('rawr');
  };
  WORDS.ufo = function () {
    var logo = document.querySelector('.logo');
    if (!document.body) return;
    var u = document.createElement('div'); u.className = 'ufo'; u.innerHTML = '<span class="ufo-ship">🛸</span><span class="ufo-beam"></span>';
    document.body.appendChild(u);
    if (logo) setTimeout(function () { logo.classList.add('abducted'); }, 1400);
    setTimeout(function () { u.remove(); if (logo) logo.classList.remove('abducted'); toast('The logo has been returned. It doesn’t want to talk about it.'); }, 5200);
    find('ufo');
  };
  WORDS.quake = WORDS.earthquake = function () {
    if (!calm()) page().animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(-12px,6px) rotate(-1deg)' }, { transform: 'translate(10px,-8px) rotate(1deg)' }, { transform: 'translate(-8px,-4px) rotate(-.5deg)' }, { transform: 'translate(0,0) rotate(0)' }], { duration: 160, iterations: 12 });
    toast('🌎 That was a 4.2. Everyone in California barely looked up.');
    find('quake');
  };
  WORDS.balloon = WORDS.balloons = function () { rain(['🎈', '🎈', '🎈'], 24, 'heart balloon', 6000); find('balloon'); };
  WORDS.fireworks = function () {
    if (!document.body || calm()) { find('fireworks'); return; }
    var c = document.createElement('canvas'); c.className = 'fw'; c.width = innerWidth; c.height = innerHeight;
    document.body.appendChild(c);
    var g = c.getContext('2d'), parts = [], t = 0;
    function burst() {
      var x = innerWidth * (.15 + Math.random() * .7), y = innerHeight * (.15 + Math.random() * .4), h = Math.random() * 360;
      for (var i = 0; i < 60; i++) { var a = Math.random() * 6.283, v = 2 + Math.random() * 5; parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 60 + Math.random() * 30, h: h }); }
    }
    (function frame() {
      if (t % 25 === 0 && t < 150) burst();
      g.clearRect(0, 0, c.width, c.height);
      parts.forEach(function (p) { p.vy += .06; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.life--; g.fillStyle = 'hsla(' + p.h + ',95%,60%,' + Math.max(p.life / 90, 0) + ')'; g.fillRect(p.x, p.y, 3, 3); });
      parts = parts.filter(function (p) { return p.life > 0; });
      if (++t < 260) requestAnimationFrame(frame); else c.remove();
    })();
    find('fireworks');
  };
  WORDS.zoom = function () {
    if (!calm()) page().animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 1600, easing: 'ease-in-out' });
    toast('🔍 ENHANCE.');
    find('zoom');
  };
  WORDS.upsidedown = function () { page().classList.toggle('upside'); find('upside'); };
  WORDS.invert = function () { root.classList.toggle('inverted'); find('invert'); };
  WORDS.rain = function () { rain(['💧', '|', '❘'], 70, 'raindrop', 3000); toast('🌧 Beach day cancelled.'); find('rain'); };
  WORDS.konami = function () { toast('That’s… not how the code works. But I respect the confidence.'); find('literal'); };
  WORDS.pizza = function () { rain(['🍕'], 30, 'snowflake pizza', 5000); toast('🍕 Pizza party. Babuska is upset you didn’t ask her.'); find('pizza'); };
  WORDS.thanks = WORDS.thankyou = function () { toast('You’re welcome! (For what? Doesn’t matter.)'); find('thanks'); };
  WORDS.sorry = function () { toast('It’s okay. I forgive you. (What did you do?)'); find('sorry'); };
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
      '<h3>Starring</h3><p>Wee · Fropo · Zippy · Grungle · Flae<br>Chomploot · Babuska · Cheezo · George</p>' +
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
  WORDS.abracadabra = function () {
    var names = Object.keys(GLABS).filter(function (n) { return n !== 'wee'; });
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
    if (!/^(Shift|CapsLock|Control|Alt|Meta)$/.test(key)) {
      keyHist = keyHist.concat(key).slice(-10);
      if (keyHist.join() === RKONAMI.join()) { keyHist = []; toast('ɘboɔ imɒnoʞ ɘʜT. Nothing happened, but backwards.'); find('ekonami'); }
      if (keyHist.join() === KONAMI.join()) { keyHist = []; setRetro(!root.classList.contains('retro')); find('konami'); }
    }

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
      if (e.data.type === 'bye') { delete others[e.data.id]; return; }
      others[e.data.id] = true;
      if (e.data.type === 'hello') bc.postMessage({ type: 'here', id: me });
      if (Object.keys(others).length >= 2 && find('tabs')) setTimeout(function () { toast('Three tabs of this website? I’m flattered.'); }, 600);
    };
    bc.postMessage({ type: 'hello', id: me });
    addEventListener('pagehide', function () { bc.postMessage({ type: 'bye', id: me }); });
  } catch (e) {}

  var widest = innerWidth;
  addEventListener('resize', function () {
    widest = Math.max(widest, innerWidth);
    if (widest >= 760 && innerWidth <= 520 && find('shrink')) setTimeout(function () { toast('Honey, I shrunk the website.'); }, 500);
  });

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

  /* ---------- Shaking, leaving, staring ---------- */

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

  function wireDwell(el, ms, secret, msg) {
    var t;
    el.addEventListener('pointerenter', function () { t = setTimeout(function () { if (find(secret)) toast(msg); }, ms); });
    el.addEventListener('pointerleave', function () { clearTimeout(t); });
  }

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
        if (Date.now() - (Number(localStorage.getItem('bg-last-visit')) || 0) > 18e5) {
          localStorage.setItem('bg-visits', ++visits);
          localStorage.setItem('bg-last-visit', Date.now());
        }
      }
      if (visits >= 10) find('regular');
      var day = new Date().getDay();
      if ((day === 0 || day === 6) && find('weekend')) setTimeout(function () { toast('Browsing personal websites on a weekend. Respect.'); }, 700);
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
  console.log('There are ' + total() + ' secrets on this site. Here’s a free one: type whisper() and press enter.');
  window.whisper = function () {
    find('console');
    return 'shhh. there are ' + (total() - count()) + ' left. try hint() if you’re stuck.';
  };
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
  var lg = document.querySelector('.logo');
  if (lg) wireDwell(lg, 4000, 'stare', 'You blinked first. (The logo doesn’t have eyes. It still won.)');
  document.querySelectorAll('[data-dwell]').forEach(function (el) {
    wireDwell(el, Number(el.dataset.dwellMs) || 5000, el.dataset.dwell, el.dataset.dwellMsg || 'You stared for a while there.');
  });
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
      if (hovering || document.hidden) return;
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
