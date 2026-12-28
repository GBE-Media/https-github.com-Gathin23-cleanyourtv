/* ============================================================
   Obsidian TV — the 3D menu wheel
   A vertical ring of words. The focused word sits dead-centre,
   grows, and a chrome glint sweeps through its letters as they
   fly up one by one. Everything else recedes, dims and blurs.
   Shared by Home, the Title page and Apps.
   ============================================================ */
(function (global) {
  'use strict';

  var EASE    = 'cubic-bezier(.16,1,.3,1)';
  var OPACITY = [1, 0.55, 0.28, 0];
  var BLUR    = [0, 1, 3, 6];
  var CHROME  = 'linear-gradient(180deg,#ffffff 0%,#ffffff 30%,#8b9199 42%,#ffffff 52%,#ffffff 100%)';
  var FLAT    = 'linear-gradient(#c9cdd3,#c9cdd3)';

  function still() {
    return !!(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* Build the seven receding tunnel rings into a .tunnel-spin element */
  function buildRings(spin) {
    for (var i = 0; i < 7; i++) {
      var ring = document.createElement('div');
      ring.className = 'ring';
      ring.style.transform = 'translateZ(' + (-i * 320) + 'px)';
      ring.style.animation = 'tunnel 12s linear -' + (i * 12 / 7).toFixed(2) + 's infinite';
      spin.appendChild(ring);
    }
  }

  function Wheel(opts) {
    this.stack      = opts.stack;                 // the .wheel-stack element
    this.ringsSpin  = opts.ringsSpin || null;     // the .tunnel-spin element (optional)
    this.row        = opts.rowSpacing || 165;     // vertical gap between words
    this.size       = opts.fontSize || '100px';
    this.onActivate = opts.onActivate || function () {};  // focused word chosen
    this.onSelect   = opts.onSelect   || function () {};  // selection moved
    this.onBack     = opts.onBack     || function () {};  // ArrowLeft / Escape
    this.loop       = opts.loop !== false;        // wrap top/bottom
    this.sel        = 0;
    this.words      = [];
    this.buttons    = [];
    this.last       = 0;
    this.auto       = null;
  }

  Wheel.prototype.setWords = function (words, keepSel) {
    this.words = words.slice();
    this.n = words.length;
    if (!keepSel) this.sel = 0;
    this._build();
    this.render();
    this.onSelect(this.sel, this.words[this.sel]);
  };

  Wheel.prototype._build = function () {
    var self = this;
    this.stack.textContent = '';
    this.buttons = [];
    this.words.forEach(function (word, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wheel-item';
      btn.style.fontSize = self.size;
      btn.tabIndex = -1;   // the wheel drives selection itself; keep the TV focus engine out of it
      btn.setAttribute('aria-label', word);

      var letters = document.createElement('span');
      letters.className = 'wheel-letters';
      letters.setAttribute('aria-hidden', 'true');
      word.split('').forEach(function (ch) {
        var outer = document.createElement('span');
        outer.className = 'wheel-letter-outer';
        var inner = document.createElement('span');
        inner.className = 'wheel-letter';
        inner.textContent = ch;   // textContent keeps spaces literal and safe
        outer.appendChild(inner);
        letters.appendChild(outer);
      });
      btn.appendChild(letters);

      btn.addEventListener('click', function () {
        self.stopAuto();
        if (i === self.sel) self.onActivate(i, self.words[i]);
        else { self.sel = i; self.render(); self.onSelect(i, self.words[i]); }
      });
      self.stack.appendChild(btn);
      self.buttons.push(btn);
    });
  };

  Wheel.prototype.render = function () {
    var n = this.n, sel = this.sel, half = Math.floor(n / 2), quiet = still();
    for (var i = 0; i < n; i++) {
      var o = i - sel;
      if (this.loop) { if (o > half) o -= n; if (o < -half) o += n; }
      var a = Math.min(Math.abs(o), 3);
      var on = o === 0;
      var btn = this.buttons[i];
      btn.style.transform =
        'translate3d(' + (a * a * 14) + 'px,' + (o * this.row) + 'px,' + (-a * 230) + 'px) ' +
        'rotateX(' + (-o * 17) + 'deg)';
      btn.style.opacity = OPACITY[a];
      btn.style.filter = 'blur(' + BLUR[a] + 'px)';
      btn.style.pointerEvents = a === 3 ? 'none' : 'auto';
      btn.setAttribute('aria-current', on ? 'true' : 'false');

      var outers = btn.firstChild.childNodes;
      for (var k = 0; k < outers.length; k++) {
        var inner = outers[k].firstChild;
        // background-image (not the `background` shorthand) so background-clip:text survives
        inner.style.backgroundImage = on ? CHROME : FLAT;
        outers[k].style.animation = (on && !quiet) ? ('letter .8s ' + EASE + ' ' + (k * 45) + 'ms backwards') : 'none';
        inner.style.animation     = (on && !quiet) ? ('glint 3.2s ease-in-out ' + (k * 70) + 'ms infinite') : 'none';
      }
    }
    if (this.ringsSpin) this.ringsSpin.style.transform = 'rotate(' + (sel * 26) + 'deg)';
  };

  Wheel.prototype.step = function (d) {
    var n = this.n;
    this.sel = this.loop ? ((this.sel + d + n) % n) : Math.max(0, Math.min(n - 1, this.sel + d));
    this.render();
    this.onSelect(this.sel, this.words[this.sel]);
  };

  /* Replay the stack's entrance animation (Home dives on each level change) */
  Wheel.prototype.replay = function (name) {
    var s = this.stack;
    s.style.animation = 'none';
    void s.offsetWidth;           // force reflow so the animation restarts
    s.style.animation = name + ' 1s ' + EASE;
  };

  Wheel.prototype.startAuto = function (ms) {
    if (still()) return;
    var self = this;
    this.stopAuto();
    this.auto = global.setInterval(function () { self.step(1); }, ms || 2600);
  };
  Wheel.prototype.stopAuto = function () {
    if (this.auto) { global.clearInterval(this.auto); this.auto = null; }
  };

  /* Wire wheel / keyboard / drag onto a target (usually the stage) */
  Wheel.prototype.attach = function (target) {
    var self = this;
    target.addEventListener('wheel', function (e) {
      self.stopAuto();
      var now = Date.now();
      if (Math.abs(e.deltaY) < 8 || now - self.last < 220) return;
      self.last = now;
      self.step(e.deltaY > 0 ? 1 : -1);
    }, { passive: true });

    // Covers desktop keys and the LG Magic Remote (D-pad + OK + Back = keyCode 461)
    target.addEventListener('keydown', function (e) {
      var k = e.key, c = e.keyCode;
      if (k === 'ArrowDown' || c === 40) {
        e.preventDefault(); self.stopAuto(); self.step(1);
      } else if (k === 'ArrowUp' || c === 38) {
        e.preventDefault(); self.stopAuto(); self.step(-1);
      } else if (k === 'ArrowRight' || k === 'Enter' || c === 39 || c === 13) {
        e.preventDefault(); self.stopAuto(); self.onActivate(self.sel, self.words[self.sel]);
      } else if (k === 'ArrowLeft' || k === 'Escape' || k === 'GoBack' || c === 37 || c === 27 || c === 461) {
        e.preventDefault(); self.stopAuto(); self.onBack();
      }
    });

    var y0 = null;
    target.addEventListener('pointerdown', function (e) { y0 = e.clientY; });
    target.addEventListener('pointerup', function (e) {
      if (y0 === null) return;
      var d = e.clientY - y0; y0 = null;
      if (Math.abs(d) > 40) { self.stopAuto(); self.step(d < 0 ? 1 : -1); }
    });
  };

  global.ObsidianWheel = { Wheel: Wheel, buildRings: buildRings };
})(window);
