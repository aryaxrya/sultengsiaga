import BerandaClient from "@/components/BerandaClient";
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
    <BerandaClient
      terbaru={terbaru}
      dirasakan={dirasakan}
      dekatPalu={dekatPalu}
    />
  );
}
