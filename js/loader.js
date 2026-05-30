/* ============================================
   ZIDAN.EXE — loader.js
   Memuat semua komponen HTML ke dalam #app
   ============================================ */

const COMPONENTS = [
  'components/navbar.html',
  'components/marquee.html',
  'components/hero.html',
  'components/ticker.html',
  'components/about.html',
  'components/skills.html',
  'components/experience.html',
  'components/certifications.html',
  'components/projects.html',
  'components/blog.html',
  'components/contact.html',
  'components/footer.html',
  'components/statusbar.html',
];

async function loadComponent(path) {
  const res  = await fetch(path);
  const html = await res.text();
  return html;
}

async function initApp() {
  const app = document.getElementById('app');
  for (const path of COMPONENTS) {
    const html = await loadComponent(path);
    app.insertAdjacentHTML('beforeend', html);
  }
  /* Setelah semua komponen ter-load, inisialisasi interaksi */
  document.dispatchEvent(new Event('components:loaded'));
}

initApp();
