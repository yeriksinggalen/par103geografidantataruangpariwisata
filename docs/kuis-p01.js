'use strict';
// Soal ini sama dengan Evaluasi Pembelajaran Bab 1 buku ajar PAR 103.
const KUIS_P01 = (() => {
  const items = [
  {
    "prompt": "Di Jatiluwih, seorang petani menjelaskan mengapa pematang tertentu penting baginya untuk mencapai sawah. Jika fokus kajian adalah makna jalur itu bagi petani, konsep apa yang paling tepat?",
    "choices": [
      "Ruang, karena pematang menghubungkan petak sawah.",
      "Tempat, karena jalur itu bermakna bagi penggunanya.",
      "Wilayah, karena beberapa petak memakai saluran air yang sama.",
      "Koridor, karena jalur itu menghubungkan dua lokasi."
    ],
    "answer": 1,
    "reason": "Yang ditanyakan adalah makna jalur bagi petani. Hubungan antarlokasi menjelaskan ruang atau koridor, sedangkan cakupan saluran air menjelaskan wilayah."
  },
  {
    "prompt": "Dalam simulasi Keraton Yogyakarta, titik awal diubah dari Stasiun Tugu ke Titik Nol Kilometer. Tujuan dan profil mobil tetap sama. Apa yang pasti tidak berubah?",
    "choices": [
      "Koordinat Keraton sebagai titik tujuan.",
      "Jarak lurus dari titik awal ke Keraton.",
      "Jarak jalan yang dilalui kendaraan.",
      "Perkiraan waktu menuju Keraton."
    ],
    "answer": 0,
    "reason": "Koordinat menunjukkan lokasi absolut Keraton. Jarak dan waktu menggambarkan hubungan tujuan dengan titik awal, sehingga dapat berubah."
  },
  {
    "prompt": "Pada Gambar 1.1, jarak jalan rute Stasiun Tugu–Keraton adalah 4.680 m dan jarak lurusnya 1.800 m. Pada Gambar 1.2, jarak jalan rute Titik Nol–Keraton adalah 646 m dan jarak lurusnya 450 m. Berapa selisih jarak jalan dan jarak lurus untuk kedua rute, berturut-turut?",
    "choices": [
      "3.034 m dan 1.350 m.",
      "1.800 m dan 450 m.",
      "2.880 m dan 196 m.",
      "4.034 m dan 1.350 m."
    ],
    "answer": 2,
    "reason": "Kurangkan jarak lurus dari jarak jalan pada rute yang sama: 4.680 − 1.800 = 2.880 m dan 646 − 450 = 196 m."
  },
  {
    "prompt": "Seorang pemandu ingin memperkirakan waktu berjalan dari Borobudur ke Pawon. Informasi apa yang paling tepat ditambahkan pada peta Gambar 1.3?",
    "choices": [
      "Luas masing-masing kawasan candi yang tercatat oleh UNESCO.",
      "Jarak lurus dari titik tengah kompleks candi ke kompleks berikutnya.",
      "Perkiraan waktu berkendara dari kota terdekat menuju kedua candi.",
      "Pintu akses yang bisa dipakai, jalur pejalan kaki, dan kondisi penyeberangan."
    ],
    "answer": 3,
    "reason": "Peta menunjukkan posisi kompleks candi, bukan lintasan yang dapat dilalui pejalan kaki. Perkiraan waktu perlu mengikuti rute dari pintu ke pintu dan mempertimbangkan hambatan di jalur."
  },
  {
    "prompt": "Di sekitar Stasiun Tawang, pengelola menduga rombongan wisata yang berhenti menutup jalur penumpang. Pengamatan mana yang paling tepat untuk menguji dugaan itu?",
    "choices": [
      "Membandingkan jumlah wisatawan pada hari kerja dan akhir pekan.",
      "Mencatat lama jalur terhalang saat rombongan berhenti dan membandingkannya dengan ruas lain pada waktu yang sama.",
      "Mencatat jumlah penumpang kereta sepanjang hari tanpa membedakan lokasi.",
      "Membandingkan luas tempat berkumpul di Tawang dengan luasnya di stasiun lain."
    ],
    "answer": 1,
    "reason": "Yang perlu diukur ialah durasi gangguan di lokasi yang diduga terdampak. Ruas pembanding pada waktu yang sama membantu membedakan gangguan setempat dari kepadatan umum."
  }
];
  const letters = 'ABCD';
  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function mount(main) {
    const section = node('section', '', 'card kuis-p01');
    section.id = 'kuis-p01';
    section.setAttribute('aria-labelledby','kuis-p01-judul');
    const heading = node('h3', 'Kuis Pertemuan 1');
    heading.id = 'kuis-p01-judul';
    section.append(heading, node('p', 'Pilih satu jawaban untuk setiap soal, lalu tekan Periksa jawaban. Setelah itu, kunci dan alasan akan muncul di bawah masing-masing soal.'));
    const form = node('form');
    section.append(form);
    const feedback = items.map((q, i) => {
      const box = node('fieldset', '', 'kuis-p01-soal');
      box.append(node('legend', (i + 1) + '. ' + q.prompt));
      q.choices.forEach((c, j) => {
        const l = node('label', '', 'kuis-p01-pilihan');
        const input = node('input');
        input.type = 'radio';
        input.name = 'kuis-p01-' + i;
        input.value = String(j);
        input.required = true;
        l.append(input, node('span', letters[j] + '. ' + c));
        box.append(l);
      });
      const fb = node('p', '', 'kuis-p01-umpan-balik');
      fb.hidden = true;
      box.append(fb);
      form.append(box);
      return fb;
    });
    const checks = node('div', '', 'row kuis-p01-aksi');
    const submit = node('button', 'Periksa jawaban');
    submit.type = 'submit';
    const reset = node('button', 'Ulangi kuis', 'secondary');
    reset.type = 'reset';
    reset.hidden = true;
    checks.append(submit, reset);
    const summary = node('p', '', 'kuis-p01-ringkasan');
    summary.setAttribute('role','status');
    summary.tabIndex = -1;
    form.append(checks, summary);
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const answers = new FormData(form);
      if (items.some((q, i) => answers.get('kuis-p01-' + i) === null)) return;
      let correct = 0;
      items.forEach((q, i) => {
        const right = Number(answers.get('kuis-p01-' + i)) === q.answer;
        if (right) correct++;
        const fb = feedback[i];
        fb.textContent = (right ? 'Jawaban Anda benar. ' : 'Jawaban Anda belum tepat. ') + 'Kunci: ' + letters[q.answer] + '. ' + q.choices[q.answer] + ' ' + q.reason;
        fb.dataset.status = right ? 'tepat' : 'perbaiki';
        fb.hidden = false;
      });
      summary.textContent = correct + ' dari 5 benar. Skor: ' + (correct * 20) + '/100.';
      submit.disabled = true;
      form.querySelectorAll('input[type=radio]').forEach(i => { i.disabled = true; });
      reset.hidden = false;
      summary.focus();
    });
    form.addEventListener('reset', () => {
      feedback.forEach(fb => { fb.hidden = true; fb.textContent = ''; delete fb.dataset.status; });
      summary.textContent = '';
      submit.disabled = false;
      form.querySelectorAll('input[type=radio]').forEach(i => { i.disabled = false; i.checked = false; });
      reset.hidden = true;
      form.querySelector('input').focus();
    });
    main.append(section);
    return section;
  }
  return { mount };
})();
