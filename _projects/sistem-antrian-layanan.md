---
title: "Sistem Antrian Layanan Digital"
description: "Studi kasus demonstrasi: mengganti antrian manual dengan sistem web yang memiliki nomor antrean, estimasi waktu, dan panel operasional yang terpantau."
category: Web Application
status: demonstration
featured: true
date: 2026-10-20
technologies: [SSR Web Application, Relational Database, REST API, Background Jobs]
related_services: [Web Application Development, Backend & API Engineering, Database Architecture]
context: "Sebuah organisasi layanan dengan volume pengunjung harian yang berfluktuasi membutuhkan cara mengelola antrean yang adil, terlihat, dan dapat diukur — tanpa menambah beban pada petugas di loket."
problem: "Tanpa sistem, antrean dicatat manual: urutan tidak transparan bagi pengunjung, petugas tidak dapat memperkirakan beban per jam, dan tidak ada data untuk memperbaiki alur layanan dari waktu ke waktu."
approach: "Mulai dari invariant bisnisnya terlebih dahulu: setiap pengunjung memiliki satu nomor aktif, loket melayani berdasarkan urutan, dan setiap perpindahan status tercatat. Dari sana, arsitektur dirancang sesederhana mungkin — satu database relasional sebagai sumber kebenaran, aplikasi web server-rendered untuk panel petugas, dan halaman status publik yang hanya membaca."
solution: "Purwarupa demonstrasi mencakup alur lengkap: pendaftaran menghasilkan nomor antrean dengan titik layanan, panel petugas memanggil nomor berikutnya dan menandai selesai, sedangkan halaman publik menampilkan nomor yang sedang dipanggil dalam waktu dekat. Estimasi waktu diturunkan dari laju layanan aktual pada jam yang sama, bukan angka tebakan. Setiap transisi status disimpan sebagai event sehingga beban per jam dapat dianalisis kemudian."
results_note: "Ini adalah studi kasus demonstrasi yang dibangun untuk menunjukkan pendekatan engineering kami. Tidak ada organisasi klien, angka hasil, atau klaim dampak yang disajikan di halaman ini."
lessons:
  - "Keadilan antrean adalah invariant data, bukan sekadar aturan UI — ia harus ditegakkan di lapisan penyimpanan."
  - "Estimasi yang jujur lebih baik daripada estimasi yang optimis: tampilkan rentang dan perbarui dari data aktual."
  - "Panel petugas harus bekerja dalam dua klik untuk tugas tersering; kompleksitas disembunyikan, bukan dihilangkan dari petugas."
---

## Keputusan yang diambil

Tiga keputusan membatasi desain secara sehat. Pertama, satu sumber kebenaran: status antrean hanya tinggal di database, sehingga halaman publik dan panel petugas tidak pernah berbeda pendapat. Kedua, tidak ada aplikasi seluler khusus — halaman web yang responsif cukup untuk konteks demonstrasi ini. Ketiga, setiap perubahan status adalah event yang tercatat, bukan overwrite diam-diam; riwayat inilah yang membuat analisis beban menjadi mungkin.

## Apa yang akan berbeda untuk konteks nyata

Untuk penerapan nyata, discovery akan menjawab hal yang sengaja tidak diasumsikan di sini: titik layanan apa saja yang ada, apakah ada prioritas berdasarkan jenis kebutuhan, dan bagaimana kegagalan jaringan di lokasi harus ditangani. Jawaban atas pertanyaan itulah yang mengubah demonstrasi ini menjadi sistem yang dapat dipakai.
