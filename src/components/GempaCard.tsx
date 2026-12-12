import { jarakKePaluKm, type Gempa } from "@/lib/bmkg";

export default function GempaCard({ gempa }: { gempa: Gempa }) {
  const jarak = jarakKePaluKm(gempa.Coordinates);
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">
            {gempa.Tanggal} · {gempa.Jam}
          </p>
          <h3 className="mt-1 font-semibold text-slate-900">{gempa.Wilayah}</h3>
        </div>
        <span className="shrink-0 rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-red-700">
          M {gempa.Magnitude}
        </span>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600">
        <div>
          <dt className="text-slate-400">Kedalaman</dt>
          <dd className="font-medium text-slate-800">{gempa.Kedalaman}</dd>
        </div>
        <div>
          <dt className="text-slate-400">Jarak dari Palu</dt>
          <dd className="font-medium text-slate-800">
            {jarak !== null ? `±${jarak} km` : "-"}
          </dd>
        </div>
      </dl>
      {gempa.Potensi && (
        <p className="mt-2 text-sm text-slate-600">Potensi: {gempa.Potensi}</p>
      )}
      {gempa.Dirasakan && (
        <p className="mt-2 text-sm text-slate-600">
          Dirasakan: {gempa.Dirasakan}
        </p>
      )}
    </article>
  );
}
