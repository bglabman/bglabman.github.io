/* ==========================================================================
   Claw machine headings.
   <button class="claw-machine" data-secret="id" data-tray=".selector">Word</button>
   Turns the word into a claw machine. It is rigged. Mostly.
   ========================================================================== */
(function () {
  'use strict';

  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var audio = null;
  function beep(notes, type, vol) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach(function (f, i) {
        var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.08;
        o.type = type || 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(vol || 0.05, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
        o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.3);
      });
    } catch (e) {}
  }

  var FAILS = [
    'So close.',
    'The claw is weak today.',
    'It touched it. That counts as a hug.',
    'Rigged? Never. (Yes.)',
    'Grip strength: decorative.',
    'Almost. The claw believes in you.',
    'It slipped. Physics, probably.',
    'The claw would like to see a manager.'
  ];
  // If what's left of the heading spells something, say so.
  var WORDS = {
    // Arcade
    ARC: 'It says ARC now. Gather two of every Glabimal.',
    ACE: 'It says ACE now. Accurate.',
    RAD: 'It says RAD now. Leave it like that.',
    CAD: 'It says CAD now. Rude.',
    ARE: 'It says ARE now. Are what? Unclear.',
    AD: 'It’s an AD now. Skip in 5…',
    CADE: 'It says CADE now. Hi, Cade.',
    // Glabimals
    GLAB: 'It says GLAB now. That’s most of Ben’s last name.',
    GLAM: 'It says GLAM now. Honestly, fair.',
    GLAMS: 'It says GLAMS now. Fabulous. Keep going.',
    LAB: 'It says LAB now. That’s where they come from. (It isn’t.)',
    LABS: 'It says LABS now. Results pending.',
    LIMA: 'It says LIMA now. Like the bean. Or Peru.',
    AIMS: 'It says AIMS now. The claw does not.',
    BIAS: 'It says BIAS now. The claw has one.',
    GAS: 'It says GAS now. Was that Grungle?',
    GABS: 'It says GABS now. They do. Constantly.',
    GALS: 'It says GALS now. Hi, gals.',
    GAL: 'It says GAL now. Just the one.'
  };

  function anim(el, frames, opts) {
    if (calm) return Promise.resolve();
    return el.animate(frames, Object.assign({ fill: 'forwards' }, opts)).finished;
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, calm ? 0 : ms); }); }
  function settle(el) {
    el.getAnimations().forEach(function (a) { if (!(window.CSSAnimation && a instanceof CSSAnimation)) a.cancel(); });
  }

  function build(machine, idx) {
    var text = machine.textContent.trim();
    var msgId = 'claw-msg-' + idx;
    machine.setAttribute('aria-label', text + '. The heading is a claw machine. Press to play.');
    machine.setAttribute('aria-describedby', msgId);
    machine.textContent = '';

    var wordEl = document.createElement('span');
    wordEl.className = 'claw-word';
    wordEl.setAttribute('aria-hidden', 'true');
    var letters = text.split('').map(function (ch) {
      var s = document.createElement('span');
      s.className = 'cl';
      s.textContent = ch;
      wordEl.appendChild(s);
      return s;
    });
    machine.appendChild(wordEl);

    var rig = document.createElement('span');
    rig.className = 'claw-rig';
    rig.setAttribute('aria-hidden', 'true');
    rig.innerHTML = '<span class="claw-rail"></span><span class="claw"><span class="claw-cable"></span><span class="claw-head-unit"><i class="prong l"></i><i class="prong r"></i></span></span>';
    machine.appendChild(rig);

    var msg = document.createElement('span');
    msg.className = 'claw-msg';
    msg.id = msgId;
    msg.setAttribute('aria-live', 'polite');
    machine.parentNode.appendChild(msg);

    var claw = rig.querySelector('.claw');
    var cable = rig.querySelector('.claw-cable');
    var tray = machine.dataset.tray && document.querySelector(machine.dataset.tray);
    var trayLetters = tray && tray.querySelector('.prize-letters');
    var busy = false, misses = 0, wins = 0, msgTimer = null;
    // The odds remember you across reloads. The machine holds a grudge.
    var oddsKey = 'bg-claw-' + (machine.dataset.secret || text);
    try {
      var saved = JSON.parse(localStorage.getItem(oddsKey)) || {};
      misses = saved.misses | 0; wins = saved.wins | 0;
    } catch (e) {}
    function saveOdds() {
      try { localStorage.setItem(oddsKey, JSON.stringify({ misses: misses, wins: wins })); } catch (e) {}
    }

    function say(t, hold) {
      clearTimeout(msgTimer);
      msg.textContent = t;
      msg.classList.remove('pop'); void msg.offsetWidth; msg.classList.add('pop');
      msgTimer = setTimeout(function () { msg.textContent = ''; }, hold || 2600);
    }
    function remaining() { return letters.filter(function (l) { return !l.classList.contains('won'); }); }
    function word() { return remaining().map(function (l) { return l.textContent.toUpperCase(); }).join(''); }

    function award(letter) {
      letter.classList.add('won');
      if (tray) {
        tray.hidden = false;
        var b = document.createElement('b');
        b.textContent = letter.textContent.toUpperCase();
        trayLetters.appendChild(b);
      }
      beep([784, 988, 1319, 1568], 'square', 0.05);
      if (wins === 1 && machine.dataset.secret && window.Secrets) Secrets.find(machine.dataset.secret);
      var w = word();
      if (!remaining().length) {
        say('You emptied the machine. That has never happened. Restocking…', 3400);
        setTimeout(restock, calm ? 0 : 1800);
      } else if (WORDS[w]) {
        say(WORDS[w], 3400);
      } else {
        say('WINNER. You won one (1) “' + letter.textContent.toUpperCase() + '”. Redeem it nowhere.', 3200);
      }
    }

    function restock() {
      letters.forEach(function (l, i) {
        l.classList.remove('won');
        l.getAnimations().forEach(function (a) { a.cancel(); });
        anim(l, [
          { transform: 'translateY(-1.6em)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1, offset: .6 },
          { transform: 'translateY(-.12em)' },
          { transform: 'translateY(0)' }
        ], { duration: 600, delay: i * 70, easing: 'ease-in', fill: 'none' });
      });
      if (tray) { trayLetters.textContent = ''; tray.hidden = true; }
      say('Restocked. The claw has learned nothing.', 2800);
    }

    async function play() {
      if (busy) return;
      var pool = remaining().filter(function (l) { return l.textContent.trim(); });
      if (!pool.length) return;
      busy = true;
      machine.classList.add('playing');
      var target = pool[Math.floor(Math.random() * pool.length)];
      var odds = misses < 2 && wins === 0 ? 0 : 0.3 + 0.18 * misses;
      var win = Math.random() < odds;
      if (win) { misses = 0; wins++; } else { misses++; }
      saveOdds();

      var base = rig.getBoundingClientRect();
      var tr = target.getBoundingClientRect();
      var x = tr.left + tr.width / 2 - base.left;
      var headH = claw.querySelector('.claw-head-unit').getBoundingClientRect().height;
      var restCable = cable.getBoundingClientRect().height;
      var reach = tr.top + tr.height * 0.42 - base.top - headH;
      var lift = reach - restCable;
      var move = { duration: 700, easing: 'cubic-bezier(.5,0,.3,1)' };

      beep([220, 247], 'triangle', 0.04);
      await anim(claw, [{ transform: 'translateX(0)' }, { transform: 'translateX(' + x + 'px)' }], move);
      await anim(cable, [{ height: restCable + 'px' }, { height: reach + 'px' }], { duration: 650, easing: 'ease-in' });
      claw.classList.add('closed');
      await wait(260);

      var up = { duration: 700, easing: 'cubic-bezier(.3,.6,.3,1)' };
      anim(target, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (-lift) + 'px) rotate(-6deg)' }], up);
      await anim(cable, [{ height: reach + 'px' }, { height: restCable + 'px' }], up);

      if (!win) {
        await wait(120);
        claw.classList.remove('closed');
        claw.classList.add('wobble');
        beep([330, 247, 196], 'sawtooth', 0.03);
        await anim(target, [
          { transform: 'translateY(' + (-lift) + 'px) rotate(-6deg)', easing: 'ease-in' },
          { transform: 'translateY(0) rotate(4deg)', offset: .55, easing: 'ease-out' },
          { transform: 'translateY(-.18em) rotate(-2deg)', offset: .75, easing: 'ease-in' },
          { transform: 'translateY(0) rotate(0)' }
        ], { duration: 650 });
        say(FAILS[Math.floor(Math.random() * FAILS.length)]);
        claw.classList.remove('wobble');
      } else {
        var chute = base.width - parseFloat(getComputedStyle(machine).fontSize) * (parseFloat(getComputedStyle(rig).getPropertyValue('--chute')) || 1) / 2;
        var dx = chute - x;
        var carry = { duration: 800, easing: 'cubic-bezier(.5,0,.3,1)' };
        anim(target, [
          { transform: 'translateY(' + (-lift) + 'px) rotate(-6deg)' },
          { transform: 'translate(' + dx + 'px,' + (-lift) + 'px) rotate(8deg)' }
        ], carry);
        await anim(claw, [{ transform: 'translateX(' + x + 'px)' }, { transform: 'translateX(' + chute + 'px)' }], carry);
        claw.classList.remove('closed');
        await anim(target, [
          { transform: 'translate(' + dx + 'px,' + (-lift) + 'px) rotate(8deg)', opacity: 1 },
          { transform: 'translate(' + dx + 'px, 1.2em) rotate(40deg)', opacity: 0 }
        ], { duration: 450, easing: 'ease-in' });
        award(target);
        x = chute;
      }

      await anim(claw, [{ transform: 'translateX(' + x + 'px)' }, { transform: 'translateX(0)' }], move);
      settle(claw); settle(cable);
      if (!win) settle(target);
      machine.classList.remove('playing');
      busy = false;
    }
    machine.addEventListener('click', play);
  }

  document.querySelectorAll('.claw-machine').forEach(build);
})();
