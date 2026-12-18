// Panduan belajar mandiri. Semua catatan hanya hidup di tab ini.
(() => {
  'use strict';
  const {code, rows, target, fallback, moodle} = {
  "code": "PAR 103",
  "rows": [
    [
      "01",
      "Lokasi dan tempat",
      "Daya tarik",
      "Titik acuan",
      "Posisi relatif",
      "Saat titik acuan berpindah, mengapa koordinat objek tetap sama?"
    ],
    [
      "02",
      "Struktur ruang",
      "Simpul pusat",
      "Ambang jarak",
      "Hierarki",
      "Objek mana yang berpindah kelas saat pusat kawasan diganti?"
    ],
    [
      "03",
      "Geografi fisik",
      "Lereng",
      "Ambang",
      "Kelayakan jalur",
      "Ruas mana yang tidak lagi layak ketika ambang lereng diturunkan?"
    ],
    [
      "04",
      "Geografi manusia",
      "Jangkauan",
      "Kunjungan",
      "Belanja lokal",
      "Bagaimana perubahan jangkauan layanan memengaruhi sebaran manfaat antardesa?"
    ],
    [
      "05",
      "Zonasi",
      "Fasilitas",
      "Zona",
      "Kesesuaian",
      "Mengapa fasilitas yang sama dapat diizinkan di satu zona dan dibatasi di zona lain?"
    ],
    [
      "06",
      "Skala peta",
      "Dua titik",
      "Skala cetak",
      "Jarak di kertas",
      "Apa yang berubah saat skala cetak diganti tanpa memindahkan titik?"
    ],
    [
      "07",
      "Lapisan SIG",
      "Lapisan",
      "Kueri",
      "Objek terpilih",
      "Apa bedanya menyembunyikan lapisan dan menyaring objek berdasarkan atribut?"
    ],
    [
      "09",
      "Aksesibilitas",
      "Radius",
      "Jalur jalan",
      "Jangkauan",
      "Objek mana yang berada dalam radius tetapi sulit dicapai lewat jalan?"
    ],
    [
      "10",
      "Kesesuaian lokasi",
      "Pembatas",
      "Bobot",
      "Lokasi terbaik",
      "Mengapa bobot yang tinggi tidak dapat menggantikan larangan membangun?"
    ],
    [
      "11",
      "Daya dukung",
      "Kunjungan",
      "Jam puncak",
      "Tekanan",
      "Apa yang terjadi saat pengunjung harian tetap tetapi kedatangan makin terkonsentrasi?"
    ],
    [
      "12",
      "Peta tematik",
      "Audiens",
      "Variabel",
      "Klasifikasi",
      "Bagaimana batas kelas mengubah pola warna pada data yang sama?"
    ],
    [
      "13",
      "Kartografi",
      "Simbol",
      "Kontras",
      "Keterbacaan",
      "Apakah kategori masih terbaca pada pratinjau abu-abu?"
    ],
    [
      "14",
      "Penyusunan peta",
      "Elemen",
      "Kelengkapan",
      "Pemahaman",
      "Informasi apa yang hilang saat satu elemen peta dilepas?"
    ],
    [
      "15",
      "Interpretasi",
      "Klaim",
      "Waktu tempuh",
      "Rekomendasi",
      "Apakah bukti dari kedua gerbang mendukung klaim yang sama?"
    ]
  ],
  "target": "#main > .lede",
  "fallback": "01",
  "moodle": [
    72445,
    72446,
    72447,
    72448,
    72449,
    72450,
    72451,
    72453,
    72454,
    72455,
    72456,
    72457,
    72458,
    72459
  ]
};
  const notes = new Map();
  const byID = new Map(rows.map(row => [row[0],row]));
  const app = document.createElement('div');
  app.setAttribute('data-panduan-belajar',code);
  app.style.cssText = 'display:block;grid-column:1/-1;min-width:0;width:100%;margin:14px 0 20px';
  const view = app.attachShadow({mode:'open'});
  const node = selector => view.querySelector(selector);
  const style = `
    :host{isolation:isolate;color-scheme:light}
    *{box-sizing:border-box}
    .panel,dialog{font:normal 15px/1.48 system-ui,sans-serif;text-align:left;color:#172f47;letter-spacing:normal}
    .panel{container-type:inline-size;overflow:hidden;background:#fff;border:1px solid #d2dee8;border-radius:16px;box-shadow:0 3px 9px #193d5110}
    .bar,.tools,.end{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;justify-content:space-between}
    .bar{background:#173747;color:white;padding:8px 16px;border-left:5px solid #f77c36}
    .bar b{font-size:13px;letter-spacing:.055em;text-transform:uppercase}
    .tools{justify-content:flex-start}
    button,a,input,textarea{font:inherit;color:inherit}
    button,a{font-size:14px;cursor:pointer;font-weight:670;text-underline-offset:3px}
    button{border:0;background:none;border-radius:9px;min-height:36px;padding:6px 10px}
    .bar button{background:#ffffff1c;border:1px solid #ffffff60}
    .bar button:hover{background:#ffffff35}
    :focus-visible{outline:3px solid #f38131;outline-offset:2px}
    .body{padding:14px 16px 10px}
    .q{margin:0 0 12px;font-size:clamp(16px,2.2cqi,19px);line-height:1.4;font-weight:700;text-wrap:pretty}
    ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));list-style:none;gap:22px;margin:0;padding:0}
    li{position:relative;display:flex;align-items:center;gap:9px;background:#e9f2ff;color:#244b77;border-radius:11px;padding:11px;font-size:14px;font-weight:660;overflow-wrap:anywhere}
    li:nth-child(2){background:#fff0df;color:#843506}
    li:nth-child(3){background:#f0edfd;color:#4d3d83}
    li:not(:last-child)::after{content:"→";position:absolute;right:-20px;width:18px;text-align:center;color:#86654c;font-size:18px}
    svg{flex:none;width:25px;height:25px;stroke:currentColor;stroke-width:1.7;fill:none;stroke-linecap:round;stroke-linejoin:round}
    details{margin-top:9px}summary{cursor:pointer;font-weight:650;font-size:14px;padding:5px 0;color:#994316}
    .hint{margin:6px 0 12px;color:#415b6b}
    .notes{display:grid;gap:10px;grid-template-columns:1fr 1fr}
    label{display:block;font-weight:630}
    label:last-child{grid-column:1/-1}
    input,textarea{display:block;margin-top:5px;resize:vertical;font:400 16px/1.5 system-ui;color:#142f46;background:#fff;padding:9px 11px;border-radius:8px;border:1px solid #9eafbe;width:100%;min-width:0}
    .end{margin:10px 0 4px}.end span{flex:1 1 200px;font-size:13px;color:#4a606c}
    .save{background:#173747;color:white;padding:9px 14px}.save:disabled{opacity:.5;cursor:default}
    dialog{width:min(94vw,660px);padding:20px;border:none;border-radius:18px;box-shadow:0 16px 50px #16263e45;max-height:85dvh}
    dialog::backdrop{background:#102337a8}
    dialog button{background:#ecf1f5}
    dialog strong{font-size:20px}
    .menu{display:grid;gap:7px;margin-top:14px}
    .menu a{display:flex;gap:12px;text-decoration:none;color:#173747;align-items:center;background:#f4f7fa;padding:10px 12px;border-radius:9px}
    .menu a:hover,.menu a[aria-current]{background:#ffeddb;color:#843506}
    .menu small{display:block;font-size:13px;font-weight:440}
    @container(max-width:550px){.body{padding:12px}.bar{padding:8px 12px}.bar b{font-size:12px}ol{grid-template-columns:1fr;gap:8px}li{padding:7px 11px}li:not(:last-child)::after{content:none}li svg{width:21px;height:21px}.notes{grid-template-columns:1fr}.q{font-size:16px}}
    .story{margin:4px 0 10px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:5px 12px}
    .story strong{font-size:15px;font-weight:720;line-height:1.35}
    .story small,.detail small{font-size:12px;display:block;color:#506575}
    .story .play,.judge{color:white;background:#173747;padding:8px 14px}
    .play:hover,.judge:hover{background:#295576}
    .flow li{padding:0;align-items:stretch;flex-direction:column;transition:background-color .3s}
    .flow li::after{top:calc(50% - 14px)}
    .flow .step{display:flex;width:100%;align-items:center;gap:9px;text-align:left;padding:10px;line-height:1.28;overflow-wrap:anywhere;min-width:0}
    .flow .step:hover{background:#ffffff70}
    .step svg{width:46px;height:46px;background:#ffffffdb;padding:5px;border-radius:12px;stroke-width:1.5}
    .step small{font-weight:650;display:block;font-size:11px;letter-spacing:.09em;margin-bottom:4px}
    .flow .chosen{box-shadow:inset 0 0 0 2px currentColor}
    .flow .chosen:not(:last-child)::after{color:#a64000}
    .step span{min-width:0}
    .detail{padding:0 12px 12px;color:#233d52;font-size:14px;font-weight:450;line-height:1.45}
    .storyNav{display:flex;gap:5px;align-items:center;margin:9px 0;flex-wrap:wrap}
    .storyNav button,.retry{color:#163747;background:#e8eff3}
    .storyNav span{margin-right:auto;font-size:13px;font-weight:650}
    .storyNav button:disabled{opacity:.45;cursor:default}
    .test{margin-top:12px;padding-top:8px;border-top:1px solid #dbe6ed}
    .test summary{color:#214978}
    .test fieldset{border:0;min-width:0;padding:0;margin:10px 0}
    .test legend{font-weight:700;margin:0 0 10px;padding:0;font-size:16px}
    .answers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
    .answers label{display:flex;position:relative;align-items:center;gap:10px;font-weight:480;font-size:14px;line-height:1.4;padding:10px;border:1px solid #c4d4e2;border-radius:10px;cursor:pointer;grid-column:auto;overflow-wrap:anywhere}
    .answers label:hover,.answers label:has(:checked){background:#eff5ff;border-color:#23508a}
    .answers input{flex:none;accent-color:#173747;margin:0;padding:0;width:17px;height:17px}
    .answers .right{outline:2px solid #286384}
    .answers .wrong{outline:2px solid #ad421b}
    .reply:not(:empty){margin:12px 0 4px;padding:12px;background:#edf3ff;border-left:4px solid #315782;color:#173658;border-radius:4px 10px 10px 4px;font-size:14px}
    .reply.warn:not(:empty){background:#fff3e8;border-color:#b34b19;color:#7a3913}
    .reply b{display:block;margin-bottom:4px}
    [hidden]{display:none!important}
    @keyframes travel{from{transform:translateX(-4px);opacity:.35}to{transform:translateX(4px);opacity:1}}
    @keyframes rise{from{transform:translateY(5px);opacity:.35}to{transform:translateY(0);opacity:1}}
    @keyframes trace{from{stroke-dashoffset:160}to{stroke-dashoffset:0}}
    @media(prefers-reduced-motion:no-preference){
      .moving .chosen .detail{animation:rise .38s ease-out}
      .moving .chosen svg path{stroke-dasharray:160;animation:trace 1.1s ease-out}
      .moving .chosen:not(:last-child)::after{animation:travel .72s alternate 5 ease-in-out}
    }
    @container(max-width:660px){
      .flow,.answers{grid-template-columns:1fr;gap:7px}
      .flow li:not(:last-child)::after{content:none}
      .flow .step{padding:7px 11px;gap:10px}
      .flow .step small{display:inline;margin-right:6px}
      .flow .step svg{width:35px;height:35px;padding:3px;border-radius:8px}
      .detail{padding:0 12px 10px 56px}
      .storyNav span{flex-basis:100%}
    }

    .flow li.pending .detail{visibility:hidden}
    .flow .step:focus-visible{outline-offset:-3px}
    .storyNav button{min-width:42px}
    @media print{.play,.storyNav,.judge,.retry{display:none!important}}
    @media print{.bar{color:#172f47}.tools,dialog,.save{display:none}}
  `;
  // Skema proses. Tiap simpul berpasangan dengan satu bukti pada kasus.
  const cases = {
  "01": [
    "Monas dan simpul Jakarta",
    "pin route map",
    "Objek pengamatan adalah Monas.",
    "Acuan awal memakai Stasiun Gambir.",
    "Acuan diganti ke Bundaran HI pada peta yang sama.",
    "Apa yang tetap ketika acuan berubah?",
    [
      "Nama simpul acuan",
      "Jarak dari acuan",
      "Arah dari acuan",
      "Koordinat Monas"
    ],
    3,
    "Koordinat menyatakan posisi objek dalam sistem yang tetap. Jarak dan arah relatif bergantung pada titik pembanding."
  ],
  "02": [
    "Hierarki simpul wisata",
    "pin map route",
    "Zona inti dibatasi hingga dua kilometer.",
    "Objek berjarak 1,5 km dari pusat lama.",
    "Dari pusat baru jaraknya menjadi 3 km.",
    "Bagaimana klasifikasi objek setelah pusat diganti?",
    [
      "Keluar dari zona inti",
      "Menjadi pusat baru",
      "Tetap di dalam zona inti",
      "Berpindah secara fisik"
    ],
    0,
    "Jarak tiga kilometer melampaui ambang dua kilometer walaupun objek tetap di lokasi semula."
  ],
  "03": [
    "Profil lereng jalur",
    "map route alert",
    "Kemiringan maksimum ruas 12%.",
    "Ambang semula 15%.",
    "Ambang model diturunkan menjadi 10%.",
    "Apa hasil penyaringan terbaru?",
    [
      "Ruas melampaui batas baru",
      "Ruas selalu lolos",
      "Ruas tepat di ambang",
      "Kemiringan berubah menjadi 10%"
    ],
    0,
    "Batas berubah sedangkan kemiringan tetap 12%. Ruas melampaui kriteria baru sebesar dua poin persentase."
  ],
  "04": [
    "Sebaran belanja desa",
    "route people money",
    "Seratus kunjungan semula menuju satu desa.",
    "Dua puluh dialihkan ke desa kedua.",
    "Belanja lokal diasumsikan Rp50.000 per kunjungan.",
    "Berapa belanja yang diterima desa kedua?",
    [
      "Rp4.000.000",
      "Rp5.000.000",
      "Rp1.000.000",
      "Rp500.000"
    ],
    2,
    "Kalikan dua puluh kunjungan dengan Rp50.000. Total seluruh kawasan tetap jika belanja per kunjungan sama."
  ],
  "05": [
    "Zonasi fasilitas",
    "museum map check",
    "Tim mencari lokasi kios.",
    "Zona A mengizinkan kios dan zona B melarangnya.",
    "Kedua lokasi memiliki akses jalan yang setara.",
    "Lokasi mana yang dapat diteruskan ke penilaian biaya?",
    [
      "A saja",
      "Lokasi termurah tanpa melihat zona",
      "Keduanya otomatis layak",
      "B saja"
    ],
    0,
    "Penyaringan izin mendahului pembandingan biaya. Lolos zonasi masih memerlukan penilaian lanjutan."
  ],
  "06": [
    "Skala cetak",
    "pin map lens",
    "Dua titik di lapangan berjarak 1 km.",
    "Pada skala 1 banding 50.000 jaraknya 2 cm.",
    "Peta dicetak pada skala 1 banding 25.000.",
    "Berapa jarak kedua titik di kertas sekarang?",
    [
      "4 cm",
      "8 cm",
      "1 cm",
      "2 cm"
    ],
    0,
    "Satu kilometer sama dengan 100.000 cm. Membaginya dengan 25.000 menghasilkan 4 cm."
  ],
  "07": [
    "Lapisan objek wisata",
    "map file lens",
    "Satu lapisan berisi museum dan taman.",
    "Pengguna hanya ingin melihat museum.",
    "Data asli harus tetap tersedia.",
    "Operasi apa yang paling sesuai?",
    [
      "Hapus catatan taman",
      "Sembunyikan seluruh lapisan",
      "Ganti skala cetak",
      "Saring atribut jenis objek"
    ],
    3,
    "Filter menampilkan fitur yang memenuhi kondisi dan tetap mempertahankan catatan lain dalam data sumber."
  ],
  "09": [
    "Akses ke objek wisata",
    "pin route clock",
    "Jarak lurus ke objek 600 meter.",
    "Jembatan berada di ujung jalan.",
    "Jarak melalui jalan mencapai 1.400 meter.",
    "Dengan batas 1 km, metode mana yang memasukkan objek?",
    [
      "Kedua metode",
      "Radius lurus saja",
      "Tidak satu pun",
      "Jaringan jalan saja"
    ],
    1,
    "Jarak lurus berada di bawah ambang. Rute yang dapat dilalui melebihi batas sebesar 400 meter."
  ],
  "10": [
    "Pemilihan tapak",
    "map alert chart",
    "Lokasi A memperoleh skor akses tinggi.",
    "Aturan model melarang pembangunan di A.",
    "Lokasi B lolos pembatas awal.",
    "Bagaimana memperlakukan A sebelum pemeringkatan?",
    [
      "Abaikan pembatas bila skor tinggi",
      "Tambahkan bobot akses A",
      "Keluarkan A dari kandidat",
      "Naikkan skor biaya A"
    ],
    2,
    "Pembatas mutlak menentukan kelayakan awal. Bobot hanya membandingkan kandidat yang telah lolos."
  ],
  "11": [
    "Tekanan jam puncak",
    "people clock chart",
    "Kunjungan harian berjumlah 300.",
    "Semula jumlahnya merata selama enam jam.",
    "Kini 150 pengunjung datang pada jam pertama.",
    "Berapa kali lipat arus jam pertama dibanding pola semula?",
    [
      "5 kali",
      "2 kali",
      "3 kali",
      "6 kali"
    ],
    2,
    "Pola awal menghasilkan 50 orang per jam. Arus 150 orang berarti tiga kali rata-rata awal."
  ],
  "12": [
    "Kelas peta tematik",
    "file chart map",
    "Satu area menerima 80 kunjungan.",
    "Kategori tinggi semula mulai pada 75.",
    "Ambang tinggi digeser ke 90.",
    "Apa yang berubah?",
    [
      "Luas wilayah bertambah",
      "Posisi geografis area",
      "Kelas area pada legenda",
      "Jumlah pengunjung menjadi 90"
    ],
    2,
    "Angka 80 tetap sama tetapi tidak lagi masuk kategori tinggi. Warna baru menunjukkan perubahan klasifikasi."
  ],
  "13": [
    "Kontras peta",
    "map lens check",
    "Dua kategori memakai warna berbeda.",
    "Saat dicetak abu-abu keduanya tampak sama.",
    "Pembaca perlu mengenali tiap kategori.",
    "Apa perbaikan paling langsung?",
    [
      "Hilangkan legenda",
      "Kecilkan simbol",
      "Samakan semua pola",
      "Bedakan pola isian dan tingkat terang"
    ],
    3,
    "Perbedaan pola dan terang memberi petunjuk tambahan bagi pembaca ketika warna sulit dibedakan."
  ],
  "14": [
    "Kelengkapan peta",
    "map file lens",
    "Peta memakai tiga ukuran lingkaran.",
    "Lingkaran mewakili jumlah kunjungan.",
    "Keterangan rentang tiap ukuran dilepas.",
    "Elemen apa yang perlu dipulihkan?",
    [
      "Garis tepi",
      "Panah utara",
      "Legenda ukuran simbol",
      "Nama pembuat"
    ],
    2,
    "Legenda menghubungkan simbol dengan rentang data. Orientasi dan kredit memiliki fungsi lain."
  ],
  "15": [
    "Akses dari dua gerbang",
    "route clock talk",
    "Waktu tempuh dari gerbang barat 12 menit.",
    "Dari gerbang timur perlu 24 menit.",
    "Pesan promosi menjanjikan akses di bawah 15 menit.",
    "Bagaimana merumuskan klaim yang didukung peta?",
    [
      "Gunakan waktu tercepat untuk semua rute",
      "Sebutkan gerbang barat dan asumsi perjalanan",
      "Hilangkan asal perjalanan",
      "Janjikan 12 menit dari semua gerbang"
    ],
    1,
    "Hanya jalur barat dalam model yang berada di bawah ambang. Titik awal perlu menyertai waktu tempuh."
  ]
};
  const symbols = {
    museum:'M2 9L16 2 30 9Z M4 12H28 M6 13V25M11 13V25M16 13V25M21 13V25M26 13V25M4 26H28M2 29H30',
    people:'M12 10a4 4 0 1 0 8 0a4 4 0 1 0-8 0M8 27V24a8 7 0 0 1 16 0V27ZM7 9a3 3 0 1 0 0 6M6 18Q2 19 2 25H5M25 9a3 3 0 1 1 0 6M26 18Q30 19 30 25H27',
    talk:'M3 4H24V18H12L6 23V18H3ZM9 9H19M9 13H16M28 11H30V25H26V29L20 25H14V22',
    chart:'M3 4V28H30M8 24V16H12V24ZM16 24V12H20V24ZM24 24V7H28V24ZM7 11L15 7L19 8L26 3',
    clock:'M3 16a13 13 0 1 0 26 0a13 13 0 1 0-26 0M16 8V16L22 19M6 16H7M25 16H26M16 25V26',
    route:'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M11 8H24a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8H26M21 19L26 24 21 29',
    pin:'M16 26S6 17 6 12a10 10 0 1 1 20 0Q26 17 16 26ZM12 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M7 23C-8 31 40 31 25 23',
    lens:'M3 13a10 10 0 1 0 20 0a10 10 0 1 0-20 0M20 20L29 29M7 13L11 10L15 14L19 10',
    ticket:'M2 7H30V13a3 3 0 0 0 0 6V25H2V19a3 3 0 0 0 0-6ZM21 7V10M21 14V18M21 22V25M8 13H16M8 18H13',
    check:'M28 14V27H4V5H21M9 14L15 20L29 5',
    map:'M2 7L11 3L21 7L30 3V25L21 29L11 25L2 29ZM11 3V25M21 7V29M5 19L10 14L18 19L26 12',
    money:'M3 10H29V26H3ZM6 6H26M12 18a4 4 0 1 0 8 0a4 4 0 1 0-8 0M6 18H8M24 18H26',
    phone:'M9 2H23Q25 2 25 5V27Q25 30 23 30H9Q7 30 7 27V5Q7 2 9 2ZM12 6H20M14 26H18M11 20L15 16L18 18L22 12',
    alert:'M16 3L30 28H2ZM16 12V19M16 23V24',
    file:'M6 3H19L26 10V29H6ZM19 3V10H26M11 14H21M11 19H21M11 24H17',
    lock:'M5 13H27V29H5ZM10 13V9a6 6 0 0 1 12 0V13M14 20a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 22V25',
    server:'M3 4H29V13H3ZM3 17H29V26H3ZM7 8H9M14 8H24M7 21H9M14 21H24M16 13V17',
    network:'M11 3H21V10H11ZM2 21H12V28H2ZM20 21H30V28H20ZM16 10V15M7 21V15H25V21'
  };
  let cancelPlay=()=>{};
  function casePanel(id,labels){
    const [name,sequence,first,second,third,prompt,choices]=cases[id];
    const figures=sequence.split(' ');
    return `<div class="story"><div><strong>${name}</strong><small>Contoh dengan data simulasi tetap</small></div>
      <button type="button" class="play" aria-controls="alur">▶ Putar kasus</button></div>
      <ol class="flow" id="alur" aria-label="Alur kasus">${labels.map((label,i)=>`
      <li><button type="button" class="step" aria-expanded="false" aria-controls="bukti${i}">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="${symbols[figures[i]]}"/></svg>
        <span><small>0${i+1}</small>${label}</span></button>
        <div id="bukti${i}" class="detail" hidden>${[first,second,third][i]}</div></li>`).join('')}</ol>
      <div class="storyNav" hidden><span aria-live="polite"></span>
        <button class="prev" type="button" aria-label="Tahap sebelumnya">←</button>
        <button class="next" type="button" aria-label="Tahap berikutnya">→</button>
        <button class="shrink" type="button">Ringkas</button></div>
      <details class="test"><summary>Cek pemahaman · 1 soal</summary>
        <fieldset><legend>${prompt}</legend><div class="answers">${choices.map((answer,i)=>`
          <label><input type="radio" name="jawaban" value="${i}"><span>${'ABCD'[i]}. ${answer}</span></label>`).join('')}</div></fieldset>
        <div class="end"><button type="button" class="judge">Periksa jawaban</button>
          <button type="button" class="retry" hidden>Coba lagi</button><span>Evaluasi mandiri tanpa pengiriman nilai.</span></div>
        <div class="reply" role="status" aria-live="polite"></div></details>`;
  }
  function wireCase(id){
    const [,,,,,,choices,solution,why]=cases[id];
    const play=node('.play'), flow=node('.flow'), nav=node('.storyNav'), test=node('.test');
    const all=sel=>Array.from(view.querySelectorAll(sel));
    const steps=all('.step'), details=all('.detail'), radios=all('.answers input');
    let index=-1, timer=null;
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function stop(){
      clearTimeout(timer);timer=null;flow.classList.remove('moving');
      play.textContent=index<0?(reduce?'Baca kasus':'▶ Putar kasus'):index===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
    }
    cancelPlay=stop;
    function show(n,auto=false){
      stop();index=n;
      nav.hidden=n<0;
      if(auto){test.open=false;flow.classList.add('moving')}
      steps.forEach((button,i)=>{
        const chosen=n===i;
        button.parentElement.classList.toggle('chosen',chosen);
        button.parentElement.classList.toggle('pending',auto && i>n);
        if(auto&&i>n)details[i].setAttribute('aria-hidden','true');else details[i].removeAttribute('aria-hidden');
        button.setAttribute('aria-expanded',String(n>=0));
        if(chosen)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
        details[i].hidden=n<0;
      });
      node('.prev').disabled=n<=0;node('.next').disabled=n===2;
      node('.storyNav span').textContent=n<0?'':'Tahap '+(n+1)+' dari 3 · '+steps[n].querySelector('span').lastChild.textContent;
      if(auto&&n<2){
        play.textContent='Ⅱ Jeda';
        timer=setTimeout(()=>show(n+1,true),4300);
      }else{
        play.textContent=n<0?(reduce?'Baca kasus':'▶ Putar kasus'):n===2?'↻ Ulangi kasus':reduce?'Tahap berikutnya':'▶ Lanjutkan';
      }
    }
    play.onclick=()=>{if(timer!==null)show(index);else show((index+1)%3,!reduce)};
    steps.forEach((b,i)=>b.onclick=()=>show(i));
    node('.prev').onclick=()=>show(Math.max(0,index-1));
    node('.next').onclick=()=>show(Math.min(2,index+1));
    node('.shrink').onclick=()=>{test.open=false;show(-1);play.focus()};
    test.ontoggle=()=>{if(test.open)show(index<0?2:index)};
    const reply=node('.reply'), retry=node('.retry');
    function clean(){
      reply.replaceChildren();retry.hidden=true;
      radios.forEach(r=>r.parentElement.classList.remove('right','wrong'));
    }
    radios.forEach(r=>r.onchange=clean);
    node('.judge').onclick=()=>{
      clean();const ix=radios.findIndex(r=>r.checked);
      reply.classList.toggle('warn',ix!==solution);
      if(ix<0){reply.textContent='Pilih satu jawaban terlebih dahulu.';return}
      const correct=ix===solution;
      radios[ix].parentElement.classList.add(correct?'right':'wrong');
      const title=document.createElement('b');
      title.textContent=correct?'Tepat. '+choices[solution]:'Belum tepat. Periksa kembali pilihan '+ 'ABCD'[ix]+'.';
      reply.append(title,why);retry.hidden=false;
    };
    retry.onclick=()=>{clean();radios.forEach(r=>r.checked=false);radios[0].focus()};
    stop();
  }
  function lessonID(){
    if(code==='SFT 401'){
      if(document.getElementById('p09'))return '09';
      return new URLSearchParams(location.search).get('p') || location.hash.slice(2);
    }
    const current=document.querySelector('#nav [aria-current],#navigation [aria-current],#modules a[aria-current]');
    const hash=current?.hash || location.hash;
    const id=hash.match(/^#p(\d{2})$/i)?.[1];
    return byID.has(id)?id:fallback;
  }
  function href(id){
    if(code==='SFT 401')return id==='09'?'p09.html#p09':'module.html?p='+id;
    return '#p'+id;
  }
  let active;
  function render(id){
    cancelPlay();
    active=id;
    const [key,title,one,two,three,question]=byID.get(id);
    const values=notes.get(id)||['','',''];
    const url=moodle?'<a target="_blank" rel="noopener" href="https://elearning.atmajaya.ac.id/lms/course/section.php?id='+moodle[rows.findIndex(r=>r[0]===id)]+'">Moodle ↗</a>':'';
    view.innerHTML=`<style>${style}</style>
      <section class="panel" aria-label="Panduan belajar">
        <div class="bar"><b>Fokus P${key} · ${title}</b>
          <div class="tools">${url}<button class="open" type="button" aria-haspopup="dialog">Cari topik</button></div>
        </div>
        <div class="body">
          <p class="q">${question}</p>
          ${casePanel(id,[one,two,three])}
          <details><summary>Bandingkan dua percobaan</summary>
            <p class="hint">Catat kondisi awal dan hasilnya. Ubah satu pilihan di simulasi, lalu jelaskan perbedaan yang terlihat.</p>
            <div class="notes">${['A · Kondisi awal dan hasil','B · Perubahan dan hasil','Kesimpulan berdasarkan bukti'].map((text,i)=>'<label>'+text+'<textarea autocomplete="off" rows="2" maxlength="3000" placeholder="'+['Apa yang Anda amati?','Apa yang berubah?','Bukti mana yang mendukung jawaban Anda?'][i]+'"></textarea></label>').join('')}</div>
            <div class="end"><span>Catatan pribadi hanya ada di halaman ini. Unduh sebelum memuat ulang atau berpindah halaman.</span><button type="button" class="save">Unduh catatan .txt</button></div>
          </details>
        </div>
      </section>
      <dialog aria-label="Cari topik pertemuan">
        <div class="end"><strong>${code} · Peta belajar</strong><button class="close" type="button">Tutup ×</button></div>
        <label>Cari nomor, topik, atau konsep<input type="search" autofocus placeholder="Contoh: P09 atau ${one.toLowerCase()}"></label>
        <div class="menu"></div>
      </dialog>`;
    wireCase(id);
    const inputs=Array.from(view.querySelectorAll('textarea'));
    const save=node('.save');
    function update(){save.disabled=!values.some(v=>v.trim())}
    inputs.forEach((field,i)=>{
      field.value=values[i];
      field.oninput=()=>{values[i]=field.value;notes.set(id,values);update()};
    });
    update();
    save.onclick=()=>{
      const data=[code+' · P'+key+' · '+title,question,[one,two,three].join(' → '),
        'A · Kondisi awal dan hasil',values[0],'B · Perubahan dan hasil',values[1],'Kesimpulan berdasarkan bukti',values[2]];
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([data.join('\n\n')],{type:'text/plain;charset=utf-8'}));
      link.download=code.replace(' ','')+'-P'+key+'-catatan.txt';
      link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
    };
    const dialog=node('dialog'), search=node('input'), menu=node('.menu');
    function filter(){
      const term=search.value.trim().toLowerCase();
      menu.replaceChildren();
      for(const [n,caption,x,y,z,q] of rows){
        if(!('p'+[n,caption,x,y,z,q].join(' ')).toLowerCase().includes(term))continue;
        const a=document.createElement('a');
        a.href=href(n);
        if(n===key)a.setAttribute('aria-current','page');
        a.innerHTML='<b>P'+n+'</b><span>'+caption+'<small>'+x+' → '+y+' → '+z+'</small></span>';
        a.onclick=event=>{
          if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
          dialog.close();
          if(n===key){event.preventDefault();return}
          if(code!=='SFT 401')requestAnimationFrame(()=>app.scrollIntoView({block:'center'}));
        };
        menu.append(a);
      }
      if(!menu.childElementCount) menu.textContent='Topik belum ditemukan. Coba kata lain atau nomor pertemuan.';
    }
    node('.open').onclick=()=>{search.value='';filter();dialog.showModal();search.focus()};
    node('.close').onclick=()=>dialog.close();
    search.oninput=filter;
  }
  function mount(){
    const anchor=document.querySelector(target),id=lessonID();
    if(!anchor||!byID.has(id))return;
    if(active!==id)render(id);
    if(anchor.nextElementSibling!==app)anchor.after(app);
  }
  // Beberapa simulasi mengganti judul dan isi ketika fragmen URL berubah.
  const main=document.querySelector('main');
  if(main){
    mount();
    new MutationObserver(mount).observe(main,{childList:true,subtree:true});
    window.addEventListener('hashchange',mount);
  }
})();
