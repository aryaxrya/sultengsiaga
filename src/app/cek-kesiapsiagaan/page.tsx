"use client";

import { useMemo, useState } from "react";
import { KRITERIA, hitungKesiapsiagaan } from "@/lib/kesiapsiagaan";
import { usePreferences } from "@/components/Preferences";
import Reveal from "@/components/Reveal";

const NILAI_PILIHAN = [1, 2, 3];

type Gedung = {
  id: number;
  nama: string;
  jawaban: Record<string, number>;
};

let idBerikutnya = 2;

export default function CekKesiapsiagaan() {
  const { t } = usePreferences();
  const c = t.cek;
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
        nama: g.nama.trim() || `${c.gedung} ${i + 1}`,
        hasil: hitungKesiapsiagaan(g.jawaban),
      }))
      .sort((a, b) => a.hasil.skor - b.hasil.skor);
  }, [sudahDinilai, semuaLengkap, daftar, c.gedung]);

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
      <Reveal>
        <header>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{c.judul}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
            {c.deskripsiA}{" "}
            <a
              href="/metode"
              className="font-semibold text-red-600 underline decoration-red-300 underline-offset-2 transition hover:text-red-500 dark:text-red-400 dark:decoration-red-800"
            >
              {c.halamanMetode}
            </a>
            . {c.deskripsiB}
          </p>
        </header>
      </Reveal>

      <Reveal tunda={80}>
        <div className="flex flex-wrap items-center gap-2">
          {daftar.map((g, i) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setAktifId(g.id)}
              className={
                g.id === aktif.id
                  ? "rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white transition dark:bg-white dark:text-slate-900"
                  : "rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }
            >
              {g.nama.trim() || `${c.gedung} ${i + 1}`}
              {KRITERIA.every((k) => g.jawaban[k.id] !== undefined)
                ? " ✓"
                : ""}
            </button>
          ))}
          {daftar.length < 3 && (
            <button
              type="button"
              onClick={tambahGedung}
              className="rounded-full border border-dashed border-slate-400 px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:border-red-400 hover:text-red-600 dark:border-slate-600 dark:text-slate-300 dark:hover:border-red-500 dark:hover:text-red-400"
            >
              {c.tambahGedung}
            </button>
          )}
        </div>
      </Reveal>

      <Reveal tunda={140}>
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-56 flex-1">
              <label className="block text-sm font-semibold" htmlFor="nama-gedung">
                {c.namaGedung}
              </label>
              <input
                id="nama-gedung"
                value={aktif.nama}
                onChange={(e) =>
                  ubahGedung(aktif.id, { nama: e.target.value })
                }
                placeholder={c.placeholderNama}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-2 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-500 dark:focus:ring-red-950"
              />
            </div>
            {daftar.length > 1 && (
              <button
                type="button"
                onClick={() => hapusGedung(aktif.id)}
                className="rounded-full border border-red-200 px-4 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
              >
                {c.hapusGedung}
              </button>
            )}
          </div>

          <div className="mt-6 space-y-6">
            {KRITERIA.map((k) => {
              const teksKriteria = c.kriteria[k.id];
              return (
                <fieldset key={k.id}>
                  <legend className="text-sm font-semibold">
                    {teksKriteria?.nama ?? k.nama}{" "}
                    <span className="font-normal text-slate-400 dark:text-slate-500">
                      ({c.bobot} {Math.round(k.bobot * 100)}%)
                    </span>
                  </legend>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {teksKriteria?.pertanyaan ?? k.pertanyaan}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {NILAI_PILIHAN.map((nilai, i) => (
                      <button
                        key={nilai}
                        type="button"
                        aria-pressed={aktif.jawaban[k.id] === nilai}
                        onClick={() =>
                          ubahGedung(aktif.id, {
                            jawaban: { ...aktif.jawaban, [k.id]: nilai },
                          })
                        }
                        className={
                          aktif.jawaban[k.id] === nilai
                            ? "scale-105 rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white shadow-md transition dark:bg-white dark:text-slate-900"
                            : "rounded-full border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-50 hover:text-red-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-800 dark:hover:bg-red-950 dark:hover:text-red-300"
                        }
                      >
                        {c.pilihan[i]}
                      </button>
                    ))}
                  </div>
                </fieldset>
              );
            })}
          </div>

          <button
            type="button"
            disabled={!semuaLengkap}
            onClick={() => setSudahDinilai(true)}
            className="mt-8 rounded-full bg-red-600 px-6 py-2.5 font-semibold text-white shadow-lg shadow-red-600/25 transition enabled:hover:-translate-y-0.5 enabled:hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
          >
            {daftar.length > 1 ? c.tombolBanding : c.tombolHitung}
          </button>
          {!semuaLengkap && (
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {c.lengkapiA} {KRITERIA.length} {c.lengkapiB}
            </p>
          )}
        </div>
      </Reveal>

      {peringkat && (
        <Reveal arah="zoom">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold">
              {peringkat.length > 1 ? c.peringkatJudul : c.hasilJudul}
            </h2>
            {peringkat.length > 1 && (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {c.peringkatDeskripsi}
              </p>
            )}
            <ol className="mt-4 space-y-4">
              {peringkat.map((item, i) => (
                <li
                  key={item.nama + i}
                  className="kartu-lift rounded-2xl border border-slate-200 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-semibold">
                      {peringkat.length > 1 ? `${i + 1}. ` : ""}
                      {item.nama}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {c.skor}{" "}
                      <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        {item.hasil.skor}
                      </span>{" "}
                      ·{" "}
                      {c.kategori[item.hasil.kategori] ?? item.hasil.kategori}
                    </p>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`batang-skor h-full rounded-full ${
                        item.hasil.skor >= 80
                          ? "bg-gradient-to-r from-emerald-600 to-emerald-400"
                          : item.hasil.skor >= 55
                            ? "bg-gradient-to-r from-amber-600 to-amber-400"
                            : "bg-gradient-to-r from-red-700 to-red-400"
                      }`}
                      style={{ width: `${item.hasil.skor}%` }}
                    />
                  </div>
                  {item.hasil.terlemah.length > 0 ? (
                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.hasil.terlemah.map((k) => (
                        <li key={k.id}>
                          <strong>
                            {c.kriteria[k.id]?.nama ?? k.nama}:
                          </strong>{" "}
                          {c.kriteria[k.id]?.rekomendasi ?? k.rekomendasi}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
                      {c.semuaTerpenuhi}
                    </p>
                  )}
                </li>
              ))}
            </ol>
            <p className="mt-6 text-xs leading-relaxed text-slate-400 dark:text-slate-500">
              {c.catatan}
            </p>
          </section>
        </Reveal>
      )}
    </div>
  );
}
