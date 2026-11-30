/* ==========================================================================
   The Ranch (top of /glabimals/)
   A few Glabimals hang out, like they do on the Ranch in the game. They wander,
   they get happy when you tap them, and Flae is a Glimmer: the Glimmer sheet
   with four gold crosses circling it, same as the game draws one.
   Nine secrets live here. Positions are % of the ranch (x of its width, y of
   its height, measured at the feet).
   ========================================================================== */
(function () {
  'use strict';

  var ranch = document.querySelector('.ranch');
  if (!ranch) return;

  function S() { return window.Secrets || { find: function () { return false; }, toast: function () {} }; }
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var calm = function () { return still.matches; };
  var night = !!(window.Secrets && window.Secrets.isNight);
  if (night) ranch.classList.add('night');

  var SIZE = 20;            // a Glabimal's frame, % of the ranch's width
  var TALL = SIZE * 0.8;    // the same frame in % of its height (the ranch is 4:5)
  var YW = 1.25;            // 1% of height is 1.25% of width
  var BOUNDS = { x0: 12, x1: 88, y0: 39, y1: 94 };
  var WALK = [1, 2, 3];     // the game's idle_frames (0, 1, 2), 1-based here

  var CREW = [
    { id: 'fropo',     name: 'Fropo',     x: 38, y: 34, speed: 0 },
    { id: 'zippy',     name: 'Zippy',     x: 72, y: 50, speed: 15 },
    { id: 'cheezo',    name: 'Cheezo',    x: 36, y: 77, speed: 11 },
    { id: 'george',    name: 'George',    x: 84, y: 67, speed: 2.2 },
    { id: 'chomploot', name: 'Chomploot', x: 60, y: 89, speed: 4.5 },
    { id: 'flae',      name: 'Flae',      x: 54, y: 61, speed: 7 },
    { id: 'grungle',   name: 'Grungle',   x: 22, y: 88, speed: 3 },
    { id: 'babuska',   name: 'Babuska',   x: 74, y: 82, speed: 2.5 }
  ];
  // Only the Glabimals you've found around the site live here.
  var FOUND = (window.Secrets && window.Secrets.ranch) ? window.Secrets.ranch() : [];
  var GLIMMER = !!(window.Secrets && window.Secrets.flaeGlimmer && window.Secrets.flaeGlimmer());
  CREW.forEach(function (c) { if (c.id === 'flae' && GLIMMER) c.glimmer = true; });
  var ALL = CREW.slice();
  CREW = CREW.filter(function (c) { return FOUND.indexOf(c.id) !== -1; });

  // The field is wider than the original ranch art: let everyone roam what's on screen.
  var land = ranch.parentNode;
  var VIS = { x0: 0, x1: 100 };
  function measure() {
    var w = ranch.clientWidth || 1, W = land.clientWidth || w;
    var e = Math.max(0, (W - w) / 2 / w * 100);
    VIS.x0 = -e; VIS.x1 = 100 + e;
    BOUNDS.x0 = Math.max(-140, VIS.x0 + 8);
    BOUNDS.x1 = Math.min(240, VIS.x1 - 8);
  }
  measure();
  addEventListener('resize', measure);

  var LINES = {
    fropo:     ['Same rock, same moss.', 'Fropo remains unbothered.', '…'],
    zippy:     ['bzzt!', 'HI! Okay, I have to run somewhere.', 'BZZT.'],
    cheezo:    ['Fastest one on the ranch. I checked.', 'A lap in six seconds. Nobody timed it. I did.', '*purr* (competitively)'],
    george:    ['*rustle*', 'Hello. I am George. I am a bush.', 'That is everything.'],
    chomploot: ['*creak*', 'Do not open me.', 'Come closer. Closer. No reason.'],
    flae:      ['✨ I’m a Glimmer. Don’t make it weird.', 'Rare AND warm.', 'Here. Have a Glimmerstone.'],
    grungle:   ['…what.', 'I’m not brooding. I’m thinking. Loudly.', 'Smells fine to me.'],
    babuska:   ['Finally you visit.', 'You look thin. Babuska made soup.', 'Sit. Eat. Then you can go.']
  };
  var MONK = ['…', 'Fropo is meditating.', 'Fropo has made peace with everything.', 'The monk is doing great, thanks for asking.'];
  var ANSWERS = {
    fropo:     'Yes. Or no. Fropo has made peace with both.',
    zippy:     'NO! Wait. YES! Gotta go.',
    cheezo:    'Asked and answered in six seconds. Yes.',
    george:    'I am a bush. But also: yes.',
    chomploot: 'Open me and find out. (Don’t.)',
    flae:      'Outlook: hot. ✨',
    grungle:   'No. (Ask again later. Still no.)',
    babuska:   'Yes. Now eat something.'
  };

  function src(c, f) { return '/assets/glab/' + c.id + (c.glimmer ? '_glimmer' : '') + '_' + f + '.png'; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  var byId = {};

  /* ---------- Build the Glabimals ---------- */
  CREW.forEach(function (c, i) {
    if (c.speed) c.x = clamp(c.x + (i % 2 ? 1 : -1) * rand(0, 40), BOUNDS.x0, BOUNDS.x1);
    byId[c.id] = c;
    c.el = document.createElement('button');
    c.el.type = 'button';
    c.el.className = 'critter';
    c.el.setAttribute('aria-label', c.glimmer ? c.name + '. A Glimmer!' : c.name);
    c.el.innerHTML = '<span class="critter-body"><img alt="" width="108" height="108" draggable="false"></span>';
    c.body = c.el.firstChild;
    c.img = c.body.firstChild;
    c.frame = 0;
    c.taps = 0;
    c.tx = c.x; c.ty = c.y;
    c.timer = rand(0.5, 3);
    c.walkT = 0;
    if (c.glimmer) addGlints(c);
    c.el.addEventListener('click', function () { tap(c); });
    ranch.appendChild(c.el);
    setFrame(c, night && c.id === 'fropo' ? 6 : 1);
    place(c);
    // warm the walk frames so the first steps don't flicker
    [2, 3].forEach(function (f) { new Image().src = src(c, f); });
  });

  function addGlints(c) {
    c.glints = [];
    for (var i = 0; i < 4; i++) {
      var g = document.createElement('span');
      g.className = 'glint';
      c.el.appendChild(g);
      c.glints.push(g);
    }
  }
  /* Give Flae the Glimmerstone and he becomes a Glimmer, for good. */
  var PLAIN_FLAE = ['Warm. Normal. For now.', 'I heard there’s a Glimmerstone in the Forest after dark…', 'If you ever find something shiny, I know a guy. It’s me.'];
  function glimmerUp(c) {
    window.Secrets.useItem('glimmerstone');
    window.Secrets.flaeGlimmer(true);
    c.glimmer = true;
    addGlints(c);
    c.el.setAttribute('aria-label', c.name + '. A Glimmer!');
    c.frame = 0;
    happy(c, 2.2);
    glimmerstone(c);
    say(c, '✨ A Glimmerstone? For me? …I’m a Glimmer now. Don’t make it weird.', { ms: 3600 });
    S().find('glimmer');
    var r = document.querySelector('.roster li[data-id="flae"]');
    if (r) { r.querySelector('img').src = src(c, 1); r.querySelector('.r-name').textContent = 'Flae ✨'; }
  }

  function setFrame(c, f) {
    if (c.frame === f) return;
    c.frame = f;
    c.img.src = src(c, f);
  }
  function place(c) {
    c.el.style.left = (c.x - SIZE / 2) + '%';
    c.el.style.top = (c.y - TALL * 0.9) + '%';
    c.el.style.zIndex = c.flying ? 200 : 10 + Math.round(c.y);
  }

  /* ---------- Speech bubbles, hearts, the Glimmerstone ---------- */
  var bubbles = {};
  function sayAt(key, x, y, content, opts) {
    opts = opts || {};
    var old = bubbles[key];
    if (old) { clearTimeout(old._t); old.remove(); }
    var b = document.createElement('div');
    b.className = 'ranch-say' + (opts.note ? ' note' : '');
    b.setAttribute('role', 'status');
    if (opts.html) b.innerHTML = content; else b.textContent = content;
    var below = y < 18;
    if (below) b.classList.add('below');
    b.style.top = (below ? y + 4 : y) + '%';
    b.style.left = x + '%';
    ranch.appendChild(b);
    // keep it inside the ranch, and point the tail back at whoever spoke
    var rw = ranch.clientWidth, bw = b.offsetWidth;
    var half = bw / 2 / rw * 100;
    var left = clamp(x, VIS.x0 + 2 + half, VIS.x1 - 2 - half);
    b.style.left = left + '%';
    b.style.setProperty('--tail', clamp(50 + (x - left) * rw / bw, 12, 88) + '%');
    bubbles[key] = b;
    var ms = opts.ms || 2600;
    b._t = setTimeout(function () {
      b.classList.add('bye');
      b._t = setTimeout(function () { b.remove(); if (bubbles[key] === b) delete bubbles[key]; }, 260);
    }, ms);
    return ms;
  }
  function say(c, text, opts) {
    var ms = sayAt(c.id, c.x, c.y - TALL * 0.62, text, opts);
    c.pause = Math.max(c.pause || 0, ms / 1000);
    return ms;
  }
  function heart(c) {
    var h = document.createElement('span');
    h.className = 'ranch-heart';
    h.textContent = '♥';
    h.style.left = c.x + '%';
    h.style.top = (c.y - TALL * 0.75) + '%';
    ranch.appendChild(h);
    setTimeout(function () { h.remove(); }, 1200);
  }
  function glimmerstone(c) {
    var g = document.createElement('span');
    g.className = 'ranch-gem';
    g.innerHTML = '<img src="/assets/glabimals/ranch/glimmerstone.png" alt="" width="13" height="14">';
    g.style.left = (c.x + (c.el.classList.contains('left') ? -6 : 6)) + '%';
    g.style.top = (c.y - TALL * 0.7) + '%';
    ranch.appendChild(g);
    setTimeout(function () { g.remove(); }, 2000);
  }
  function happy(c, secs) {
    c.happy = secs || 1.3;
    c.moving = false;
    setFrame(c, 2);
    heart(c);
  }

  /* ---------- Tapping a Glabimal ---------- */
  function tap(c) {
    if (c.away || c.flying) return;
    if (night) { say(c, c.glimmer ? 'zzz… ✨' : 'zzz…'); return; }

    if (c.id === 'fropo' && !c.monkDone) {
      c.monk = (c.monk || 0) + 1;
      say(c, MONK[c.monk - 1]);
      if (c.monk === MONK.length) { c.monkDone = true; S().find('monk'); happy(c); }
      return;
    }

    if (c.id === 'zippy') {
      var now = performance.now();
      c.tapTimes = (c.tapTimes || []).filter(function (t) { return now - t < 3500; });
      c.tapTimes.push(now);
      if (c.tapTimes.length >= 3) { c.tapTimes = []; fly(c); return; }
    }

    if (c.id === 'flae' && !c.glimmer) {
      if (window.Secrets && window.Secrets.hasItem && window.Secrets.hasItem('glimmerstone')) { glimmerUp(c); return; }
      happy(c);
      say(c, PLAIN_FLAE[c.taps++ % PLAIN_FLAE.length]);
      return;
    }
    happy(c);
    say(c, LINES[c.id][c.taps++ % LINES[c.id].length]);
    if (c.glimmer) glimmerstone(c);
  }

  /* Zippy takes off, does a lap of the ranch, lands. */
  function fly(c) {
    say(c, 'BZZT! BRB!', { ms: 1200 });
    if (calm()) {
      setTimeout(function () { say(c, 'Frequent flyer miles: 1.'); S().find('plane'); }, 1300);
      return;
    }
    c.flying = { t: 0, x0: c.x, y0: c.y, dur: 3.2 };
    c.el.classList.add('flying');
  }
  function tickFly(c, dt) {
    var f = c.flying;
    f.t += dt;
    var p = Math.min(1, f.t / f.dur);
    var e = p * p * (3 - 2 * p);
    c.x = clamp(f.x0 + Math.sin(e * Math.PI * 2) * 26, BOUNDS.x0, BOUNDS.x1);
    c.y = f.y0 - Math.sin(e * Math.PI) * 34 - Math.sin(e * Math.PI * 2) * 5;
    c.el.classList.toggle('left', Math.cos(e * Math.PI * 2) < 0);
    setFrame(c, Math.floor(f.t * 8) % 2 ? 3 : 2);
    c.body.style.transform = 'rotate(' + (Math.sin(f.t * 9) * 8) + 'deg)';
    if (p >= 1) {
      c.flying = null;
      c.el.classList.remove('flying');
      c.body.style.transform = '';
      c.x = f.x0; c.y = f.y0;
      happy(c);
      say(c, 'Frequent flyer miles: 1.');
      S().find('plane');
    }
  }

  /* ---------- Wandering, like the game's _tick_wander (simplified) ---------- */
  function tickWander(c, dt, t) {
    if (c.pause > 0) c.pause -= dt;
    if (c.happy > 0) {
      c.happy -= dt;
      c.body.style.transform = 'translateY(' + (-Math.abs(Math.sin(c.happy * 9)) * 6) + '%)';
      if (c.happy <= 0) { setFrame(c, 1); c.body.style.transform = ''; }
      return;
    }
    if (!c.speed || night || calm()) return;
    if (c.pause > 0) { setFrame(c, 1); c.body.style.transform = ''; return; }

    if (c.goal) {
      // Cheezo's errands Elsewhere ignore the fences
      var gx = c.goal.x - c.x, gy = (c.goal.y - c.y) * YW, gd = Math.hypot(gx, gy);
      var gs = c.goal.speed * dt;
      if (gd <= gs) { c.x = c.goal.x; c.y = c.goal.y; var done = c.goal.done; c.goal = null; done && done(); }
      else { c.x += gx / gd * gs; c.y += gy / gd * gs / YW; }
      c.el.classList.toggle('left', gx < 0);
      walkAnim(c, dt, t, 2);
      return;
    }

    c.timer -= dt;
    if (c.timer <= 0) {
      if (Math.random() < 0.45) { c.moving = false; c.timer = rand(1.5, 3.5); }
      else {
        c.moving = true;
        c.tx = clamp(c.x + rand(-28, 28), BOUNDS.x0, BOUNDS.x1);
        c.ty = clamp(c.y + rand(-22, 22), BOUNDS.y0, BOUNDS.y1);
        c.timer = rand(1.5, 3.5);
      }
    }
    var vx = 0, vy = 0;
    if (c.moving) {
      var dx = c.tx - c.x, dy = (c.ty - c.y) * YW, d = Math.hypot(dx, dy);
      if (d < 0.6) c.moving = false;
      else { vx = dx / d * c.speed; vy = dy / d * c.speed; }
    }
    // personal space
    CREW.forEach(function (o) {
      if (o === c || o.away || o.flying) return;
      var ox = c.x - o.x, oy = (c.y - o.y) * YW, od = Math.hypot(ox, oy);
      if (od > 0.01 && od < 13) { vx += ox / od * 5; vy += oy / od * 5; }
    });
    c.x = clamp(c.x + vx * dt, BOUNDS.x0, BOUNDS.x1);
    c.y = clamp(c.y + vy / YW * dt, BOUNDS.y0, BOUNDS.y1);
    if (c.moving) {
      if (Math.abs(vx) > 0.5) c.el.classList.toggle('left', vx < 0);
      walkAnim(c, dt, t, 1);
    } else {
      setFrame(c, 1);
      c.body.style.transform = '';
    }
  }
  function walkAnim(c, dt, t, fast) {
    c.walkT += dt * fast;
    setFrame(c, WALK[Math.floor(c.walkT / 0.22) % WALK.length]);
    c.body.style.transform = 'translateY(' + (-Math.abs(Math.sin(t * 9 * fast)) * 3) + '%)';
  }

  /* THE sparkle (GlimmerLook.draw_sparkles): four crosses on an ellipse round
     the frame, lifted a little, twinkling out of step. */
  function tickGlints(c, t) {
    for (var i = 0; i < 4; i++) {
      var ph = t * 2.2 + i * Math.PI / 2;
      var rad = 42 + Math.sin(t * 3 + i) * 42 * (4 / 22);
      var tw = 0.5 + 0.5 * Math.sin(t * 5 + i * 1.7);
      var g = c.glints[i];
      g.style.left = (50 + Math.cos(ph) * rad) + '%';
      g.style.top = (50 - 12 + Math.sin(ph) * rad * 0.7) + '%';
      g.style.opacity = 0.3 + 0.55 * tw;
      g.style.transform = 'scale(' + ((1.6 + tw * 1.8) / 3.4) + ')';
    }
  }

  /* ---------- The loop (only while the ranch is on screen) ---------- */
  var last = 0, raf = 0, visible = true;
  function frame(now) {
    raf = 0;
    var dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    var t = now / 1000;
    CREW.forEach(function (c) {
      if (c.away) return;
      if (c.flying) tickFly(c, dt);
      else tickWander(c, dt, t);
      if (c.glints) tickGlints(c, calm() ? 0.6 : t);
      place(c);
    });
    if (visible) raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible) start();
    }).observe(ranch);
  }
  start();

  /* ---------- Night: everyone's asleep ---------- */
  if (night) {
    setInterval(function () {
      if (!visible || calm() || !CREW.length) return;
      var c = pick(CREW);
      var z = document.createElement('span');
      z.className = 'ranch-z';
      z.textContent = 'z';
      z.style.left = (c.x + 3) + '%';
      z.style.top = (c.y - TALL * 0.8) + '%';
      ranch.appendChild(z);
      setTimeout(function () { z.remove(); }, 2500);
    }, 900);
  }

  /* ---------- Secret: Wanderlust (the Elsewhere sign) ---------- */
  var SOUVENIRS = ['Elsewhere was nice. Smaller than you’d think.', 'Back. Elsewhere says hi.', 'Went Elsewhere again. Got you nothing.'];
  var trips = 0;
  ranch.querySelector('.ranch-elsewhere').addEventListener('click', function () {
    var c = byId.cheezo;
    if (!c) { sayAt('sign', 22, 30, 'Nobody here fast enough to go Elsewhere. Yet.', { ms: 2600 }); return; }
    if (c.away || c.goal || c.flying) return;
    say(c, trips ? 'Again? Fine. Six seconds.' : 'Elsewhere? On it.', { ms: 1400 });
    c.pause = 0;
    var back = function () {
      c.away = false;
      c.el.hidden = false;
      c.x = VIS.x1 + 12; c.y = rand(60, 85);
      var land = function () {
        happy(c);
        say(c, SOUVENIRS[trips++ % SOUVENIRS.length], { ms: 3200 });
        S().find('wander');
      };
      if (calm() || night) { c.x = 80; land(); }
      else c.goal = { x: 80, y: c.y, speed: 40, done: land };
    };
    var leave = function () {
      c.away = true;
      c.el.hidden = true;
      setTimeout(back, 2600);
    };
    if (calm() || night) setTimeout(leave, 900);
    else setTimeout(function () { c.goal = { x: VIS.x1 + 14, y: c.y, speed: 55, done: leave }; }, 700);
  });

  /* ---------- Secret: The Lost Post (the gap in the fence) ---------- */
  var POST = ['If something is missing, that is unrelated.', 'It was a bad post. Splintery.', '*crunch*… what post?'];
  var postN = 0;
  ranch.querySelector('.ranch-gap').addEventListener('click', function () {
    var c = byId.chomploot;
    if (!c) { sayAt('gap', 78, 12, 'A post is missing. Someone with teeth would know why.', { ms: 2800 }); if (!postN++) S().find('lostpost'); return; }
    c.el.classList.toggle('left', c.x > 78);
    say(c, POST[postN++ % POST.length], { ms: 3000 });
    if (postN === 1) S().find('lostpost');
  });

  /* ---------- Secret: Patch Notes (the garden patch) ---------- */
  var NOTES = [
    '<b>PATCH NOTES v1.0.1</b>• Carrots: now orange.<br>• George is no longer mistaken for a weed (mostly).<br>• Fixed a bug. Zippy ate it.',
    '<b>PATCH NOTES v1.0.2</b>• Put the bug back. Zippy was still hungry.<br>• Fropo: no changes. Fropo prefers it that way.',
    '<b>PATCH NOTES v1.0.3</b>• Removed one (1) fence post.<br>• Known issue: Chomploot.'
  ];
  var noteN = 0;
  ranch.querySelector('.ranch-patch').addEventListener('click', function () {
    sayAt('patch', 17, 78, NOTES[noteN++ % NOTES.length], { note: true, html: true, ms: 5200 });
    if (noteN === 1) S().find('changelog');
  });

  /* ---------- Secret: Bookworm (the hole) ---------- */
  var hole = ranch.querySelector('.ranch-hole');
  var BOOK = ['Shh. I’m at a good part.', 'It’s a mystery. The butler did it. Probably.', 'Chapter twelve. No spoilers.'];
  var bookN = 0;
  hole.addEventListener('click', function () {
    hole.classList.add('out');
    sayAt('hole', 84, 71, BOOK[bookN++ % BOOK.length], { ms: 2800 });
    if (bookN === 1) S().find('book');
    clearTimeout(hole._t);
    hole._t = setTimeout(function () { hole.classList.remove('out'); }, 3400);
  });

  /* ---------- Secret: Sssssecret (the tall grass) ---------- */
  var tuft = ranch.querySelector('.ranch-tuft');
  function peek(ms) {
    tuft.classList.add('out');
    clearTimeout(tuft._t);
    tuft._t = setTimeout(function () { tuft.classList.remove('out'); }, ms);
  }
  (function lurk() {
    setTimeout(function () {
      if (visible && !document.hidden) peek(1500);
      lurk();
    }, rand(5000, 9000));
  })();
  tuft.addEventListener('click', function () {
    if (tuft.classList.contains('out')) {
      peek(2200);
      sayAt('tuft', 30.5, 55, 'sssssecret!', { ms: 2200 });
      S().find('slither');
    } else {
      tuft.classList.remove('rustle'); void tuft.offsetWidth; tuft.classList.add('rustle');
      setTimeout(function () { peek(1300); }, 650);
    }
  });

  /* ---------- Secret: Ask Me Anything (the mailbox) ---------- */
  var mailbox = ranch.querySelector('.ranch-mailbox');
  var ask = ranch.querySelector('.ranch-ask');
  var input = ask.querySelector('input');
  function closeAsk() { ask.hidden = true; }
  mailbox.addEventListener('click', function () {
    mailbox.classList.remove('flagged'); void mailbox.offsetWidth; mailbox.classList.add('flagged');
    ask.hidden = !ask.hidden;
    if (!ask.hidden) input.focus({ preventScroll: true });
  });
  ask.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeAsk(); mailbox.focus(); } });
  ask.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) { input.focus(); return; }
    var here = CREW.filter(function (c) { return !c.away && !c.flying; });
    if (!here.length) { input.value = ''; closeAsk(); sayAt('mail', 84, 14, 'Nobody lives here yet to answer. Go find some Glabimals.', { ms: 3200 }); S().find('ama'); return; }
    var c = (/bush|george/i.test(q) && byId.george) || (/glimmer|sparkl|shiny/i.test(q) && byId.flae) || pick(here);
    var a = (/bush|george/i.test(q) && c.id === 'george') ? 'Yes. I am a bush. That is everything.' : ANSWERS[c.id];
    input.value = '';
    closeAsk();
    if (night) a = 'zzz… (' + a + ')';
    else happy(c);
    say(c, a, { ms: 3400 });
    S().find('ama');
  });

  /* ---------- Empty ranch, and the roster of who lives here ---------- */
  var empty = land.querySelector('.ranch-empty');
  if (empty) empty.hidden = CREW.length > 0;
  var roster = document.querySelector('.roster');
  if (roster && window.Secrets && window.Secrets.ranchInfo) {
    var info = window.Secrets.ranchInfo, reg = window.Secrets.registry || {};
    Object.keys(info).forEach(function (id) {
      var home = FOUND.indexOf(id) !== -1;
      var li = document.createElement('li');
      li.className = home ? 'home' : 'missing';
      li.dataset.id = id;
      li.innerHTML = '<img alt="" width="108" height="108"><span class="r-name"></span><span class="r-hint"></span>';
      li.querySelector('img').src = '/assets/glab/' + (id === 'flae' && GLIMMER ? 'flae_glimmer' : id) + '_1.png';
      li.querySelector('.r-name').textContent = home ? info[id].name + (id === 'flae' && GLIMMER ? ' ✨' : '') : '???';
      li.querySelector('.r-hint').textContent = home ? 'Found on ' + info[id].where + '.' : ((reg['r_' + id] || {}).hint || 'Hiding somewhere.');
      roster.appendChild(li);
    });
    var n = FOUND.length, total = Object.keys(info).length;
    var count = document.querySelector('.roster-count');
    if (count) count.textContent = n === total ? 'All ' + total + ' are home. Full ranch.' : n + ' of ' + total + ' have moved in. The rest are hiding around this website.';
  }
})();
