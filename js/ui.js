/* ============================================
   ZIDAN.EXE — ui.js
   Clock, send button, smooth scroll
   Semua diinisialisasi setelah components:loaded
   ============================================ */

/* --- CURSOR CSS (inject sekali, tidak perlu tunggu komponen) --- */
(function injectCursorCSS() {
  const s = document.createElement('style');
  s.textContent = `
    #cur-dot {
      position:fixed; width:8px; height:8px;
      background:#CCFF00; border-radius:50%;
      pointer-events:none; z-index:99999;
      transform:translate(-50%,-50%);
      transition: background 0.15s, width 0.1s, height 0.1s;
    }
    #cur-ring {
      position:fixed; width:32px; height:32px;
      border:2px solid #CCFF00; border-radius:50%;
      pointer-events:none; z-index:99998;
      transform:translate(-50%,-50%);
      transition: width 0.2s, height 0.2s, border-color 0.2s, border-radius 0.2s;
    }
    #cur-ch {
      position:fixed; width:20px; height:1px;
      background:rgba(204,255,0,0.4);
      pointer-events:none; z-index:99997;
      transform:translate(-50%,-50%);
    }
    #cur-cv {
      position:fixed; width:1px; height:20px;
      background:rgba(204,255,0,0.4);
      pointer-events:none; z-index:99997;
      transform:translate(-50%,-50%);
    }
    #trail-wrap {
      position:fixed; top:0; left:0; right:0; bottom:0;
      pointer-events:none; z-index:99996;
    }
    #cur-coords {
      position:fixed; bottom:30px; right:12px;
      font-family:'Press Start 2P',monospace;
      font-size:7px; color:#2a2a2a;
      pointer-events:none; z-index:99995; letter-spacing:1px;
    }
    .tdot { position:absolute; border-radius:50%; pointer-events:none; transform:translate(-50%,-50%); }
    body.on-link  #cur-dot  { background:#FF69B4; }
    body.on-link  #cur-ring { width:44px; height:44px; border-color:#FF69B4; border-radius:4px; }
    body.on-btn   #cur-dot  { background:#00FFFF; }
    body.on-btn   #cur-ring { width:50px; height:50px; border-color:#00FFFF; border-radius:6px; }
    body.clicking #cur-dot  { width:14px; height:14px; }
    body.clicking #cur-ring { width:20px; height:20px; }
  `;
  document.head.appendChild(s);
})();

/* --- Init setelah semua komponen ter-load --- */
document.addEventListener('components:loaded', function () {

  /* ---- LIVE CLOCK ---- */
  const clockEl = document.getElementById('clock');
  if (clockEl) {
    function updateClock() {
      clockEl.textContent = new Date().toLocaleTimeString('en-US', { hour12: false });
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ---- SEND BUTTON ---- */
  const sendBtn = document.getElementById('sendBtn');
  if (sendBtn) {
    sendBtn.addEventListener('click', function () {
      sendBtn.textContent = 'SENDING...';
      sendBtn.disabled    = true;
      setTimeout(function () { sendBtn.textContent = 'TERKIRIM ✓'; }, 1000);
      setTimeout(function () { sendBtn.textContent = 'KIRIM PESAN ▶'; sendBtn.disabled = false; }, 2800);
    });
  }

  /* ---- SMOOTH SCROLL ---- */
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

});
