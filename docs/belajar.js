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
    @media print{.bar{color:#172f47}.tools,dialog,.save{display:none}}
  `;
  const icons = [
    '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6M10 7v6"/>',
    '<path d="M3 7h8m4 0h6M3 17h4m4 0h10"/><circle cx="13" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>',
    '<path d="M3 3v18h18M7 17v-4m5 4V9m5 8V5"/>'
  ];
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
          <ol aria-label="Alur konsep">${[one,two,three].map((word,i)=>'<li><svg viewBox="0 0 24 24" aria-hidden="true">'+icons[i]+'</svg>'+word+'</li>').join('')}</ol>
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
