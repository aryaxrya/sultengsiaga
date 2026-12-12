# SultengSiaga

Dashboard publik informasi gempa, edukasi kebencanaan, dan cek kesiapsiagaan
sekolah/kampus di Sulawesi Tengah.

**Tanpa login, tanpa notifikasi, gratis untuk masyarakat.** Siapa pun bisa
langsung membuka dan memakai situs ini.

**Live:** https://sultengsiaga.vercel.app

## Fitur

- **Beranda** — gempa terbaru BMKG, peta titik gempa (Leaflet + OpenStreetMap),
  dan gempa dirasakan terdekat dari Palu.
- **Info Gempa** — 15 gempa M5.0+ dan 15 gempa dirasakan terakhir dari data
  terbuka BMKG, lengkap dengan jarak episentrum dari Kota Palu.
- **Edukasi** — panduan sebelum/saat/sesudah gempa, tanda-tanda tsunami, isi
  tas siaga, dan evakuasi di sekolah/kampus.
- **Cek Kesiapsiagaan** — penilaian mandiri 1–3 gedung sekolah/kampus dengan
  metode SAW (Simple Additive Weighting): skor kesiapsiagaan 0–100 per gedung,
  peringkat prioritas perbaikan, dan rekomendasi. Jawaban hanya diproses di
  browser pengguna, tidak dikirim ke server.
- **Metode** — penjelasan SAW: kriteria, bobot, normalisasi, contoh
  perhitungan, dan keterbatasannya.
- **Tampilan** — animasi scroll, motion graphic gelombang seismik, ilustrasi
  edukasi SVG buatan sendiri, mode gelap/terang, dan bahasa Indonesia/Inggris
  (default Indonesia); pilihan tema dan bahasa tersimpan di browser.

## Sumber data

Data gempa berasal dari data terbuka
[BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)](https://www.bmkg.go.id),
sesuai ketentuan atribusi BMKG. Situs ini adalah media informasi dan edukasi,
**bukan** sistem peringatan dini. Untuk informasi resmi ikuti BMKG, BNPB, dan
BPBD setempat. Keadaan darurat: **112**.

## Teknologi

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS
- Data terbuka BMKG (JSON)

Semua dependensi bersifat open source. Kode project ini berlisensi MIT —
lihat [LICENSE](LICENSE).

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Konteks akademik

Project ini dibuat sebagai portofolio mahasiswa S1 Sistem Informasi,
Universitas Tadulako, yang terhubung dengan mata kuliah semester 4:
Pemrograman Web, Big Data, Sistem Pendukung Cerdas, Data Sains, Kajian
Lingkungan Hidup, Kewirausahaan, dan Manajemen Proyek Sistem Informasi.
Rencana pengembangan dan pembagian tahap ada di [docs/RENCANA.md](docs/RENCANA.md),
dan daftar sumber beserta lisensinya di [docs/REFERENSI.md](docs/REFERENSI.md).

## Lisensi

MIT © 2026 Aryadana Agung Karama
