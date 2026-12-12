import Link from "next/link";
import GempaCard from "@/components/GempaCard";
import PetaGempaClient from "@/components/PetaGempaClient";
import { gempaDirasakan, gempaTerbaru, jarakKePaluKm } from "@/lib/bmkg";

export const revalidate = 300;

export default async function Beranda() {
  const [terbaru, dirasakan] = await Promise.all([
    gempaTerbaru(),
    gempaDirasakan(),
  ]);
  const dekatPalu = dirasakan
    .map((g) => ({ g, jarak: jarakKePaluKm(g.Coordinates) ?? Infinity }))
    .sort((a, b) => a.jarak - b.jarak)
    .slice(0, 3)
    .map((x) => x.g);

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-slate-900 px-6 py-10 text-white">
        <h1 className="max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
          Info gempa dan kesiapsiagaan untuk Sulawesi Tengah
        </h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Dashboard publik berbasis data resmi BMKG. Tanpa login, tanpa
          notifikasi — cukup buka, baca, dan siapkan diri. Dilengkapi edukasi
          kebencanaan dan cek kesiapsiagaan sekolah/kampus.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/info-gempa" className="rounded-full bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-500">
            Lihat Info Gempa
          </Link>
          <Link href="/cek-kesiapsiagaan" className="rounded-full bg-white px-5 py-2.5 font-semibold text-slate-900 transition hover:bg-slate-100">
            Cek Kesiapsiagaan
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold">Gempa terbaru (BMKG)</h2>
        <div className="mt-4">
          {terbaru ? (
            <GempaCard gempa={terbaru} />
          ) : (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Data BMKG sedang tidak dapat dimuat. Coba muat ulang halaman ini
              beberapa saat lagi, atau cek langsung di bmkg.go.id.
            </p>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold">Peta titik gempa</h2>
        <p className="mt-1 text-sm text-slate-500">
          Episentrum gempa dirasakan terakhir dari BMKG, dengan Kota Palu
          sebagai titik acuan.
        </p>
        <div className="mt-4">
          <PetaGempaClient daftar={dirasakan} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold">Gempa dirasakan terdekat dari Palu</h2>
        <p className="mt-1 text-sm text-slate-500">
          Dari 15 gempa dirasakan terakhir versi BMKG, diurutkan dari yang
          episentrumnya paling dekat dengan Kota Palu.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dekatPalu.map((g) => (
            <GempaCard key={g.DateTime + g.Coordinates} gempa={g} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link href="/edukasi" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow">
          <h2 className="text-lg font-bold">Edukasi kebencanaan</h2>
          <p className="mt-1 text-sm text-slate-600">
            Apa yang dilakukan sebelum, saat, dan sesudah gempa, tanda-tanda
            tsunami, isi tas siaga, dan evakuasi di sekolah/kampus.
          </p>
        </Link>
        <Link href="/cek-kesiapsiagaan" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow">
          <h2 className="text-lg font-bold">Cek kesiapsiagaan gedung</h2>
          <p className="mt-1 text-sm text-slate-600">
            Nilai jalur evakuasi, titik kumpul, simulasi, dan perlengkapan
            darurat gedungmu. Sistem menghitung skor dan prioritas perbaikan
            dengan metode SAW.
          </p>
        </Link>
      </section>
    </div>
  );
}
