export type Gempa = {
  Tanggal: string;
  Jam: string;
  DateTime: string;
  Coordinates: string;
  Magnitude: string;
  Kedalaman: string;
  Wilayah: string;
  Potensi?: string;
  Dirasakan?: string;
  Shakemap?: string;
};

const BASE = "https://data.bmkg.go.id/DataMKG/TEWS";

/** Titik acuan Kota Palu untuk menghitung jarak episentrum. */
export const PALU = { lat: -0.8917, lon: 119.8707 };

export function jarakKePaluKm(coordinates: string): number | null {
  const [lat, lon] = coordinates.split(",").map(Number);
  if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
  const R = 6371;
  const dLat = ((lat - PALU.lat) * Math.PI) / 180;
  const dLon = ((lon - PALU.lon) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((PALU.lat * Math.PI) / 180) *
      Math.cos((lat * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

async function ambil<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}/${path}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function gempaTerbaru(): Promise<Gempa | null> {
  const data = await ambil<{ Infogempa: { gempa: Gempa } }>("autogempa.json");
  return data?.Infogempa?.gempa ?? null;
}

export async function gempaDirasakan(): Promise<Gempa[]> {
  const data = await ambil<{ Infogempa: { gempa: Gempa[] } }>(
    "gempadirasakan.json",
  );
  return data?.Infogempa?.gempa ?? [];
}

export async function gempaM5(): Promise<Gempa[]> {
  const data = await ambil<{ Infogempa: { gempa: Gempa[] } }>(
    "gempaterkini.json",
  );
  return data?.Infogempa?.gempa ?? [];
}
