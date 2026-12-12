"use client";

import Link from "next/link";
import { usePreferences } from "@/components/Preferences";
import Reveal from "@/components/Reveal";
import { KRITERIA } from "@/lib/kesiapsiagaan";

const CONTOH = [
  { kunci: "contohA" as const, nilai: [3, 3, 2, 2, 3, 2, 3], skor: 80, kategori: "Siap" },
  {
    kunci: "contohB" as const,
    nilai: [2, 1, 1, 1, 2, 1, 2],
    skor: 23,
    kategori: "Perlu perhatian",
  },
];

const KELAS_KARTU =
  "kartu-lift rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900";
const KELAS_TEKS =
  "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300";
const KELAS_KODE =
  "rounded bg-slate-100 px-1.5 py-0.5 font-mono dark:bg-slate-800 dark:text-slate-100";

export default function MetodeClient() {
  const { t } = usePreferences();
  const m = t.metode;

  return (
    <div className="space-y-8">
      <Reveal>
        <header>
          <h1 className="text-3xl font-extrabold sm:text-4xl">{m.judul}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
            {m.introA}{" "}
            <strong className="text-slate-900 dark:text-white">
              SAW (Simple Additive Weighting)
            </strong>
            {m.introB}
          </p>
        </header>
      </Reveal>

      <Reveal arah="kiri">
        <section className={KELAS_KARTU}>
          <h2 className="text-lg font-bold">{m.s1Judul}</h2>
          <p className={KELAS_TEKS}>
            {m.s1IsiA} <em>benefit</em> {m.s1IsiB}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">{m.kolomKode}</th>
                  <th className="py-2 pr-4 font-semibold">{m.kolomKriteria}</th>
                  <th className="py-2 font-semibold">{m.kolomBobot}</th>
                </tr>
              </thead>
              <tbody>
                {KRITERIA.map((k, i) => (
                  <tr
                    key={k.id}
                    className="border-b border-slate-100 transition hover:bg-red-50/60 dark:border-slate-800 dark:hover:bg-slate-800/60"
                  >
                    <td className="py-2 pr-4 text-slate-500 dark:text-slate-400">
                      C{i + 1}
                    </td>
                    <td className="py-2 pr-4">
                      {t.cek.kriteria[k.id]?.nama ?? k.nama}
                    </td>
                    <td className="py-2">
                      <span className="inline-flex items-center gap-2">
                        {Math.round(k.bobot * 100)}%
                        <span
                          aria-hidden="true"
                          className="hidden h-1.5 rounded-full bg-gradient-to-r from-red-600 to-orange-400 sm:block"
                          style={{ width: `${k.bobot * 220}px` }}
                        />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`mt-3 ${KELAS_TEKS}`}>{m.s1Catatan}</p>
        </section>
      </Reveal>

      <Reveal arah="kanan">
        <section className={KELAS_KARTU}>
          <h2 className="text-lg font-bold">{m.s2Judul}</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {m.skala.map((label, i) => (
              <li key={label} className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-bold text-white ${
                    i === 0
                      ? "bg-red-500"
                      : i === 1
                        ? "bg-amber-500"
                        : "bg-emerald-500"
                  }`}
                >
                  {i + 1}
                </span>
                {label}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal arah="kiri">
        <section className={KELAS_KARTU}>
          <h2 className="text-lg font-bold">{m.s3Judul}</h2>
          <p className={KELAS_TEKS}>
            {m.s3IsiA}{" "}
            <strong className="text-slate-900 dark:text-white">
              {m.s3ReferensiIdeal}
            </strong>
            {m.s3IsiB}
          </p>
          <p className={KELAS_TEKS}>
            {m.s3RumusA} <code className={KELAS_KODE}>{m.rumusR}</code>{" "}
            {m.s3RumusB}
          </p>
          <p className="mt-3 rounded-2xl bg-gradient-to-r from-red-50 to-orange-50 p-4 text-center font-mono text-sm font-semibold text-slate-800 dark:from-red-950 dark:to-slate-800 dark:text-slate-100">
            {m.rumusSkor}
          </p>
          <p className={`mt-3 ${KELAS_TEKS}`}>
            {m.s3Hasil} <strong>{m.katSiap}</strong>,{" "}
            <strong>{m.katCukup}</strong>,{" "}
            <strong>{m.katPerlu}</strong> {m.s3HasilB}{" "}
            <code className={KELAS_KODE}>{m.rumusDefisit}</code>.
          </p>
        </section>
      </Reveal>

      <Reveal arah="kanan">
        <section className={KELAS_KARTU}>
          <h2 className="text-lg font-bold">{m.s4Judul}</h2>
          <p className={KELAS_TEKS}>{m.s4Isi}</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">{m.kolomGedung}</th>
                  {KRITERIA.map((k, i) => (
                    <th key={k.id} className="py-2 pr-3 font-semibold">
                      C{i + 1}
                    </th>
                  ))}
                  <th className="py-2 font-semibold">{m.kolomSkor}</th>
                </tr>
              </thead>
              <tbody>
                {CONTOH.map((g) => (
                  <tr
                    key={g.kunci}
                    className="border-b border-slate-100 transition hover:bg-red-50/60 dark:border-slate-800 dark:hover:bg-slate-800/60"
                  >
                    <td className="py-2 pr-4">{m[g.kunci]}</td>
                    {g.nilai.map((n, i) => (
                      <td key={i} className="py-2 pr-3">
                        {n}
                      </td>
                    ))}
                    <td className="py-2 font-semibold">
                      {g.skor} · {t.cek.kategori[g.kategori] ?? g.kategori}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={`mt-3 ${KELAS_TEKS}`}>
            {m.contohHitungA}{" "}
            <strong className="text-slate-900 dark:text-white">
              {m.contohSkorA}
            </strong>
            . {m.contohHitungB}{" "}
            <strong className="text-slate-900 dark:text-white">
              {m.contohSkorB}
            </strong>
            {m.contohAkhir}
          </p>
        </section>
      </Reveal>

      <Reveal arah="zoom">
        <section className={KELAS_KARTU}>
          <h2 className="text-lg font-bold">{m.batasJudul}</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {m.batas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={`mt-4 ${KELAS_TEKS}`}>
            {m.cobaA}{" "}
            <Link
              href="/cek-kesiapsiagaan"
              className="font-semibold text-red-600 underline decoration-red-300 underline-offset-2 transition hover:text-red-500 dark:text-red-400 dark:decoration-red-800"
            >
              {m.cobaTautan}
            </Link>
            .
          </p>
        </section>
      </Reveal>
    </div>
  );
}
