"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Arah = "atas" | "kiri" | "kanan" | "zoom";

const KELAS_ARAH: Record<Arah, string> = {
  atas: "",
  kiri: "reveal-dari-kiri",
  kanan: "reveal-dari-kanan",
  zoom: "reveal-zoom",
};

/**
 * Membungkus konten agar muncul beranimasi saat masuk viewport (scroll).
 * Menghormati prefers-reduced-motion lewat CSS di globals.css dan di sini.
 */
export default function Reveal({
  children,
  arah = "atas",
  tunda = 0,
  className = "",
}: {
  children: ReactNode;
  arah?: Arah;
  /** Jeda animasi dalam milidetik, untuk efek berurutan (stagger). */
  tunda?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [terlihat, setTerlihat] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // prefers-reduced-motion ditangani CSS (konten langsung terlihat).
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setTerlihat(true));
      return () => cancelAnimationFrame(id);
    }
    const pengamat = new IntersectionObserver(
      (entri) => {
        for (const e of entri) {
          if (e.isIntersecting) {
            setTerlihat(true);
            pengamat.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${KELAS_ARAH[arah]} ${terlihat ? "reveal-terlihat" : ""} ${className}`}
      style={{ transitionDelay: terlihat ? `${tunda}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
