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
  const [course,about,goals,simSelector,extra] = ["Geografi dan Tata Ruang Pariwisata", "Baca peta, bandingkan akses menuju lokasi wisata, dan uji bagaimana kondisi bentang alam membatasi pilihan ruang.", ["Bedakan posisi suatu lokasi dari karakter tempatnya.", "Kenali hubungan antara pusat kegiatan dan jalur penghubung.", "Jelaskan pengaruh bentang alam terhadap kegiatan wisata.", "Hubungkan pola permukiman dengan pemanfaatan ruang wisata.", "Pilih zona yang sesuai dengan fungsi kawasan.", "Perkirakan jarak nyata dengan menggunakan skala peta.", "Gabungkan lapisan informasi untuk membaca kondisi lokasi.", "Bandingkan kemudahan mencapai lokasi melalui jaringan jalan.", "Nilai pilihan lokasi berdasarkan beberapa kriteria ruang.", "Tentukan batas kunjungan sesuai kapasitas kawasan.", "Pilih data dan kelas yang tepat untuk peta tematik.", "Nilai apakah simbol dan legenda mudah dibaca.", "Susun unsur peta sesuai kebutuhan pembaca.", "Jelaskan pola keruangan dan batas interpretasi peta."], "#main .simblok", true];
  const mast=document.createElement('div'), topView=mast.attachShadow({mode:'open'});
  const end=document.createElement('div'), endView=end.attachShadow({mode:'open'});
  mast.dataset.kelas=code;end.dataset.evaluasi=code;
  const sheet=document.createElement('style');
  sheet.textContent=`
    body.kelas{background:#f8f5ef;color:#242d34;font-family:system-ui,sans-serif}
    .kelas:not(.lihat) > header,.kelas #navigation,.kelas #nav,.kelas .layout>aside,.kelas main>nav#modules,.kelas main>.moduleNav,.kelas main:has(#pt-guide)>.hero,.kelas #forumLink,.kelas .hero-actions{display:none!important}
    .kelas .layout{display:block!important;padding-top:0;margin-top:0}
    .kelas .layout,.kelas>main,.kelas>main.wrap,.kelas>[data-kelas]{box-sizing:border-box;width:min(1140px,94%);max-width:1140px;margin-inline:auto;padding-inline:0}
    .kelas>#main.wrap{padding:0 0 28px}.kelas>main,.kelas .layout>main{padding-top:0;margin-top:0;min-width:0}
    .kelas main h2,.kelas main #title,.kelas #p09 h1{font-family:Georgia,serif;letter-spacing:-.025em;line-height:1.16;text-wrap:balance;font-size:clamp(24px,3vw,35px);margin-block:7px 12px}
    .kelas main :is(.card,.paper,.case,.simulation,.overview){border-radius:15px;border-color:#dfd7cb}
    .kelas main :is(.card,.case,.overview,.paper,.simulation) p{line-height:1.58}
    .kelas [data-evaluasi]{grid-column:1/-1;min-width:0;margin:24px 0 16px}
    .kelas .suplement{background:#fffdf9;border:1px solid #dfd7cb;padding:12px 16px;margin-block:12px;border-radius:13px}
    .kelas .suplement>summary{color:#863919;font:650 15px/1.5 system-ui;cursor:pointer}
    .kelas main :is(button,input,select,textarea){font-family:system-ui,sans-serif}
    .kelas main :is(button.primary,button#run,button#sendPost){background:#98411f;color:#fff}
    .kelas main :is(input[type=range],input[type=checkbox],input[type=radio]){accent-color:#98411f}
    .kelas main button:not([hidden]){border-radius:9px}
    .kelas main :focus-visible{outline:3px solid #bc5125;outline-offset:3px}
    @media(max-width:600px){.kelas main .case,.kelas main .overview{padding:14px}.kelas #case-figure img{max-height:200px;object-fit:cover}.kelas .layout>main{padding-inline:0}.kelas main{overflow-wrap:anywhere}}
  `;
  document.head.append(sheet);
  function jump(el){
    if(!el)return;
    el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});
  }
  function assessment(){
    node('.test').open=true;jump(end);
  }
  function comments(){
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    if(forum?.hidden)document.getElementById('explore')?.click();
    jump(forum);
  }
  function start(){jump(document.querySelector(simSelector)||document.querySelector('main'))}
  function heading(id){
    const pos=rows.findIndex(r=>r[0]===id);
    const arrow=(row,sign,label)=>row?`<a href="${href(row[0])}" aria-label="${label} · P${row[0]}" title="${row[1]}">${sign}</a>`:`<span aria-hidden="true">${sign}</span>`;
    topView.innerHTML=`<style>
      *{box-sizing:border-box}:host{display:block;font:15px/1.5 system-ui,sans-serif;color:#242d34;padding:18px 0 22px;text-align:left}
      .hero{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px 20px}
      img{width:clamp(114px,13vw,154px);grid-area:1/2/3/3;mix-blend-mode:multiply}
      h1{font:700 clamp(28px,3.3vw,44px)/1.06 Georgia,serif;letter-spacing:-.036em;margin:6px 0 0;text-wrap:balance}
      small{font-size:12px;letter-spacing:.09em;color:#94401e;font-weight:750;text-transform:uppercase}
      p{margin:0;max-width:82ch;color:#475765;text-wrap:pretty}
      nav,.actions{display:flex;gap:7px;align-items:center;flex-wrap:wrap}
      nav{border-top:1px solid #dacfc0;padding-top:14px;margin-top:15px}
      .actions{margin-left:auto}
      button,a,span,select{display:inline-flex;align-items:center;justify-content:center;min-height:42px;background:#fffefa;
        color:#293e51;text-decoration:none;border:1px solid #d8cdbc;border-radius:10px;cursor:pointer;font:650 14px system-ui;padding:7px 13px}
      select{width:min(30vw,330px);text-overflow:ellipsis;font-size:16px}
      span,nav>a{width:42px;font-size:20px}span{opacity:.45;cursor:default}
      .more{font-size:13px;text-decoration:underline;background:none;border:none;padding:0 0 0 8px;min-height:26px;color:#8e3e1d}
      .primary{background:#9a411f;color:white;border-color:#9a411f}
      :is(button,a,select):hover{border-color:#9a411f;background:#fbe6d6;color:#7a3013}
      :focus-visible{outline:3px solid #b14f24;outline-offset:2px}
      @media(max-width:900px){select{flex:1;min-width:0;width:0}.actions{width:100%}.actions button{flex:1}}
      @media(max-width:600px){:host{padding:12px 0 16px}.hero{gap:8px}small{font-size:10px}img{width:75px;grid-row:1}h1{font-size:24px}p{grid-column:1/-1;font-size:14px}nav{margin-top:10px;padding-top:10px}nav,.actions{gap:5px}button,select{padding:5px 7px}button{font-size:13px}.actions button:first-child{flex:1.5}}
    </style><div class="hero"><div><small>${code} · ${rows.length} pertemuan</small><h1>${course}</h1></div>
    <img alt="" src="data:image/jpeg;base64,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">
    <p>${about}${extra?'<button class="more" aria-expanded="'+document.body.classList.contains('lihat')+'">Lihat pengantar</button>':code==='SFT 401'?'<a class="more" href="hub.html#daftar">Semua pertemuan</a>':''}</p></div>
    <nav aria-label="Navigasi belajar">${arrow(rows[pos-1],'←','Sebelumnya')}
      <select aria-label="Pilih pertemuan">${rows.map(([n,t])=>`<option value="${n}" ${n===id?'selected':''}>P${n} · ${t}</option>`).join('')}</select>
      ${arrow(rows[pos+1],'→','Berikutnya')}<button class="search" aria-haspopup="dialog">Cari topik</button>
      <div class="actions"><button class="primary">Simulasi ↓</button><button class="eval">Evaluasi</button><button class="reviews">Ulasan</button></div>
    </nav>`;
    const get=s=>topView.querySelector(s);
    get('select').onchange=e=>{location.href=href(e.target.value)};
    get('.primary').onclick=start;get('.eval').onclick=assessment;get('.reviews').onclick=comments;
    get('.search').onclick=()=>node('.open').click();
    if(extra){
      const more=get('.more');
      const toggle=show=>{more.textContent=show?'Tutup pengantar':'Lihat pengantar';more.setAttribute('aria-expanded',show)};
      toggle(document.body.classList.contains('lihat'));
      more.onclick=()=>toggle(document.body.classList.toggle('lihat'));
    }
  }
  function fold(selector,label){
    const piece=document.querySelector(selector);
    if(!piece)return;
    let wrap=piece.parentNode;
    if(!wrap.classList.contains('suplement')){
      wrap=document.createElement('details');wrap.className='suplement';
      const text=document.createElement('summary');text.textContent=label;
      piece.before(wrap);wrap.append(text,piece);
      wrap.open=selector==='#kuis-p01'&&new URLSearchParams(location.search).get('kuis')==='1';
    }
    wrap.hidden=piece.hidden;
  }
  function layout(){
    if(!mast.isConnected){
      (document.querySelector('body>header')||main).before(mast);
      document.body.classList.add('kelas');
    }
    const forum=document.querySelector('#ulasan-kuliah,#forum');
    const guide=document.getElementById('pt-guide');
    if(guide&&forum&&(guide.compareDocumentPosition(forum)&Node.DOCUMENT_POSITION_PRECEDING))guide.after(forum);
    if(forum){if(forum.previousElementSibling!==end)forum.before(end)}
    else if(!end.isConnected)main.append(end);
    for(const e of main.querySelectorAll('h2 + div,h1 + div,[data-panduan-belajar]+div')){
      if(e!==app&&e!==end&&e.shadowRoot?.querySelector('button')&&e!==forum)e.hidden=true;
    }
    if(code==='PMB 102'){
      fold('#guide','Panduan dan contoh perjalanan');fold('#website-pendamping','Situs pendamping');fold('#watch','Hal yang perlu diamati');
    }
    if(code==='PAR 307')fold('#lesson .guide','Panduan membaca kasus');
    if(code==='PAR 103')fold('#kuis-p01','Kuis lengkap pertemuan 01');
  }
  const node = selector => view.querySelector(selector)||endView.querySelector(selector);
  const style = `
    :host{isolation:isolate;color-scheme:light}
    *{box-sizing:border-box}
    .panel,dialog{font:normal 15px/1.48 system-ui,sans-serif;text-align:left;color:#172f47;letter-spacing:normal}
    .panel{container-type:inline-size;overflow:hidden;background:#fff;border:1px solid #d2dee8;border-radius:16px;box-shadow:0 3px 9px #193d5109}
    .bar,.tools,.end{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;justify-content:space-between}
    .bar{background:#233e51;color:white;padding:11px 16px;border-left:5px solid #de793e}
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
    const all=sel=>[...view.querySelectorAll(sel),...endView.querySelectorAll(sel)];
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
      if(auto){flow.classList.add('moving')}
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
    node('.shrink').onclick=()=>{show(-1);play.focus()};
    test.ontoggle=()=>{if(test.open&&timer!==null)show(index)};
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
    const values=notes.get(id)||['',''];
    const url=moodle?'<a target="_blank" rel="noopener" href="https://elearning.atmajaya.ac.id/lms/course/section.php?id='+moodle[rows.findIndex(r=>r[0]===id)]+'">Moodle ↗</a>':'';
    view.innerHTML=`<style>${style}</style>
      <section class="panel" aria-label="Panduan belajar">
        <div class="bar"><b>Tujuan belajar · P${key}</b>
          <div class="tools">${url}<button class="open" hidden type="button" aria-haspopup="dialog">Cari topik</button></div>
        </div>
        <div class="body">
          <p style="margin:0 0 8px;color:#495969">${goals[rows.findIndex(r=>r[0]===id)]}</p><p class="q">${question}</p>
          ${casePanel(id,[one,two,three])}
          <div class="end"><button class="start" style="background:#99401e;color:white;padding:10px 16px" type="button">Mulai simulasi ↓</button></div>
          <details><summary>Bandingkan dua percobaan</summary>
            <p class="hint">Catat kondisi awal dan hasilnya. Ubah satu pilihan di simulasi, lalu catat hasil kedua dengan ukuran yang sama.</p>
            <div class="notes">${['A · Kondisi awal dan hasil','B · Perubahan dan hasil'].map((text,i)=>'<label>'+text+'<textarea autocomplete="off" rows="2" maxlength="3000" placeholder="'+['Apa yang Anda amati?','Apa yang berubah?'][i]+'"></textarea></label>').join('')}</div>
            <div class="end"><span>Catatan pribadi hanya ada di halaman ini. Unduh sebelum memuat ulang atau berpindah halaman.</span><button type="button" class="save">Unduh catatan .txt</button></div>
          </details>
        </div>
      </section>
      <dialog aria-label="Cari topik pertemuan">
        <div class="end"><strong>${code} · Peta belajar</strong><button class="close" type="button">Tutup ×</button></div>
        <label>Cari nomor, topik, atau konsep<input type="search" autofocus placeholder="Contoh: P09 atau ${one.toLowerCase()}"></label>
        <div class="menu"></div>
      </dialog>`;
    heading(id);
    endView.innerHTML=`<style>${style}</style><section class="panel" aria-label="Evaluasi mandiri">
      <div class="bar"><b>Evaluasi mandiri · P${key}</b></div>
      <div class="body"><strong>${title}</strong></div></section>`;
    endView.querySelector('.body').append(...view.querySelectorAll('details'));
    const recap=document.createElement('p');recap.className='hint';
    recap.textContent=cases[id][0]+' · '+cases[id].slice(2,5).join(' ');
    node('.test summary').after(recap);
    node('.start').onclick=start;
    wireCase(id);
    const inputs=Array.from(endView.querySelectorAll('textarea'));
    const save=node('.save');
    function update(){save.disabled=!values.some(v=>v.trim())}
    inputs.forEach((field,i)=>{
      field.value=values[i];
      field.oninput=()=>{values[i]=field.value;notes.set(id,values);update()};
    });
    update();
    save.onclick=()=>{
      const data=[code+' · P'+key+' · '+title,question,[one,two,three].join(' → '),
        'A · Kondisi awal dan hasil',values[0],'B · Perubahan dan hasil',values[1]];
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
    layout();
  }
  // Beberapa simulasi mengganti judul dan isi ketika fragmen URL berubah.
  const main=document.querySelector('main');
  if(main){
    mount();
    new MutationObserver(mount).observe(main,{childList:true,subtree:true});
    window.addEventListener('hashchange',()=>{
      mount();
      if(/^#p\d{2}$/.test(location.hash))requestAnimationFrame(()=>mast.scrollIntoView({block:'start'}));
    });
    if(code==='PAR 103'){
      const params=new URLSearchParams(location.search);
      if(params.get('kuis')==='1'||params.get('peta')==='nyata')
        requestAnimationFrame(()=>document.querySelector(params.get('kuis')==='1'?'#kuis-p01':'#sim-nyata')?.scrollIntoView());
    }
  }
})();
