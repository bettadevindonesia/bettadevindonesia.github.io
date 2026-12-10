---
title: "SQL untuk Backend Developer: Model Data, Indeks, dan Migrasi yang Aman"
description: "Tiga keterampilan SQL yang menentukan kualitas backend apa pun: memodelkan data berdasarkan invariant, menambahkan indeks dari pola query nyata, dan berversi dalam migrasi."
category: Databases
tags: [SQL, PostgreSQL, Backend]
author: Betta Dev Indonesia
---

ORM membuat SQL terasa opsional - sampai query melambat, data menjadi ganda, atau migrasi gagal di produksi. Memahami SQL secara mendasar adalah perbedaan antara "bisa memakai database" dan "dapat mempertanggungjawabkan database".

<!--more-->

## Model dari invariant, bukan dari tampilan layar

Skema yang baik dimulai dari pernyataan yang selalu benar tentang domain:

```sql
-- Setiap pesanan dimiliki tepat satu pelanggan.
-- Setiap baris pesanan merujuk item katalog yang ada.
CREATE TABLE orders (
  id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  status      TEXT   NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending','paid','cancelled')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  order_id   BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id),
  quantity   INT    NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);
```

Perhatikan `CHECK` dan `REFERENCES`: database menegakkan sebagian invariant secara langsung. Aturan yang ditegakkan database tidak bergantung pada disiplin setiap aplikasi yang menulis ke sana.

## Indeks dari pola query, bukan dari firasat

Indeks yang dibuat tanpa bukti adalah utang pemeliharaan. Mulai dari query yang benar-benar berjalan, lalu uji dengan `EXPLAIN`:

```sql
-- Pola nyata: daftar pesanan pelanggan terbaru
SELECT id, status, created_at
FROM orders
WHERE customer_id = $1
ORDER BY created_at DESC
LIMIT 20;
```

Indeks komposit `(customer_id, created_at DESC)` melayani pola ini secara langsung. Prinsipnya: indeks mengikuti `WHERE` dan `ORDER BY` yang sering muncul, diverifikasi dengan rencana eksekusi, dan dibuang lagi bila tidak terpakai.

## Migrasi yang dapat diulang dan dibatalkan

Perubahan skema adalah perubahan kode: berversi, dapat diulang dari nol, dan cukup kecil untuk dibatalkan. Pola yang aman di lingkungan ramai:

1. Tambah kolom/tabel baru sebagai *nullable* atau dengan default aman.
2. Isi data lama secara bertahap (backfill) dalam batch kecil.
3. Pindahkan pembacaan aplikasi ke kolom baru.
4. Baru kemudian terapkan `NOT NULL` dan hapus kolom lama - pada rilis berikutnya.

Dengan urutan ini, setiap langkah dapat dibatalkan tanpa mengembalikan dunia ke keadaan semula.

## Penutup

SQL bukan nostalgia era sebelum ORM. Ia adalah alat untuk menyatakan kebenaran data Anda secara eksplisit: invariant dalam constraint, performa dalam indeks yang terukur, dan perubahan dalam migrasi yang berversi. Backend developer yang menguasai tiga hal ini jarang takut mengubah sistemnya - dan itu kualitas yang sangat berharga.
