/**
 * Kamus teks UI SultengSiaga (Indonesia = default, Inggris = terjemahan).
 * Data mentah BMKG (nama wilayah, potensi, dirasakan) tidak diterjemahkan
 * karena merupakan data sumber resmi.
 */

export type Lang = "id" | "en";

const id = {
  nav: {
    beranda: "Beranda",
    infoGempa: "Info Gempa",
    edukasi: "Edukasi",
    cek: "Cek Kesiapsiagaan",
    metode: "Metode",
  },
  chrome: {
    temaGelap: "Aktifkan mode gelap",
    temaTerang: "Aktifkan mode terang",
    bahasa: "Ganti bahasa",
    menu: "Menu",
    tutupMenu: "Tutup menu",
    bukaMenu: "Buka menu",
    pilihBahasa: "Pilih bahasa",
    pilihTema: "Pilih tema",
    sumberData: "Sumber data gempa:",
    disclaimerA:
      "SultengSiaga adalah media informasi dan edukasi,",
    disclaimerBukan: "bukan",
    disclaimerB:
      "sistem peringatan dini. Untuk informasi resmi dan arahan keselamatan, ikuti BMKG, BNPB, dan BPBD setempat. Keadaan darurat: hubungi",
  },
  kartu: {
    kedalaman: "Kedalaman",
    jarakPalu: "Jarak dari Palu",
    potensi: "Potensi",
    dirasakan: "Dirasakan",
  },
  peta: {
    memuat: "Memuat peta…",
    aria:
      "Peta titik gempa dari data BMKG dengan Kota Palu sebagai titik acuan",
    kotaPalu: "Kota Palu",
    titikAcuan: "Titik acuan jarak",
    kedalaman: "Kedalaman",
    dariPalu: "km dari Palu",
    keterangan:
      "Lingkaran merah/oranye = episentrum gempa (semakin besar, semakin besar magnitudonya). Titik putih = Kota Palu. Klik titik untuk detail. Data: BMKG. Peta dasar: OpenStreetMap.",
  },
  beranda: {
    badge: "Data resmi BMKG · diperbarui berkala",
    judul: "Info gempa dan kesiapsiagaan untuk Sulawesi Tengah",
    deskripsi:
      "Dashboard publik berbasis data resmi BMKG. Tanpa login, tanpa notifikasi — cukup buka, baca, dan siapkan diri. Dilengkapi edukasi kebencanaan dan cek kesiapsiagaan sekolah/kampus.",
    tombolInfo: "Lihat Info Gempa",
    tombolCek: "Cek Kesiapsiagaan",
    petaSulteng: "Peta Sulawesi Tengah · Palu",
    gulir: "Gulir ke bawah",
    gempaTerbaru: "Gempa terbaru (BMKG)",
    dataGagal:
      "Data BMKG sedang tidak dapat dimuat. Coba muat ulang halaman ini beberapa saat lagi, atau cek langsung di bmkg.go.id.",
    petaJudul: "Peta titik gempa",
    petaDeskripsi:
      "Episentrum gempa dirasakan terakhir dari BMKG, dengan Kota Palu sebagai titik acuan.",
    dekatJudul: "Gempa dirasakan terdekat dari Palu",
    dekatDeskripsi:
      "Dari 15 gempa dirasakan terakhir versi BMKG, diurutkan dari yang episentrumnya paling dekat dengan Kota Palu.",
    edukasiJudul: "Edukasi kebencanaan",
    edukasiDeskripsi:
      "Apa yang dilakukan sebelum, saat, dan sesudah gempa, tanda-tanda tsunami, isi tas siaga, dan evakuasi di sekolah/kampus.",
    cekJudul: "Cek kesiapsiagaan gedung",
    cekDeskripsi:
      "Nilai jalur evakuasi, titik kumpul, simulasi, dan perlengkapan darurat gedungmu. Sistem menghitung skor dan prioritas perbaikan dengan metode SAW.",
    bacaSelengkapnya: "Buka halaman",
    catatanData: "",
  },
  info: {
    judul: "Info Gempa",
    deskripsi:
      "Data langsung dari data terbuka BMKG dan diperbarui berkala. Jarak dihitung dari episentrum ke Kota Palu. Magnitudo (M) menunjukkan kekuatan gempa di sumbernya, sedangkan skala MMI menunjukkan guncangan yang dirasakan di suatu tempat — keduanya berbeda.",
    petaJudul: "Peta titik gempa",
    petaDeskripsi:
      "Gabungan gempa M5.0+ dan gempa dirasakan terakhir. Klik titik untuk melihat magnitudo, kedalaman, dan jaraknya dari Palu.",
    m5Judul: "15 gempa M5.0+ terakhir",
    dirasakanJudul: "15 gempa dirasakan terakhir",
    dataGagal:
      "Data BMKG sedang tidak dapat dimuat. Coba lagi beberapa saat lagi.",
    catatanData: "",
  },
  edukasi: {
    judul: "Edukasi Gempa",
    deskripsi:
      "Sulawesi Tengah berada di wilayah aktif gempa. Kesiapsiagaan tidak menghilangkan gempa, tetapi mengurangi risiko korban dan kepanikan. Panduan ringkas ini merangkum anjuran umum BMKG dan BNPB — untuk panduan resmi lengkap, kunjungi situs kedua lembaga tersebut.",
    sumberJudul: "Sumber & bacaan lanjutan",
    sumber: [
      {
        label: "Edukasi Gempa Bumi dan Tsunami — BMKG",
        href: "https://www.bmkg.go.id/gempabumi/mitigasi/edukasi-gempabumi-tsunami",
        catatan: "(buku, video, poster, dan panduan disabilitas resmi)",
      },
      {
        label: "Materi Edukasi InaEEWS — BMKG",
        href: "https://inaeews.bmkg.go.id/materi-edukasi",
        catatan:
          "(cara kerja peringatan dini, gelombang P & S, blind zone, Golden Time)",
      },
      {
        label: "InaEEWS BMKG",
        href: "https://inaeews.bmkg.go.id/",
        catatan: "(sistem peringatan dini gempa bumi Indonesia)",
      },
      {
        label: "Simulator Gempa & Tsunami — SeismicID",
        href: "https://www.seismicid.org/simulator.html",
        catatan:
          "(alat simulasi edukasi skenario gempa; bukan prakiraan dan bukan peringatan dini)",
      },
      {
        label: "Badan Geologi — Kementerian ESDM",
        href: "https://geologi.esdm.go.id/",
        catatan: "(informasi geologi dan kebencanaan geologi)",
      },
      {
        label: "BNPB",
        href: "https://www.bnpb.go.id",
        catatan: "dan peta risiko bencana resmi InaRISK.",
      },
    ],
    bagian: [
      {
        ikon: "sebelum",
        judul: "Sebelum gempa",
        isi: [
          "Kenali jalur evakuasi dan titik kumpul di rumah, sekolah, atau kampusmu.",
          "Amankan lemari dan benda berat agar tidak mudah jatuh; jangan letakkan benda berat di atas tempat tidur.",
          "Siapkan tas siaga bencana dan simpan di tempat yang mudah dijangkau.",
          "Ikuti simulasi evakuasi dan catat nomor darurat: 112.",
        ],
      },
      {
        ikon: "saat",
        judul: "Saat gempa",
        isi: [
          "Berlindung di bawah meja yang kokoh, lindungi kepala dan leher (drop, cover, hold on).",
          "Jauhi kaca, lemari, dan benda yang bisa jatuh. Jangan berlari keluar saat guncangan masih kuat.",
          "Jika di luar ruangan, jauhi gedung, tiang listrik, dan pohon besar.",
          "Jika sedang berkendara, menepi di tempat aman dan tetap di dalam kendaraan sampai guncangan berhenti.",
        ],
      },
      {
        ikon: "sesudah",
        judul: "Sesudah gempa",
        isi: [
          "Keluar bangunan dengan tenang lewat jalur evakuasi menuju titik kumpul. Jangan memakai lift.",
          "Waspadai gempa susulan; jangan masuk kembali ke bangunan yang rusak.",
          "Periksa diri dan orang sekitar; bantu yang terluka sebisamu dan hubungi 112 bila darurat.",
          "Ikuti informasi resmi BMKG dan BPBD. Jangan menyebarkan kabar yang belum terverifikasi.",
        ],
      },
      {
        ikon: "tsunami",
        judul: "Tanda-tanda tsunami — segera menjauhi pantai",
        isi: [
          "Gempa kuat atau lama (lebih dari 20 detik) di wilayah pesisir.",
          "Air laut surut tiba-tiba dan tidak wajar.",
          "Terdengar suara gemuruh dari arah laut.",
          "Jika merasakan tanda-tanda itu, jangan menunggu pengumuman: segera lari ke tempat yang lebih tinggi dan jauh dari pantai.",
        ],
      },
      {
        ikon: "tas",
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
        ikon: "golden",
        judul: "Golden Time & peringatan dini (InaEEWS)",
        isi: [
          "Gelombang P merambat lebih cepat (±6 km/detik) daripada gelombang S yang merusak (±3,5 km/detik). Jeda di antaranya disebut Golden Time.",
          "Sistem peringatan dini BMKG (InaEEWS) memanfaatkan jeda itu: sensor mendeteksi gelombang P, lalu peringatan dikirim sebelum guncangan kuat tiba.",
          "Di dekat episentrum ada blind zone: guncangan bisa tiba sebelum peringatan sempat diterima. Karena itu, begitu getaran terasa, langsung Drop, Cover, Hold On tanpa menunggu notifikasi.",
          "SultengSiaga bukan sistem peringatan dini. Untuk peringatan resmi, ikuti BMKG dan InaEEWS.",
        ],
      },
      {
        ikon: "evakuasi",
        judul: "Evakuasi di sekolah/kampus",
        isi: [
          "Ikuti arahan guru/dosen dan petugas evakuasi; jangan panik dan jangan berdesakan di tangga.",
          "Bantu teman yang kesulitan bergerak, tetapi jangan kembali masuk untuk mengambil barang.",
          "Berkumpul di titik kumpul dan lakukan pendataan kehadiran.",
          "Gunakan fitur Cek Kesiapsiagaan di situs ini untuk menilai gedungmu dan menentukan perbaikan yang paling prioritas.",
        ],
      },
    ],
  },
  cek: {
    judul: "Cek Kesiapsiagaan Gedung",
    deskripsiA:
      "Nilai kondisi 1–3 gedung sekolah/kampusmu sendiri, lalu bandingkan. Sistem menghitung skor kesiapsiagaan tiap gedung dengan metode SAW (Simple Additive Weighting) dan mengurutkan gedung yang paling perlu diperbaiki lebih dulu. Penjelasan metodenya ada di",
    halamanMetode: "halaman Metode",
    deskripsiB:
      "Tanpa login — jawabanmu hanya diproses di browser ini dan tidak dikirim ke mana pun.",
    gedung: "Gedung",
    tambahGedung: "+ Tambah gedung",
    namaGedung: "Nama gedung/ruang (opsional)",
    placeholderNama: "mis. Gedung Fakultas Teknik",
    hapusGedung: "Hapus gedung ini",
    bobot: "bobot",
    pilihan: ["Belum ada", "Ada sebagian", "Ada & terawat/rutin"],
    tombolBanding: "Bandingkan Kesiapsiagaan",
    tombolHitung: "Hitung Skor Kesiapsiagaan",
    lengkapiA: "Jawab semua",
    lengkapiB:
      "kriteria untuk setiap gedung dulu ya. Gedung yang sudah lengkap ditandai ✓.",
    peringkatJudul: "Peringkat prioritas perbaikan",
    hasilJudul: "Hasil penilaian",
    peringkatDeskripsi:
      "Diurutkan dari skor terendah: gedung paling atas adalah yang paling perlu diperbaiki lebih dulu.",
    skor: "Skor",
    semuaTerpenuhi:
      "Semua kriteria terpenuhi. Pertahankan dengan simulasi rutin dan pemeriksaan berkala.",
    catatan:
      "Catatan: skor ini alat bantu edukasi dan perencanaan internal, bukan penilaian resmi keamanan bangunan. Penilaian struktur gedung tetap memerlukan tenaga ahli dan instansi berwenang.",
    kategori: {
      Siap: "Siap",
      "Cukup siap": "Cukup siap",
      "Perlu perhatian": "Perlu perhatian",
    } as Record<string, string>,
    kriteria: {
      "jalur-evakuasi": {
        nama: "Jalur evakuasi",
        pertanyaan:
          "Jalur evakuasi jelas, cukup lebar, dan tidak terhalang barang?",
        rekomendasi:
          "Bersihkan jalur evakuasi dari barang yang menghalangi dan tandai arah keluar dengan jelas.",
      },
      "titik-kumpul": {
        nama: "Titik kumpul",
        pertanyaan:
          "Ada titik kumpul yang ditentukan dan diketahui semua penghuni gedung?",
        rekomendasi:
          "Tentukan titik kumpul yang aman (jauh dari gedung dan kabel listrik) dan sosialisasikan ke semua penghuni.",
      },
      simulasi: {
        nama: "Simulasi evakuasi",
        pertanyaan:
          "Simulasi evakuasi gempa dilakukan secara rutin (minimal 1× setahun)?",
        rekomendasi:
          "Jadwalkan simulasi evakuasi minimal sekali setahun dan catat waktu evakuasi sebagai bahan evaluasi.",
      },
      rambu: {
        nama: "Rambu evakuasi",
        pertanyaan:
          "Rambu arah evakuasi dan denah jalur evakuasi terpasang di tiap lantai?",
        rekomendasi:
          "Pasang rambu arah evakuasi yang terlihat jelas dan denah jalur evakuasi di tiap lantai.",
      },
      "apar-p3k": {
        nama: "APAR & kotak P3K",
        pertanyaan:
          "APAR dan kotak P3K tersedia, mudah dijangkau, dan belum kedaluwarsa?",
        rekomendasi:
          "Sediakan APAR dan kotak P3K di titik yang mudah dijangkau, lalu periksa masa berlakunya secara berkala.",
      },
      "pemeriksaan-bangunan": {
        nama: "Pemeriksaan bangunan",
        pertanyaan:
          "Kondisi bangunan (retak, plafon, benda yang bisa jatuh) diperiksa berkala?",
        rekomendasi:
          "Lakukan pemeriksaan berkala pada retakan, plafon, dan benda berat yang berpotensi jatuh; laporkan kerusakan ke pengelola gedung.",
      },
      "kontak-darurat": {
        nama: "Kontak & prosedur darurat",
        pertanyaan:
          "Nomor darurat dan prosedur komunikasi saat bencana tertempel dan diketahui?",
        rekomendasi:
          "Tempel nomor darurat (112, BPBD, rumah sakit terdekat) dan susun prosedur komunikasi sederhana saat bencana.",
      },
    } as Record<
      string,
      { nama: string; pertanyaan: string; rekomendasi: string }
    >,
  },
  metode: {
    judul: "Metode SAW",
    introA: "Skor kesiapsiagaan di SultengSiaga dihitung dengan",
    introB:
      ", salah satu metode Sistem Pendukung Keputusan yang paling sederhana: setiap kriteria diberi bobot kepentingan, nilai tiap gedung dinormalisasi, lalu dijumlahkan terbobot menjadi satu skor akhir.",
    s1Judul: "1. Kriteria dan bobot",
    s1IsiA: "Ada 7 kriteria, semuanya bersifat",
    s1IsiB:
      "(semakin tinggi nilainya, semakin baik). Bobot menunjukkan tingkat kepentingan relatif; total bobot = 100%.",
    kolomKode: "Kode",
    kolomKriteria: "Kriteria",
    kolomBobot: "Bobot",
    s1Catatan:
      "Jalur evakuasi dan simulasi evakuasi berbobot terbesar (20%) karena keduanya paling langsung menentukan apakah penghuni gedung bisa keluar dengan selamat dan terlatih melakukannya.",
    s2Judul: "2. Skala penilaian",
    skala: [
      "Belum ada",
      "Ada sebagian / belum terawat / belum rutin",
      "Ada dan terawat / dilakukan rutin",
    ],
    s3Judul: "3. Normalisasi dan skor akhir",
    s3IsiA: "SultengSiaga memakai SAW dengan",
    s3ReferensiIdeal: "referensi ideal",
    s3IsiB:
      ": nilai dinormalisasi terhadap kondisi ideal (nilai 3), bukan terhadap gedung terbaik di antara yang dibandingkan. Dengan begitu skor satu gedung tidak berubah hanya karena gedung pembandingnya berbeda, dan gedung yang buruk tidak bisa tampak sempurna hanya karena lawannya lebih buruk.",
    s3RumusA: "Karena skala penilaiannya 1–3, normalisasinya",
    rumusR: "r = (nilai − 1) / 2",
    s3RumusB: "sehingga 1→0, 2→0,5, dan 3→1. Skor akhirnya:",
    rumusSkor: "Skor = Σ (bobot × (nilai − 1) / 2) × 100",
    s3Hasil:
      "Hasilnya skor 0–100: semua kriteria “belum ada” = 0, semua “ada sebagian” = 50, semua “ada & terawat/rutin” = 100. Kategorinya:",
    katSiap: "≥80 Siap",
    katCukup: "55–79 Cukup siap",
    katPerlu: "<55 Perlu perhatian",
    s3HasilB:
      "— jadi gedung yang semuanya baru “ada sebagian” masih masuk Perlu perhatian. Saat membandingkan beberapa gedung, gedung dengan skor terendah diprioritaskan untuk diperbaiki lebih dulu, dan rekomendasinya diurutkan dari defisit terbobot terbesar:",
    rumusDefisit: "bobot × (3 − nilai) / 2",
    s4Judul: "4. Contoh perhitungan",
    s4Isi: "Dua gedung contoh (data ilustrasi, bukan penilaian gedung nyata):",
    kolomGedung: "Gedung",
    kolomSkor: "Skor",
    contohA: "Gedung A (contoh)",
    contohB: "Gedung B (contoh)",
    contohHitungA:
      "Gedung A: (0,20×1) + (0,15×1) + (0,20×0,5) + (0,10×0,5) + (0,15×1) + (0,10×0,5) + (0,10×1) = 0,80 →",
    contohSkorA: "skor 80 (Siap)",
    contohHitungB:
      "Gedung B: (0,20×0,5) + (0,15×0) + (0,20×0) + (0,10×0) + (0,15×0,5) + (0,10×0) + (0,10×0,5) = 0,225 →",
    contohSkorB: "skor 23 (Perlu perhatian)",
    contohAkhir:
      ", sehingga Gedung B diprioritaskan untuk diperbaiki lebih dulu.",
    batasJudul: "Keterbatasan",
    batas: [
      "Penilaian bersifat mandiri dan subjektif; kejujuran pengisi sangat menentukan hasil.",
      "Bobot adalah ketetapan awal project ini, bukan standar resmi. Bobot idealnya disepakati bersama pihak sekolah/kampus dan ahli kebencanaan.",
      "Skor ini alat bantu edukasi dan perencanaan internal, bukan penilaian resmi keamanan struktur bangunan.",
    ],
    cobaA: "Coba hitung gedungmu di",
    cobaTautan: "Cek Kesiapsiagaan",
  },
};

export type Teks = typeof id;

const en: Teks = {
  nav: {
    beranda: "Home",
    infoGempa: "Earthquake Info",
    edukasi: "Education",
    cek: "Preparedness Check",
    metode: "Method",
  },
  chrome: {
    temaGelap: "Switch to dark mode",
    temaTerang: "Switch to light mode",
    bahasa: "Change language",
    menu: "Menu",
    tutupMenu: "Close menu",
    bukaMenu: "Open menu",
    pilihBahasa: "Choose language",
    pilihTema: "Choose theme",
    sumberData: "Earthquake data source:",
    disclaimerA: "SultengSiaga is an information and education medium,",
    disclaimerBukan: "not",
    disclaimerB:
      "an early warning system. For official information and safety guidance, follow BMKG, BNPB, and your local BPBD. In an emergency, call",
  },
  kartu: {
    kedalaman: "Depth",
    jarakPalu: "Distance from Palu",
    potensi: "Tsunami potential",
    dirasakan: "Felt",
  },
  peta: {
    memuat: "Loading map…",
    aria:
      "Map of earthquake epicenters from BMKG data with Palu City as the reference point",
    kotaPalu: "Palu City",
    titikAcuan: "Distance reference point",
    kedalaman: "Depth",
    dariPalu: "km from Palu",
    keterangan:
      "Red/orange circles = earthquake epicenters (the bigger the circle, the larger the magnitude). White dot = Palu City. Click a point for details. Data: BMKG. Base map: OpenStreetMap.",
  },
  beranda: {
    badge: "Official BMKG data · updated regularly",
    judul: "Earthquake information and preparedness for Central Sulawesi",
    deskripsi:
      "A public dashboard powered by official BMKG data. No login, no notifications — just open it, read, and get prepared. Includes disaster education and a school/campus building preparedness check.",
    tombolInfo: "See Earthquake Info",
    tombolCek: "Check Preparedness",
    petaSulteng: "Map of Central Sulawesi · Palu",
    gulir: "Scroll down",
    gempaTerbaru: "Latest earthquake (BMKG)",
    dataGagal:
      "BMKG data could not be loaded right now. Please reload this page in a moment, or check bmkg.go.id directly.",
    petaJudul: "Earthquake epicenter map",
    petaDeskripsi:
      "Epicenters of the most recent felt earthquakes from BMKG, with Palu City as the reference point.",
    dekatJudul: "Felt earthquakes closest to Palu",
    dekatDeskripsi:
      "From BMKG's 15 most recent felt earthquakes, sorted by epicenter distance to Palu City.",
    edukasiJudul: "Disaster education",
    edukasiDeskripsi:
      "What to do before, during, and after an earthquake, tsunami warning signs, go-bag contents, and school/campus evacuation.",
    cekJudul: "Building preparedness check",
    cekDeskripsi:
      "Rate your building's evacuation routes, assembly point, drills, and emergency equipment. The system calculates a score and improvement priorities using the SAW method.",
    bacaSelengkapnya: "Open page",
    catatanData:
      "Note: location names, tsunami potential, and felt reports are shown in Indonesian, exactly as published by BMKG.",
  },
  info: {
    judul: "Earthquake Info",
    deskripsi:
      "Live data from BMKG's open data service, updated regularly. Distances are measured from the epicenter to Palu City. Magnitude (M) describes the earthquake's strength at its source, while the MMI scale describes shaking felt at a place — the two are different.",
    petaJudul: "Earthquake epicenter map",
    petaDeskripsi:
      "Combined M5.0+ and most recent felt earthquakes. Click a point to see its magnitude, depth, and distance from Palu.",
    m5Judul: "15 most recent M5.0+ earthquakes",
    dirasakanJudul: "15 most recent felt earthquakes",
    dataGagal: "BMKG data could not be loaded right now. Please try again shortly.",
    catatanData:
      "Note: location names, tsunami potential, and felt reports are shown in Indonesian, exactly as published by BMKG.",
  },
  edukasi: {
    judul: "Earthquake Education",
    deskripsi:
      "Central Sulawesi sits in an earthquake-active region. Preparedness does not stop earthquakes, but it reduces casualties and panic. This short guide summarizes general BMKG and BNPB advice — for complete official guidance, visit both agencies' websites.",
    sumberJudul: "Sources & further reading",
    sumber: [
      {
        label: "Earthquake and Tsunami Education — BMKG",
        href: "https://www.bmkg.go.id/gempabumi/mitigasi/edukasi-gempabumi-tsunami",
        catatan: "(official books, videos, posters, and disability guide)",
      },
      {
        label: "InaEEWS Education Materials — BMKG",
        href: "https://inaeews.bmkg.go.id/materi-edukasi",
        catatan:
          "(how early warning works, P & S waves, blind zone, Golden Time)",
      },
      {
        label: "InaEEWS BMKG",
        href: "https://inaeews.bmkg.go.id/",
        catatan: "(Indonesia's earthquake early warning system)",
      },
      {
        label: "Earthquake & Tsunami Simulator — SeismicID",
        href: "https://www.seismicid.org/simulator.html",
        catatan:
          "(educational scenario simulator; not a forecast and not an early warning)",
      },
      {
        label: "Geological Agency — Ministry of Energy and Mineral Resources",
        href: "https://geologi.esdm.go.id/",
        catatan: "(geology and geological hazard information)",
      },
      {
        label: "BNPB",
        href: "https://www.bnpb.go.id",
        catatan: "and the official InaRISK disaster risk map.",
      },
    ],
    bagian: [
      {
        ikon: "sebelum",
        judul: "Before an earthquake",
        isi: [
          "Know the evacuation routes and assembly point at your home, school, or campus.",
          "Secure cabinets and heavy objects so they cannot fall easily; never place heavy items above a bed.",
          "Prepare a disaster go-bag and keep it somewhere easy to reach.",
          "Join evacuation drills and note the emergency number: 112.",
        ],
      },
      {
        ikon: "saat",
        judul: "During an earthquake",
        isi: [
          "Take cover under a sturdy table and protect your head and neck (drop, cover, hold on).",
          "Stay away from glass, cabinets, and anything that can fall. Do not run outside while the shaking is still strong.",
          "If you are outdoors, stay away from buildings, power poles, and large trees.",
          "If you are driving, pull over somewhere safe and stay in the vehicle until the shaking stops.",
        ],
      },
      {
        ikon: "sesudah",
        judul: "After an earthquake",
        isi: [
          "Leave the building calmly via the evacuation route to the assembly point. Do not use elevators.",
          "Watch out for aftershocks; do not re-enter a damaged building.",
          "Check yourself and people around you; help the injured as best you can and call 112 in an emergency.",
          "Follow official BMKG and BPBD information. Do not spread unverified news.",
        ],
      },
      {
        ikon: "tsunami",
        judul: "Tsunami warning signs — move away from the coast immediately",
        isi: [
          "Strong or long shaking (more than 20 seconds) in a coastal area.",
          "The sea suddenly and unusually recedes.",
          "A rumbling sound coming from the sea.",
          "If you notice these signs, do not wait for an announcement: run to higher ground far from the coast right away.",
        ],
      },
      {
        ikon: "tas",
        judul: "Disaster go-bag contents",
        isi: [
          "Drinking water and long-lasting food for 1–3 days.",
          "Flashlight, spare batteries, and a power bank.",
          "First-aid kit and personal medication.",
          "Important documents in a waterproof plastic pouch (or digital copies).",
          "Change of clothes, a thin blanket, a whistle, and enough cash.",
        ],
      },
      {
        ikon: "golden",
        judul: "Golden Time & early warning (InaEEWS)",
        isi: [
          "P waves travel faster (±6 km/second) than the destructive S waves (±3.5 km/second). The gap between them is called the Golden Time.",
          "BMKG's early warning system (InaEEWS) uses that gap: sensors detect the P wave, then a warning is sent before the strong shaking arrives.",
          "Near the epicenter there is a blind zone: shaking may arrive before any warning can be received. So as soon as you feel shaking, immediately Drop, Cover, Hold On without waiting for a notification.",
          "SultengSiaga is not an early warning system. For official warnings, follow BMKG and InaEEWS.",
        ],
      },
      {
        ikon: "evakuasi",
        judul: "School/campus evacuation",
        isi: [
          "Follow instructions from teachers/lecturers and evacuation officers; stay calm and do not crowd the stairs.",
          "Help friends who have difficulty moving, but never go back inside to fetch belongings.",
          "Gather at the assembly point and take attendance.",
          "Use the Preparedness Check on this site to rate your building and decide which improvements come first.",
        ],
      },
    ],
  },
  cek: {
    judul: "Building Preparedness Check",
    deskripsiA:
      "Rate the condition of 1–3 of your own school/campus buildings, then compare them. The system calculates each building's preparedness score using the SAW method (Simple Additive Weighting) and ranks which building needs improvement first. The method is explained on the",
    halamanMetode: "Method page",
    deskripsiB:
      "No login — your answers are processed only in this browser and are not sent anywhere.",
    gedung: "Building",
    tambahGedung: "+ Add building",
    namaGedung: "Building/room name (optional)",
    placeholderNama: "e.g. Faculty of Engineering Building",
    hapusGedung: "Delete this building",
    bobot: "weight",
    pilihan: ["Not in place", "Partially in place", "In place & maintained/routine"],
    tombolBanding: "Compare Preparedness",
    tombolHitung: "Calculate Preparedness Score",
    lengkapiA: "Please answer all",
    lengkapiB:
      "criteria for every building first. Completed buildings are marked ✓.",
    peringkatJudul: "Improvement priority ranking",
    hasilJudul: "Assessment result",
    peringkatDeskripsi:
      "Sorted from the lowest score: the building at the top needs improvement first.",
    skor: "Score",
    semuaTerpenuhi:
      "All criteria are met. Keep it up with regular drills and periodic inspections.",
    catatan:
      "Note: this score is an education and internal planning aid, not an official building safety assessment. Structural assessment still requires qualified experts and the relevant authorities.",
    kategori: {
      Siap: "Ready",
      "Cukup siap": "Fairly ready",
      "Perlu perhatian": "Needs attention",
    },
    kriteria: {
      "jalur-evakuasi": {
        nama: "Evacuation routes",
        pertanyaan:
          "Are evacuation routes clear, wide enough, and free of obstacles?",
        rekomendasi:
          "Clear evacuation routes of blocking items and mark exit directions clearly.",
      },
      "titik-kumpul": {
        nama: "Assembly point",
        pertanyaan:
          "Is there a designated assembly point known to all building occupants?",
        rekomendasi:
          "Designate a safe assembly point (away from buildings and power lines) and make sure everyone knows it.",
      },
      simulasi: {
        nama: "Evacuation drills",
        pertanyaan:
          "Are earthquake evacuation drills held regularly (at least once a year)?",
        rekomendasi:
          "Schedule evacuation drills at least once a year and record evacuation times for evaluation.",
      },
      rambu: {
        nama: "Evacuation signs",
        pertanyaan:
          "Are evacuation direction signs and route maps installed on every floor?",
        rekomendasi:
          "Install clearly visible evacuation direction signs and route maps on every floor.",
      },
      "apar-p3k": {
        nama: "Fire extinguisher & first-aid kit",
        pertanyaan:
          "Are fire extinguishers and first-aid kits available, easy to reach, and not expired?",
        rekomendasi:
          "Provide fire extinguishers and first-aid kits at easy-to-reach points, and check their expiry dates regularly.",
      },
      "pemeriksaan-bangunan": {
        nama: "Building inspection",
        pertanyaan:
          "Is the building's condition (cracks, ceilings, objects that could fall) inspected periodically?",
        rekomendasi:
          "Inspect cracks, ceilings, and heavy objects that could fall on a regular basis; report damage to building management.",
      },
      "kontak-darurat": {
        nama: "Emergency contacts & procedures",
        pertanyaan:
          "Are emergency numbers and disaster communication procedures posted and known?",
        rekomendasi:
          "Post emergency numbers (112, BPBD, nearest hospital) and prepare a simple disaster communication procedure.",
      },
    },
  },
  metode: {
    judul: "SAW Method",
    introA: "Preparedness scores in SultengSiaga are calculated with",
    introB:
      ", one of the simplest Decision Support System methods: each criterion is given an importance weight, each building's ratings are normalized, then summed with weights into one final score.",
    s1Judul: "1. Criteria and weights",
    s1IsiA: "There are 7 criteria, all of them",
    s1IsiB:
      "criteria (the higher the rating, the better). Weights show relative importance; the total weight = 100%.",
    kolomKode: "Code",
    kolomKriteria: "Criterion",
    kolomBobot: "Weight",
    s1Catatan:
      "Evacuation routes and evacuation drills carry the largest weights (20%) because they most directly determine whether occupants can get out safely and are trained to do so.",
    s2Judul: "2. Rating scale",
    skala: [
      "Not in place",
      "Partially in place / not maintained / not routine",
      "In place and maintained / done routinely",
    ],
    s3Judul: "3. Normalization and final score",
    s3IsiA: "SultengSiaga uses SAW with an",
    s3ReferensiIdeal: "ideal reference",
    s3IsiB:
      ": ratings are normalized against the ideal condition (a rating of 3), not against the best building among those compared. That way a building's score does not change just because its comparison partner differs, and a poor building cannot look perfect merely because its rival is worse.",
    s3RumusA: "Because the rating scale is 1–3, the normalization is",
    rumusR: "r = (rating − 1) / 2",
    s3RumusB: "so 1→0, 2→0.5, and 3→1. The final score is:",
    rumusSkor: "Score = Σ (weight × (rating − 1) / 2) × 100",
    s3Hasil:
      "The result is a 0–100 score: all criteria “not in place” = 0, all “partially in place” = 50, all “in place & maintained/routine” = 100. The categories are:",
    katSiap: "≥80 Ready",
    katCukup: "55–79 Fairly ready",
    katPerlu: "<55 Needs attention",
    s3HasilB:
      "— so a building that is only “partially in place” everywhere still counts as Needs attention. When comparing several buildings, the lowest-scoring building is prioritized for improvement first, and recommendations are ordered by the largest weighted deficit:",
    rumusDefisit: "weight × (3 − rating) / 2",
    s4Judul: "4. Worked example",
    s4Isi: "Two example buildings (illustrative data, not real building assessments):",
    kolomGedung: "Building",
    kolomSkor: "Score",
    contohA: "Building A (example)",
    contohB: "Building B (example)",
    contohHitungA:
      "Building A: (0.20×1) + (0.15×1) + (0.20×0.5) + (0.10×0.5) + (0.15×1) + (0.10×0.5) + (0.10×1) = 0.80 →",
    contohSkorA: "score 80 (Ready)",
    contohHitungB:
      "Building B: (0.20×0.5) + (0.15×0) + (0.20×0) + (0.10×0) + (0.15×0.5) + (0.10×0) + (0.10×0.5) = 0.225 →",
    contohSkorB: "score 23 (Needs attention)",
    contohAkhir: ", so Building B is prioritized for improvement first.",
    batasJudul: "Limitations",
    batas: [
      "The assessment is self-reported and subjective; the honesty of the person filling it in strongly determines the result.",
      "The weights are this project's initial settings, not an official standard. Ideally they should be agreed together with the school/campus and disaster experts.",
      "This score is an education and internal planning aid, not an official structural safety assessment.",
    ],
    cobaA: "Try scoring your building in the",
    cobaTautan: "Preparedness Check",
  },
};

export const TEKS: Record<Lang, Teks> = { id, en };
