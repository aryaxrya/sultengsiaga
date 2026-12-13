"use client";

import Ilustrasi, { type JenisIlustrasi } from "@/components/Ilustrasi";
import { usePreferences } from "@/components/Preferences";
import Reveal from "@/components/Reveal";

export default function EdukasiClient() {
  const { t } = usePreferences();
  const e = t.edukasi;

  return (
    <div className="space-y-10">
      <Reveal>
        <header>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{e.judul}</h1>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
            {e.deskripsi}
          </p>
        </header>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {e.bagian.map((s, i) => (
          <Reveal
            key={s.ikon}
            arah={i % 2 === 0 ? "kiri" : "kanan"}
            tunda={(i % 2) * 110}
            className="h-full"
          >
            <section className="kartu-lift h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <Ilustrasi jenis={s.ikon as JenisIlustrasi} judul={s.judul} />
              <h2 className="mt-4 text-lg font-semibold">{s.judul}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {s.isi.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}
      </div>

      <Reveal arah="zoom">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-semibold">{e.sumberJudul}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {e.sumber.map((s) => (
              <li key={s.href}>
                <a
                  className="font-medium underline decoration-red-300 underline-offset-2 transition hover:text-red-600 dark:decoration-red-800 dark:hover:text-red-400"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {s.label}
                </a>{" "}
                {s.catatan}
              </li>
            ))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
