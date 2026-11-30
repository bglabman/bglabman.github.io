/* ==========================================================================
   The drop-down terminal. Press ` (backtick) anywhere.
   ========================================================================== */
(function () {
  'use strict';
  if (!window.Secrets) return;

  var PAGES = {
    'home': '/', '~': '/', '/': '/', 'about': '/about/', 'glabimals': '/glabimals/', 'games': '/games/', 'arcade': '/games/',
    'cv': '/cv/', 'resume': '/cv/', 'secrets': '/secrets.html', 'vault': '/vault/',
    'fireflies': '/glabimals/fireflies/', 'pet': '/pet/', 'adopt': '/pet/'
  };
  var PETS = {
    fropo: 'Fropo has accepted your pat.', zippy: 'Zippy was gone before you finished.',
    grungle: 'Your hand smells now.', flae: 'Ow. Warm.', chomploot: '*CHOMP*. You have nine fingers now. (Kidding.)',
    babuska: 'You are too thin. Babuska made soup.', cheezo: 'Fastest pat alive for 6 seconds.', george: 'You pet a bush. His name is George.'
  };

  var el, out, input, history = [], hi = 0, open = false;

  function build() {
    el = document.createElement('div');
    el.className = 'term';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Terminal');
    el.innerHTML = '<div class="term-out" aria-live="polite"></div><form class="term-line"><label for="term-in">guest@bglabman:~$</label><input id="term-in" autocomplete="off" autocapitalize="off" spellcheck="false"></form>';
    document.body.appendChild(el);
    out = el.querySelector('.term-out');
    input = el.querySelector('input');
    el.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var cmd = input.value;
      input.value = '';
      print('<span class="term-prompt">guest@bglabman:~$</span> ' + esc(cmd));
      if (cmd.trim()) { history.push(cmd); hi = history.length; run(cmd.trim()); }
      out.scrollTop = out.scrollHeight;
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' && history.length) { e.preventDefault(); hi = Math.max(0, hi - 1); input.value = history[hi]; }
      if (e.key === 'ArrowDown' && history.length) { e.preventDefault(); hi = Math.min(history.length, hi + 1); input.value = history[hi] || ''; }
      if (e.key === 'Escape' || e.key === '`') { e.preventDefault(); toggle(false); }
      if (e.key === 'Tab') {
        e.preventDefault();
        var words = Object.keys(CMDS).concat(Object.keys(PAGES), Object.keys(PETS));
        var parts = input.value.split(' '), last = parts.pop();
        var match = words.filter(function (w) { return last && w.indexOf(last) === 0; });
        if (match.length === 1) { parts.push(match[0]); input.value = parts.join(' ') + ' '; }
      }
    });
    print('bglabman shell v2.0. Type <b>help</b> to see what you can do. Press <b>`</b> or <b>Esc</b> to close.');
  }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function print(html) { var p = document.createElement('div'); p.innerHTML = html; out.appendChild(p); out.scrollTop = out.scrollHeight; }
  function go(path) { print('Opening ' + esc(path) + '…'); setTimeout(function () { location.href = path; }, 350); }

  var CMDS = {
    help: function () {
      print([
        '<b>ls</b>                list everything',
        '<b>cd</b> &lt;page&gt;         go somewhere (try <i>cd glabimals</i>)',
        '<b>cat</b> &lt;file&gt;        read a file',
        '<b>pet</b> &lt;glabimal&gt;    pet a Glabimal',
        '<b>whoami</b>            existential questions',
        '<b>sudo</b>              take charge (try it)',
        '<b>secrets</b>, <b>hint</b>     how am I doing?',
        '<b>lights</b>, <b>retro</b>     change the vibe',
        '<b>surf</b>, <b>date</b>, <b>echo</b>, <b>clear</b>, <b>history</b>, <b>exit</b>',
        '…and a few commands I’m not going to list.'
      ].join('<br>'));
    },
    ls: function () {
      print('about/  glabimals/  games/  cv/  secrets.html  <span class="term-dim">vault/</span><br>about.txt  todo.txt  resume.pdf  secrets.txt');
    },
    cd: function (a) {
      var k = (a[0] || '~').replace(/\/$/, '').replace(/^\//, '') || '/';
      if (k === '..') return print('You’re already at the top. It’s lonely up here.');
      if (PAGES[k]) return go(PAGES[k]);
      print('cd: no such page: ' + esc(a[0]) + '. (Chomploot may have eaten it.)');
    },
    open: function (a) { CMDS.cd(a); },
    cat: function (a) {
      var f = (a[0] || '').toLowerCase();
      var files = {
        'about.txt': 'University of Oregon, then a master’s at Pepperdine. Makes music, builds stuff, most recently Glabimals.',
        'todo.txt': '1. Rebuild website ✔<br>2. Add secrets ✔<br>3. Add more secrets ✔<br>4. Go outside ✘',
        'secrets.txt': 'cat: secrets.txt: Permission denied. Nice try.',
        'resume.pdf': 'This file is a gif of a monk. Opening it anyway…',
        'password.txt': 'hunter2. (Not really. Please don’t try it anywhere.)'
      };
      if (f === 'resume.pdf') { print(files[f]); return go('/cv/2024%20resume.html'); }
      if (!f) return print('cat: what am I reading? Try <i>ls</i>.');
      print(files[f] || 'cat: ' + esc(f) + ': No such file. Meow.');
    },
    pet: function (a) {
      var p = (a[0] || '').toLowerCase();
      if (!p) return print('pet who? Try: ' + Object.keys(PETS).join(', '));
      if (!PETS[p]) return print('There’s no Glabimal called ' + esc(a[0]) + '. Yet.');
      print('<img class="term-sprite" src="/assets/glab/' + p + '_2.png" alt="' + p + ', happy" width="72" height="72"><br>♥ ' + PETS[p]);
    },
    whoami: function () { print('A visitor with excellent taste. ' + Secrets.count() + ' of ' + Secrets.total() + ' secrets found, so far.'); },
    secrets: function () { print(Secrets.count() + ' / ' + Secrets.total() + ' found. Full list: <a href="/secrets.html">secrets.html</a>'); },
    hint: function () { Secrets.hint(); print('Hint delivered via toast. Look down.'); },
    lights: function () { var c = document.querySelector('.cord'); if (c) { c.click(); print('*click*'); } else print('No lights here.'); },
    retro: function () { var on = !document.documentElement.classList.contains('retro'); Secrets.retro(on); print(on ? 'Welcome to 1998.' : 'Welcome back to the future.'); },
    surf: function () {
      if (window.Secrets) Secrets.find('surf');
      document.body.classList.remove('surfing'); void document.body.offsetWidth; document.body.classList.add('surfing');
      setTimeout(function () { document.body.classList.remove('surfing'); }, 2600);
      print('🌊 cowabunga');
    },
    date: function () { print(new Date().toString() + '<br>(It’s 72° and sunny here. It’s always 72° and sunny here.)'); },
    echo: function (a) { print(esc(a.join(' ')) || '&nbsp;'); },
    clear: function () { out.innerHTML = ''; },
    history: function () { print(history.map(function (h, i) { return (i + 1) + '  ' + esc(h); }).join('<br>')); },
    exit: function () { toggle(false); },
    hello: function () { print('Hello yourself.'); Secrets.find('hello'); },
    ping: function () { print('pong'); },
    vim: function () { print('You are now trapped in vim. Just kidding. Nobody knows how to exit vim, so I didn’t add it.'); },
    emacs: function () { CMDS.vim(); },
    rm: function (a) {
      if (a.join(' ').indexOf('-rf') !== -1) {
        print('Deleting website…');
        document.body.classList.add('deleting');
        setTimeout(function () { document.body.classList.remove('deleting'); print('…just kidding. Everything is fine. Please don’t do that again.'); }, 1600);
      } else print('rm: I’m not going to let you delete anything.');
    },
    sudo: function (a) {
      if (a.join(' ').match(/make me a sandwich/)) print('Okay. 🥪');
      else print('guest is not in the sudoers file. This incident will be reported to Babuska.');
      Secrets.find('sudo');
    },
    glab: function () { print('Glab is not a command. It is a <b>lifestyle</b>.'); },
    coffee: function () { print('Error 418: I’m a teapot.'); },
    glabsay: function (a) {
      var names = Object.keys(PETS), who = names[Math.floor(Math.random() * names.length)];
      if (a[0] && PETS[a[0].toLowerCase()]) who = a.shift().toLowerCase();
      var text = a.join(' ') || 'say something, then.';
      var line = new Array(Math.min(text.length, 48) + 3).join('-');
      print('<pre class="term-say"> ' + line + '\n&lt; ' + esc(text) + ' &gt;\n ' + line + '\n   \\\n    \\</pre><img class="term-sprite" src="/assets/glab/' + who + '_2.png" alt="' + who + '" width="72" height="72">');
      Secrets.find('glabsay');
    },
    matrix: function () {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { print('Wake up, Neo. (Reduced motion is on, so the rain stays off.)'); Secrets.find('matrix'); return; }
      toggle(false);
      var c = document.createElement('canvas');
      c.className = 'matrix-rain';
      c.width = innerWidth; c.height = innerHeight;
      document.body.appendChild(c);
      var g = c.getContext('2d'), size = 16, cols = Math.ceil(c.width / size), drops = [];
      for (var i = 0; i < cols; i++) drops[i] = Math.random() * -40;
      var chars = 'GLABIMALS01アイウエオカキクケコ♥';
      var iv = setInterval(function () {
        g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, 0, c.width, c.height);
        g.fillStyle = '#6dff7a'; g.font = size + 'px monospace';
        for (var i = 0; i < cols; i++) {
          g.fillText(chars[Math.floor(Math.random() * chars.length)], i * size, drops[i] * size);
          if (drops[i] * size > c.height && Math.random() > .975) drops[i] = 0;
          drops[i]++;
        }
      }, 45);
      setTimeout(function () { clearInterval(iv); c.remove(); Secrets.toast('There is no spoon. There is, however, a Glabimal.'); }, 4500);
      Secrets.find('matrix');
    },
    sl: function () {
      var train = [
        '      ====        ________                ___________',
        '  _D _|  |_______/        \\__I_I_____===__|_________|',
        '   |(_)---  |   H\\________/ |   |        =|___ ___|',
        '   /     |  |   H  |  |     |   |         ||_| |_||',
        '  |      |  |   H  |__--------------------| [___] |',
        '  | ________|___H__/__|_____/[][]~\\_______|       |',
        '  |/ |   |-----------I_____I [][] []  D   |=======|_',
        '__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__',
        ' |/-=|___|=    ||    ||    ||    |_____/~\\___/',
        '  \\_/      \\O=====O=====O=====O_/      \\_/'
      ].join('\n');
      var p = document.createElement('pre');
      p.className = 'term-train';
      p.textContent = train;
      out.appendChild(p);
      out.scrollTop = out.scrollHeight;
      setTimeout(function () { p.remove(); print('You typed sl instead of ls. A train ran you over. It happens to everyone.'); }, 3200);
      Secrets.find('choochoo');
    }
  };

  function run(line) {
    var parts = line.split(/\s+/), cmd = parts.shift().toLowerCase();
    if (cmd === 'ls' && parts[0] === '-la') { print('drwxr-xr-x  ben  <span class="term-dim">.secret_room/</span>'); return CMDS.ls(); }
    if (cmd === 'cd' && (parts[0] || '').indexOf('.secret_room') === 0) return print('It’s not a real room. But I like that you tried.');
    if (CMDS[cmd]) return CMDS[cmd](parts);
    print('command not found: ' + esc(cmd) + '. Try <b>help</b>.');
  }

  var returnTo = null;
  function toggle(on) {
    if (!el) build();
    open = on === undefined ? !open : on;
    el.classList.toggle('open', open);
    if (open) {
      if (document.activeElement !== input) returnTo = document.activeElement;
      setTimeout(function () { input.focus(); }, 50); Secrets.find('terminal');
    } else {
      input.blur();
      // Hand focus back to whatever opened it (the © button, usually).
      if (returnTo && returnTo.focus && document.contains(returnTo)) returnTo.focus();
      returnTo = null;
    }
  }

  window.Secrets.terminal = toggle;
  window.Secrets.termPrint = function (html) { if (!el) build(); print(html); };

  document.addEventListener('keydown', function (e) {
    if (e.key !== '`' && e.key !== '~') return;
    var tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag) && e.target.id !== 'term-in') return;
    e.preventDefault();
    toggle();
  });
})();
