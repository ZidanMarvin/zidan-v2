/* ============================================
   ZIDAN.EXE — cursor.js
   Custom Y2K Cursor: dot, ring, crosshair, trail
   ============================================ */

(function () {

  /* --- CURSOR ELEMENTS (selalu ada di index.html) --- */
  const dot       = document.getElementById('cur-dot');
  const ring      = document.getElementById('cur-ring');
  const ch        = document.getElementById('cur-ch');
  const cv        = document.getElementById('cur-cv');
  const trailWrap = document.getElementById('trail-wrap');
  const coordsEl  = document.getElementById('cur-coords');

  /* --- TRAIL SETUP --- */
  const TRAIL_COUNT = 10;
  const trailColors = [
    '#CCFF00','#FF69B4','#00FFFF','#9B59B6','#FF6600',
    '#CCFF00','#FF69B4','#00FFFF','#9B59B6','#FF6600'
  ];
  const trails = [];

  for (let i = 0; i < TRAIL_COUNT; i++) {
    const el = document.createElement('div');
    const sz = Math.max(3, 10 - i * 0.75);
    const op = (1 - i / TRAIL_COUNT) * 0.65;
    el.className   = 'tdot';
    el.style.cssText =
      'position:absolute;border-radius:50%;pointer-events:none;transform:translate(-50%,-50%);' +
      'width:'  + sz + 'px;height:' + sz + 'px;' +
      'opacity:'+ op + ';background:' + trailColors[i] + ';';
    trailWrap.appendChild(el);
    trails.push({ el, x: 0, y: 0 });
  }

  /* --- MOUSE TRACKING --- */
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    ch.style.left  = mx + 'px';
    ch.style.top   = my + 'px';
    cv.style.left  = mx + 'px';
    cv.style.top   = my + 'px';
    coordsEl.textContent = 'X:' + mx + ' Y:' + my;
  });

  /* --- ANIMATION LOOP --- */
  function lerp(a, b, t) { return a + (b - a) * t; }

  function tick() {
    rx = lerp(rx, mx, 0.12);
    ry = lerp(ry, my, 0.12);
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    let px = mx, py = my;
    for (let i = 0; i < trails.length; i++) {
      const tr    = trails[i];
      const speed = 0.33 - i * 0.02;
      tr.x = lerp(tr.x, px, speed);
      tr.y = lerp(tr.y, py, speed);
      tr.el.style.left = tr.x + 'px';
      tr.el.style.top  = tr.y + 'px';
      px = tr.x; py = tr.y;
    }
    requestAnimationFrame(tick);
  }
  tick();

  /* --- CLICK STATE --- */
  document.addEventListener('mousedown', function () { document.body.classList.add('clicking'); });
  document.addEventListener('mouseup',   function () { document.body.classList.remove('clicking'); });

  /* --- BURST PARTICLE --- */
  function burst(x, y, col) {
    for (let i = 0; i < 10; i++) {
      const b     = document.createElement('div');
      const angle = (i / 10) * Math.PI * 2;
      b.style.cssText =
        'position:fixed;width:6px;height:6px;border-radius:50%;pointer-events:none;z-index:99999;' +
        'background:' + (col || '#CCFF00') + ';' +
        'left:' + x + 'px;top:' + y + 'px;transform:translate(-50%,-50%);';
      document.body.appendChild(b);
      let vx = Math.cos(angle) * 5, vy = Math.sin(angle) * 5, life = 1, frame = 0;
      (function anim() {
        frame++; life -= 0.05; vx *= 0.9; vy *= 0.9;
        b.style.left    = (parseFloat(b.style.left) + vx) + 'px';
        b.style.top     = (parseFloat(b.style.top)  + vy) + 'px';
        b.style.opacity = life;
        if (frame < 25) requestAnimationFrame(anim); else b.remove();
      })();
    }
  }

  document.addEventListener('click', function (e) { burst(e.clientX, e.clientY, '#CCFF00'); });

  /* --- HELPER --- */
  function setTrailColor(col) { trails.forEach(function (tr) { tr.el.style.background = col; }); }
  function resetTrailColor()  { trails.forEach(function (tr, i) { tr.el.style.background = trailColors[i]; }); }

  /* --- Bind hover events setelah komponen ter-load --- */
  function bindHoverEvents() {
    const linkEls = document.querySelectorAll(
      'a, .contact-link, .proj-link, .nav-links a, .btn-primary, .btn-secondary'
    );
    linkEls.forEach(function (el) {
      el.addEventListener('mouseenter', function () { document.body.classList.add('on-link');    setTrailColor('#FF69B4'); });
      el.addEventListener('mouseleave', function () { document.body.classList.remove('on-link'); resetTrailColor(); });
      el.addEventListener('click',      function (e) { burst(e.clientX, e.clientY, '#FF69B4'); });
    });

    const cardEls = document.querySelectorAll(
      'button, .skill-chip, .cert-card, .blog-card, .project-card, .tool-item'
    );
    cardEls.forEach(function (el) {
      el.addEventListener('mouseenter', function () { document.body.classList.add('on-btn');    setTrailColor('#00FFFF'); });
      el.addEventListener('mouseleave', function () { document.body.classList.remove('on-btn'); resetTrailColor(); });
    });
  }

  /* Tunggu komponen selesai di-load */
  document.addEventListener('components:loaded', bindHoverEvents);

})();
