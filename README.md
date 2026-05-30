# ZIDAN.EXE — Y2K Retro Portfolio v2

## Struktur File

```
zidan-portfolio/
├── index.html                  ← Shell utama (hanya kerangka)
│
├── components/                 ← Setiap section = 1 file HTML
│   ├── navbar.html
│   ├── marquee.html
│   ├── hero.html
│   ├── ticker.html
│   ├── about.html
│   ├── skills.html
│   ├── experience.html
│   ├── certifications.html
│   ├── projects.html
│   ├── blog.html
│   ├── contact.html
│   ├── footer.html
│   └── statusbar.html
│
├── css/
│   └── style.css               ← Semua styling & animasi
│
└── js/
    ├── loader.js               ← Memuat semua komponen
    ├── cursor.js               ← Custom cursor Y2K
    ├── projector.js            ← Drag reveal foto
    └── ui.js                   ← Clock, form, smooth scroll
```

## Cara Pakai

> ⚠️ WAJIB pakai Live Server karena loader.js menggunakan `fetch()`
> File:// protocol tidak akan bekerja!

1. Buka folder di **VS Code**
2. Install extension **Live Server** (ritwickdey.liveserver)
3. Klik kanan `index.html` → **Open with Live Server**
4. Browser otomatis terbuka di `http://localhost:5500`

## Cara Tambah / Edit Komponen

Untuk edit konten, cukup buka file di folder `components/`.
Misalnya tambah project baru → edit `components/projects.html` saja.
Tidak perlu menyentuh `index.html`.
