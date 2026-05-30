/* ============================================
   ZIDAN.EXE — projector.js
   Drag-to-reveal projector photo interaction
   Menunggu components:loaded agar elemen siap
   ============================================ */

function initProjector() {

  const handle = document.getElementById('pullHandle');
  const screen = document.getElementById('photoScreen');
  const hint   = document.getElementById('pullHint');

  /* Jika elemen belum ada, batalkan */
  if (!handle || !screen || !hint) return;

  const MAX_H = 250;
  const MIN_H = 0;

  let dragging = false;
  let startY   = 0;
  let startH   = 0;
  let curH     = 0;

  /* Mulai dengan foto tersembunyi */
  screen.style.height     = MIN_H + 'px';
  screen.style.overflow   = 'hidden';
  screen.style.transition = 'none';
  screen.style.position   = 'relative';

  /* --- GET Y (mouse atau touch) --- */
  function getY(e) {
    return e.touches ? e.touches[0].clientY : e.clientY;
  }

  /* --- START DRAG --- */
  function startDrag(e) {
    dragging = true;
    startY   = getY(e);
    startH   = curH;
    hint.style.opacity = '0';
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup',   endDrag);
    document.addEventListener('touchmove', onDrag,  { passive: false });
    document.addEventListener('touchend',  endDrag);
  }

  /* --- DRAGGING --- */
  function onDrag(e) {
    if (!dragging) return;
    if (e.cancelable) e.preventDefault();
    const delta = getY(e) - startY;
    curH = Math.min(MAX_H, Math.max(MIN_H, startH + delta));
    screen.style.height = curH + 'px';
  }

  /* --- END DRAG (snap ke penuh atau tertutup) --- */
  function endDrag() {
    dragging = false;
    curH = curH > MAX_H * 0.5 ? MAX_H : MIN_H;

    screen.style.transition = 'height 0.3s cubic-bezier(0.25,0.46,0.45,0.94)';
    screen.style.height     = curH + 'px';

    if (curH === MIN_H) hint.style.opacity = '0.7';

    setTimeout(function () {
      screen.style.transition = 'none';
    }, 350);

    document.removeEventListener('mousemove', onDrag);
    document.removeEventListener('mouseup',   endDrag);
    document.removeEventListener('touchmove', onDrag);
    document.removeEventListener('touchend',  endDrag);
  }

  /* --- BIND EVENTS --- */
  handle.addEventListener('mousedown',  startDrag);
  handle.addEventListener('touchstart', startDrag, { passive: true });
}

/* Tunggu semua komponen selesai di-load oleh loader.js */
document.addEventListener('components:loaded', initProjector);
