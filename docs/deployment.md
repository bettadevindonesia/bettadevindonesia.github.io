# Deployment - GitHub Pages

## Cara kerja

Setiap push ke branch `main` menjalankan `.github/workflows/pages.yml`:

1. Checkout + setup Ruby 3.4 (dengan cache Bundler) dan Node 22 (dengan cache npm).
2. Tentukan `baseurl` (lihat di bawah).
3. `npm ci` → build TailwindCSS production (`NODE_ENV=production`, ter-minify).
4. `bundle exec jekyll build` dengan `JEKYLL_ENV=production`.
5. Validasi: keberadaan `index.html`, CSS, `sitemap.xml`, `robots.txt`, dan seluruh tautan internal (`scripts/check_links.py`).
6. Upload artifact dan deploy melalui action resmi GitHub Pages (`upload-pages-artifact` + `deploy-pages`) dengan permission minimal: `contents: read`, `pages: write`, `id-token: write`.

Build sengaja dilakukan di Actions (bukan mengandalkan build bawaan GitHub Pages) agar plugin dan pipeline CSS kita berjalan persis seperti di lokal.

## Pengaturan repository yang wajib

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. Pastikan branch default adalah `main` (workflow berjalan dari `main`).
3. (Bila memakai domain kustom) tambahkan CNAME di DNS dan di **Settings → Pages → Custom domain**. Lalu isi `url:` di `_config.yml` ke origin domain tersebut.

Tidak ada secret yang dibutuhkan workflow ini. Endpoint form eksternal (bila dipakai) bukan secret - ia memang publik - dan diatur di `_data/site.yml`.

## Baseurl: user site vs project site vs domain kustom

Workflow menentukan `baseurl` otomatis dengan prioritas:

1. Variabel repository **`JEKYLL_BASEURL`** bila disetel (Settings → Secrets and variables → Actions → Variables). Nilai kosong eksplisit tidak dapat dibedakan dari tidak disetel di shell, jadi bila perlu memaksa kosong di project site, setel `url:` pada `_config.yml` (langkah 2 di bawah).
2. Kosong (`""`) bila nama repo berakhiran `.github.io` - site milik pengguna/organisasi disajikan dari root domain.
3. Kosong (`""`) bila `url:` di `_config.yml` terisi (domain kustom disajikan dari root).
4. `/<nama-repo>` selain itu - project site disajikan dari subpath repo.

Semua template memakai `relative_url`/`absolute_url`, jadi beralih mode cukup dari konfigurasi - tidak ada path yang perlu diubah di template.

## Checklist aktivasi kontak (sekali, sebelum mengumumkan situs)

Di `_data/site.yml`, pilih **satu** jalur utama:

- **Opsi A - layanan form eksternal (disarankan):** buat form di layanan seperti Formspree, lalu isi `form_action` dengan URL endpoint-nya. Formulir akan POST native; mode `mailto` tidak dipakai.
- **Opsi B - email langsung:** isi `contact_email` dengan alamat resmi. Formulir akan menyusun `mailto:` dari browser pengunjung.
- **Opsi C - WhatsApp:** isi `whatsapp_admins` dengan nama admin dan nomor WhatsApp. Formulir akan membuka WhatsApp (`wa.me`) dengan teks pra-ketik berisi nama, email, organisasi, kategori inquiry, dan pesan.

Pilih satu jalur utama. Selama semua tiga kosong, formulir menampilkan pemberitahuan bahwa kanal resmi belum aktif - perilaku yang disengaja agar tidak ada pesan yang hilang tanpa jejak, sekaligus menjadi pengingat visual bahwa langkah ini belum dilakukan.

Sertakan juga, bila sudah resmi: `url:` di `_config.yml` dan entri `socials` di `_data/site.yml` (hanya URL profil asli).

## Memicu deployment manual

Tab **Actions → Deploy Jekyll site to Pages → Run workflow**. Berguna setelah mengubah variabel repo atau sebagai percobaan pertama tanpa push baru.

## Troubleshooting

| Gejala | Penyebab umum | Perbaikan |
|---|---|---|
| Halaman tampil tanpa styling | CSS tidak terbangun, atau `baseurl` salah sehingga path CSS 404 | Pastikan step `Build TailwindCSS` sukses; periksa nilai baseurl di log; cek Network tab untuk `main.css` |
| Aset 404 di project site | `baseurl` kosong padahal site disajikan dari `/<repo>` | Biarkan workflow menentukannya (jangan setel variabel kosong yang ambigu); atau isi `JEKYLL_BASEURL=/<repo>` |
| Canonical/OG URL relatif | `url:` di `_config.yml` masih kosong | Isi origin produksi |
| Step validasi gagal: "BROKEN internal references" | Ada tautan ke halaman berkas yang tidak ada | Perbaiki tautannya; script mencetak daftar lengkapnya |
| Deploy ditolak permission | Pages belum disetel ke GitHub Actions | Settings → Pages → Source: **GitHub Actions** |
| Perubahan tidak muncul | Cache CDN Pages | Tunggu beberapa menit; hard refresh; cek run Actions terbaru |

## Rollback

Deploy adalah fungsi dari commit. Untuk kembali ke versi sebelumnya: redeploy commit lama melalui **Actions → Re-run jobs** pada run milik commit tersebut, atau `git revert` commit bermasalah dan push. Tidak ada state server yang perlu dipulihkan - situs sepenuhnya statis dari repository.
