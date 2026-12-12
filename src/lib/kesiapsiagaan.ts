export type Kriteria = {
  id: string;
  nama: string;
  bobot: number; // total seluruh bobot = 1
  pertanyaan: string;
  rekomendasi: string;
};

/**
 * Kriteria kesiapsiagaan gedung sekolah/kampus.
 * Skor tiap kriteria: 1 = belum ada, 2 = ada sebagian, 3 = ada dan terawat/rutin.
 * Skor akhir memakai pembobotan SAW (Simple Additive Weighting) dengan
 * referensi ideal: skor = Σ (bobot × r) × 100, r = (nilai − 1) / 2,
 * sehingga 1→0, 2→0,5, 3→1 dan rentang skor benar-benar 0–100.
 * Normalisasi terhadap nilai ideal (3), bukan gedung pembanding, agar skor
 * tidak berubah hanya karena lawannya berbeda.
 */
export const KRITERIA: Kriteria[] = [
  {
    id: "jalur-evakuasi",
    nama: "Jalur evakuasi",
    bobot: 0.2,
    pertanyaan: "Jalur evakuasi jelas, cukup lebar, dan tidak terhalang barang?",
    rekomendasi:
      "Bersihkan jalur evakuasi dari barang yang menghalangi dan tandai arah keluar dengan jelas.",
  },
  {
    id: "titik-kumpul",
    nama: "Titik kumpul",
    bobot: 0.15,
    pertanyaan: "Ada titik kumpul yang ditentukan dan diketahui semua penghuni gedung?",
    rekomendasi:
      "Tentukan titik kumpul yang aman (jauh dari gedung dan kabel listrik) dan sosialisasikan ke semua penghuni.",
  },
  {
    id: "simulasi",
    nama: "Simulasi evakuasi",
    bobot: 0.2,
    pertanyaan: "Simulasi evakuasi gempa dilakukan secara rutin (minimal 1× setahun)?",
    rekomendasi:
      "Jadwalkan simulasi evakuasi minimal sekali setahun dan catat waktu evakuasi sebagai bahan evaluasi.",
  },
  {
    id: "rambu",
    nama: "Rambu evakuasi",
    bobot: 0.1,
    pertanyaan: "Rambu arah evakuasi dan denah jalur evakuasi terpasang di tiap lantai?",
    rekomendasi:
      "Pasang rambu arah evakuasi yang terlihat jelas dan denah jalur evakuasi di tiap lantai.",
  },
  {
    id: "apar-p3k",
    nama: "APAR & kotak P3K",
    bobot: 0.15,
    pertanyaan: "APAR dan kotak P3K tersedia, mudah dijangkau, dan belum kedaluwarsa?",
    rekomendasi:
      "Sediakan APAR dan kotak P3K di titik yang mudah dijangkau, lalu periksa masa berlakunya secara berkala.",
  },
  {
    id: "pemeriksaan-bangunan",
    nama: "Pemeriksaan bangunan",
    bobot: 0.1,
    pertanyaan: "Kondisi bangunan (retak, plafon, benda yang bisa jatuh) diperiksa berkala?",
    rekomendasi:
      "Lakukan pemeriksaan berkala pada retakan, plafon, dan benda berat yang berpotensi jatuh; laporkan kerusakan ke pengelola gedung.",
  },
  {
    id: "kontak-darurat",
    nama: "Kontak & prosedur darurat",
    bobot: 0.1,
    pertanyaan: "Nomor darurat dan prosedur komunikasi saat bencana tertempel dan diketahui?",
    rekomendasi:
      "Tempel nomor darurat (112, BPBD, rumah sakit terdekat) dan susun prosedur komunikasi sederhana saat bencana.",
  },
];

export type HasilKesiapsiagaan = {
  skor: number; // 0-100
  kategori: "Perlu perhatian" | "Cukup siap" | "Siap";
  terlemah: Kriteria[]; // kriteria defisit terbobot terbesar, untuk rekomendasi
};

export function hitungKesiapsiagaan(
  jawaban: Record<string, number>,
): HasilKesiapsiagaan {
  let total = 0;
  for (const k of KRITERIA) {
    const nilai = jawaban[k.id] ?? 1;
    total += k.bobot * ((nilai - 1) / 2);
  }
  // +1e-9: hindari 22,499999… akibat floating point membulat ke bawah.
  const skor = Math.round(total * 100 + 1e-9);
  const kategori =
    skor >= 80 ? "Siap" : skor >= 55 ? "Cukup siap" : "Perlu perhatian";
  // Prioritas perbaikan: defisit terbobot terbesar lebih dulu.
  const defisit = (k: Kriteria) =>
    (k.bobot * (3 - (jawaban[k.id] ?? 1))) / 2;
  const terlemah = [...KRITERIA]
    .sort((a, b) => defisit(b) - defisit(a))
    .filter((k) => (jawaban[k.id] ?? 1) < 3)
    .slice(0, 3);
  return { skor, kategori, terlemah };
}
