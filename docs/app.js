const UI = {
  range(box, id, label, min, max, step, val, unit) {
    const w = document.createElement('div');
    w.innerHTML = `<label for="${id}">${label} <output id="${id}-o"></output></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}">`;
    box.appendChild(w);
    const inp = w.querySelector('input'), out = w.querySelector('output');
    const sync = () => out.textContent = inp.value.replace('.', ',') + (unit ? (unit === '%' ? '%' : ' ' + unit) : '');
    inp.addEventListener('input', sync); sync();
    return () => Number(inp.value);
  },
  select(box, id, label, opts, val) {
    const w = document.createElement('div');
    w.innerHTML = `<label for="${id}">${label}</label><select id="${id}">${opts.map(([v, t]) => `<option value="${v}" ${v === val ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
    box.appendChild(w);
    const s = w.querySelector('select'); return () => s.value;
  },
  checks(box, id, label, opts) {
    const w = document.createElement('div');
    w.innerHTML = `<fieldset class="grp"><legend>${label}</legend><div class="chk">${opts.map(([v, t, on], i) => `<label><input type="checkbox" id="${id}${i}" value="${v}" ${on ? 'checked' : ''}> ${t}</label>`).join('')}</div></fieldset>`;
    box.appendChild(w);
    return () => [...w.querySelectorAll('input:checked')].map(x => x.value);
  },
  legend(box, items) { box.innerHTML = items.map(([c, t]) => `<span><i style="background:${c}"></i>${t}</span>`).join(''); },
  tag(t, k) { return `<span class="tag t-${k}">${t}</span>`; },
  link(lo, hi) { // jaga agar nilai slider hi tidak lebih kecil dari slider lo
    const a = document.getElementById(lo), b = document.getElementById(hi);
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
// ?peta=nyata membuka Simulasi 2 langsung, berguna untuk tautan yang dibagikan di kelas.
let mode = (() => { const q = new URLSearchParams(location.search).get('peta'); if (q === 'nyata' || q === 'materi') return q; try { return sessionStorage.getItem('mode') || 'materi'; } catch (e) { return 'materi'; } })();
function render() {
  const n = active(), d = lessons[n], nyata = mode === 'nyata' && !!d.real;
  const tab = d.real ? `<div class="mode" role="group" aria-label="Pilih simulasi"><button type="button" data-mode="materi" aria-pressed="${!nyata}"><b>Simulasi 1</b> Sesuai materi (Lembah Puspa)</button><button type="button" data-mode="nyata" aria-pressed="${nyata}"><b>Simulasi 2</b> Peta nyata Jakarta / Yogyakarta</button></div>` : '';
  nav.innerHTML = ordered.map(k => `<a href="#p${pad(k)}" ${k === n ? 'aria-current="page"' : ''} aria-label="Pertemuan ${k}: ${esc(lessons[k].label)}"><span>P${pad(k)}</span><small>${esc(lessons[k].label)}</small></a>`).join('');
  document.title = `P${pad(n)} · ${d.label} | PAR 103`;
  main.innerHTML = `<div class="eyebrow">Pertemuan ${n} / ${esc(d.label)}</div><h2>${esc(d.title)}</h2><p class="lede">${esc(d.intro)}</p>
  <section class="case" aria-label="Rujukan penelitian"><strong>Rujukan penelitian</strong><p>${esc(d.ref.text)} <a href="https://doi.org/${esc(d.ref.doi)}" target="_blank" rel="noopener">Lihat sumber: ${esc(d.ref.source)}</a></p></section>
  ${tab}<div class="cols"><section class="card"><h3>${esc(nyata ? d.real.title : d.mapTitle)}</h3><div class="map${nyata ? ' nyata' : ''}" id="map" data-title="${esc(d.mapTitle)}"></div>${nyata ? '' : '<p class="map-hint">Geser peta ke samping untuk melihat seluruh kawasan.</p>'}<div class="legend" id="legend"></div><p class="note">${nyata ? esc(N.catatan) : 'Lembah Puspa adalah kawasan contoh sintetis. Angka, batas dan ambang hanya bahan latihan, bukan data lokasi nyata.'}</p></section>
  <section class="card"><h3>Atur simulasi</h3><form id="sim" class="controls"></form><div class="row actions"><button type="button" id="run">Perbarui peta</button><button type="button" class="secondary" id="reset">Reset</button></div>
  <div class="result" aria-live="polite"><strong>Hasil</strong><div id="out"></div></div><div class="prompt"><strong>Pertanyaan diskusi</strong><p>${esc(d.ask)}</p></div></section></div>`;
  const ctx = { map: document.querySelector('#map'), form: document.querySelector('#sim'), out: document.querySelector('#out'), legend: document.querySelector('#legend') };
  const sim = nyata ? d.real.sim(ctx) : d.sim(ctx);
  const update = () => { const r = sim(); if (r && r.catch) r.catch(() => { ctx.out.innerHTML = '<p>Peta nyata gagal dimuat. Periksa koneksi internet, atau pakai Simulasi 1.</p>'; }); };
  main.querySelectorAll('.mode button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.mode === mode) return;
    mode = b.dataset.mode; try { sessionStorage.setItem('mode', mode); } catch (e) { /* mode tetap berlaku sampai halaman ditutup */ }
    render(); main.querySelector(`.mode [data-mode="${mode}"]`).focus();
  }));
  ctx.form.addEventListener('input', update);
  ctx.form.addEventListener('submit', e => e.preventDefault());
  document.querySelector('#run').addEventListener('click', update);
  document.querySelector('#reset').addEventListener('click', render);
  update();
  const cur = nav.querySelector('[aria-current]');
  if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
}
window.addEventListener('hashchange', () => { if (/^#p\d{2}$/.test(location.hash)) { render(); main.focus({ preventScroll: true }); } });
P.hero(document.querySelector('#hero-art'));
render();
