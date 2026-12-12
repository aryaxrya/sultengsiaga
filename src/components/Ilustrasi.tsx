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


/** Orang berlari: kepala, badan condong, lengan & kaki jelas terbaca. */
function OrangBerlari({
  x,
  y,
  skala = 1,
  warna,
  kelas = "",
}: {
  x: number;
  y: number;
  skala?: number;
  warna: string;
  kelas?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${skala})`} className={kelas}>
      <circle cx="7" cy="-27" r="6.5" fill="#fbbf24" />
      <path
        d="M3 -20 L-3 -5 M1 -16 L12 -11 L18 -17 M1 -16 L-11 -9 M-3 -5 L8 3 L7 14 M-3 -5 L-13 1 L-19 -5"
        fill="none"
        stroke={warna}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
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
      // Gelombang besar dari laut -> pantai -> orang berlari naik ke bukit aman
      return (
        <g>
          <path
            d="M8 156 C14 92 48 42 104 34 C76 52 66 78 78 104 C60 84 34 96 30 130 C28 142 30 150 34 156 Z"
            fill="#2563eb"
            className="animasi-goyang"
          />
          <path
            d="M8 156 C40 140 74 150 108 142 L150 156 Z"
            fill="#38bdf8"
            opacity="0.85"
          />
          <path d="M96 156 L196 156 L262 84 L312 156 Z" fill="#16a34a" />
          <path d="M196 156 L262 84 L312 156 L262 156 Z" fill="#15803d" opacity="0.55" />
          <path
            d="M128 148 C172 132 214 108 248 88"
            fill="none"
            stroke="#dc2626"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="2 11"
            className="animasi-gelombang"
          />
          <path d="M240 78 l16 4 l-10 13 Z" fill="#dc2626" />
          <OrangBerlari x={168} y={126} warna="#7c2d12" kelas="animasi-naik-turun" />
          <OrangBerlari x={208} y={104} skala={0.85} warna="#1e3a8a" />
          <rect x="258" y="42" width="5" height="44" rx="2.5" fill="#14532d" />
          <path d="M263 44 h34 l-10 11 l10 11 h-34 Z" fill="#dc2626" className="animasi-goyang" />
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
      // Gedung sekolah, siswa keluar lewat pintu mengikuti jalur ke titik kumpul
      return (
        <g>
          <rect x="34" y="62" width="104" height="92" rx="5" fill="#65a30d" />
          <path d="M26 66 L86 32 L146 66 Z" fill="#3f6212" />
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={46 + c * 32}
                y={76 + r * 26}
                width="20"
                height="16"
                rx="3"
                fill="#ecfccb"
              />
            )),
          )}
          <rect x="72" y="118" width="28" height="36" rx="3" fill="#365314" />
          <path d="M100 118 l14 6 v30 h-14 Z" fill="#a3e635" />
          <g>
            <rect x="108" y="92" width="40" height="22" rx="5" fill="#16a34a" />
            <path
              d="M118 103 h18 M130 96 l7 7 l-7 7"
              fill="none"
              stroke="#f0fdf4"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <path
            d="M104 156 C150 146 196 146 238 154"
            fill="none"
            stroke="#16a34a"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="2 11"
            className="animasi-gelombang"
          />
          <OrangBerlari x={132} y={140} skala={0.9} warna="#7c2d12" kelas="animasi-naik-turun" />
          <OrangBerlari x={178} y={138} skala={0.9} warna="#1e3a8a" />
          <OrangBerlari x={220} y={140} skala={0.9} warna="#581c87" kelas="animasi-naik-turun" />
          <ellipse cx="272" cy="156" rx="34" ry="6" fill="#16a34a" opacity="0.3" />
          <rect x="269" y="96" width="5" height="58" rx="2.5" fill="#14532d" />
          <path d="M274 98 h36 l-11 12 l11 12 h-36 Z" fill="#0284c7" className="animasi-goyang" />
          <rect x="24" y="156" width="272" height="6" rx="3" fill="#65a30d" opacity="0.35" />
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
  // Outline Provinsi Sulawesi Tengah digambar manual mengikuti peta acuan:
  // lengan utara Toli-Toli/Buol, pantai barat sempit Parigi Moutong/Donggala,
  // Palu/Sigi, Poso, Teluk Tomini + Togean, lengan timur Banggai,
  // Banggai Kepulauan, dan ekor Morowali menjulur ke selatan.
  const kota = [
    { nama: "Toli-Toli", x: 92, y: 30, lx: 8, ly: 24, terang: true },
    { nama: "Poso", x: 88, y: 162, lx: 96, ly: 166, terang: false },
    { nama: "Luwuk", x: 206, y: 138, lx: 196, ly: 100, terang: true },
    { nama: "Morowali", x: 140, y: 224, lx: 168, ly: 228, terang: true },
  ];
  const pulau = [
    { cx: 132, cy: 94, rx: 10, ry: 5 },
    { cx: 150, cy: 90, rx: 8, ry: 4 },
    { cx: 204, cy: 172, rx: 10, ry: 7 },
    { cx: 224, cy: 186, rx: 8, ry: 6 },
    { cx: 236, cy: 206, rx: 6, ry: 5 },
    { cx: 218, cy: 210, rx: 5, ry: 4 },
  ];
  return (
    <div
      className="overflow-hidden rounded-3xl border border-white/15 bg-slate-950/50 shadow-2xl backdrop-blur"
      role="img"
      aria-label={judul}
    >
      <svg viewBox="0 0 260 300" className="h-72 w-full lg:h-80" aria-hidden="true">
        <defs>
          <linearGradient id="peta-sulteng-darat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f8fafc" />
            <stop offset="1" stopColor="#cbd5e1" />
          </linearGradient>
          <radialGradient id="peta-sulteng-sorot" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ef4444" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ef4444" stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`v${i}`} x1={20 + i * 38} y1="8" x2={20 + i * 38} y2="292" stroke="#ffffff" strokeOpacity="0.07" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="8" y1={18 + i * 38} x2="252" y2={18 + i * 38} stroke="#ffffff" strokeOpacity="0.07" />
        ))}
        <path
          d="M78 28 L92 12 L104 18 L108 36 L122 24 L148 16 L168 28 L156 44 L132 50 L114 62 L100 78 L90 94 L94 108 L126 114 L170 106 L206 110 L228 124 L230 142 L214 158 L190 156 L172 170 L158 188 L146 216 L148 246 L162 272 L154 292 L136 270 L122 238 L112 208 L100 192 L78 196 L64 174 L58 148 L46 134 L50 116 L48 100 L54 76 L62 48 Z"
          fill="url(#peta-sulteng-darat)"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {pulau.map((pl) => (
          <ellipse key={`${pl.cx}-${pl.cy}`} cx={pl.cx} cy={pl.cy} rx={pl.rx} ry={pl.ry} fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
        ))}
        <ellipse cx="72" cy="138" rx="42" ry="44" fill="url(#peta-sulteng-sorot)" />
        {kota.map((k) => (
          <g key={k.nama}>
            <circle cx={k.x} cy={k.y} r="3" fill="#334155" />
            <text
              x={k.lx}
              y={k.ly}
              fontSize="11"
              fontWeight="700"
              fill={k.terang ? "#ffffff" : "#334155"}
            >
              {k.nama}
            </text>
          </g>
        ))}
        <circle cx="54" cy="130" r="16" fill="none" stroke="#ef4444" strokeWidth="2" className="animasi-cincin" />
        <circle cx="54" cy="130" r="9" fill="none" stroke="#f87171" strokeWidth="2" className="animasi-cincin" />
        <circle cx="54" cy="130" r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        <text x="12" y="122" fontSize="12" fontWeight="800" fill="#ffffff">
          Palu
        </text>
      </svg>
      <p className="border-t border-white/10 px-4 py-2.5 text-center text-xs font-semibold tracking-wide text-slate-200">
        {judul}
      </p>
    </div>
  );
}
