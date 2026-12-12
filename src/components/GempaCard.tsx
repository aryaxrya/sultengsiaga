"use client";

import { jarakKePaluKm, type Gempa } from "@/lib/bmkg";
import { usePreferences } from "@/components/Preferences";

export default function GempaCard({ gempa }: { gempa: Gempa }) {
  const { t } = usePreferences();
  const jarak = jarakKePaluKm(gempa.Coordinates);
  const m = Number(gempa.Magnitude) || 0;
  const warnaBadge =
    m >= 5
      ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300"
      : m >= 4
        ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
        : "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300";
  return (
    <article className="kartu-lift group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {gempa.Tanggal} · {gempa.Jam}
          </p>
          <h3 className="mt-1 font-semibold text-slate-900 dark:text-white">
            {gempa.Wilayah}
          </h3>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-sm font-bold ${warnaBadge}`}
        >
          M {gempa.Magnitude}
        </span>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-300">
        <div>
          <dt className="text-slate-400 dark:text-slate-500">
            {t.kartu.kedalaman}
          </dt>
          <dd className="font-medium text-slate-800 dark:text-slate-100">
            {gempa.Kedalaman}
          </dd>
        </div>
        <div>
          <dt className="text-slate-400 dark:text-slate-500">
            {t.kartu.jarakPalu}
          </dt>
          <dd className="font-medium text-slate-800 dark:text-slate-100">
            {jarak !== null ? `±${jarak} km` : "-"}
          </dd>
        </div>
      </dl>
      {gempa.Potensi && (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {t.kartu.potensi}: {gempa.Potensi}
        </p>
      )}
      {gempa.Dirasakan && (
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {t.kartu.dirasakan}: {gempa.Dirasakan}
        </p>
      )}
    </article>
  );
}
