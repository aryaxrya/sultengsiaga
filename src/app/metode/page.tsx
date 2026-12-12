import Link from "next/link";
import { KRITERIA } from "@/lib/kesiapsiagaan";

export const metadata = {
  title: "Metode SAW — SultengSiaga",
  description:
    "Penjelasan metode Simple Additive Weighting (SAW) yang dipakai SultengSiaga untuk menghitung skor kesiapsiagaan gedung sekolah/kampus.",
};

const CONTOH = [
  {
    nama: "Gedung A (contoh)",
    nilai: [3, 3, 2, 2, 3, 2, 3],
    skor: 80,
    kategori: "Siap",
  },
  {
    nama: "Gedung B (contoh)",
    nilai: [2, 1, 1, 1, 2, 1, 2],
    skor: 23,
    kategori: "Perlu perhatian",
  },
];

export default function Metode() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold">Metode SAW</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Skor kesiapsiagaan di SultengSiaga dihitung dengan{" "}
          <strong>SAW (Simple Additive Weighting)</strong>, salah satu metode
          Sistem Pendukung Keputusan yang paling sederhana: setiap kriteria
          diberi bobot kepentingan, nilai tiap gedung dinormalisasi, lalu
          dijumlahkan terbobot menjadi satu skor akhir.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">1. Kriteria dan bobot</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Ada 7 kriteria, semuanya bersifat <em>benefit</em> (semakin tinggi
          nilainya, semakin baik). Bobot menunjukkan tingkat kepentingan
          relatif; total bobot = 100%.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-4 font-semibold">Kode</th>
                <th className="py-2 pr-4 font-semibold">Kriteria</th>
                <th className="py-2 font-semibold">Bobot</th>
              </tr>
            </thead>
            <tbody>
              {KRITERIA.map((k, i) => (
                <tr key={k.id} className="border-b border-slate-100">
                  <td className="py-2 pr-4 text-slate-500">C{i + 1}</td>
                  <td className="py-2 pr-4">{k.nama}</td>
                  <td className="py-2">{Math.round(k.bobot * 100)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Jalur evakuasi dan simulasi evakuasi berbobot terbesar (20%) karena
          keduanya paling langsung menentukan apakah penghuni gedung bisa
          keluar dengan selamat dan terlatih melakukannya.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">2. Skala penilaian</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
          <li><strong>1</strong> — Belum ada</li>
          <li><strong>2</strong> — Ada sebagian / belum terawat / belum rutin</li>
          <li><strong>3</strong> — Ada dan terawat / dilakukan rutin</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">3. Normalisasi dan skor akhir</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          SultengSiaga memakai SAW dengan <strong>referensi ideal</strong>:
          nilai dinormalisasi terhadap kondisi ideal (nilai 3), bukan
          terhadap gedung terbaik di antara yang dibandingkan. Dengan begitu
          skor satu gedung tidak berubah hanya karena gedung pembandingnya
          berbeda, dan gedung yang buruk tidak bisa tampak sempurna hanya
          karena lawannya lebih buruk.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Karena skala penilaiannya 1–3, normalisasinya{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">r = (nilai − 1) / 2</code>{" "}
          sehingga 1→0, 2→0,5, dan 3→1. Skor akhirnya:
        </p>
        <p className="mt-3 rounded-xl bg-slate-50 p-4 text-center font-mono text-sm">
          Skor = Σ (bobot<sub>j</sub> × (nilai<sub>j</sub> − 1) / 2) × 100
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Hasilnya skor 0–100: semua kriteria &quot;belum ada&quot; = 0, semua
          &quot;ada sebagian&quot; = 50, semua &quot;ada &amp; terawat/rutin&quot;
          = 100. Kategorinya: <strong>≥80 Siap</strong>,{" "}
          <strong>55–79 Cukup siap</strong>, dan{" "}
          <strong>&lt;55 Perlu perhatian</strong> — jadi gedung yang semuanya
          baru &quot;ada sebagian&quot; masih masuk Perlu perhatian. Saat
          membandingkan beberapa gedung, gedung dengan skor terendah
          diprioritaskan untuk diperbaiki lebih dulu, dan rekomendasinya
          diurutkan dari defisit terbobot terbesar:{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5">bobot × (3 − nilai) / 2</code>.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">4. Contoh perhitungan</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Dua gedung contoh (data ilustrasi, bukan penilaian gedung nyata):
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-4 font-semibold">Gedung</th>
                {KRITERIA.map((k, i) => (
                  <th key={k.id} className="py-2 pr-3 font-semibold">
                    C{i + 1}
                  </th>
                ))}
                <th className="py-2 font-semibold">Skor</th>
              </tr>
            </thead>
            <tbody>
              {CONTOH.map((g) => (
                <tr key={g.nama} className="border-b border-slate-100">
                  <td className="py-2 pr-4">{g.nama}</td>
                  {g.nilai.map((n, i) => (
                    <td key={i} className="py-2 pr-3">
                      {n}
                    </td>
                  ))}
                  <td className="py-2 font-semibold">
                    {g.skor} · {g.kategori}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Gedung A: (0,20×1) + (0,15×1) + (0,20×0,5) + (0,10×0,5) + (0,15×1) +
          (0,10×0,5) + (0,10×1) = 0,80 → <strong>skor 80 (Siap)</strong>.
          Gedung B: (0,20×0,5) + (0,15×0) + (0,20×0) + (0,10×0) + (0,15×0,5) +
          (0,10×0) + (0,10×0,5) = 0,225 →{" "}
          <strong>skor 23 (Perlu perhatian)</strong>, sehingga Gedung B
          diprioritaskan untuk diperbaiki lebih dulu.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">Keterbatasan</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            Penilaian bersifat mandiri dan subjektif; kejujuran pengisi sangat
            menentukan hasil.
          </li>
          <li>
            Bobot adalah ketetapan awal project ini, bukan standar resmi.
            Bobot idealnya disepakati bersama pihak sekolah/kampus dan ahli
            kebencanaan.
          </li>
          <li>
            Skor ini alat bantu edukasi dan perencanaan internal, bukan
            penilaian resmi keamanan struktur bangunan.
          </li>
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          Coba hitung gedungmu di{" "}
          <Link href="/cek-kesiapsiagaan" className="font-medium underline">
            Cek Kesiapsiagaan
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
