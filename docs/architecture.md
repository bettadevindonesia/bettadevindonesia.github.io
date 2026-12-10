# Arsitektur Teknis - Betta Dev Indonesia

## Ringkasan keputusan

| Keputusan | Pilihan | Alasan |
|---|---|---|
| Generator | Jekyll 4.4 (~status quo, tanpa plugin tambahan) | Build di GitHub Actions identik dengan lokal; tidak ada ketergantungan pada plugin yang tidak didukung GitHub Pages native. SEO/sitemap/feed ditulis sebagai template Liquid sendiri. |
| CSS | TailwindCSS 3.4 + PostCSS + Autoprefixer + cssnano (production) | Config JS memetakan design tokens secara eksplisit. Output ke `assets/css/main.css` yang di-`gitignore` dan dibangun di CI - tidak ada CSS raksasa hasil commit manual. |
| Sumber CSS | `_assets/css/main.css` | Direktori berawalan `_` dikecualikan Jekyll dari output, sehingga source dan hasil build tidak bertabrakan. |
| Konten | Data files (`_data/`) untuk yang sering diubah; collections untuk entitas berulang | Layanan, metodologi, navigasi, kategori cukup diedit di YAML. Proyek, program, dan artikel adalah dokumen dengan front matter terstruktur. |
| JS | Vanilla JS dalam satu file, `defer` | Mobile nav, filter kategori, TOC artikel, preselect intent formulir, reveal-on-scroll. Semua adalah progressive enhancement - tanpa JS situs tetap terbaca penuh. |
| Bahasa | Indonesia (`lang: id`), istilah teknis Inggris seperlunya | Target pasar utama. Struktur layout/data tidak mengikat bahasa, sehingga varian Inggris dapat ditambahkan kelak tanpa membangun ulang situs. |
| Halaman layout-heavy | File `.html` (termasuk `index.html`) | Kramdown mudah membungkus markup grid kompleks bila halaman ditulis sebagai Markdown. Kompromi disengaja terhadap struktur yang disarankan di prompt awal. |

## Collections & skema front matter

### `_projects` → `/projects/:name/`

| Field | Wajib | Keterangan |
|---|---|---|
| `title`, `description`, `category` | ya | Judul, ringkasan satu kalimat konteks, kategori tampil |
| `status` | ya | `demonstration` \| `ongoing` \| `completed` |
| `featured` | ya | Tampil di beranda bila `true` |
| `date` | ya | Tanggal entri (untuk urutan & sitemap) |
| `technologies` | recomendado | Daftar chip teknologi |
| `related_services` | recomendado | Nama layanan dari `_data/services.yml` (tautan anchor dibuat otomatis) |
| `context`, `problem`, `approach`, `solution` | recomendado | Bagian studi kasus terstruktur |
| `results` | opsional | **Hanya** hasil terverifikasi, dalam daftar |
| `results_note` | wajib bila `results` kosong | Penjelasan jujur mengapa tidak ada hasil yang diklaim |
| `lessons` | opsional | Daftar pelajaran |

`status: demonstration` memunculkan banner transparansi di kartu dan halaman detail, dan menonaktifkan kesan klaim klien. Jangan pernah menandai proyek sebagai `completed` tanpa izin tertulis pemilik proyek.

### `_education` → `/education/:name/`

`title`, `description`, `category`, `level`, `status` (`category` | `partnership`), `audience` (daftar), `learning_outcomes` (daftar), `duration` (**hanya bila terkonfirmasi** - saat ini sengaja kosong di semua program).

`status: category` menampilkan banner bahwa kurikulum/durasi/jadwal belum diterbitkan. Tidak ada jadwal, sertifikasi, atau instruktur yang direkayasa.

### `_posts` → `/insights/:title/`

`title`, `description`, `category` (persis salah satu label di `_data/categories.yml`), `tags`, `author: Betta Dev Indonesia` (identitas brand - **bukan** nama individu), tanggal dari nama berkas (`YYYY-MM-DD-judul.md`), dan `<!--more-->` sebagai pemisah excerpt.

## Komponen

Semua komponen adalah Liquid includes yang menerima parameter eksplisit:

- `components/section-header.html` - eyebrow + judul + teks (kiri/tengah).
- `components/cta-section.html` - pita CTA gelap dengan CTA primer/sekunder kontekstual.
- `components/service-card.html`, `project-card.html`, `article-card.html`, `education-card.html` - kartu untuk grid beranda dan halaman arsip.
- `components/breadcrumb.html`, `components/pagination.html`.
- `components/date-id.html` - tanggal Bahasa Indonesia ("10 Desember 2026").
- `components/reading-time.html` - ±200 kata/menit, minimum 1.
- `seo/meta.html` - title/description unik, canonical, Open Graph, Twitter Card, `article:published_time`, dan JSON-LD (`Organization`, `WebSite`, `Article` untuk post, `Course` untuk program - tanpa tawaran/jadwal yang tidak terverifikasi).
- `icons/sprite.html` - satu SVG sprite; pemakaian: `<svg><use href="#icon-code"/></svg>`.

## Design system

Tokens didefinisikan di dua tempat yang konsisten: variabel CSS di `_assets/css/main.css` (`--color-brand-primary`, dst.) untuk nilai di luar Tailwind, dan `tailwind.config.js` untuk utilitas (`brand`, `midnight`, `ice`, `mist`, `muted`, `line`, `success`, `warning`, `danger`; font `display`/`sans`/`mono`; radius `sm2`-`xl2`; shadow `soft`/`lift`).

Komponen kelas (`.btn-primary`, `.badge-*`, `.card`, `.form-field`, `.nav-link`, `.filter-chip`) didefinisikan sekali dalam `@layer components` dan dipakai di seluruh template, sehingga perubahan visual cukup di satu tempat.

Catatan kontras: cyan brand `#08B8D2` dipakai untuk latar tombol dengan teks midnight, aksen besar, dan dekorasi. Untuk teks kecil di atas putih digunakan deep teal `#087F98` agar memenuhi WCAG 2.2 AA.

## SEO

- Setiap halaman: title unik (`<judul> - Betta Dev Indonesia`), meta description, canonical via `absolute_url`, OG/Twitter Card.
- `sitemap.xml` dan `feed.xml` digenerate dari koleksi yang sama - tidak ada daftar URL yang dipelihara manual.
- `robots.txt` menunjuk sitemap.
- Heading semantik h1→h3, breadcrumb di semua halaman detail, alt text deskriptif, tautan internal konsisten. Intent pencarian ditargetkan secara natural dalam Bahasa Indonesia (jasa software development, backend & API engineering, pelatihan programming, workshop teknologi, dst.) tanpa keyword stuffing.

## Formulir kontak (tiga mode)

GitHub Pages adalah hosting statis - tidak ada backend. Formulir memilih mode dari `_data/site.yml`:

1. `form_action` terisi → POST native ke layanan form eksternal (mis. Formspree). Field jebakan honeypot disertakan.
2. `contact_email` terisi (dan `form_action` kosong) → JavaScript menyusun `mailto:` berisi intent, nama, organisasi, dan pesan.
3. Keduanya kosong → submit dicegah dan alert yang jelas tampil; pesan **tidak** hilang diam-diam. Ini mode aman untuk pengembangan, bukan konfigurasi launch (lihat checklist README).

Tidak ada kredensial yang pernah ditulis di kode frontend; endpoint layanan form memang publik secara desain.

## Baseurl GitHub Pages

Workflow menentukan `baseurl` dengan prioritas: variabel repo `JEKYLL_BASEURL` → kosong bila repo `*.github.io` atau bila `url:` di `_config.yml` terisi (domain kustom) → `/<nama-repo>` untuk project site. Semua URL aset memakai filter `relative_url`, sehingga tidak ada path root yang hardcoded.

## Performa & aksesibilitas

- Font Google Fonts dengan `display=swap` + preconnect; fallback sistem lengkap.
- Gambar: logo diturunkan pada beberapa ukuran; `loading="lazy"` di bawah fold; OG image 1200×630.
- CSS production ter-minify; JS satu file vanilla tanpa library.
- Reveal-on-scroll adalah progressive enhancement: tanpa JS (atau dengan reduced-motion) konten langsung terlihat.
- Skip-link, fokus terlihat (outline cyan), label formulir eksplisit, `aria-expanded`/`aria-pressed`/`aria-current` pada kontrol interaktif.

## Keterbatasan yang diketahui

- Filter kategori Insights berbasis JavaScript di satu halaman (tanpa pagination) - cukup untuk volume artikel saat ini; `components/pagination.html` tersedia bila arsip perlu dipecah.
- TOC artikel dibangun dari heading di sisi klien (inilah juga yang memberi `id` pada heading); tanpa JS, TOC tidak tampil tetapi artikel tetap penuh.
- Belum ada versi Bahasa Inggris - struktur data/layout memang disiapkan untuk itu, tetapi tidak diimplementasikan sebelum ada kebutuhan nyata.
