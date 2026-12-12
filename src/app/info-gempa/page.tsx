import GempaCard from "@/components/GempaCard";
import PetaGempaClient from "@/components/PetaGempaClient";
import { gempaDirasakan, gempaM5 } from "@/lib/bmkg";

export const revalidate = 300;

export const metadata = {
  title: "Info Gempa — SultengSiaga",
  description:
    "Gempa M5.0+ dan gempa dirasakan terakhir dari data terbuka BMKG, lengkap dengan jarak episentrum dari Palu.",
};

export default async function InfoGempa() {
  const [m5, dirasakan] = await Promise.all([gempaM5(), gempaDirasakan()]);
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-extrabold">Info Gempa</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Data langsung dari data terbuka BMKG dan diperbarui berkala. Jarak
          dihitung dari episentrum ke Kota Palu. Magnitudo (M) menunjukkan
          kekuatan gempa di sumbernya, sedangkan skala MMI menunjukkan
          guncangan yang dirasakan di suatu tempat — keduanya berbeda.
        </p>
      </header>

      <section>
        <h2 className="text-xl font-bold">Peta titik gempa</h2>
        <p className="mt-1 text-sm text-slate-500">
          Gabungan gempa M5.0+ dan gempa dirasakan terakhir. Klik titik untuk
          melihat magnitudo, kedalaman, dan jaraknya dari Palu.
        </p>
        <div className="mt-4">
          <PetaGempaClient daftar={[...m5, ...dirasakan]} />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold">15 gempa M5.0+ terakhir</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {m5.map((g) => (
            <GempaCard key={g.DateTime + g.Coordinates} gempa={g} />
          ))}
        </div>
        {m5.length === 0 && (
          <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Data BMKG sedang tidak dapat dimuat. Coba lagi beberapa saat lagi.
          </p>
        )}
      </section>

      <section>
        <h2 className="text-xl font-bold">15 gempa dirasakan terakhir</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {dirasakan.map((g) => (
            <GempaCard key={g.DateTime + g.Coordinates} gempa={g} />
          ))}
        </div>
        {dirasakan.length === 0 && (
          <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Data BMKG sedang tidak dapat dimuat. Coba lagi beberapa saat lagi.
          </p>
        )}
      </section>
    </div>
  );
}
