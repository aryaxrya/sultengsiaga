"use client";

import dynamic from "next/dynamic";
import type { Gempa } from "@/lib/bmkg";

const PetaGempa = dynamic(() => import("./PetaGempa"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500">
      Memuat peta…
    </div>
  ),
});

export default function PetaGempaClient({ daftar }: { daftar: Gempa[] }) {
  return <PetaGempa daftar={daftar} />;
}
