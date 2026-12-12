# Rencana SultengSiaga

## Prinsip

- Dashboard publik untuk masyarakat: **tanpa login, tanpa notifikasi**.
- Informasi dan edukasi gempa + pendukung keputusan kesiapsiagaan.
- Bukan sistem peringatan dini dan bukan alat prediksi gempa.
- Data resmi BMKG dengan atribusi; contoh data selalu dilabeli sebagai contoh.

## Target v1 (1 minggu)

- [x] Repo publik dan kerangka Next.js + TypeScript
- [x] Beranda: gempa terbaru + gempa dirasakan terdekat dari Palu
- [x] Info Gempa: daftar M5.0+ dan gempa dirasakan dari BMKG
- [x] Edukasi: sebelum/saat/sesudah gempa, tsunami, tas siaga, evakuasi
- [x] Cek Kesiapsiagaan: skor SAW + rekomendasi prioritas perbaikan
- [x] Peta titik gempa (Leaflet + OpenStreetMap)
- [x] Perbandingan 1–3 gedung dengan peringkat prioritas perbaikan
- [x] Halaman metode SAW yang lebih rinci
- [x] Deploy ke Vercel (https://sultengsiaga.vercel.app)
- Logo S merah-hitam (SVG buatan sendiri terinspirasi referensi arya; bukan aset Pngtree) di header dan favicon

Catatan: project ini tidak memakai rilis berversi (v1.0.0 dan seterusnya).
Perubahan dicatat lewat commit di GitHub dan langsung ter-deploy ke Vercel.

## Pengembangan semester 4

- Pipeline penyimpanan data gempa historis (konsep Big Data: ingestion,
  cleaning, storage) memakai GitHub Actions terjadwal.
- Notebook Python (Data Sains): tren magnitudo, kedalaman, wilayah teraktif.
- Bobot SAW yang dapat disesuaikan pengguna dan ekspor ringkasan hasil.
- Dokumentasi manajemen proyek: milestone, risiko, dan evaluasi.

## Keterkaitan mata kuliah semester 4

| Mata kuliah | Kaitan |
| --- | --- |
| Pemrograman Web | Dashboard Next.js + TypeScript |
| Sistem Pendukung Cerdas | Skor dan prioritas kesiapsiagaan metode SAW |
| Data Sains | Analisis data gempa historis (tahap pengembangan) |
| Big Data | Pipeline data BMKG berkala (tahap pengembangan) |
| Kajian Lingkungan Hidup | Edukasi kebencanaan dan kesiapsiagaan wilayah |
| Kewirausahaan | Nilai guna publik dan peluang layanan edukasi |
| Manajemen Proyek SI | Perencanaan tahap, milestone, dan dokumentasi risiko |
