const UI = {
  // box.dataset.pre memberi awalan id agar dua simulasi dalam satu halaman tidak bentrok.
  range(box, id, label, min, max, step, val, unit) {
    id = (box.dataset.pre || '') + id;
    const w = document.createElement('div');
    w.innerHTML = `<label for="${id}">${label} <output id="${id}-o"></output></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
    box.appendChild(w);
    const inp = w.querySelector('input'), out = w.querySelector('output');
    const sync = () => out.textContent = inp.value.replace('.', ',') + (unit ? (unit === '%' ? '%' : ' ' + unit) : '');
    inp.addEventListener('input', sync); sync();
    return () => Number(inp.value);
  },
  select(box, id, label, opts, val) {
    id = (box.dataset.pre || '') + id;
    const w = document.createElement('div');
    w.innerHTML = `<label for="${id}">${label}</label><select id="${id}">${opts.map(([v, t]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    box.appendChild(w);
    const s = w.querySelector('select'); return () => s.value;
  },
  checks(box, id, label, opts) {
    id = (box.dataset.pre || '') + id;
    const w = document.createElement('div');
    w.innerHTML = `<fieldset class="grp"><legend>${label}</legend><div class="chk">${opts.map(([v, t, on], i) => `<label><input type="checkbox" id="${id}${i}" value="${v}" ${on ? 'checked' : ''}> ${t}</label>`).join('')}</div></fieldset>`;
    box.appendChild(w);
    return () => [...w.querySelectorAll('input:checked')].map(x => x.value);
  },
  legend(box, items) { box.innerHTML = items.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join(''); },
  tag(t, k) { return `<span class="tag t-${k}">${t}</span>`; },
  get(box, id) { return box.querySelector('#' + (box.dataset.pre || '') + id); },
  link(box, lo, hi) { // jaga agar nilai slider hi tidak lebih kecil dari slider lo
    const a = UI.get(box, lo), b = UI.get(box, hi);
    const fix = () => { b.min = a.value; if (Number(b.value) < Number(a.value)) { b.value = a.value; b.dispatchEvent(new Event('input', { bubbles: true })); } };
    a.addEventListener('input', fix); fix();
  }
};
if (new URLSearchParams(location.search).has('layar')) document.body.classList.add('layar');
const main = document.querySelector('#main'), nav = document.querySelector('#navigation');
const ordered = Object.keys(lessons).map(Number).sort((a, b) => a - b);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
function active() { const m = location.hash.match(/^#p(\d{2})$/); const n = m ? Number(m[1]) : ordered[0]; return ordered.includes(n) ? n : ordered[0]; }
const NOTE_MATERI = 'Lembah Puspa adalah kawasan contoh sintetis. Angka, batas dan ambang hanya bahan latihan, bukan data lokasi nyata.';
// Satu blok simulasi: peta + pengaturan + hasil. kind 'materi' (Lembah Puspa) atau 'nyata' (OpenStreetMap).
function blok(d, kind, withAsk) {
  const nyata = kind === 'nyata', pre = nyata ? 'r-' : '';
  const head = d.real ? `<div class="simhead" id="sim-${kind}"><span>Simulasi ${nyata ? 2 : 1}</span>${nyata ? 'Peta nyata Jakarta / Yogyakarta' : 'Sesuai materi (Lembah Puspa)'}</div>` : '';
  return `<section class="simblok" aria-labelledby="${pre}judul">${head}<div class="cols"><section class="card"><h3 id="${pre}judul">${esc(nyata ? d.real.title : d.mapTitle)}</h3><div class="map${nyata ? ' nyata' : ''}" id="${pre}map" data-title="${esc(d.mapTitle)}"></div>${nyata ? '' : '<p class="map-hint">Geser peta ke samping untuk melihat seluruh kawasan.</p>'}<div class="legend" id="${pre}legend"></div><p class="note">${esc(nyata ? N.catatan : NOTE_MATERI)}</p></section>
  <section class="card"><h3>Atur simulasi${d.real ? ' ' + (nyata ? 2 : 1) : ''}</h3><form id="${pre}sim" class="controls" data-pre="${pre}"></form><div class="row actions"><button type="button" id="${pre}run">Perbarui peta</button><button type="button" class="secondary" id="${pre}reset">Reset</button></div>
  <div class="result" aria-live="polite"><strong>Hasil</strong><div id="${pre}out"></div></div>${withAsk ? `<div class="prompt"><strong>Pertanyaan diskusi</strong><p>${esc(d.ask)}</p></div>` : ''}</section></div></section>`;
}
function pasang(d, kind, el) {
  const nyata = kind === 'nyata', pre = nyata ? 'r-' : '', q = id => el.querySelector('#' + pre + id);
  const ctx = { map: q('map'), form: q('sim'), out: q('out'), legend: q('legend') };
  const sim = nyata ? d.real.sim(ctx) : d.sim(ctx);
  const update = () => { const r = sim(); if (r && r.catch) r.catch(() => { ctx.out.innerHTML = '<p>Peta nyata gagal dimuat. Periksa koneksi internet; Simulasi 1 tetap bisa dipakai.</p>'; }); };
  ctx.form.addEventListener('input', update);
  ctx.form.addEventListener('submit', e => e.preventDefault());
  q('run').addEventListener('click', update);
  q('reset').addEventListener('click', () => { const baru = document.createElement('div'); baru.innerHTML = blok(d, kind, !d.real || nyata); const b = baru.firstElementChild; el.replaceWith(b); pasang(d, kind, b); });
  update();
}
function render() {
  const n = active(), d = lessons[n];
  nav.innerHTML = ordered.map(k => `<a href="#p${pad(k)}" ${k === n ? 'aria-current="page"' : ''} aria-label="Pertemuan ${k}: ${esc(lessons[k].label)}"><span>P${pad(k)}</span><small>${esc(lessons[k].label)}</small></a>`).join('');
  document.title = `P${pad(n)} · ${d.label} | PAR 103`;
  main.innerHTML = `<div class="eyebrow">Pertemuan ${n} / ${esc(d.label)}</div><h2>${esc(d.title)}</h2><p class="lede">${esc(d.intro)}</p>
  <section class="case" aria-label="Rujukan penelitian"><strong>Rujukan penelitian</strong><p>${esc(d.ref.text)} <a href="https://doi.org/${esc(d.ref.doi)}" target="_blank" rel="noopener">Lihat sumber: ${esc(d.ref.source)}</a></p></section>
  ${blok(d, 'materi', !d.real)}${d.real ? blok(d, 'nyata', true) : ''}`;
  const bloks = main.querySelectorAll('.simblok');
  pasang(d, 'materi', bloks[0]);
  if (d.real) pasang(d, 'nyata', bloks[1]);
  if (n === 1) KUIS_P01.mount(main);
  const cur = nav.querySelector('[aria-current]');
  if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
}
window.addEventListener('hashchange', () => { if (/^#p\d{2}$/.test(location.hash)) { render(); main.focus({ preventScroll: true }); } });
P.hero(document.querySelector('#hero-art'));
render();
// ?peta=nyata langsung menggulir ke Simulasi 2 (untuk tautan yang dibagikan di kelas).
if (new URLSearchParams(location.search).get('peta') === 'nyata') { const s2 = document.querySelector('#sim-nyata'); if (s2) s2.scrollIntoView(); }

if (new URLSearchParams(location.search).get('kuis') === '1') { const kuis = document.querySelector('#kuis-p01'); if (kuis) kuis.scrollIntoView(); }
