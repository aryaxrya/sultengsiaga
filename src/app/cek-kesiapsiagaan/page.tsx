"use client";

import { useMemo, useState } from "react";
import { KRITERIA, hitungKesiapsiagaan } from "@/lib/kesiapsiagaan";

const PILIHAN = [
  { nilai: 1, label: "Belum ada" },
  { nilai: 2, label: "Ada sebagian" },
  { nilai: 3, label: "Ada & terawat/rutin" },
];

type Gedung = {
  id: number;
  nama: string;
  jawaban: Record<string, number>;
};

let idBerikutnya = 2;

export default function CekKesiapsiagaan() {
  const [daftar, setDaftar] = useState<Gedung[]>([
    { id: 1, nama: "", jawaban: {} },
  ]);
  const [aktifId, setAktifId] = useState(1);
  const [sudahDinilai, setSudahDinilai] = useState(false);

  const aktif = daftar.find((g) => g.id === aktifId) ?? daftar[0];
  const semuaLengkap = daftar.every((g) =>
    KRITERIA.every((k) => g.jawaban[k.id] !== undefined),
  );

  const peringkat = useMemo(() => {
    if (!sudahDinilai || !semuaLengkap) return null;
    return daftar
      .map((g, i) => ({
        nama: g.nama.trim() || `Gedung ${i + 1}`,
        hasil: hitungKesiapsiagaan(g.jawaban),
      }))
      .sort((a, b) => a.hasil.skor - b.hasil.skor);
  }, [sudahDinilai, semuaLengkap, daftar]);

  function ubahGedung(id: number, ubah: Partial<Gedung>) {
    setDaftar((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...ubah } : g)),
    );
    setSudahDinilai(false);
  }

  function tambahGedung() {
    if (daftar.length >= 3) return;
    const baru: Gedung = { id: idBerikutnya++, nama: "", jawaban: {} };
    setDaftar((prev) => [...prev, baru]);
    setAktifId(baru.id);
    setSudahDinilai(false);
  }

  function hapusGedung(id: number) {
    if (daftar.length <= 1) return;
    const sisa = daftar.filter((g) => g.id !== id);
    setDaftar(sisa);
    if (aktifId === id) setAktifId(sisa[0].id);
    setSudahDinilai(false);
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold">Cek Kesiapsiagaan Gedung</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Nilai kondisi 1–3 gedung sekolah/kampusmu sendiri, lalu bandingkan.
          Sistem menghitung skor kesiapsiagaan tiap gedung dengan metode SAW
          (Simple Additive Weighting) dan mengurutkan gedung yang paling perlu
          diperbaiki lebih dulu. Penjelasan metodenya ada di{" "}
          <a href="/metode" className="font-medium underline">
            halaman Metode
          </a>
          . Tanpa login — jawabanmu hanya diproses di
          browser ini dan tidak dikirim ke mana pun.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-2">
        {daftar.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setAktifId(g.id)}
            className={
              g.id === aktif.id
                ? "rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white"
                : "rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            }
          >
            {g.nama.trim() || `Gedung ${i + 1}`}
            {KRITERIA.every((k) => g.jawaban[k.id] !== undefined)
              ? " ✓"
              : ""}
          </button>
        ))}
        {daftar.length < 3 && (
          <button
            type="button"
            onClick={tambahGedung}
            className="rounded-full border border-dashed border-slate-400 px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            + Tambah gedung
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-56 flex-1">
            <label className="block text-sm font-semibold" htmlFor="nama-gedung">
              Nama gedung/ruang (opsional)
            </label>
            <input
              id="nama-gedung"
              value={aktif.nama}
              onChange={(e) => ubahGedung(aktif.id, { nama: e.target.value })}
              placeholder="mis. Gedung Fakultas Teknik"
              className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-red-500"
            />
          </div>
          {daftar.length > 1 && (
            <button
              type="button"
              onClick={() => hapusGedung(aktif.id)}
              className="rounded-full border border-red-200 px-4 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
            >
              Hapus gedung ini
            </button>
          )}
        </div>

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
                    onClick={() =>
                      ubahGedung(aktif.id, {
                        jawaban: { ...aktif.jawaban, [k.id]: p.nilai },
                      })
                    }
                    className={
                      aktif.jawaban[k.id] === p.nilai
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
          disabled={!semuaLengkap}
          onClick={() => setSudahDinilai(true)}
          className="mt-8 rounded-full bg-red-600 px-6 py-2.5 font-semibold text-white transition enabled:hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {daftar.length > 1
            ? "Bandingkan Kesiapsiagaan"
            : "Hitung Skor Kesiapsiagaan"}
        </button>
        {!semuaLengkap && (
          <p className="mt-2 text-sm text-slate-500">
            Jawab semua {KRITERIA.length} kriteria untuk setiap gedung dulu ya.
            Gedung yang sudah lengkap ditandai ✓.
          </p>
        )}
      </div>

      {peringkat && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">
            {peringkat.length > 1
              ? "Peringkat prioritas perbaikan"
              : "Hasil penilaian"}
          </h2>
          {peringkat.length > 1 && (
            <p className="mt-1 text-sm text-slate-500">
              Diurutkan dari skor terendah: gedung paling atas adalah yang
              paling perlu diperbaiki lebih dulu.
            </p>
          )}
          <ol className="mt-4 space-y-4">
            {peringkat.map((item, i) => (
              <li
                key={item.nama + i}
                className="rounded-2xl border border-slate-200 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold">
                    {peringkat.length > 1 ? `${i + 1}. ` : ""}
                    {item.nama}
                  </p>
                  <p className="text-sm text-slate-600">
                    Skor{" "}
                    <span className="text-2xl font-extrabold text-slate-900">
                      {item.hasil.skor}
                    </span>{" "}
                    · {item.hasil.kategori}
                  </p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={
                      item.hasil.skor >= 80
                        ? "h-full bg-emerald-500"
                        : item.hasil.skor >= 55
                          ? "h-full bg-amber-500"
                          : "h-full bg-red-500"
                    }
                    style={{ width: `${item.hasil.skor}%` }}
                  />
                </div>
                {item.hasil.terlemah.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
                    {item.hasil.terlemah.map((k) => (
                      <li key={k.id}>
                        <strong>{k.nama}:</strong> {k.rekomendasi}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-slate-700">
                    Semua kriteria terpenuhi. Pertahankan dengan simulasi rutin
                    dan pemeriksaan berkala.
                  </p>
                )}
              </li>
            ))}
          </ol>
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
