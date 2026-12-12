# SultengSiaga

Dashboard publik informasi gempa, edukasi kebencanaan, dan cek kesiapsiagaan
sekolah/kampus di Sulawesi Tengah.

## Fitur

- **Beranda** — hero dengan peta Provinsi Sulawesi Tengah (penanda Palu
  berdenyut), gempa terbaru BMKG, peta titik gempa (Leaflet + OpenStreetMap),
  dan gempa dirasakan terdekat dari Palu.
- **Info Gempa** — 15 gempa M5.0+ dan 15 gempa dirasakan terakhir dari data
  terbuka BMKG, lengkap dengan jarak episentrum dari Kota Palu dan peta titik
  gempanya.
- **Edukasi** — panduan sebelum/saat/sesudah gempa, tanda-tanda tsunami, isi
  tas siaga, Golden Time & peringatan dini InaEEWS, evakuasi di
  sekolah/kampus, ilustrasi beranimasi, dan tautan sumber resmi
  (BMKG, InaEEWS, SeismicID, Badan Geologi ESDM, BNPB).
- **Cek Kesiapsiagaan** — penilaian mandiri 1–3 gedung sekolah/kampus dengan
  metode SAW (Simple Additive Weighting): skor kesiapsiagaan 0–100 per gedung,
  peringkat prioritas perbaikan, dan rekomendasi dari defisit terbobot
  terbesar. Jawaban hanya diproses di browser pengguna, tidak dikirim ke
  server.
- **Metode** — penjelasan SAW dengan referensi ideal: kriteria, bobot,
  normalisasi `r = (nilai − 1) / 2`, contoh perhitungan, dan
  keterbatasannya.
- **Tampilan** — logo S pita merah-gelap, animasi scroll, motion graphic
  gelombang seismik, ilustrasi edukasi SVG buatan sendiri, mode gelap/terang
  (default gelap), bahasa Indonesia/Inggris (default Indonesia), dan
  thumbnail pratinjau link (Open Graph). Pilihan tema dan bahasa tersimpan di
  browser.

## Sumber data

Data gempa berasal dari data terbuka
[BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)](https://www.bmkg.go.id),
sesuai ketentuan atribusi BMKG. Peta dasar berasal dari
[OpenStreetMap](https://www.openstreetmap.org/copyright). Situs ini adalah
media informasi dan edukasi, **bukan** sistem peringatan dini. Untuk informasi
resmi ikuti BMKG, BNPB, dan BPBD setempat. Keadaan darurat: **112**.

Daftar sumber beserta cara penggunaan dan lisensinya ada di
[docs/REFERENSI.md](docs/REFERENSI.md), dan rencana pengembangan di
[docs/RENCANA.md](docs/RENCANA.md).

## Teknologi

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS
- [Leaflet](https://leafletjs.com) + OpenStreetMap untuk peta titik gempa
- Data terbuka BMKG (JSON)

Semua dependensi bersifat open source. Kode project ini berlisensi MIT —
lihat [LICENSE](LICENSE).

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Lisensi

MIT © 2026 Aryadana Agung Karama
