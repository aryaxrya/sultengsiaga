"use client";

import { useMemo, useState } from "react";
import { KRITERIA, hitungKesiapsiagaan } from "@/lib/kesiapsiagaan";

const PILIHAN = [
  { nilai: 1, label: "Belum ada" },
  { nilai: 2, label: "Ada sebagian" },
  { nilai: 3, label: "Ada & terawat/rutin" },
];

export default function CekKesiapsiagaan() {
  const [namaGedung, setNamaGedung] = useState("");
  const [jawaban, setJawaban] = useState<Record<string, number>>({});
  const [sudahDinilai, setSudahDinilai] = useState(false);

  const lengkap = KRITERIA.every((k) => jawaban[k.id] !== undefined);
  const hasil = useMemo(
    () => (sudahDinilai && lengkap ? hitungKesiapsiagaan(jawaban) : null),
    [sudahDinilai, lengkap, jawaban],
  );

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold">Cek Kesiapsiagaan Gedung</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Nilai kondisi gedung sekolah/kampusmu sendiri. Sistem menghitung skor
          kesiapsiagaan dengan metode SAW (Simple Additive Weighting) dan
          menunjukkan perbaikan yang paling prioritas. Tanpa login — jawabanmu
          hanya diproses di browser ini dan tidak dikirim ke mana pun.
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <label className="block text-sm font-semibold" htmlFor="nama-gedung">
          Nama gedung/ruang (opsional)
        </label>
        <input
          id="nama-gedung"
          value={namaGedung}
          onChange={(e) => setNamaGedung(e.target.value)}
          placeholder="mis. Gedung Fakultas Teknik"
          className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-red-500"
        />

        <div className="mt-6 space-y-6">
          {KRITERIA.map((k) => (
            <fieldset key={k.id}>
              <legend className="text-sm font-semibold">
                {k.nama}{" "}
                <span className="font-normal text-slate-400">
                  (bobot {Math.round(k.bobot * 100)}%)
                </span>
              </legend>
              <p className="mt-1 text-sm text-slate-600">{k.pertanyaan}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {PILIHAN.map((p) => (
                  <button
                    key={p.nilai}
                    type="button"
                    onClick={() => {
                      setJawaban((prev) => ({ ...prev, [k.id]: p.nilai }));
                      setSudahDinilai(false);
                    }}
                    className={
                      jawaban[k.id] === p.nilai
                        ? "rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white"
                        : "rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
                    }
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <button
          type="button"
          disabled={!lengkap}
          onClick={() => setSudahDinilai(true)}
          className="mt-8 rounded-full bg-red-600 px-6 py-2.5 font-semibold text-white transition enabled:hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Hitung Skor Kesiapsiagaan
        </button>
        {!lengkap && (
          <p className="mt-2 text-sm text-slate-500">
            Jawab semua {KRITERIA.length} kriteria dulu ya.
          </p>
        )}
      </div>

      {hasil && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">
            Hasil{namaGedung ? ` — ${namaGedung}` : ""}
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <span className="text-5xl font-extrabold">{hasil.skor}</span>
            <div>
              <p className="font-semibold">{hasil.kategori}</p>
              <p className="text-sm text-slate-500">
                Skor 0–100 dari pembobotan SAW atas {KRITERIA.length} kriteria.
              </p>
            </div>
          </div>
          {hasil.terlemah.length > 0 ? (
            <>
              <h3 className="mt-6 font-semibold">Prioritas perbaikan</h3>
              <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
                {hasil.terlemah.map((k) => (
                  <li key={k.id}>
                    <strong>{k.nama}:</strong> {k.rekomendasi}
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="mt-4 text-sm text-slate-700">
              Semua kriteria terpenuhi. Pertahankan dengan simulasi rutin dan
              pemeriksaan berkala.
            </p>
          )}
          <p className="mt-6 text-xs leading-relaxed text-slate-400">
            Catatan: skor ini alat bantu edukasi dan perencanaan internal,
            bukan penilaian resmi keamanan bangunan. Penilaian struktur gedung
            tetap memerlukan tenaga ahli dan instansi berwenang.
          </p>
        </section>
      )}
    </div>
  );
}
