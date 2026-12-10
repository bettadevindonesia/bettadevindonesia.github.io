# Panduan Konten - Betta Dev Indonesia

Semua perubahan konten bersifat *code change* di Git. Prinsip di atas segalanya: **jujur dan terverifikasi.** Jika sebuah fakta belum dapat dibuktikan, jangan diterbitkan - tulis bahwa itu sedang disiapkan, atau jangan tulis sama sekali.

## Aturan identitas (tidak dapat ditawar)

- Identitas publik selalu **Betta Dev Indonesia**. Jangan pernah menulis nama individu sebagai author, anggota tim, narasumber, atau identitas brand di mana pun (konten, metadata, dokumen).
- Jangan mengarang: testimoni, statistik, logo klien, jumlah tim, tanggal berdiri, sertifikasi, jadwal kursus, kemitraan institusi, atau hasil proyek.
- Email, media sosial, dan alamat hanya diterbitkan bila resmi dan terkonfirmasi pemiliknya.

## Menambah artikel Insights

1. Buat berkas `_posts/YYYY-MM-DD-judul-singkat.md`.
2. Front matter:

```yaml
---
title: "Judul artikel yang spesifik dan jujur"
description: "Satu-dua kalimat yang menjawab: artikel ini memberi apa ke pembaca?"
category: Engineering        # harus persis salah satu label di _data/categories.yml
tags: [Topik, Lainnya]
author: Betta Dev Indonesia
---
```

3. Paragraf pembuka yang menjawab rasa penasaran, lalu `<!--more-->`.
4. Gunakan `##` untuk heading utama - heading-heading ini otomatis menjadi Daftar Isi di halaman artikel. Jangan melompat level (mis. `##` langsung ke `####`).
5. Blok kode biasa (```) otomatis berbentuk; kelas `highlight` dari Rouge sudah ditangani CSS.
6. **Build & periksa:** `npm run build:css:prod && bundle exec jekyll build`, lalu `python3 scripts/check_links.py _site`.

Kategori yang tersedia: Engineering, Programming, Open Source, Developer Tools, Databases, Infrastructure, Tutorials, Education, Community. Menambah kategori baru? Tambahkan dulu di `_data/categories.yml`, lalu artikel akan otomatis muncul di filter.

## Menambah proyek

Berkas di `_projects/<slug>.md`. Gunakan `status: demonstration` untuk semua entri ilustratif - banner transparansi akan tampil otomatis. Skema lengkap ada di [architecture.md](architecture.md#projects--projectsname).

Aturan kejujuran untuk proyek:

- `results` hanya boleh berisi hasil yang benar-benar terverifikasi. Bila tidak ada, isi `results_note`.
- Nama klien hanya dengan izin eksplisit. Defaultnya: tanpa nama klien.
- Jangan mengarang angka (persentase efisiensi, jumlah pengguna, waktu penghematan).

## Menambah / mengubah program edukasi

Berkas di `_education/<slug>.md`. `status: category` berarti materi sedang dirumuskan (banner tampil otomatis); `status: partnership` berarti diskusi kemitraan terbuka. `duration` hanya diisi bila benar-benar terkonfirmasi untuk penyelenggaraan tertentu.

## Mengubah layanan engineering

Edit `_data/services.yml`. Setiap layanan memiliki: `name`, `icon` (nama ikon di sprite), `featured`, `summary`, `problem`, `approach`, `deliverables`, `technologies`, `value`. Beranda menampilkan yang `featured: true`; halaman `/engineering/` menampilkan semuanya. Jangan menambahkan janji timeline/SLA/hasil tanpa validasi per proyek.

## Mengubah yang lain

| Hal | Berkas |
|---|---|
| Menu navigasi | `_data/navigation.yml` |
| Metodologi 7 tahap | `_data/methodology.yml` |
| Kategori artikel | `_data/categories.yml` |
| Logo, tagline, kontak, sosial | `_data/site.yml` |
| Judul situs, URL produksi, zona waktu | `_config.yml` |
| Warna, tipografi, komponen CSS | `tailwind.config.js` + `_assets/css/main.css`, lalu build CSS |

## Gambar & logo

- **Logo master** adalah `assets/brand/logo-bettadevindonesia.jpeg`. Jangan menggambar ulang, mewarnai ulang, atau mendistorsinya.
- PNG transparan di folder yang sama adalah turunan konversi dari master untuk latar gelap. Bila logo diganti resminya di masa depan, letakkan master baru di tempat yang sama dan turunkan ulang PNG + favicon darinya.
- Gambar konten baru: simpan di `assets/images/`, beri `alt` deskriptif (atau `alt=""` bila murni dekoratif dan sudah dijelaskan teks sekitar), kompres sebisa mungkin, dan tambahkan `loading="lazy"` untuk gambar di bawah fold.
- Open Graph default: `assets/images/og-image.png` (1200×630).

## Gaya penulisan

Bahasa Indonesia yang langsung dan praktis; istilah teknis Inggris bila memang lebih jelas. Jelaskan nilai bisnis/konteks sebelum teknologi. Hindari buzzword pemasaran generik dan janji yang tidak realistis.
