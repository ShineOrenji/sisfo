# Website Program Studi Sistem Informasi — Universitas Kartamulia

Situs satu halaman (HTML + CSS + JavaScript), tanpa proses build.

## Struktur folder
```
sisfo-kartamulia/
├── index.html          Kerangka halaman & SEO metadata
├── css/style.css       Seluruh gaya (warna & font ada di :root)
├── js/
│   ├── config.js       DATA KONTEN: URL SIBEHASI, dosen, berita, kegiatan, kontak
│   └── main.js         Render konten, navigasi mobile, animasi GSAP
├── assets/img/         logo.webp, sifox.webp (maskot), mobile.webp (mockup SIBEHASI)
└── README.md
```

## Menjalankan
- Cepat: buka `index.html` di browser.
- Server lokal: `npx serve .` atau `python3 -m http.server`.
- Deploy: unggah seluruh folder ke Netlify, Vercel, GitHub Pages, atau hosting kampus.

## Mengisi konten (semua di `js/config.js`)
| Yang diisi | Kunci |
|---|---|
| Link aplikasi / unduhan SIBEHASI | `sibehasi.appUrl`, `sibehasi.downloadUrl` |
| Link tombol DAFTAR SEKARANG | `registerUrl` |
| Alamat, email, telepon | `contact` |
| Media sosial | `socials` → `{label:"Instagram", url:"https://..."}` |
| Dosen | `lecturers` → `{name, title, expertise, photo, info, kaprodi}` (badge KAPRODI untuk satu dosen) |
| Kegiatan | `activities` → `{title, category, date, image}` |
| Berita | `news` → `{title, category, date, image, url, featured}` |

Selama `appUrl`/`downloadUrl` kosong, tombol SIBEHASI otomatis nonaktif (tidak mengarah ke link palsu). Daftar kosong menampilkan placeholder.

## Menu & tautan halaman
Menu navbar (termasuk dropdown) diatur lewat `nav` di `js/config.js`: tambah `children:[{label,href,desc}]` untuk membuat dropdown. Untuk halaman baru isi `registerUrl`, `activitiesUrl`, dan `newsUrl` (contoh `"kegiatan.html"`); tombolnya langsung aktif. Selama masih kosong, klik menampilkan pesan "segera hadir".

## Navbar
Baris atas menampilkan alamat dan telepon dari `contact` di `config.js`. Navbar menyembunyikan diri saat scroll turun dan muncul lagi begitu scroll naik sedikit.

## Desain
- Font: **League Spartan** untuk logo, judul hero, dan judul section; **Poppins** untuk subjudul dan deskripsi.
- Warna: monokrom terang (variabel `--bg`, `--ink`, `--ghost` di `css/style.css`).
- Animasi: GSAP + ScrollTrigger (CDN). Otomatis mati bila pengguna mengaktifkan *reduced motion*.

## Catatan
Font dan GSAP dimuat dari CDN, jadi perlu internet saat pertama dibuka.
