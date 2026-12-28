/* Obsidian TV — Title page
   The same wheel, tuned a little tighter, with a line of detail
   bottom-right for the focused choice. Resume / Restart open the
   player; Left or Escape returns Home. */
(function () {
  'use strict';

  var ITEMS = [
    ['Resume',  '48 minutes left'],
    ['Restart', 'From the beginning'],
    ['Save',    'Add to your watchlist'],
    ['Story',   'One orbit to recover a silent station'],
    ['Cast',    'Ines Vale, Tobin Ashe, Noor Castell'],
    ['Details', '2031, sci-fi, 2 h 8 min, PG-13'],
    ['Similar', 'Quiet Metal, Night Signal, Monolith']
  ];
  var LINK = { 'Resume': 'player.html', 'Restart': 'player.html' };

  var rings = document.getElementById('rings');
  var note  = document.getElementById('note');
  ObsidianWheel.buildRings(rings);

  var wheel = new ObsidianWheel.Wheel({
    stack: document.getElementById('stack'),
    ringsSpin: rings,
    rowSpacing: 140,
    fontSize: '92px',
    onSelect: function (i) { note.textContent = ITEMS[i][1]; },
    onActivate: function (i, word) { if (LINK[word]) location.href = LINK[word]; },
    onBack: function () { location.href = 'home.html'; }
  });

  wheel.setWords(ITEMS.map(function (it) { return it[0]; }));
  wheel.replay('enter');
  wheel.attach(window);
})();
