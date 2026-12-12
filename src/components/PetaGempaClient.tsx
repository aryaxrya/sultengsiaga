"use client";

import dynamic from "next/dynamic";
import type { Gempa } from "@/lib/bmkg";
import { usePreferences } from "@/components/Preferences";

function MemuatPeta() {
  const { t } = usePreferences();
  return (
    <div className="flex h-[420px] animate-pulse items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
      {t.peta.memuat}
    </div>
  );
}

const PetaGempa = dynamic(() => import("./PetaGempa"), {
  ssr: false,
  loading: () => <MemuatPeta />,
});

export default function PetaGempaClient({ daftar }: { daftar: Gempa[] }) {
  return <PetaGempa daftar={daftar} />;
}
