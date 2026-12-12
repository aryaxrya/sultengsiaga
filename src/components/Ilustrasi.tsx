/**
 * Ilustrasi SVG buatan sendiri untuk SultengSiaga (tanpa aset eksternal).
 * Semua animasi menghormati prefers-reduced-motion lewat globals.css.
 */

export type JenisIlustrasi =
  | "sebelum"
  | "saat"
  | "sesudah"
  | "tsunami"
  | "tas"
  | "golden"
  | "evakuasi";

const LATAR: Record<JenisIlustrasi, string> = {
  sebelum: "from-emerald-100 to-teal-50 dark:from-emerald-950 dark:to-slate-900",
  saat: "from-red-100 to-orange-50 dark:from-red-950 dark:to-slate-900",
  sesudah: "from-sky-100 to-cyan-50 dark:from-sky-950 dark:to-slate-900",
  tsunami: "from-blue-100 to-cyan-50 dark:from-blue-950 dark:to-slate-900",
  tas: "from-amber-100 to-yellow-50 dark:from-amber-950 dark:to-slate-900",
  golden: "from-violet-100 to-fuchsia-50 dark:from-violet-950 dark:to-slate-900",
  evakuasi: "from-lime-100 to-emerald-50 dark:from-lime-950 dark:to-slate-900",
};

/** Gelombang seismik beranimasi untuk latar hero. */
export function GelombangSeismik({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 220"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 110 L140 110 L165 70 L190 150 L215 40 L245 180 L270 110 L420 110 L445 80 L470 140 L495 60 L520 160 L545 110 L800 110"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="animasi-gelombang opacity-50"
      />
      <path
        d="M0 150 L200 150 L225 115 L250 185 L275 95 L300 150 L560 150 L585 120 L610 180 L635 150 L800 150"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        className="animasi-gelombang-lambat opacity-30"
      />
      <circle cx="215" cy="40" r="5" fill="currentColor" className="animasi-denyut" />
      <circle cx="495" cy="60" r="4" fill="currentColor" className="animasi-denyut" />
    </svg>
  );
}

function Adegan({ jenis }: { jenis: JenisIlustrasi }) {
  switch (jenis) {
    case "sebelum":
      // Rumah aman + perisai centang
      return (
        <g>
          <path d="M60 150 V95 L120 55 L180 95 V150 Z" fill="#0f766e" />
          <path d="M48 98 L120 48 L192 98 L180 108 L120 66 L60 108 Z" fill="#134e4a" />
          <rect x="105" y="112" width="30" height="38" rx="3" fill="#ccfbf1" />
          <rect x="72" y="105" width="20" height="20" rx="3" fill="#99f6e4" />
          <rect x="148" y="105" width="20" height="20" rx="3" fill="#99f6e4" />
          <g className="animasi-naik-turun">
            <path
              d="M232 62 l34 12 v26 c0 24 -15 38 -34 48 c-19 -10 -34 -24 -34 -48 V74 Z"
              fill="#059669"
            />
            <path
              d="M214 104 l13 13 l24 -26"
              fill="none"
              stroke="#ecfdf5"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <rect x="40" y="150" width="240" height="6" rx="3" fill="#0f766e" opacity="0.35" />
        </g>
      );
    case "saat":
      // Drop, Cover, Hold On di bawah meja + garis getar
      return (
        <g>
          <g stroke="#dc2626" strokeWidth="4" strokeLinecap="round" opacity="0.75">
            <path d="M52 44 l-12 -12" className="animasi-denyut" />
            <path d="M268 44 l12 -12" className="animasi-denyut" />
            <path d="M160 30 V14" className="animasi-denyut" />
          </g>
          <g className="animasi-goyang">
            <rect x="70" y="78" width="180" height="14" rx="5" fill="#92400e" />
            <rect x="82" y="92" width="12" height="58" fill="#78350f" />
            <rect x="226" y="92" width="12" height="58" fill="#78350f" />
          </g>
          <circle cx="160" cy="112" r="15" fill="#f59e0b" />
          <path
            d="M128 150 c4 -20 18 -28 32 -28 s28 8 32 28 Z"
            fill="#dc2626"
          />
          <path
            d="M136 116 q24 -14 48 0"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <rect x="40" y="150" width="240" height="6" rx="3" fill="#dc2626" opacity="0.35" />
        </g>
      );
    case "sesudah":
      // Titik kumpul: bendera + orang-orang
      return (
        <g>
          <rect x="156" y="34" width="6" height="116" rx="3" fill="#0369a1" />
          <path d="M162 36 h58 l-14 16 l14 16 h-58 Z" fill="#0284c7" className="animasi-goyang" />
          {[
            { x: 84, c: "#0284c7" },
            { x: 122, c: "#0ea5e9" },
            { x: 202, c: "#0369a1" },
            { x: 240, c: "#38bdf8" },
          ].map((o, i) => (
            <g key={o.x} className={i % 2 ? "animasi-naik-turun" : ""}>
              <circle cx={o.x} cy="112" r="11" fill="#fbbf24" />
              <path d={`M${o.x - 13} 150 c2 -16 7 -24 13 -24 s11 8 13 24 Z`} fill={o.c} />
            </g>
          ))}
          <ellipse cx="160" cy="154" rx="120" ry="7" fill="#0284c7" opacity="0.25" />
        </g>
      );
    case "tsunami":
      // Gelombang besar + panah ke tempat tinggi
      return (
        <g>
          <path
            d="M20 150 C50 80 95 45 140 62 C105 72 92 95 100 118 C80 100 55 112 48 150 Z"
            fill="#2563eb"
            className="animasi-goyang"
          />
          <path
            d="M20 150 C70 128 120 142 175 132 C225 123 265 136 300 128 V156 H20 Z"
            fill="#38bdf8"
            opacity="0.8"
          />
          <path d="M205 150 L262 92 L300 150 Z" fill="#16a34a" />
          <path
            d="M196 118 q34 -34 62 -30"
            fill="none"
            stroke="#dc2626"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="2 12"
            className="animasi-gelombang"
          />
          <path d="M246 76 l16 10 l-18 6 Z" fill="#dc2626" />
          <circle cx="262" cy="84" r="7" fill="#fbbf24" />
        </g>
      );
    case "tas":
      // Tas siaga + senter & botol
      return (
        <g>
          <g className="animasi-naik-turun">
            <path
              d="M118 62 c0 -18 84 -18 84 0 v74 c0 12 -10 20 -22 20 h-40 c-12 0 -22 -8 -22 -20 Z"
              fill="#d97706"
            />
            <path d="M118 92 h84 v14 h-84 Z" fill="#b45309" />
            <rect x="140" y="112" width="40" height="30" rx="7" fill="#f59e0b" />
            <path d="M146 62 c0 -22 28 -22 28 0" fill="none" stroke="#92400e" strokeWidth="8" />
            <path d="M152 127 h16 M160 119 v16" stroke="#fff7ed" strokeWidth="6" strokeLinecap="round" />
          </g>
          <g transform="rotate(24 84 118)">
            <rect x="76" y="96" width="16" height="34" rx="4" fill="#334155" />
            <path d="M72 96 h24 l-5 -16 h-14 Z" fill="#facc15" />
          </g>
          <rect x="228" y="92" width="22" height="58" rx="8" fill="#38bdf8" />
          <rect x="234" y="80" width="10" height="14" rx="3" fill="#0369a1" />
          <rect x="40" y="154" width="240" height="6" rx="3" fill="#d97706" opacity="0.35" />
        </g>
      );
    case "golden":
      // Gelombang P cepat vs S lambat + jam
      return (
        <g>
          <circle cx="86" cy="90" r="16" fill="none" stroke="#7c3aed" strokeWidth="4" className="animasi-cincin" />
          <circle cx="86" cy="90" r="16" fill="none" stroke="#7c3aed" strokeWidth="4" className="animasi-cincin animasi-cincin-tunda" />
          <circle cx="86" cy="90" r="9" fill="#dc2626" className="animasi-denyut" />
          <path
            d="M104 66 C150 50 205 50 252 62"
            fill="none"
            stroke="#7c3aed"
            strokeWidth="6"
            strokeLinecap="round"
            className="animasi-gelombang"
          />
          <path d="M244 50 l18 10 l-19 8 Z" fill="#7c3aed" />
          <path
            d="M104 116 C140 128 175 128 205 118"
            fill="none"
            stroke="#dc2626"
            strokeWidth="6"
            strokeLinecap="round"
            className="animasi-gelombang-lambat"
          />
          <path d="M198 106 l18 9 l-18 9 Z" fill="#dc2626" />
          <g className="animasi-naik-turun">
            <circle cx="262" cy="122" r="27" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="5" />
            <path d="M262 122 V104 M262 122 l13 8" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      );
    case "evakuasi":
      // Gedung sekolah + rambu jalur keluar
      return (
        <g>
          <rect x="58" y="58" width="118" height="94" rx="5" fill="#65a30d" />
          <path d="M48 62 L117 28 L186 62 Z" fill="#3f6212" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={72 + c * 36}
                y={72 + r * 26}
                width="22"
                height="16"
                rx="3"
                fill="#ecfccb"
              />
            )),
          )}
          <g className="animasi-naik-turun">
            <rect x="206" y="66" width="74" height="44" rx="8" fill="#16a34a" />
            <circle cx="228" cy="84" r="7" fill="#f0fdf4" />
            <path
              d="M222 104 l8 -12 l10 6 l12 -2 M232 98 l-2 10 M240 98 l8 8"
              fill="none"
              stroke="#f0fdf4"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M258 80 h14 M266 72 l8 8 l-8 8" fill="none" stroke="#f0fdf4" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <path
            d="M96 152 C140 138 190 140 236 126"
            fill="none"
            stroke="#16a34a"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="2 12"
            className="animasi-gelombang"
          />
          <rect x="40" y="152" width="240" height="6" rx="3" fill="#65a30d" opacity="0.35" />
        </g>
      );
  }
}

export default function Ilustrasi({
  jenis,
  judul,
}: {
  jenis: JenisIlustrasi;
  judul: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-gradient-to-br ${LATAR[jenis]}`}
      role="img"
      aria-label={judul}
    >
      <svg viewBox="0 0 320 180" className="h-36 w-full sm:h-40" aria-hidden="true">
        <Adegan jenis={jenis} />
      </svg>
    </div>
  );
}

export function PetaSulteng({ judul }: { judul: string }) {
  const kota = [
    { nama: "Tolitoli", x: 66, y: 52 },
    { nama: "Poso", x: 104, y: 92 },
    { nama: "Luwuk", x: 158, y: 68 },
    { nama: "Morowali", x: 134, y: 108 },
  ];
  return (
    <div
      className="overflow-hidden rounded-3xl border border-white/15 bg-slate-950/50 shadow-2xl backdrop-blur"
      role="img"
      aria-label={judul}
    >
      <svg viewBox="0 0 240 200" className="h-52 w-full lg:h-60" aria-hidden="true">
        <defs>
          <linearGradient id="peta-sulteng-darat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <radialGradient id="peta-sulteng-sorot" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ef4444" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`v${i}`} x1={20 + i * 34} y1="8" x2={20 + i * 34} y2="192" stroke="#ffffff" strokeOpacity="0.07" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="8" y1={18 + i * 34} x2="232" y2={18 + i * 34} stroke="#ffffff" strokeOpacity="0.07" />
        ))}
        <path
          d="M38 78 58 62l24-4 22-20 34-14 38-6 28 10-16 14-38 8-26 12 18 14 26 28-14 12-32-24-14 16 4 34-18 24-18-28-6-30-22 8-20-18 14-10Z"
          fill="url(#peta-sulteng-darat)"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <ellipse cx="86" cy="84" rx="46" ry="38" fill="url(#peta-sulteng-sorot)" />
        {kota.map((k) => (
          <g key={k.nama}>
            <circle cx={k.x} cy={k.y} r="3" fill="#334155" />
            <text x={k.x + 6} y={k.y + 3} fontSize="8.5" fontWeight="600" fill="#e2e8f0">
              {k.nama}
            </text>
          </g>
        ))}
        <circle cx="62" cy="80" r="16" fill="none" stroke="#ef4444" strokeWidth="2" className="animasi-cincin" />
        <circle cx="62" cy="80" r="9" fill="none" stroke="#f87171" strokeWidth="2" className="animasi-cincin" />
        <circle cx="62" cy="80" r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        <text x="52" y="66" fontSize="11" fontWeight="800" fill="#ffffff">
          Palu
        </text>
      </svg>
      <p className="border-t border-white/10 px-4 py-2.5 text-center text-xs font-semibold tracking-wide text-slate-200">
        {judul}
      </p>
    </div>
  );
}
