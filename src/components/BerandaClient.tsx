"use client";

import Link from "next/link";
import GempaCard from "@/components/GempaCard";
import { GelombangSeismik, PetaSulteng } from "@/components/Ilustrasi";
import PetaGempaClient from "@/components/PetaGempaClient";
import { usePreferences } from "@/components/Preferences";
import Reveal from "@/components/Reveal";
import type { Gempa } from "@/lib/bmkg";

export default function BerandaClient({
  terbaru,
  dirasakan,
  dekatPalu,
}: {
  terbaru: Gempa | null;
  dirasakan: Gempa[];
  dekatPalu: Gempa[];
}) {
  const { t } = usePreferences();
  const b = t.beranda;

  return (
    <div className="space-y-12">
      <Reveal arah="zoom">
        <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 px-6 py-12 text-white sm:px-10">
          <GelombangSeismik className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full text-red-400" />
          <div className="relative flex items-start justify-between gap-6">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300">
                <span className="animasi-denyut inline-block h-2 w-2 rounded-full bg-red-400" />
                {b.badge}
              </p>
              <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
                {b.judul}
              </h1>
              <p className="mt-4 max-w-2xl text-slate-300">{b.deskripsi}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/info-gempa"
                  className="rounded-lg bg-red-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-red-500"
                >
                  {b.tombolInfo}
                </Link>
                <Link
                  href="/cek-kesiapsiagaan"
                  className="rounded-lg border border-white/25 px-5 py-2.5 font-medium text-white transition-colors hover:bg-white/10"
                >
                  {b.tombolCek}
                </Link>
              </div>
            </div>
            <div className="hidden w-64 shrink-0 sm:block lg:w-72">
              <PetaSulteng judul={b.petaSulteng} />
            </div>
          </div>
          <p className="relative mt-10 flex items-center gap-2 text-xs font-medium text-slate-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v16M6 14l6 6 6-6" />
            </svg>
            {b.gulir}
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section>
          <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <span className="animasi-denyut inline-block h-2.5 w-2.5 rounded-full bg-red-600" />
            {b.gempaTerbaru}
          </h2>
          <div className="mt-4">
            {terbaru ? (
              <GempaCard gempa={terbaru} />
            ) : (
              <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
                {b.dataGagal}
              </p>
            )}
          </div>
          {b.catatanData && (
            <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
              {b.catatanData}
            </p>
          )}
        </section>
      </Reveal>

      <Reveal arah="kiri">
        <section>
          <h2 className="text-xl font-semibold tracking-tight">{b.petaJudul}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {b.petaDeskripsi}
          </p>
          <div className="mt-4">
            <PetaGempaClient daftar={dirasakan} />
          </div>
        </section>
      </Reveal>

      <section>
        <Reveal>
          <h2 className="text-xl font-semibold tracking-tight">{b.dekatJudul}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {b.dekatDeskripsi}
          </p>
        </Reveal>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dekatPalu.map((g, i) => (
            <Reveal key={g.DateTime + g.Coordinates} tunda={i * 120} className="h-full">
              <GempaCard gempa={g} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {[
          {
            href: "/edukasi",
            judul: b.edukasiJudul,
            deskripsi: b.edukasiDeskripsi,
            aksen: "bg-emerald-600",
          },
          {
            href: "/cek-kesiapsiagaan",
            judul: b.cekJudul,
            deskripsi: b.cekDeskripsi,
            aksen: "bg-red-600",
          },
        ].map((kartu, i) => (
          <Reveal key={kartu.href} arah={i === 0 ? "kiri" : "kanan"} className="h-full">
            <Link
              href={kartu.href}
              className="kartu-lift group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                aria-hidden="true"
                className={`block h-0.5 w-10 ${kartu.aksen}`}
              />
              <h2 className="mt-4 text-lg font-semibold">{kartu.judul}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {kartu.deskripsi}
              </p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-red-600 dark:text-red-400">
                {b.bacaSelengkapnya}
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </p>
            </Link>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
