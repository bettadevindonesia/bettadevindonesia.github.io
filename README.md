# Betta Dev Indonesia

**Build Systems. Share Knowledge. Grow Together.**

Website resmi Betta Dev Indonesia - mitra software engineering dan pendidikan IT - dibangun dengan **Jekyll + TailwindCSS** dan dideploy ke **GitHub Pages** melalui GitHub Actions.

Situs ini adalah aset digital jangka panjang Betta Dev Indonesia: halaman engineering untuk konversi proyek, halaman education untuk kemitraan pembelajaran, portfolio studi kasus, dan platform editorial **Insights**.

> Prinsip konten: **tidak ada klaim palsu.** Tidak ada testimoni, statistik, logo klien, jadwal, atau kemitraan yang dibuat-buat. Entri demonstrasi dilabeli dengan jelas.

## Prasyarat

| Alat | Versi | Keterangan |
|---|---|---|
| Ruby | 3.4.x | dengan Bundler |
| Node.js | 22.x | dengan npm |
| Python 3 | bebas | hanya untuk script validasi link |

## Mulai lokal

Runtutan penting: **TailwindCSS dibangun dulu**, baru Jekyll. CSS hasil build (`assets/css/main.css`) dibuat oleh PostCSS dan tidak di-commit.

```bash
# 1. Dependensi Ruby & Node
bundle install
npm ci            # atau: npm install

# 2. Build CSS production (minified)
npm run build:css:prod

# 3. Build situs lengkap
bundle exec jekyll build

# 4. Preview lokal
bundle exec jekyll serve   # http://127.0.0.1:4000
```

Ringkasan perintah di `package.json`:

| Perintah | Fungsi |
|---|---|
| `npm run build:css` | Build CSS (tanpa minify, untuk dev) |
| `npm run build:css:prod` | Build CSS production (minified) |
| `npm run watch:css` | Watch CSS saat pengembangan - jalankan di terminal terpisah |
| `npm run build` | CSS production + Jekyll build sekaligus |
| `npm run serve` | CSS dev + `jekyll serve --livereload` |
| `python3 scripts/check_links.py _site` | Validasi tautan internal di `_site` |

Alur dev yang nyaman: jalankan `npm run watch:css` di satu terminal, dan `bundle exec jekyll serve --livereload` di terminal lain.

## Struktur proyek

```text
.
├── _config.yml                # Konfigurasi situs terpusat (judul, URL, koleksi, permalink)
├── _data/                     # Konten terstruktur yang diedit tanpa menyentuh template
│   ├── site.yml               # Identitas, logo, kontak (WAJIB diisi sebelum launch)
│   ├── navigation.yml         # Menu utama
│   ├── services.yml           # Layanan engineering (9 layanan)
│   ├── methodology.yml        # 7 tahap metodologi kerja
│   └── categories.yml         # Kategori Insights
├── _includes/
│   ├── components/            # Kartu, CTA, section header, breadcrumb, badges (via kelas)
│   ├── sections/              # Header & footer
│   ├── seo/meta.html          # Meta, Open Graph, Twitter Card, JSON-LD
│   └── icons/sprite.html      # SVG sprite (semua ikon)
├── _layouts/                  # default, page, post, project, program, archive
├── _projects/                 # Koleksi studi kasus (dilabeli demonstrasi bila bukan klien)
├── _education/                # Koleksi program edukasi (status: category / partnership)
├── _posts/                    # Artikel Insights (blog Jekyll)
├── _assets/css/main.css       # SUMBER Tailwind + design tokens → build ke assets/css/
├── assets/
│   ├── brand/                 # Logo master JPEG + turunan PNG transparan + favicon
│   ├── css/main.css           # Hasil build (gitignored)
│   ├── js/main.js             # JS vanilla minimal (defer)
│   └── images/og-image.png    # Gambar Open Graph 1200×630
├── pages/                     # Halaman: engineering, education, projects, insights, about, contact
├── index.html                 # Beranda
├── 404.html, feed.xml, sitemap.xml, robots.txt
├── docs/                      # Arsitektur, panduan konten, deployment
├── scripts/check_links.py     # Validasi link internal
└── .github/workflows/pages.yml
```

Detail keputusan teknis: [docs/architecture.md](docs/architecture.md).
Cara menambah/mengubah konten: [docs/content-guide.md](docs/content-guide.md).
Deployment GitHub Pages: [docs/deployment.md](docs/deployment.md).

## Sebelum launch - checklist wajib

1. **Set `url`** di `_config.yml` ke origin produksi (mis. `https://bettadevindonesia.id`). Tanpa ini, URL kanonik tetap relatif.
2. **Aktifkan kontak** di `_data/site.yml`: isi `contact_email` **atau** `form_action` (endpoint form ekternall seperti Formspree) **atau** `whatsapp_admins` (nomor WhatsApp; form mengirim ke WhatsApp dengan teks pra-ketik sesuai kategori inquiry). Selama ketiganya kosong, formulir secara sadar **tidak mengirim** dan memberi tahu pengunjung bahwa kanal resmi belum siap - pesan tidak pernah hilang diam-diam, tetapi jelas ini bukan konfigurasi launch.
3. (Opsional) Isi `socials` di `_data/site.yml` hanya dengan URL profil asli.
4. Pastikan tidak ada nama individu yang muncul sebagai identitas publik - identitas situs selalu **Betta Dev Indonesia**.
5. Jalankan validasi: `npm run build` lalu `python3 scripts/check_links.py _site`.

## Deployment

Push ke branch `main` memicu `.github/workflows/pages.yml`: install Ruby/Node → build Tailwind production → build Jekyll (termasuk penentuan `baseurl` otomatis untuk project site) → validasi file & link → upload artifact → deploy ke GitHub Pages.

Repository harus diatur: **Settings → Pages → Source: GitHub Actions**. Langkah lengkap dan troubleshooting ada di [docs/deployment.md](docs/deployment.md).

## Catatan desain

- Palet mengikuti logo-master: cyan `#08B8D2`, ocean `#079DBB`, deep teal `#087F98`, midnight `#102A35`.
- Logo master (`assets/brand/logo-bettadevindonesia.jpeg`) **tidak pernah digambar ulang**. File PNG transparan adalah turunan konversi putih→transparan dari master yang sama, agar logo dapat tampil di atas latar gelap.
- Tipografi: Manrope (display), Inter (body), JetBrains Mono (label teknis).
- Target aksesibilitas WCAG 2.2 AA: HTML semantik, fokus terlihat, kontras teks sekunder memakai deep teal, `prefers-reduced-motion` dihormati, navigasi seluler dengan `aria-expanded`.
