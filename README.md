# Nusantara ERP — contoh antarmuka

Contoh antarmuka ERP dengan nuansa **clean, lapang, dan biru muda** yang terinspirasi
design language SAP Fiori. Seluruh halaman berjalan langsung di browser: HTML, CSS, dan
JavaScript biasa, tanpa build step, tanpa dependensi eksternal, tanpa panggilan jaringan.

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server statis apa pun:

```bash
npx http-server -p 8080     # lalu buka http://127.0.0.1:8080
```

## Halaman

| Berkas | Isi |
| --- | --- |
| `index.html` | Launchpad: KPI, ubin aplikasi, grafik pendapatan, antrean persetujuan, aktivitas |
| `sales-orders.html` | Daftar pesanan penjualan + panel detail berisi posisi barang dan alur dokumen |
| `purchase-orders.html` | Daftar pesanan pembelian, status konfirmasi dan penerimaan |
| `inventory.html` | Posisi stok terhadap titik pemesanan ulang, komposisi nilai per kelompok |
| `business-partners.html` | Data induk pelanggan & pemasok, batas kredit dan eksposur |
| `finance.html` | Ikhtisar keuangan: pendapatan vs biaya, struktur biaya, umur piutang |

## Struktur

```
assets/css/erp.css   Design system: token, tata letak shell, komponen
assets/js/data.js    Data contoh (pesanan, material, mitra, keuangan)
assets/js/app.js     Shell, navigasi, komponen daftar, panel detail, chart SVG
```

`app.js` membangun shell bar dan navigasi samping dari satu model navigasi, sehingga
setiap halaman hanya memuat isinya sendiri. Setiap halaman mendaftarkan fungsi inisiasi
pada `ERP.pages[<id halaman>]` yang dipanggil setelah shell terbentuk.

## Bahasa design

**Warna.** Satu tangga biru dari `--brand-05` (#f4f9ff) sampai `--brand-90` (#04315e),
dengan `--brand-70` (#0a6ed1) sebagai warna primer. Latar kanvas biru sangat muda
(#f1f7fc) memisahkan kartu putih tanpa perlu garis tebal. Warna semantik (hijau, oranye,
merah) hanya dipakai pada status, tidak pernah sebagai aksen dekoratif.

**Kedalaman.** Bayangan sangat tipis berwarna biru, bukan abu-abu netral, agar kartu
menyatu dengan kanvas. Sudut membulat 6–14 px.

**Tipografi.** Font "72" (font SAP) bila tersedia, jatuh ke Segoe UI / system stack.
Angka memakai `tabular-nums` supaya kolom nominal rata.

**Komponen.** Shell bar, navigasi samping yang dapat diciutkan, ubin launchpad, kartu KPI
dengan sparkline, daftar dengan penyaring + pencarian + pengurutan + halaman, badge status,
panel detail geser, garis waktu dokumen, dan chart SVG (garis, batang, donat) yang ditulis
sendiri tanpa pustaka grafik.

**Responsif.** Navigasi menyusut menjadi ikon di bawah 900 px; tabel lebar bergulir di
dalam wadahnya sendiri sehingga halaman tidak pernah bergulir horizontal. Animasi
dinonaktifkan bila pengguna memilih `prefers-reduced-motion`.

## Catatan data

Seluruh angka, nama perusahaan, dan nomor dokumen adalah **data fiktif** untuk keperluan
demo tampilan. Tombol aksi yang belum berfungsi menampilkan pesan singkat, bukan
mengubah data.
