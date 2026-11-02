/* Hero lab · option 35: particles that form the logo and words, then burst into the next shape.
   Self-starting and dependency-free (also inlined into the exported HTML). Pauses off screen,
   draws one still frame under reduced motion. Delete with the hero lab. */
(function () {
  if (window.__fxParticles) return;
  window.__fxParticles = true;

  var COLORS = ['#22c3ff', '#8a6bff', '#ff4fa7', '#ffd23f'];

  function start(stage) {
    if (stage.__fx) return;
    var canvas = stage.querySelector('canvas');
    var ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;
    stage.__fx = true;
    stage.setAttribute('data-fx-on', '');

    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var words = (stage.getAttribute('data-words') || '').split('|').filter(Boolean);
    var logo = (stage.getAttribute('data-logo') || '').split('|').filter(Boolean);
    var box = (stage.getAttribute('data-logo-box') || '0 0 100 100').split(' ').map(Number);
    var shapes = ['logo'].concat(words);
    var font = getComputedStyle(stage).fontFamily;
    var W = 0, H = 0, P = [], shape = 0, mode = 'form', modeT = 0, last = 0, raf = 0, onScreen = true;
    var mx = -9999, my = -9999;

    function points(name) {
      var off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      var o = off.getContext('2d');
      o.fillStyle = '#fff';
      if (name === 'logo') {
        var s = Math.min((W * 0.62) / box[2], (H * 0.74) / box[3]);
        o.translate((W - box[2] * s) / 2 - box[0] * s, (H - box[3] * s) / 2 - box[1] * s);
        o.scale(s, s);
        logo.forEach(function (d) {
          o.fill(new Path2D(d));
        });
      } else {
        o.font = '900 100px ' + font;
        var size = Math.min(H * 0.4, (W * 0.88 * 100) / o.measureText(name).width);
        o.font = '900 ' + size + 'px ' + font;
        o.textAlign = 'center';
        o.textBaseline = 'middle';
        o.fillText(name, W / 2, H / 2);
      }
      var data = o.getImageData(0, 0, W, H).data;
      var step = W < 600 ? 3 : 4;
      var pts = [];
      for (var y = 0; y < H; y += step) {
        for (var x = 0; x < W; x += step) {
          if (data[(y * W + x) * 4 + 3] > 140) pts.push(x, y);
        }
      }
      return pts;
    }

    function assign(pts) {
      var m = pts.length / 2;
      if (!m) return;
      for (var i = 0; i < P.length; i++) {
        var j = Math.floor((i * m) / P.length) * 2;
        var p = P[i];
        p.tx = pts[j] + (Math.random() - 0.5) * 2;
        p.ty = pts[j + 1] + (Math.random() - 0.5) * 2;
        p.c = Math.random() < 0.1 ? 3 : Math.min(2, Math.floor((p.tx / W) * 3));
      }
    }

    function size() {
      W = Math.max(1, stage.clientWidth);
      H = Math.max(1, stage.clientHeight);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(500, Math.min(2400, Math.round((W * H) / 230)));
      while (P.length < n) P.push({ x: Math.random() * W, y: Math.random() * H, vx: 0, vy: 0, tx: 0, ty: 0, c: 0, o: Math.random() });
      P.length = n;
      // Shuffle so particles cross the stage to reach their places
      for (var k = P.length - 1; k > 0; k--) {
        var r = Math.floor(Math.random() * (k + 1));
        var t = P[k];
        P[k] = P[r];
        P[r] = t;
      }
      assign(points(shapes[shape]));
      if (reduce) {
        P.forEach(function (p) {
          p.x = p.tx;
          p.y = p.ty;
        });
        draw(1);
      }
    }

    function draw(fade) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + fade + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (var c = 0; c < COLORS.length; c++) {
        ctx.beginPath();
        for (var i = 0; i < P.length; i++) {
          var p = P[i];
          if (p.c !== c) continue;
          var s = 1.3 + p.o * 1.4;
          ctx.rect(p.x, p.y, s, s);
        }
        ctx.fillStyle = COLORS[c];
        ctx.fill();
      }
    }

    function tick(now) {
      raf = requestAnimationFrame(tick);
      var dt = last ? Math.min(2.5, (now - last) / 16.67) : 1;
      last = now;
      modeT += dt * 16.67;
      if (mode === 'form' && modeT > 3100) {
        mode = 'burst';
        modeT = 0;
      } else if (mode === 'burst' && modeT > 900) {
        mode = 'form';
        modeT = 0;
        shape = (shape + 1) % shapes.length;
        assign(points(shapes[shape]));
      }
      var cx = W / 2, cy = H / 2;
      var R2 = Math.pow(Math.min(W, H) * 0.16, 2);
      var dampForm = Math.pow(0.8, dt), dampBurst = Math.pow(0.94, dt);
      var ring = Math.min(W, H) * 0.34 * (0.6 + 0.4 * Math.min(1, modeT / 600));
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        if (mode === 'form') {
          p.vx = (p.vx + (p.tx - p.x) * 0.05 * dt) * dampForm;
          p.vy = (p.vy + (p.ty - p.y) * 0.05 * dt) * dampForm;
        } else {
          // Swirl round a ring in the middle of the stage (stays on screen), then re-form
          var dx = p.x - cx, dy = p.y - cy, d = Math.sqrt(dx * dx + dy * dy) + 0.01;
          var pull = (ring - d) * 0.012;
          p.vx = (p.vx + ((-dy / d) * 0.9 + (dx / d) * pull + (Math.random() - 0.5) * 0.6) * dt) * dampBurst;
          p.vy = (p.vy + ((dx / d) * 0.9 + (dy / d) * pull + (Math.random() - 0.5) * 0.6) * dt) * dampBurst;
        }
        var ex = p.x - mx, ey = p.y - my, e2 = ex * ex + ey * ey;
        if (e2 < R2) {
          var f = (1 - e2 / R2) * 4.2 * dt, inv = 1 / Math.sqrt(e2 + 0.01);
          p.vx += ex * inv * f;
          p.vy += ey * inv * f;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
      draw(0.24);
    }

    function play() {
      if (reduce || raf || !onScreen || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    }
    function pause() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    });
    stage.addEventListener('pointerleave', function () {
      mx = my = -9999;
    });
    new ResizeObserver(function () {
      size();
    }).observe(stage);
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen) play();
      else pause();
    }).observe(stage);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) pause();
      else play();
    });
    size();
    play();
  }

  function scan() {
    document.querySelectorAll('[data-fx="particles"]').forEach(start);
  }
  scan();
  // Client-side navigation between lab pages adds new stages later; look again (at most once a frame)
  var queued = 0;
  new MutationObserver(function () {
    if (!queued)
      queued = requestAnimationFrame(function () {
        queued = 0;
        scan();
      });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
