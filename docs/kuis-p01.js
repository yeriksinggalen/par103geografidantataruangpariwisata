'use strict';
// Soal ini sama dengan Evaluasi Pembelajaran Bab 1 buku ajar PAR 103.
const KUIS_P01 = (() => {
  const items = [
  {
    "prompt": "Bagi petani Jatiluwih, pematang bermakna karena menjadi bagian dari pekerjaan sehari-hari. Apa sebutan untuk ruang yang punya makna bagi penggunanya?",
    "choices": [
      "Jalur.",
      "Tempat.",
      "Wilayah.",
      "Skala."
    ],
    "answer": 1,
    "reason": "Tempat adalah ruang yang punya makna bagi orang yang menggunakannya."
  },
  {
    "prompt": "Titik awal perjalanan ke Keraton Yogyakarta berubah dari Stasiun Tugu ke Titik Nol Kilometer. Apa yang tetap sama?",
    "choices": [
      "Lokasi Keraton.",
      "Jarak jalan.",
      "Waktu berkendara.",
      "Titik keberangkatan."
    ],
    "answer": 0,
    "reason": "Lokasi Keraton tetap. Titik awal yang berbeda dapat mengubah jarak dan waktu perjalanan."
  },
  {
    "prompt": "Mengapa jarak jalan ke Keraton lebih panjang daripada jarak lurus?",
    "choices": [
      "Jarak jalan dihitung dengan satuan yang berbeda.",
      "Keraton berpindah ketika titik awal berubah.",
      "Kendaraan mengikuti ruas jalan yang berbelok.",
      "Jarak lurus dihitung dalam menit."
    ],
    "answer": 2,
    "reason": "Jarak jalan mengikuti ruas yang bisa dilalui. Jarak lurus mengukur hubungan langsung antara dua titik."
  },
  {
    "prompt": "Peta menunjukkan letak Borobudur dan Pawon. Apa yang perlu dicek sebelum menyarankan perjalanan dengan berjalan kaki?",
    "choices": [
      "Tahun penulisan judul peta.",
      "Nama pembuat peta.",
      "Luas seluruh Pulau Jawa.",
      "Jalur pejalan kaki dan penyeberangan."
    ],
    "answer": 3,
    "reason": "Peta lokasi menunjukkan letak candi, tetapi belum memastikan jalur yang bisa dilalui pejalan kaki."
  },
  {
    "prompt": "Rombongan berhenti dekat Stasiun Tawang. Apa yang perlu dicatat untuk menilai gangguan bagi orang yang lewat?",
    "choices": [
      "Jumlah foto yang diambil.",
      "Lama jalur terhalang.",
      "Jumlah anggota rombongan yang memakai topi.",
      "Jumlah bangku di sekitar stasiun."
    ],
    "answer": 1,
    "reason": "Lama jalur terhalang menunjukkan berapa lama orang yang lewat tidak bisa menggunakan jalur itu."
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
