import InfoGempaClient from "@/components/InfoGempaClient";
import { gempaDirasakan, gempaM5 } from "@/lib/bmkg";

export const revalidate = 300;

export const metadata = {
  title: "Info Gempa — SultengSiaga",
  description:
    "Gempa M5.0+ dan gempa dirasakan terakhir dari data terbuka BMKG, lengkap dengan jarak episentrum dari Palu.",
};

export default async function InfoGempa() {
  const [m5, dirasakan] = await Promise.all([gempaM5(), gempaDirasakan()]);
  return <InfoGempaClient m5={m5} dirasakan={dirasakan} />;
}
