/* Obsidian TV — Apps
   A plain eight-item wheel. Same focus glint, no submenu.
   Left / Escape returns Home. */
(function () {
  'use strict';

  var APPS = ['Cinema', 'Music', 'Games', 'Photos', 'Sports', 'Fitness', 'Browser', 'Settings'];

  var rings = document.getElementById('rings');
  ObsidianWheel.buildRings(rings);

  var wheel = new ObsidianWheel.Wheel({
    stack: document.getElementById('stack'),
    ringsSpin: rings,
    rowSpacing: 165,
    fontSize: '100px',
    onBack: function () { location.href = 'home.html'; }
  });

  wheel.setWords(APPS);
  wheel.replay('enter');
  wheel.attach(window);
})();
