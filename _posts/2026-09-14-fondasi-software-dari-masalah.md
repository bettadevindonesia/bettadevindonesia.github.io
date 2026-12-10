---
title: "Fondasi Software yang Bertahan Lama: Mulai dari Masalah, Bukan Framework"
description: "Framework berganti setiap beberapa tahun; masalah bisnis dan invariant datanya bertahan lebih lama. Artikel ini membahas cara memulai sistem dari masalah - dan mengapa urutan itu menyelamatkan banyak proyek."
category: Engineering
tags: [Software Engineering, Architecture, Discovery]
author: Betta Dev Indonesia
---

Sebagian besar kegagalan proyek perangkat lunak tidak dimulai dari kode yang buruk. Ia dimulai dari langkah pertama yang terlewat: masalah yang belum dirumuskan dengan cukup tajam, sehingga sistem dibangun dengan rapi untuk masalah yang salah.

<!--more-->

## Rumuskan masalah sebelum memilih alat

Pertanyaan pertama dalam proyek yang sehat bukanlah "pakai framework apa?", melainkan pertanyaan yang sama sekali berbeda jenisnya:

- Siapa yang mengalami masalah ini, dan seberapa sering?
- Keputusan apa yang harus dibantu oleh sistem?
- Apa yang saat ini terjadi bila sistem tidak ada?
- Bagaimana kita tahu masalahnya sudah membaik?

Jawaban atas pertanyaan-pertanyaan ini menentukan arsitektur lebih besar daripada pilihan bahasa pemrograman. Sistem yang dirancang untuk "mengelola data pelanggan" akan sangat berbeda dengan sistem yang dirancang untuk "menjawab pertanyaan: pelanggan mana yang membutuhkan tindak lanjut minggu ini?"

## Invariant: aturan yang selalu benar

Di balik setiap masalah biasanya tersembunyi *invariant* - pernyataan yang harus selalu benar, apa pun yang terjadi pada sistem:

- Setiap pesanan memiliki tepat satu pelanggan.
- Nomor antrean tidak pernah dipakai dua kali.
- Saldo tidak boleh negatif kecuali dinyatakan lain.

Invariant adalah harta paling berharga dalam sebuah sistem. Ia menjadi dasar model data, dasar pengujian, dan dasar kepercayaan pengguna. Framework bisa diganti; invariant yang salah akan terus menghasilkan bug di framework mana pun.

## Bangun increment yang bisa dievaluasi

Kesalahan kedua yang umum adalah membangun "versi lengkap" selama berbulan-bulan sebelum ada yang bisa melihatnya. Pendekatan yang lebih aman:

1. Mulai dari alur paling bernilai, dalam bentuk paling sederhana yang benar-benar dapat dipakai.
2. Serahkan ke pengguna nyata secepat mungkin yang masih bertanggung jawab.
3. Ukur dan amati, lalu perluas berdasarkan bukti - bukan berdasarkan roadmap imajiner.

Increment kecil bukan berarti kualitas kecil. Sebaliknya, increment kecil yang teruji memberi ruang untuk belajar sambil tetap dapat dibatalkan dengan murah.

## Dokumentasikan keputusan, bukan hanya kode

Kode menjelaskan *apa* yang dilakukan sistem. Dokumentasi keputusan menjelaskan *mengapa* ia dilakukan seperti itu - dan alternatif apa yang ditolak, beserta alasannya. Enam bulan kemudian, tim Anda akan berterima kasih atas satu halaman berisi alasan tersebut.

Format sederhananya cukup:

```markdown
# Keputusan: PostgreSQL sebagai database utama
Tanggal: 2026-09-14

## Konteks
Kita butuh relasi kompleks, transaksi multi-tabel, dan pencarian laporan.

## Keputusan
Gunakan database relasional dengan migrasi yang berversi.

## Konsekuensi
- Query laporan dapat ditulis dalam SQL standar.
- Tim harus disiplin soal migrasi dan indeks.
- Alternatif NoSQL ditolak karena relasi adalah inti domain.
```

## Penutup

Mulai dari masalah, invariant, dan increment kecil. Framework adalah keputusan taktis yang dapat diubah; pemahaman masalah adalah aset yang bertahan selama sistem itu hidup. Itulah fondasi yang kami kejar di setiap proyek - dan fondasi yang sama yang kami ajarkan kepada para pembelajar.
