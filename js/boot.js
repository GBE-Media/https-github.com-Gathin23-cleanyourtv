/* Obsidian TV — Boot screen
   A sphere of orbiting points with a soft metallic iris that
   glances around the room, then settles. "Welcome Home" speaks
   in letter by letter. Clicking / pressing Enter opens Home. */
(function () {
  'use strict';

  var stage = document.getElementById('stage');
  var eye   = document.getElementById('eye');
  var pupil = document.getElementById('pupil');
  var spark = document.getElementById('spark');
  var orbit = document.getElementById('orbit');
  var title = document.getElementById('title');

  var N = 90;   // points on the sphere (Fibonacci distribution)
  for (var i = 0; i < N; i++) {
    var yaw   = ((i * 137.5) % 360).toFixed(1);
    var pitch = (Math.asin(1 - 2 * (i + 0.5) / N) * 180 / Math.PI).toFixed(1);
    var dot = document.createElement('span');
    dot.className = 'orbit-dot';
    dot.style.transform = 'rotateY(' + yaw + 'deg) rotateX(' + pitch + 'deg) translateZ(285px)';
    orbit.appendChild(dot);
  }

  'Welcome Home'.split('').forEach(function (ch, k) {
    var s = document.createElement('span');
    s.setAttribute('aria-hidden', 'true');
    s.textContent = ch;
    s.style.animation = 'speak 1.1s cubic-bezier(.16,1,.3,1) ' + (1.4 + k * 0.09).toFixed(2) + 's backwards';
    title.appendChild(s);
  });

  function gaze(gx, gy) {
    eye.style.transform = 'translate(' + (gx * 40) + 'px,' + (gy * 30) + 'px)';
    var ix = (gx * 70) + 'px', iy = (gy * 70) + 'px';
    pupil.style.left = ix; pupil.style.top = iy;
    spark.style.left = ix; spark.style.top = iy;
  }
  gaze(0, 0);

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    var glances = [[-0.6, 0.1], [0.55, -0.2], [0, 0], [0.2, 0.5], [0, 0]];
    var seen = 0, g = 0;
    setInterval(function () {
      if (Date.now() - seen < 3000) return;          // hold still while a person is looking around
      var p = glances[g++ % glances.length];
      gaze(p[0], p[1]);
    }, 2200);

    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      seen = Date.now();
      var clamp = function (v) { return Math.max(-1, Math.min(1, v)); };
      gaze(clamp((e.clientX - r.left) / r.width * 2 - 1),
           clamp((e.clientY - r.top) / r.height * 2 - 0.8));
    });
    stage.addEventListener('pointerleave', function () { gaze(0, 0); });
  }

  // Remote / keyboard: OK, Right, Down or Space enters Home
  var enter = document.querySelector('.enter');
  if (enter) { try { enter.focus(); } catch (err) {} }
  window.addEventListener('keydown', function (e) {
    var k = e.key, c = e.keyCode;
    if (k === 'Enter' || k === 'ArrowRight' || k === 'ArrowDown' || k === ' ' ||
        c === 13 || c === 39 || c === 40 || c === 32) {
      location.href = 'home.html';
    }
  });
})();
