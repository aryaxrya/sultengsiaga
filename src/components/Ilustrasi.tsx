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
  // Outline Provinsi Sulawesi Tengah ditelusuri dari peta acuan yang diberikan
  // arya (siluet provinsi: lengan utara Toli-Toli/Buol, pantai barat sempit
  // Parigi Moutong/Donggala, Palu/Sigi, Poso, Teluk Tomini + Togean, lengan
  // timur Banggai, Banggai Kepulauan, ekor Morowali ke selatan), lalu
  // disederhanakan menjadi path SVG.
  const kota = [
    { nama: "Toli-Toli", x: 74, y: 30, lx: 30, ly: 20 },
    { nama: "Poso", x: 100, y: 169, lx: 108, ly: 173 },
    { nama: "Luwuk", x: 217, y: 130, lx: 205, ly: 118 },
    { nama: "Morowali", x: 143, y: 218, lx: 168, ly: 222 },
  ];
  return (
    <div
      className="overflow-hidden rounded-3xl border border-white/15 bg-slate-950/50 shadow-2xl backdrop-blur"
      role="img"
      aria-label={judul}
    >
      <svg viewBox="0 0 280 300" className="h-72 w-full lg:h-80" aria-hidden="true">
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
          <line key={`v${i}`} x1={20 + i * 40} y1="8" x2={20 + i * 40} y2="292" stroke="#ffffff" strokeOpacity="0.07" />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1="8" y1={18 + i * 38} x2="272" y2={18 + i * 38} stroke="#ffffff" strokeOpacity="0.07" />
        ))}
        <g fill="url(#peta-sulteng-darat)" stroke="#94a3b8" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M87.1 8.0L89.6 9.8L100.0 11.1L108.0 16.0L111.1 14.1L116.6 14.1L119.7 11.1L120.3 14.1L118.5 15.4L117.9 19.1L122.8 24.0L127.1 25.8L133.2 25.2L133.9 24.0L141.8 23.4L143.7 24.6L146.8 23.4L149.2 25.2L148.6 27.1L152.3 26.4L153.5 24.6L159.7 27.1L161.5 26.4L153.5 28.9L149.2 34.4L142.5 29.5L133.2 34.4L124.6 35.7L121.6 38.1L114.2 36.9L114.2 40.0L111.7 41.2L107.4 40.0L104.3 42.4L103.1 47.3L109.9 52.9L113.6 53.5L113.0 58.4L108.6 57.8L104.3 59.6L103.1 62.1L100.0 62.7L95.1 60.9L87.7 62.7L85.3 60.3L80.4 59.6L76.1 56.6L65.0 56.6L54.6 61.5L44.7 75.0L42.9 86.7L39.2 89.1L39.2 94.1L37.3 95.9L37.3 101.4L41.0 109.4L39.8 113.7L41.0 123.0L54.6 139.5L60.7 137.7L63.8 142.0L66.2 142.0L70.5 148.8L69.3 156.1L73.6 159.8L73.6 162.9L76.1 166.0L80.4 162.9L84.7 162.3L85.3 165.4L90.8 166.0L93.3 164.8L97.6 167.2L100.0 166.6L104.3 160.5L106.2 153.7L111.1 147.5L119.7 140.2L120.9 136.5L127.1 134.6L128.9 131.6L131.4 132.2L130.8 136.5L134.5 139.5L147.4 141.4L150.5 138.3L156.0 139.5L159.1 135.9L159.1 132.2L161.5 130.3L174.4 129.7L175.7 128.5L183.6 129.7L185.5 128.5L187.9 130.9L191.6 131.6L194.1 129.7L202.1 129.1L202.7 127.3L194.7 125.4L191.6 123.0L192.9 121.7L194.1 123.6L196.6 121.1L200.2 121.7L200.9 120.5L204.5 121.7L209.5 119.3L210.1 117.4L226.7 119.9L230.4 122.3L229.1 124.2L231.0 126.0L232.2 125.4L231.6 131.6L232.8 132.2L229.7 134.6L228.5 142.6L226.7 144.5L221.8 144.5L216.8 139.5L215.0 139.5L215.6 135.9L213.8 133.4L209.5 137.1L196.6 138.3L194.7 140.8L195.3 143.2L191.6 146.9L191.0 150.0L187.9 150.6L186.1 155.5L182.4 157.4L182.4 159.8L178.1 162.9L172.6 170.3L162.7 176.4L152.3 177.0L146.8 181.4L141.8 182.0L139.4 183.8L136.9 191.2L132.6 195.5L125.2 196.1L119.1 191.2L120.3 189.3L119.1 188.1L114.8 188.1L113.0 186.3L110.5 187.5L110.5 190.0L114.2 191.2L111.7 194.9L113.6 196.1L114.8 193.6L117.3 193.6L117.9 195.5L118.5 194.3L118.5 197.3L122.2 201.6L124.0 201.6L125.9 209.0L130.8 209.6L132.0 208.4L140.6 215.8L152.3 236.1L150.5 238.5L155.4 243.4L160.9 245.3L162.7 249.6L164.6 248.4L168.3 250.2L164.6 257.0L172.0 263.7L174.4 262.5L178.1 265.6L174.4 266.8L175.0 271.1L170.1 268.6L168.3 271.1L167.0 269.9L168.3 265.0L162.7 263.1L160.3 260.6L160.9 257.6L156.6 256.3L154.1 252.7L144.3 254.5L133.9 250.8L132.0 245.9L135.1 244.1L134.5 242.2L136.9 239.7L138.2 234.8L133.2 229.3L130.8 229.3L128.9 226.2L125.2 226.8L119.1 221.9L108.6 219.5L103.7 220.1L98.8 213.9L95.7 214.5L86.5 210.9L77.3 211.5L69.9 205.9L60.1 193.0L56.4 202.3L52.7 200.4L47.8 201.0L38.0 196.7L35.5 197.3L33.7 201.0L30.6 201.6L29.4 196.7L30.0 186.3L28.1 186.3L24.4 182.6L22.0 176.4L18.9 173.4L19.5 167.8L15.8 164.8L9.1 167.8L10.3 166.0L6.0 162.9L7.2 159.2L12.8 153.1L12.8 150.6L15.2 150.6L12.1 143.2L12.1 134.0L15.2 132.8L19.5 127.9L18.3 125.4L22.6 122.3L27.5 134.6L29.4 135.9L30.6 133.4L29.4 126.0L26.3 123.0L23.2 110.7L23.2 105.7L26.9 96.5L26.3 92.8L20.1 93.4L14.6 86.1L17.7 86.1L18.3 84.2L22.6 87.3L25.0 91.6L28.1 91.0L30.6 86.7L30.6 81.2L25.7 76.2L24.4 72.5L31.8 72.5L28.7 67.0L31.2 62.7L30.0 60.3L31.2 57.8L36.7 58.4L39.8 55.9L38.0 49.2L39.2 44.9L46.6 43.0L50.9 40.0L50.3 35.0L53.3 29.5L57.0 29.5L55.8 36.9L57.0 38.1L58.2 36.3L59.5 40.6L67.5 40.6L69.9 43.0L73.0 32.6L76.7 28.9L79.1 29.5L81.0 26.4L82.8 26.4L81.0 22.8L81.6 19.7L84.1 18.5L82.8 10.5L87.1 10.5L87.1 8.0Z" />
        <path d="M216.2 150.6L218.1 150.6L221.1 154.9L217.5 159.8L221.1 164.1L223.0 159.8L225.4 158.6L223.6 158.0L223.0 155.5L223.0 153.1L224.8 151.8L225.4 157.4L227.9 154.9L230.4 154.9L229.7 156.1L231.6 157.4L232.8 155.5L238.4 158.0L236.5 167.8L232.8 171.5L230.4 172.1L228.5 170.3L227.3 172.1L227.3 169.7L224.2 165.4L221.8 167.8L220.5 173.4L221.8 178.3L220.5 178.9L219.9 176.4L215.6 178.3L212.5 176.4L217.5 171.5L216.2 159.8L215.0 159.2L209.5 165.4L207.0 171.5L200.2 176.4L197.2 170.3L195.3 169.7L195.3 162.9L197.2 158.0L201.5 152.5L203.9 152.5L205.2 154.3L213.2 151.2L215.0 153.7L216.2 150.6Z" />
        <path d="M155.4 99.0L157.8 100.2L156.0 100.8L159.1 107.0L157.8 109.4L156.0 110.7L147.4 109.4L144.3 116.2L135.7 113.7L133.2 117.4L130.8 118.0L130.2 115.6L132.0 115.0L132.6 112.5L136.3 111.3L136.9 109.4L139.4 109.4L140.0 107.6L143.1 108.2L141.2 105.1L149.2 103.3L150.5 105.7L152.3 105.7L152.3 103.9L153.5 105.1L155.4 102.1L152.3 100.2L155.4 99.0Z" />
        <path d="M237.1 169.1L239.0 172.7L238.4 175.2L242.0 176.4L241.4 182.0L239.6 183.2L234.7 182.6L234.1 180.1L235.3 175.8L234.1 173.4L237.1 169.1Z" />
        <path d="M250.0 191.2L255.0 195.5L256.2 199.8L258.0 199.2L256.8 201.6L259.9 204.7L256.8 203.5L255.6 204.7L256.8 203.5L255.0 202.9L255.0 199.2L253.7 200.4L252.5 199.2L250.0 202.3L249.4 199.8L251.9 198.6L250.0 191.2Z" />
        <path d="M164.0 97.1L172.0 100.8L172.6 107.0L167.7 100.8L165.2 100.2L165.8 102.1L164.0 102.7L159.1 100.8L159.7 98.4L162.1 97.7L162.7 99.6L164.0 97.1Z" />
        <path d="M211.9 185.7L214.4 186.3L215.6 188.7L215.0 191.2L210.1 194.3L211.9 185.7Z" />
        <path d="M215.0 287.1L216.2 287.1L216.8 290.8L211.9 291.4L209.5 289.5L215.0 287.1Z" />
        <path d="M129.5 92.2L130.8 92.8L130.8 96.5L127.7 97.7L125.9 94.7L129.5 92.2Z" />
        <path d="M227.9 180.1L229.1 182.6L224.2 186.9L222.4 186.9L227.9 180.1Z" />
        <path d="M245.7 191.2L248.8 193.6L248.2 196.7L244.5 193.0L244.5 196.7L242.7 196.1L245.7 191.2Z" />
        <path d="M168.3 255.1L170.7 255.7L171.4 257.6L173.2 256.3L174.4 258.8L172.0 258.8L168.3 255.1Z" />
        </g>
        <ellipse cx="42" cy="140" rx="40" ry="42" fill="url(#peta-sulteng-sorot)" />
        {kota.map((k) => (
          <g key={k.nama}>
            <circle cx={k.x} cy={k.y} r="3" fill="#334155" stroke="#ffffff" strokeWidth="1" />
            <text x={k.lx} y={k.ly} fontSize="11" fontWeight="700" fill="#ffffff">
              {k.nama}
            </text>
          </g>
        ))}
        <circle cx="35" cy="138" r="16" fill="none" stroke="#ef4444" strokeWidth="2" className="animasi-cincin" />
        <circle cx="35" cy="138" r="9" fill="none" stroke="#f87171" strokeWidth="2" className="animasi-cincin" />
        <circle cx="35" cy="138" r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
        <text x="6" y="128" fontSize="12" fontWeight="800" fill="#ffffff">
          Palu
        </text>
      </svg>
      <p className="border-t border-white/10 px-4 py-2.5 text-center text-xs font-semibold tracking-wide text-slate-200">
        {judul}
      </p>
    </div>
  );
}
