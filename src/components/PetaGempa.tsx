"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { PALU, jarakKePaluKm, type Gempa } from "@/lib/bmkg";

function warnaMagnitudo(m: number): string {
  if (m >= 5) return "#dc2626";
  if (m >= 4) return "#ea580c";
  return "#d97706";
}

export default function PetaGempa({ daftar }: { daftar: Gempa[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false }).setView(
      [PALU.lat, PALU.lon],
      5,
    );
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    L.circleMarker([PALU.lat, PALU.lon], {
      radius: 7,
      color: "#0f172a",
      weight: 2,
      fillColor: "#ffffff",
      fillOpacity: 1,
    })
      .addTo(map)
      .bindPopup("<strong>Kota Palu</strong><br/>Titik acuan jarak");

    const titik: L.LatLngExpression[] = [[PALU.lat, PALU.lon]];
    for (const g of daftar) {
      const [lat, lon] = g.Coordinates.split(",").map(Number);
      if (Number.isNaN(lat) || Number.isNaN(lon)) continue;
      const m = Number(g.Magnitude) || 0;
      const jarak = jarakKePaluKm(g.Coordinates);
      titik.push([lat, lon]);
      L.circleMarker([lat, lon], {
        radius: Math.max(5, m * 2.2),
        color: warnaMagnitudo(m),
        weight: 1.5,
        fillColor: warnaMagnitudo(m),
        fillOpacity: 0.55,
      })
        .addTo(map)
        .bindPopup(
          `<strong>M ${g.Magnitude}</strong> — ${g.Wilayah}<br/>` +
            `${g.Tanggal} · ${g.Jam}<br/>Kedalaman ${g.Kedalaman}` +
            (jarak !== null ? `<br/>±${jarak} km dari Palu` : "") +
            (g.Potensi ? `<br/>${g.Potensi}` : ""),
        );
    }
    if (titik.length > 1) {
      map.fitBounds(L.latLngBounds(titik), { padding: [24, 24] });
    }
    return () => {
      map.remove();
    };
  }, [daftar]);

  return (
    <div>
      <div
        ref={ref}
        className="z-0 h-[420px] w-full overflow-hidden rounded-2xl border border-slate-200"
        role="img"
        aria-label="Peta titik gempa dari data BMKG dengan Kota Palu sebagai titik acuan"
      />
      <p className="mt-2 text-xs text-slate-500">
        Lingkaran merah/oranye = episentrum gempa (semakin besar, semakin besar
        magnitudonya). Titik putih = Kota Palu. Klik titik untuk detail. Data:
        BMKG. Peta dasar: OpenStreetMap.
      </p>
    </div>
  );
}
