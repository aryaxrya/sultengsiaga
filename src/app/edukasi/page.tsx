export const metadata = {
  title: "Edukasi Gempa — SultengSiaga",
  description:
    "Panduan sebelum, saat, dan sesudah gempa, tanda-tanda tsunami, isi tas siaga, dan evakuasi di sekolah/kampus.",
};

const SECTIONS = [
  {
    judul: "Sebelum gempa",
    isi: [
      "Kenali jalur evakuasi dan titik kumpul di rumah, sekolah, atau kampusmu.",
      "Amankan lemari dan benda berat agar tidak mudah jatuh; jangan letakkan benda berat di atas tempat tidur.",
      "Siapkan tas siaga bencana dan simpan di tempat yang mudah dijangkau.",
      "Ikuti simulasi evakuasi dan catat nomor darurat: 112.",
    ],
  },
  {
    judul: "Saat gempa",
    isi: [
      "Berlindung di bawah meja yang kokoh, lindungi kepala dan leher (drop, cover, hold on).",
      "Jauhi kaca, lemari, dan benda yang bisa jatuh. Jangan berlari keluar saat guncangan masih kuat.",
      "Jika di luar ruangan, jauhi gedung, tiang listrik, dan pohon besar.",
      "Jika sedang berkendara, menepi di tempat aman dan tetap di dalam kendaraan sampai guncangan berhenti.",
    ],
  },
  {
    judul: "Sesudah gempa",
    isi: [
      "Keluar bangunan dengan tenang lewat jalur evakuasi menuju titik kumpul. Jangan memakai lift.",
      "Waspadai gempa susulan; jangan masuk kembali ke bangunan yang rusak.",
      "Periksa diri dan orang sekitar; bantu yang terluka sebisamu dan hubungi 112 bila darurat.",
      "Ikuti informasi resmi BMKG dan BPBD. Jangan menyebarkan kabar yang belum terverifikasi.",
    ],
  },
  {
    judul: "Tanda-tanda tsunami — segera menjauhi pantai",
    isi: [
      "Gempa kuat atau lama (lebih dari 20 detik) di wilayah pesisir.",
      "Air laut surut tiba-tiba dan tidak wajar.",
      "Terdengar suara gemuruh dari arah laut.",
      "Jika merasakan tanda-tanda itu, jangan menunggu pengumuman: segera lari ke tempat yang lebih tinggi dan jauh dari pantai.",
    ],
  },
  {
    judul: "Isi tas siaga bencana",
    isi: [
      "Air minum dan makanan tahan lama untuk 1–3 hari.",
      "Senter, baterai cadangan, dan power bank.",
      "Kotak P3K dan obat-obatan pribadi.",
      "Dokumen penting dalam plastik kedap air (atau salinan digitalnya).",
      "Pakaian ganti, selimut tipis, peluit, dan uang tunai secukupnya.",
    ],
  },
  {
    judul: "Golden Time & peringatan dini (InaEEWS)",
    isi: [
      "Gelombang P merambat lebih cepat (±6 km/detik) daripada gelombang S yang merusak (±3,5 km/detik). Jeda di antaranya disebut Golden Time.",
      "Sistem peringatan dini BMKG (InaEEWS) memanfaatkan jeda itu: sensor mendeteksi gelombang P, lalu peringatan dikirim sebelum guncangan kuat tiba.",
      "Di dekat episentrum ada blind zone: guncangan bisa tiba sebelum peringatan sempat diterima. Karena itu, begitu getaran terasa, langsung Drop, Cover, Hold On tanpa menunggu notifikasi.",
      "SultengSiaga bukan sistem peringatan dini. Untuk peringatan resmi, ikuti BMKG dan InaEEWS.",
    ],
  },
  {
    judul: "Evakuasi di sekolah/kampus",
    isi: [
      "Ikuti arahan guru/dosen dan petugas evakuasi; jangan panik dan jangan berdesakan di tangga.",
      "Bantu teman yang kesulitan bergerak, tetapi jangan kembali masuk untuk mengambil barang.",
      "Berkumpul di titik kumpul dan lakukan pendataan kehadiran.",
      "Gunakan fitur Cek Kesiapsiagaan di situs ini untuk menilai gedungmu dan menentukan perbaikan yang paling prioritas.",
    ],
  },
];

export default function Edukasi() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold">Edukasi Gempa</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Sulawesi Tengah berada di wilayah aktif gempa. Kesiapsiagaan tidak
          menghilangkan gempa, tetapi mengurangi risiko korban dan kepanikan.
          Panduan ringkas ini merangkum anjuran umum BMKG dan BNPB — untuk
          panduan resmi lengkap, kunjungi situs kedua lembaga tersebut.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <section key={s.judul} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold">{s.judul}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              {s.isi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">Sumber & bacaan lanjutan</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>
            <a className="font-medium underline" href="https://www.bmkg.go.id/gempabumi/mitigasi/edukasi-gempabumi-tsunami" target="_blank" rel="noreferrer">
              Edukasi Gempa Bumi dan Tsunami — BMKG
            </a>{" "}
            (buku, video, poster, dan panduan disabilitas resmi)
          </li>
          <li>
            <a className="font-medium underline" href="https://inaeews.bmkg.go.id/materi-edukasi" target="_blank" rel="noreferrer">
              Materi Edukasi InaEEWS — BMKG
            </a>{" "}
            (cara kerja peringatan dini, gelombang P & S, blind zone, Golden Time)
          </li>
          <li>
            <a className="font-medium underline" href="https://inaeews.bmkg.go.id/" target="_blank" rel="noreferrer">
              InaEEWS BMKG
            </a>{" "}
            (sistem peringatan dini gempa bumi Indonesia)
          </li>
          <li>
            <a className="font-medium underline" href="https://www.seismicid.org/simulator.html" target="_blank" rel="noreferrer">
              Simulator Gempa & Tsunami — SeismicID
            </a>{" "}
            (alat simulasi edukasi skenario gempa; bukan prakiraan dan bukan peringatan dini)
          </li>
          <li>
            <a className="font-medium underline" href="https://geologi.esdm.go.id/" target="_blank" rel="noreferrer">
              Badan Geologi — Kementerian ESDM
            </a>{" "}
            (informasi geologi dan kebencanaan geologi)
          </li>
          <li>
            <a className="font-medium underline" href="https://www.bnpb.go.id" target="_blank" rel="noreferrer">
              BNPB
            </a>{" "}
            dan peta risiko bencana resmi InaRISK.
          </li>
        </ul>
      </section>
    </div>
  );
}
