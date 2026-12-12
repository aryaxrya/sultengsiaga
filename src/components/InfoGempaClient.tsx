"use client";

import GempaCard from "@/components/GempaCard";
import PetaGempaClient from "@/components/PetaGempaClient";
import { usePreferences } from "@/components/Preferences";
import Reveal from "@/components/Reveal";
import type { Gempa } from "@/lib/bmkg";

function DaftarGempa({
  judul,
  daftar,
  gagal,
}: {
  judul: string;
  daftar: Gempa[];
  gagal: string;
}) {
  return (
    <section>
      <Reveal>
        <h2 className="text-xl font-bold">{judul}</h2>
      </Reveal>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {daftar.map((g, i) => (
          <Reveal
            key={g.DateTime + g.Coordinates}
            tunda={(i % 6) * 90}
            className="h-full"
          >
            <GempaCard gempa={g} />
          </Reveal>
        ))}
      </div>
      {daftar.length === 0 && (
        <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
          {gagal}
        </p>
      )}
    </section>
  );
}

export default function InfoGempaClient({
  m5,
  dirasakan,
}: {
  m5: Gempa[];
  dirasakan: Gempa[];
}) {
  const { t } = usePreferences();
  const info = t.info;

  return (
    <div className="space-y-12">
      <Reveal>
        <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-600 to-orange-500 px-6 py-9 text-white shadow-lg dark:from-red-950 dark:via-red-900 dark:to-orange-900 sm:px-8">
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-white/40"
          >
            <circle cx="100" cy="100" r="18" fill="none" stroke="currentColor" strokeWidth="3" className="animasi-cincin" />
            <circle cx="100" cy="100" r="18" fill="none" stroke="currentColor" strokeWidth="3" className="animasi-cincin animasi-cincin-tunda" />
            <circle cx="100" cy="100" r="9" fill="currentColor" className="animasi-denyut" />
          </svg>
          <h1 className="relative text-3xl font-extrabold">{info.judul}</h1>
          <p className="relative mt-2 max-w-2xl text-red-50">{info.deskripsi}</p>
          {info.catatanData && (
            <p className="relative mt-3 text-xs text-red-100/90">
              {info.catatanData}
            </p>
          )}
        </header>
      </Reveal>

      <Reveal arah="zoom">
        <section>
          <h2 className="text-xl font-bold">{info.petaJudul}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {info.petaDeskripsi}
          </p>
          <div className="mt-4">
            <PetaGempaClient daftar={[...m5, ...dirasakan]} />
          </div>
        </section>
      </Reveal>

      <DaftarGempa judul={info.m5Judul} daftar={m5} gagal={info.dataGagal} />
      <DaftarGempa
        judul={info.dirasakanJudul}
        daftar={dirasakan}
        gagal={info.dataGagal}
      />
    </div>
  );
}
