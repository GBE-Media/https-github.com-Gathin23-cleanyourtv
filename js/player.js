/* Obsidian TV — Playback
   A still frame pans slowly behind the controls. Play/pause freezes
   the progress head and the equaliser; Quick settings slides in from
   the right with picture modes, volume and a spatial-audio meter. */
(function () {
  'use strict';

  var PLAY  = 'M7 3l14 9-14 9z';
  var PAUSE = 'M6 4h4v16H6zM14 4h4v16h-4z';
  var MODES = ['Cinema', 'Vivid', 'Game'];

  var state = { playing: true, panel: true, mode: 'Cinema', vol: 24 };

  var controls = document.getElementById('controls');
  var fill   = document.getElementById('fill');
  var head   = document.getElementById('head');
  var play   = document.getElementById('play');
  var icon   = document.getElementById('playIcon');
  var quick  = document.getElementById('quick');
  var panel  = document.getElementById('panel');
  var modesEl= document.getElementById('modes');
  var volVal = document.getElementById('volVal');
  var volFill= document.getElementById('volFill');
  var eq     = document.getElementById('eq');

  /* Equaliser bars */
  for (var i = 0; i < 18; i++) {
    var b = document.createElement('span');
    var d = (0.5 + (i * 7 % 5) * 0.14).toFixed(2);
    var delay = '-' + ((i * 3 % 7) * 0.17).toFixed(2);
    b.style.animation = 'eq ' + d + 's ease-in-out ' + delay + 's infinite alternate';
    eq.appendChild(b);
  }

  /* Picture-mode buttons */
  MODES.forEach(function (name) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mode';
    btn.textContent = name;
    btn.addEventListener('click', function () { state.mode = name; paintModes(); });
    modesEl.appendChild(btn);
  });
  function paintModes() {
    [].forEach.call(modesEl.children, function (btn) {
      btn.setAttribute('aria-pressed', btn.textContent === state.mode ? 'true' : 'false');
    });
  }

  function runState() { return state.playing ? 'running' : 'paused'; }
  function paintPlay() {
    icon.setAttribute('d', state.playing ? PAUSE : PLAY);
    play.setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
    var s = runState();
    fill.style.animationPlayState = s;
    head.style.animationPlayState = s;
    [].forEach.call(eq.children, function (bar) { bar.style.animationPlayState = s; });
  }
  function paintPanel() {
    panel.style.display = state.panel ? '' : 'none';
    quick.setAttribute('aria-expanded', state.panel ? 'true' : 'false');
    controls.style.right = state.panel ? '600px' : '96px';
  }
  function paintVol() {
    volVal.textContent = state.vol;
    volFill.style.width = state.vol + '%';
  }

  play.addEventListener('click', function () { state.playing = !state.playing; paintPlay(); });
  quick.addEventListener('click', function () { state.panel = !state.panel; paintPanel(); });
  document.getElementById('volUp').addEventListener('click', function () { state.vol = Math.min(100, state.vol + 4); paintVol(); });
  document.getElementById('volDown').addEventListener('click', function () { state.vol = Math.max(0, state.vol - 4); paintVol(); });

  /* Remote-friendly: Back/Escape returns Home, space toggles play */
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || e.key === 'ArrowLeft') { location.href = 'home.html'; }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); state.playing = !state.playing; paintPlay(); }
  });

  paintModes(); paintPlay(); paintPanel(); paintVol();
})();
