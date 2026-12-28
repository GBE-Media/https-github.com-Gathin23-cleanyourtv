/* Obsidian TV — Home
   Seven categories on the wheel. Choosing one dives into its
   submenu; the rings soften from circles to squares and a parent
   label rises top-left. Up/Down (or wheel/drag) rove, Right/Enter
   opens, Left/Escape backs out. It drifts on its own until touched.
   A couple of entries are wired to the other screens so the five
   fit together as one launcher. */
(function () {
  'use strict';

  var MENU = [
    ['Watch',    ['Resume', 'Films', 'Series', 'Documentaries', 'New', 'Saved', 'Search']],
    ['Live',     ['Now', 'News', 'Sports', 'Events', 'Guide', 'Recorded', 'Channels']],
    ['Music',    ['Playing', 'Albums', 'Artists', 'Playlists', 'Radio', 'Saved', 'Search']],
    ['Games',    ['Continue', 'Library', 'Store', 'Friends', 'Captures', 'Controller', 'Search']],
    ['Photos',   ['Recent', 'Albums', 'Memories', 'People', 'Places', 'Slideshow', 'Shared']],
    ['Apps',     ['Cinema', 'Browser', 'Fitness', 'Weather', 'Store', 'Updates', 'Manage']],
    ['Settings', ['Picture', 'Sound', 'Network', 'Accounts', 'Remote', 'Privacy', 'About']]
  ];

  /* Navigation wiring (leaves the look untouched) */
  var ROOT_LINK = { 'Apps': 'apps.html' };
  var SUB_LINK = {        // inside the Watch category, the titles open the Title page
    'Watch': { 'Resume': 'detail.html', 'Films': 'detail.html', 'Series': 'detail.html',
               'Documentaries': 'detail.html', 'New': 'detail.html' }
  };

  var stack  = document.getElementById('stack');
  var rings  = document.getElementById('rings');
  var tunnel = document.getElementById('tunnel');
  var back   = document.getElementById('back');

  ObsidianWheel.buildRings(rings);

  var path = null, rootSel = 0, flip = false;

  var wheel = new ObsidianWheel.Wheel({
    stack: stack,
    ringsSpin: rings,
    rowSpacing: 165,
    fontSize: '100px',
    onActivate: function (i, word) {
      if (path === null) {
        if (ROOT_LINK[word]) { location.href = ROOT_LINK[word]; return; }
        open(i);
      } else {
        var cat = MENU[path][0];
        var dest = SUB_LINK[cat] && SUB_LINK[cat][word];
        if (dest) location.href = dest;
      }
    },
    onBack: function () { close(); }
  });

  function rootWords() { return MENU.map(function (m) { return m[0]; }); }

  function open(i) {
    if (path !== null) return;
    path = i; rootSel = i; flip = !flip;
    tunnel.classList.add('sub');
    back.textContent = MENU[i][0];
    back.style.display = '';
    back.classList.remove('rise'); void back.offsetWidth; back.classList.add('rise');
    wheel.setWords(MENU[i][1]);
    wheel.replay(flip ? 'diveA' : 'diveB');
  }

  function close() {
    if (path === null) return;
    path = null; flip = !flip;
    tunnel.classList.remove('sub');
    back.style.display = 'none';
    wheel.setWords(rootWords());
    wheel.sel = rootSel; wheel.render();
    wheel.replay(flip ? 'diveA' : 'diveB');
  }

  back.addEventListener('click', function () { wheel.stopAuto(); close(); });

  wheel.setWords(rootWords());
  wheel.replay('diveB');
  wheel.attach(window);
  wheel.startAuto(2600);
})();
