const A = () => P.poi.filter(p => p.jenis === 'atraksi');
const km = m => m >= 1000 ? (m / 1000).toFixed(2).replace('.', ',') + ' km' : Math.round(m) + ' m';
const num = v => Math.round(v).toLocaleString('id-ID');
const mnt = (m, v) => Math.round(m / (v * 1000 / 60));
const nama = id => (P.byId[id].nama || { J1: 'Simpang Barat', J2: 'Simpang Tengah', J3: 'Simpang Utara', J4: 'Simpang Selatan', J5: 'Simpang Bukit' }[id]);
const tbl = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const arah = (a, b) => { const g = (Math.atan2(a.y - b.y, b.x - a.x) * 180 / Math.PI + 360) % 360; return ['timur', 'timur laut', 'utara', 'barat laut', 'barat', 'barat daya', 'selatan', 'tenggara'][Math.round(g / 45) % 8]; };
const opt = list => list.map(p => [p.id, p.nama]);
const edgeSlope = (a, b) => { const A1 = P.byId[a], B1 = P.byId[b]; let mx = 0; for (let t = 0; t <= 1.0001; t += 0.1) mx = Math.max(mx, P.slope(A1.x + (B1.x - A1.x) * t, A1.y + (B1.y - A1.y) * t)); return mx; };
const desaLayer = (s, sizeFn, fill) => P.desa.forEach(d => { const r = sizeFn ? sizeFn(d) : 10; P.el('circle', { cx: d.x * P.U, cy: d.y * P.U, r, fill: fill || '#d9b48f', stroke: '#a0461f', 'stroke-width': 1.5, opacity: .85 }, s); const kn = d.x > P.W - 2.4; P.txt(s, d.x * P.U + (kn ? -r - 3 : r + 3), d.y * P.U + 4, d.nama, { 'text-anchor': kn ? 'end' : 'start',  'font-weight': 600, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 }); });

const lessons = {
  1: {
    label: 'Pengantar', title: 'Lokasi absolut, lokasi relatif, dan tempat',
    intro: 'Pilih satu daya tarik dan satu titik acuan. Simulasi menuliskan lokasi absolut pada grid peta, lokasi relatif terhadap acuan, dan ciri tempat yang membuat lokasi itu bermakna bagi wisatawan.',
    mapTitle: 'Peta lokasi Lembah Puspa',
    ref: { source: 'Chen dkk. (2023)', doi: '10.1080/24694452.2023.2231533', text: 'Rujukan pengantar tentang cara geografi membaca ruang dan tempat. Simulasi ini hanya latihan konsep dengan data contoh.' },
    ask: 'Mengapa dua daya tarik yang sama jauhnya dari gerbang bisa terasa berbeda bagi wisatawan?',
    sim(c) {
      const t = UI.select(c.form, 'tujuan', 'Daya tarik', opt(A()), 'A1');
      const r = UI.select(c.form, 'acuan', 'Titik acuan', [['GB', 'Gerbang Barat'], ['GT', 'Gerbang Timur'], ['H1', 'Halte Puspa']], 'GB');
      UI.legend(c.legend, [['#e8660d', 'Rute jalur'], ['#a0461f', 'Gerbang'], ['#e8660d', 'Daya tarik'], ['#2f6f9f', 'Layanan']]);
      return () => {
        const p = P.byId[t()], q = P.byId[r()], rt = P.route(q.id, p.id), s = P.svg(c.map);
        P.cellLayer(s, x => x.i === Math.floor(p.x) || x.j === Math.floor(p.y) ? '#fde3cc' : null, { op: .7 });
        P.base(s, { roads: { highlight: rt.edges } }); const on = x => x.id === p.id || x.id === q.id; [...P.poi.filter(x => !on(x)), ...P.poi.filter(on)].forEach(x => P.symbol(s, x, { label: on(x), r: x.id === p.id ? 12 : 8 })); P.frame(s);
        const lurus = P.dist(p, q) * P.M;
        c.out.innerHTML = tbl(['Aspek', 'Keterangan'], [
          ['Lokasi absolut', `Kolom ${String.fromCharCode(65 + Math.floor(p.x))}, baris ${Math.floor(p.y) + 1}; koordinat contoh (${num(p.x * P.M)} m, ${num(p.y * P.M)} m)`],
          ['Lokasi relatif', `${km(lurus)} garis lurus ke arah ${arah(q, p)} dari ${q.nama}; ${km(rt.d)} lewat jalan`],
          ['Tempat', `Daya tarik ${p.waktu}, rating contoh ${p.rating.toString().replace('.', ',')}, kepekaan lingkungan ${p.sens}${p.buka ? '' : ', sedang ditutup'}`]
        ]) + `<p>Jalan berliku membuat jarak tempuh ${(rt.d / lurus).toFixed(2).replace('.', ',')} kali jarak garis lurus.</p>`;
      };
    }
  },
  2: {
    label: 'Struktur ruang', title: 'Simpul, jaringan, dan hierarki kawasan',
    intro: 'Pilih simpul pusat kawasan dan ambang jarak. Simulasi mengelompokkan daya tarik menjadi inti, sekunder, dan pinggiran berdasarkan jarak jaringan jalan dari simpul pusat.',
    mapTitle: 'Hierarki fungsi kawasan',
    ref: { source: 'Zhao dkk. (2023)', doi: '10.1080/13683500.2022.2104696', text: 'Rujukan tentang struktur jaringan ruang destinasi. Simulasi ini memakai jaringan jalan contoh, bukan data penelitian.' },
    ask: 'Jika simpul pusat dipindah, daya tarik mana yang naik kelas dan apa akibatnya bagi layanan?',
    sim(c) {
      const h = UI.select(c.form, 'hub', 'Simpul pusat', [['S1', 'Pusat Informasi'], ['J2', 'Simpang Tengah'], ['S3', 'Parkir Timur']], 'J2');
      const a = UI.range(c.form, 'inti', 'Batas inti', 500, 3000, 100, 1000, 'm');
      const b = UI.range(c.form, 'sek', 'Batas sekunder', 1000, 5000, 100, 2000, 'm');
      UI.link('inti', 'sek');
      UI.legend(c.legend, [['#a0461f', 'Inti'], ['#f39a4a', 'Sekunder'], ['#e7d3bf', 'Pinggiran'], ['#2b2420', 'Simpul pusat']]);
      return () => {
        const D = P.dijkstra(h()), s = P.svg(c.map), lim1 = a(), lim2 = Math.max(b(), lim1);
        const kel = d => d <= lim1 ? ['Inti', '#a0461f', 'ok'] : d <= lim2 ? ['Sekunder', '#f39a4a', 'warn'] : ['Pinggiran', '#e7d3bf', 'mut'];
        P.base(s); const H0 = P.byId[h()];
        [lim2, lim1].forEach((l, i) => { const r = l / P.M * P.U; P.el('circle', { cx: H0.x * P.U, cy: H0.y * P.U, r, fill: 'none', stroke: i ? '#a0461f' : '#f39a4a', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, s); const cy = H0.y * P.U, ly = cy - r - 4 > 14 ? cy - r - 4 : cy + r + 14 < P.H * P.U - 30 ? cy + r + 14 : null; if (ly !== null && !(i === 0 && lim2 === lim1)) P.txt(s, H0.x * P.U, ly, km(l), { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: i ? '#a0461f' : '#93600f', 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 }); });
        A().forEach(p => P.symbol(s, p, { fill: kel(D[p.id])[1], r: 11 }));
        P.el('circle', { cx: H0.x * P.U, cy: H0.y * P.U, r: 12, fill: '#2b2420', stroke: '#fff', 'stroke-width': 3 }, s);
        P.txt(s, H0.x * P.U, H0.y * P.U + 28, nama(h()), { 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 700, 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 }); P.frame(s);
        const rows = A().map(p => [p.nama, km(D[p.id]), UI.tag(kel(D[p.id])[0], kel(D[p.id])[2])]);
        const n = k => A().filter(p => kel(D[p.id])[0] === k).length;
        c.out.innerHTML = `<p>Simpul ${nama(h())}: ${n('Inti')} inti, ${n('Sekunder')} sekunder, ${n('Pinggiran')} pinggiran.</p>` + tbl(['Daya tarik', 'Jarak jaringan', 'Kelas'], rows) + '<p class="note">Lingkaran putus putus menunjukkan jarak garis lurus; kelas tetap dihitung dari jarak jalan.</p>';
      };
    }
  },
  3: {
    label: 'Geografi fisik', title: 'Ketinggian, kelerengan, dan kelayakan jalur',
    intro: 'Ubah ambang kelerengan jalur jalan kaki. Ruas yang melewati lereng di atas ambang ditandai tidak layak, lalu simulasi menghitung daya tarik yang masih bisa dicapai dari Gerbang Barat.',
    mapTitle: 'Kelerengan dan jalur',
    ref: { source: 'Roy dkk. (2024)', doi: '10.1080/14724049.2023.2272059', text: 'Rujukan tentang kondisi fisik lahan dalam pariwisata. Permukaan ketinggian di sini dibuat sintetis untuk latihan.' },
    ask: 'Apakah menurunkan ambang lereng selalu lebih aman, atau justru memusatkan kunjungan di sedikit titik?',
    sim(c) {
      const th = UI.range(c.form, 'lereng', 'Ambang lereng jalur', 5, 60, 1, 30, '%');
      const v = UI.select(c.form, 'lapis', 'Lapisan dasar', [['lereng', 'Kelerengan'], ['tinggi', 'Ketinggian']], 'lereng');
      return () => {
        const s = P.svg(c.map), T = th();
        if (v() === 'lereng') { P.cellLayer(s, x => { const k = P.slope(x.x, x.y); return k > T ? '#e9a48f' : P.ramp(k / T, [244, 240, 226], [233, 200, 150]); }); UI.legend(c.legend, [['#f4f0e2', 'Landai'], ['#e9c896', 'Mendekati ambang'], ['#e9a48f', 'Melewati ambang'], ['#b23a2a', 'Ruas tidak layak']]); }
        else { P.cellLayer(s, x => P.ramp((P.elev(x.x, x.y) - 300) / 650, [246, 239, 230], [160, 110, 70])); UI.legend(c.legend, [['#f6efe6', 'Rendah'], ['#a06e46', 'Tinggi'], ['#b23a2a', 'Ruas tidak layak']]); }
        const bad = P.edges.filter(([a, b]) => edgeSlope(a, b) > T).map(([a, b]) => [a, b]);
        P.base(s, { zones: false, roads: { blocked: bad } });
        const D = P.dijkstra('GB', bad);
        A().forEach(p => P.symbol(s, p, { gray: D[p.id] === Infinity })); P.symbol(s, P.byId.GB); P.frame(s);
        c.out.innerHTML = `<p>${bad.length} dari ${P.edges.length} ruas melewati lereng di atas ${T}%.</p>` + tbl(['Daya tarik', 'Tinggi', 'Lereng', 'Dari Gerbang Barat'], A().map(p => [p.nama, num(P.elev(p.x, p.y)) + ' m', P.slope(p.x, p.y).toFixed(1).replace('.', ',') + '%', D[p.id] === Infinity ? UI.tag('Terputus', 'bad') : km(D[p.id])]));
      };
    }
  },
  4: {
    label: 'Geografi manusia', title: 'Sebaran kunjungan dan manfaat antardesa',
    intro: 'Atur jangkauan layanan desa dan belanja per kunjungan. Simulasi membagi kunjungan puncak setiap daya tarik ke desa di sekitarnya dan menunjukkan manfaat per penduduk di tiap desa.',
    mapTitle: 'Desa dan arus manfaat',
    ref: { source: 'Tian dkk. (2023)', doi: '10.1080/14616688.2021.1938657', text: 'Rujukan tentang hubungan pariwisata dengan masyarakat dan ruang hidupnya. Angka penduduk dan belanja di sini adalah contoh.' },
    ask: 'Desa mana yang paling sedikit menerima manfaat, dan langkah ruang apa yang bisa mengubahnya?',
    sim(c) {
      const R = UI.range(c.form, 'jang', 'Jangkauan layanan desa', 500, 2500, 100, 1200, 'm');
      const B = UI.range(c.form, 'belanja', 'Belanja per kunjungan', 10, 150, 5, 50, 'ribu rupiah');
      const k = UI.checks(c.form, 'paket', 'Kebijakan', [['paket', 'Paket wisata Desa Timur', false]]);
      UI.legend(c.legend, [['#d9b48f', 'Desa, ukuran sesuai manfaat'], ['#e8660d', 'Daya tarik'], ['#f39a4a', 'Arus kunjungan']]);
      return () => {
        const s = P.svg(c.map), r = R() / P.M, per = B() * 1000, pkt = k().includes('paket');
        const get = Object.fromEntries(P.desa.map(d => [d.id, 0]));
        const flows = [];
        A().filter(p => p.buka).forEach(p => {
          const near = P.desa.filter(d => P.dist(d, p) <= r); if (!near.length) return;
          const w = near.map(d => 1 / Math.max(P.dist(d, p), .3)), sw = w.reduce((x, y) => x + y, 0);
          near.forEach((d, i) => { get[d.id] += p.puncak * w[i] / sw; flows.push([p, d]); });
        });
        if (pkt) { const moved = A().reduce((x, p) => x + (p.buka ? p.puncak : 0), 0) * 0.1; get.D4 += moved; P.desa.filter(d => d.id !== 'D4').forEach(d => get[d.id] *= 0.9); }
        P.base(s, { zones: false });
        flows.forEach(([p, d]) => P.el('line', { x1: p.x * P.U, y1: p.y * P.U, x2: d.x * P.U, y2: d.y * P.U, stroke: '#f39a4a', 'stroke-width': 2, 'stroke-dasharray': '3 3' }, s));
        const pc = d => get[d.id] * per / d.pend;
        const mx = Math.max(...P.desa.map(pc), 1);
        desaLayer(s, d => 7 + 16 * pc(d) / mx); A().forEach(p => P.symbol(s, p, { label: false, gray: !p.buka })); P.frame(s);
        const vals = P.desa.map(pc), lo = Math.min(...vals), hi = Math.max(...vals);
        c.out.innerHTML = tbl(['Desa', 'Kunjungan', 'Manfaat per penduduk'], P.desa.map(d => [d.nama, num(get[d.id]), 'Rp' + num(pc(d))])) + `<p>${lo === 0 ? 'Ada desa yang tidak menerima kunjungan sama sekali.' : `Desa tertinggi menerima ${(hi / lo).toFixed(1).replace('.', ',')} kali manfaat desa terendah.`}</p><p class="note">Paket wisata diandaikan memindahkan 10% kunjungan ke Desa Timur.</p>`;
      };
    }
  },
  5: {
    label: 'Zonasi', title: 'Zonasi dan kesesuaian pemanfaatan ruang',
    intro: 'Pilih jenis fasilitas lalu geser lokasinya. Simulasi memeriksa zona yang ditempati dan aturan contoh untuk zona inti, penyangga, dan pemanfaatan.',
    mapTitle: 'Zona kawasan dan rencana fasilitas',
    ref: { source: 'Lee (2023)', doi: '10.1080/13467581.2021.1971532', text: 'Rujukan tentang perencanaan dan pengaturan ruang. Aturan zona di sini disusun sebagai contoh latihan.' },
    ask: 'Aturan mana yang perlu syarat tambahan, bukan sekadar boleh atau tidak boleh?',
    sim(c) {
      const f = UI.select(c.form, 'fas', 'Jenis fasilitas', [['jalur', 'Jalur pengamatan'], ['menara', 'Menara pandang'], ['homestay', 'Homestay'], ['parkir', 'Lahan parkir']], 'menara');
      const x = UI.range(c.form, 'fx', 'Posisi barat ke timur', 0.2, 11.8, 0.1, 9.6, 'satuan grid');
      const y = UI.range(c.form, 'fy', 'Posisi utara ke selatan', 0.2, 7.8, 0.1, 2.0, 'satuan grid');
      const rule = { inti: { jalur: 'syarat', menara: 'tidak', homestay: 'tidak', parkir: 'tidak' }, penyangga: { jalur: 'boleh', menara: 'syarat', homestay: 'tidak', parkir: 'tidak' }, pemanfaatan: { jalur: 'boleh', menara: 'boleh', homestay: 'boleh', parkir: 'syarat' } };
      const lab = { boleh: ['Boleh', 'ok'], syarat: ['Boleh dengan syarat', 'warn'], tidak: ['Tidak sesuai', 'bad'] };
      UI.legend(c.legend, [['#93c47d', 'Zona inti'], ['#cfe5b4', 'Zona penyangga'], ['#f6efe6', 'Zona pemanfaatan'], ['#2b2420', 'Rencana fasilitas']]);
      return () => {
        const s = P.svg(c.map), X = x(), Y = y(), z = P.zona(X, Y), danau = P.isLake(X, Y);
        P.base(s); A().forEach(p => P.symbol(s, p, { r: 7 }));
        P.el('rect', { x: X * P.U - 10, y: Y * P.U - 10, width: 20, height: 20, rx: 4, fill: '#2b2420', stroke: '#fff', 'stroke-width': 3 }, s); P.frame(s);
        const st = danau ? ['Tidak sesuai', 'bad'] : lab[rule[z][f()]];
        const syarat = { jalur: 'lebar terbatas, kuota harian, dan pendamping', menara: 'tanpa perkerasan baru dan jumlah pengunjung dibatasi', homestay: '', parkir: 'kapasitas kecil dan resapan air' }[f()];
        c.out.innerHTML = `<p>Lokasi berada di <strong>zona ${z}</strong>${danau ? ' dan di badan air danau' : ''}. Status: ${UI.tag(st[0], st[1])}</p>${st[1] === 'warn' ? `<p>Syarat contoh: ${syarat}.</p>` : ''}` + tbl(['Fasilitas', 'Inti', 'Penyangga', 'Pemanfaatan'], [['Jalur pengamatan', 'syarat', 'boleh', 'boleh'], ['Menara pandang', 'tidak', 'syarat', 'boleh'], ['Homestay', 'tidak', 'tidak', 'boleh'], ['Lahan parkir', 'tidak', 'tidak', 'syarat']]);
      };
    }
  },
  6: {
    label: 'Dasar pemetaan', title: 'Skala peta dan pengukuran jarak',
    intro: 'Pilih dua titik dan skala cetak. Simulasi mengubah jarak di lapangan menjadi jarak di kertas, lalu membandingkan jarak garis lurus dengan jarak lewat jalan.',
    mapTitle: 'Pengukuran jarak',
    ref: { source: 'Weng dkk. (2020)', doi: '10.1080/17445647.2020.1837269', text: 'Rujukan tentang peta wisata dan pembacaannya. Ukuran di sini memakai skala grafis peta contoh.' },
    ask: 'Kapan jarak garis lurus cukup dipakai, dan kapan wisatawan perlu jarak lewat jalan?',
    sim(c) {
      const list = P.poi.filter(p => p.jenis !== 'halte');
      const a = UI.select(c.form, 'pa', 'Titik awal', opt(list), 'GB');
      const b = UI.select(c.form, 'pb', 'Titik tujuan', opt(list), 'A2');
      const sk = UI.select(c.form, 'skala', 'Skala cetak', [['10000', '1 : 10.000'], ['25000', '1 : 25.000'], ['50000', '1 : 50.000']], '25000');
      UI.legend(c.legend, [['#2b2420', 'Garis lurus'], ['#e8660d', 'Rute jalan']]);
      return () => {
        const p = P.byId[a()], q = P.byId[b()], rt = P.route(p.id, q.id), s = P.svg(c.map), S = Number(sk());
        P.base(s, { roads: { highlight: rt.edges } });
        P.el('line', { x1: p.x * P.U, y1: p.y * P.U, x2: q.x * P.U, y2: q.y * P.U, stroke: '#2b2420', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, s);
        list.forEach(x => P.symbol(s, x, { label: x.id === p.id || x.id === q.id })); P.frame(s);
        const l = P.dist(p, q) * P.M, cm = v => (v * 100 / S).toFixed(1).replace('.', ',') + ' cm';
        c.out.innerHTML = p.id === q.id ? '<p>Pilih dua titik yang berbeda.</p>' : tbl(['Ukuran', 'Lapangan', 'Di kertas'], [['Garis lurus', km(l), cm(l)], ['Lewat jalan', km(rt.d), cm(rt.d)]]) + `<p>Pada skala 1 : ${num(S)}, 1 cm di kertas sama dengan ${km(S / 100)} di lapangan. Rute jalan ${Math.round((rt.d / l - 1) * 100)}% lebih panjang dari garis lurus.</p>`;
      };
    }
  },
  7: {
    label: 'SIG', title: 'Lapisan data dan kueri atribut dalam SIG',
    intro: 'Nyalakan atau matikan lapisan titik, garis, poligon, dan raster. Lalu jalankan kueri atribut untuk memilih daya tarik yang memenuhi syarat.',
    mapTitle: 'Tumpukan lapisan SIG',
    ref: { source: 'Waleghwa dan Heldt (2022)', doi: '10.1080/15022250.2022.2070541', text: 'Rujukan tentang pemanfaatan data spasial dalam kajian pariwisata. Atribut di sini adalah data contoh.' },
    ask: 'Kueri apa yang paling berguna bagi pengelola, dan atribut apa yang belum tersedia?',
    sim(c) {
      const L = UI.checks(c.form, 'lap', 'Lapisan', [['raster', 'Raster ketinggian', true], ['poligon', 'Poligon zona', true], ['garis', 'Garis jalan', true], ['atraksi', 'Titik daya tarik', true], ['layanan', 'Titik layanan', false]]);
      const rt = UI.range(c.form, 'rat', 'Rating minimum', 3.5, 5, 0.1, 4.2);
      const bk = UI.select(c.form, 'buka', 'Status', [['semua', 'Semua'], ['buka', 'Hanya yang buka']], 'buka');
      const sn = UI.select(c.form, 'sens', 'Kepekaan lingkungan', [['semua', 'Semua'], ['rendah', 'Rendah'], ['sedang', 'Sedang'], ['tinggi', 'Tinggi']], 'semua');
      UI.legend(c.legend, [['#e8660d', 'Memenuhi kueri'], ['#b8aca2', 'Tidak memenuhi'], ['#2f6f9f', 'Layanan'], ['#93c47d', 'Zona']]);
      return () => {
        const l = L(), s = P.svg(c.map);
        if (l.includes('raster')) P.cellLayer(s, x => P.ramp((P.elev(x.x, x.y) - 300) / 650, [246, 239, 230], [214, 170, 120]));
        P.zones(s, l.includes('poligon')); P.lake(s); if (l.includes('garis')) P.roads(s);
        const ok = p => p.rating >= rt() - 1e-9 && (bk() === 'semua' || p.buka) && (sn() === 'semua' || p.sens === sn());
        if (l.includes('atraksi')) A().forEach(p => P.symbol(s, p, { fill: ok(p) ? '#e8660d' : '#b8aca2', label: ok(p) }));
        if (l.includes('layanan')) P.poi.filter(p => p.jenis === 'layanan').forEach(p => P.symbol(s, p));
        P.frame(s);
        const hit = A().filter(ok);
        c.out.innerHTML = `<p>Kueri: rating ≥ ${rt().toFixed(1).replace('.', ',')}${bk() === 'buka' ? ', status buka' : ''}${sn() !== 'semua' ? ', kepekaan ' + sn() : ''}. Hasil: <strong>${hit.length} dari ${A().length}</strong> daya tarik.</p>` + tbl(['Nama', 'Rating', 'Status', 'Kepekaan'], A().map(p => [ok(p) ? `<strong>${p.nama}</strong>` : p.nama, p.rating.toString().replace('.', ','), p.buka ? 'buka' : 'tutup', p.sens]));
      };
    }
  },
  9: {
    label: 'Aksesibilitas', title: 'Buffer jarak dan jangkauan jaringan',
    intro: 'Bandingkan buffer garis lurus dari Halte Puspa dengan jangkauan berjalan kaki lewat jalan. Atur radius, kecepatan berjalan, dan batas waktu.',
    mapTitle: 'Jangkauan dari halte',
    ref: { source: 'Iamtrakul dkk. (2025)', doi: '10.1080/13467581.2024.2366808', text: 'Rujukan tentang aksesibilitas dan perjalanan dalam ruang kota dan wisata. Kecepatan dan waktu di sini adalah asumsi latihan.' },
    ask: 'Daya tarik mana yang tampak dekat dalam buffer, tetapi sebenarnya jauh lewat jalan?',
    sim(c) {
      const r = UI.range(c.form, 'buf', 'Radius buffer', 250, 2500, 50, 1000, 'm');
      const v = UI.range(c.form, 'kec', 'Kecepatan berjalan', 2, 6, 0.5, 4, 'km/jam');
      const t = UI.range(c.form, 'wkt', 'Batas waktu berjalan', 5, 60, 5, 20, 'menit');
      UI.legend(c.legend, [['#f39a4a', 'Buffer garis lurus'], ['#2f7d4f', 'Terjangkau lewat jalan'], ['#b23a2a', 'Melebihi batas waktu'], ['#6b4fa0', 'Halte']]);
      return () => {
        const s = P.svg(c.map), H0 = P.byId.H1, D = P.dijkstra('H1');
        P.base(s, { zones: false });
        P.el('circle', { cx: H0.x * P.U, cy: H0.y * P.U, r: r() / P.M * P.U, fill: '#f39a4a', opacity: .18, stroke: '#e8660d', 'stroke-dasharray': '5 4' }, s);
        const m = p => mnt(D[p.id], v()), go = p => m(p) <= t(), inb = p => P.dist(p, H0) * P.M <= r();
        A().forEach(p => P.symbol(s, p, { fill: go(p) ? '#2f7d4f' : '#b23a2a' })); P.symbol(s, H0, { r: 11 }); P.frame(s);
        const beda = A().filter(p => inb(p) !== go(p)).map(p => p.nama);
        c.out.innerHTML = tbl(['Daya tarik', 'Garis lurus', 'Lewat jalan', 'Waktu'], A().map(p => [p.nama + (inb(p) ? ' ●' : ''), km(P.dist(p, H0) * P.M), km(D[p.id]), UI.tag(m(p) + ' menit', go(p) ? 'ok' : 'bad')])) + `<p>Tanda ● berarti di dalam buffer. ${beda.length ? 'Hasil buffer dan jaringan berbeda untuk: ' + beda.join(', ') + '.' : 'Buffer dan jaringan memberi hasil yang sama.'}</p>`;
      };
    }
  },
  10: {
    label: 'Kesesuaian lokasi', title: 'Tumpang susun berbobot untuk lokasi homestay',
    intro: 'Atur bobot empat kriteria. Zona inti dan danau dikeluarkan lebih dulu sebagai pembatas mutlak, lalu sel lain dinilai dengan tumpang susun berbobot.',
    mapTitle: 'Skor kesesuaian per sel',
    ref: { source: 'Kaya dkk. (2025)', doi: '10.1080/20565607.2025.2550460', text: 'Rujukan tentang analisis kesesuaian lokasi dengan banyak kriteria. Kriteria dan bobot di sini adalah contoh.' },
    ask: 'Apa yang berubah jika kriteria kepekaan lingkungan diberi bobot paling besar?',
    sim(c) {
      const w1 = UI.range(c.form, 'bj', 'Bobot dekat jalan', 0, 5, 1, 3), w2 = UI.range(c.form, 'bl', 'Bobot lereng landai', 0, 5, 1, 3);
      const w3 = UI.range(c.form, 'ba', 'Bobot dekat daya tarik', 0, 5, 1, 2), w4 = UI.range(c.form, 'bz', 'Bobot jauh dari zona inti', 0, 5, 1, 2);
      UI.legend(c.legend, [['#fdf1e6', 'Skor rendah'], ['#a0461f', 'Skor tinggi'], ['#c9c2bb', 'Dikecualikan'], ['#2b2420', 'Tiga sel terbaik']]);
      return () => {
        const W = [w1(), w2(), w3(), w4()], sw = W.reduce((a, b) => a + b, 0) || 1;
        const sc = P.cells().map(x => {
          if (P.zona(x.x, x.y) === 'inti' || P.isLake(x.x, x.y)) return { ...x, ex: true };
          const jalan = Math.max(0, 1 - P.segDist(x.x, x.y) / 1000), lereng = Math.max(0, 1 - P.slope(x.x, x.y) / 30);
          const atr = Math.max(0, 1 - Math.min(...A().map(p => P.dist(p, x))) * P.M / 1500);
          const inti = Math.min(1, Math.min(...P.zonaInti.map(([a, b]) => Math.hypot(a - x.x, b - x.y))) * P.M / 1500);
          return { ...x, v: (W[0] * jalan + W[1] * lereng + W[2] * atr + W[3] * inti) / sw, f: [jalan, lereng, atr, inti] };
        });
        const top = sc.filter(x => !x.ex).sort((a, b) => b.v - a.v).slice(0, 3);
        const s = P.svg(c.map); P.cellLayer(s, x => { const k = sc.find(z => z.i === x.i && z.j === x.j); return k.ex ? '#c9c2bb' : P.ramp(k.v); }, { op: .9, grid: true });
        P.lake(s); P.roads(s, { op: .6, width: 2 });
        top.forEach((x, i) => { P.el('rect', { x: x.i * P.U + 2, y: x.j * P.U + 2, width: P.U - 4, height: P.U - 4, fill: 'none', stroke: '#2b2420', 'stroke-width': 3 }, s); P.txt(s, x.i * P.U + 18, x.j * P.U + 31, String(i + 1), { 'font-size': 16, 'font-weight': 700, fill: '#fff', 'paint-order': 'stroke', stroke: '#2b2420', 'stroke-width': 3 }); });
        A().forEach(p => P.symbol(s, p, { label: false, r: 6 })); P.frame(s);
        const pc = v => Math.round(v * 100);
        c.out.innerHTML = tbl(['Peringkat', 'Sel', 'Skor', 'Jalan / lereng / daya tarik / inti'], top.map((x, i) => [i + 1, `${String.fromCharCode(65 + x.i)}${x.j + 1}`, pc(x.v), x.f.map(pc).join(' / ')])) + `<p>${sc.filter(x => x.ex).length} sel dikecualikan sebelum pembobotan.</p>`;
      };
    }
  },
  11: {
    label: 'Destinasi berkelanjutan', title: 'Tekanan kunjungan, kapasitas, dan risiko',
    intro: 'Atur jumlah kunjungan harian, porsi jam puncak, dan daya tarik yang dibuka. Simulasi membandingkan pengunjung puncak dengan kapasitas setiap titik, lalu memadukannya dengan kepekaan lingkungan menjadi kuadran prioritas.',
    mapTitle: 'Tekanan dan risiko per daya tarik',
    ref: { source: 'Shen dkk. (2022)', doi: '10.1080/15481603.2022.2139450', text: 'Rujukan tentang daya tampung dan kepadatan pengunjung di ruang wisata. Kapasitas dan pembagian kunjungan di sini adalah contoh.' },
    ask: 'Jika satu titik ditutup, apakah tekanan hilang atau hanya berpindah ke titik lain?',
    sim(c) {
      const tot = UI.range(c.form, 'tot', 'Kunjungan harian kawasan', 500, 5000, 100, 2400, 'orang');
      const pk = UI.range(c.form, 'pk', 'Porsi jam puncak', 10, 50, 5, 30, '%');
      const op = UI.checks(c.form, 'buka', 'Daya tarik dibuka', A().map(p => [p.id, p.nama, p.buka]));
      UI.legend(c.legend, [['#b23a2a', 'Prioritas utama'], ['#b7791f', 'Atur arus'], ['#2f6f9f', 'Pantau kepekaan'], ['#2f7d4f', 'Aman'], ['#b8aca2', 'Ditutup']]);
      return () => {
        const on = op(), list = A().filter(p => on.includes(p.id)), sw = list.reduce((a, p) => a + p.rating ** 4, 0) || 1;
        const peak = Object.fromEntries(list.map(p => [p.id, tot() * pk() / 100 * p.rating ** 4 / sw]));
        const q = p => { if (!on.includes(p.id)) return ['Ditutup', '#b8aca2', 'mut']; const hi = peak[p.id] / p.kap >= 1, rs = p.sens === 'tinggi'; return hi && rs ? ['Prioritas utama', '#b23a2a', 'bad'] : hi ? ['Atur arus', '#b7791f', 'warn'] : rs ? ['Pantau kepekaan', '#2f6f9f', 'info'] : ['Aman', '#2f7d4f', 'ok']; };
        const s = P.svg(c.map); P.base(s);
        A().forEach(p => { const pr = on.includes(p.id) ? peak[p.id] / p.kap : 0; if (pr) P.el('circle', { cx: p.x * P.U, cy: p.y * P.U, r: 10 + 22 * Math.min(pr, 2), fill: q(p)[1], opacity: .22 }, s); P.symbol(s, p, { fill: q(p)[1], r: 10 }); });
        P.frame(s);
        const pri = A().filter(p => q(p)[0] === 'Prioritas utama').map(p => p.nama);
        c.out.innerHTML = tbl(['Daya tarik', 'Puncak / kapasitas', 'Kuadran'], A().map(p => [p.nama, on.includes(p.id) ? `${num(peak[p.id])} / ${num(p.kap)}` : 'ditutup', UI.tag(q(p)[0], q(p)[2])])) + `<p>${pri.length ? 'Prioritas utama: ' + pri.join(', ') + '.' : 'Tidak ada titik yang melewati kapasitas sekaligus berkepekaan tinggi.'}</p><p class="note">Kunjungan dibagi menurut daya tarik relatif dari rating contoh. Lingkaran pucat makin besar jika tekanan makin tinggi.</p>`;
      };
    }
  },
  12: {
    label: 'Peta tematik', title: 'Tujuan, audiens, variabel, dan klasifikasi',
    intro: 'Pilih audiens, variabel, dan metode klasifikasi. Simulasi menyusun kelas data, warna, dan label yang sesuai, serta memisahkan data kosong dari nilai nol.',
    mapTitle: 'Rancangan peta tematik',
    ref: { source: 'Caudevilla Lambán dkk. (2022)', doi: '10.1080/17445647.2022.2141142', text: 'Rujukan tentang perancangan peta tematik untuk wisata. Nilai waktu dan pengunjung di sini adalah contoh.' },
    ask: 'Metode klasifikasi mana yang paling jujur untuk audiens yang Anda pilih, dan mengapa?',
    sim(c) {
      const au = UI.select(c.form, 'aud', 'Audiens', [['wisatawan', 'Wisatawan'], ['pengelola', 'Pengelola kawasan']], 'wisatawan');
      const va = UI.select(c.form, 'var', 'Variabel', [['waktu', 'Waktu jalan kaki dari Gerbang Barat'], ['puncak', 'Pengunjung jam puncak']], 'waktu');
      const me = UI.select(c.form, 'kls', 'Klasifikasi', [['manual', 'Manual'], ['sama', 'Interval sama'], ['kuantil', 'Kuantil']], 'manual');
      return () => {
        const D = P.dijkstra('GB'), wt = va() === 'waktu';
        const val = p => wt ? mnt(D[p.id], 4) : (p.buka ? p.puncak : null);
        const data = A().map(p => [p, val(p)]), xs = data.map(d => d[1]).filter(v => v !== null).sort((a, b) => a - b);
        let br;
        if (me() === 'manual') br = wt ? [15, 30] : [100, 200];
        else if (me() === 'sama') { const lo = xs[0], hi = xs[xs.length - 1]; br = [lo + (hi - lo) / 3, lo + 2 * (hi - lo) / 3]; }
        else br = [xs[Math.floor(xs.length / 3)], xs[Math.floor(2 * xs.length / 3)]];
        br = br.map(Math.round);
        const col = ['#fbd3ae', '#f39a4a', '#a0461f'], kls = v => v === null ? -1 : v <= br[0] ? 0 : v <= br[1] ? 1 : 2;
        const u = wt ? ' menit' : ' orang', lab = [`≤ ${br[0]}${u}`, `> ${br[0]} sampai ${br[1]}${u}`, `> ${br[1]}${u}`];
        UI.legend(c.legend, [...lab.map((l, i) => [col[i], l]), ['#ffffff', 'Tidak ada data']]);
        const s = P.svg(c.map); P.base(s, { zones: au() === 'pengelola', roads: { op: au() === 'wisatawan' ? .9 : .5 } }); P.symbol(s, P.byId.GB);
        data.forEach(([p, v]) => P.symbol(s, p, { fill: v === null ? '#ffffff' : col[kls(v)], stroke: v === null ? '#6b625c' : '#fff', r: 12, text: au() === 'pengelola' ? `${p.nama} (${v === null ? 'tanpa data' : v + u})` : p.nama }));
        P.txt(s, 14, 24, wt ? 'Berapa lama berjalan kaki dari Gerbang Barat?' : 'Pengunjung jam puncak per daya tarik (contoh)', { 'font-size': 15, 'font-weight': 700, fill: '#a0461f' });
        P.frame(s);
        const cnt = [0, 1, 2].map(i => data.filter(d => kls(d[1]) === i).length);
        c.out.innerHTML = tbl(['Kelas', 'Batas', 'Jumlah titik'], lab.map((l, i) => [i + 1, l, cnt[i]])) + `<p>${data.some(d => d[1] === null) ? 'Bukit Pandang sedang ditutup, jadi ditandai tanpa data, bukan nol.' : 'Semua titik memiliki nilai.'} ${au() === 'wisatawan' ? 'Untuk wisatawan, label dibuat singkat dan zona disembunyikan.' : 'Untuk pengelola, nilai ditulis pada label dan zona ditampilkan.'}</p>`;
      };
    }
  },
  13: {
    label: 'Desain kartografi', title: 'Simbol, warna, dan keterbacaan',
    intro: 'Uji pilihan desain simbol. Pratinjau abu abu menunjukkan apakah kategori masih bisa dibedakan saat peta dicetak hitam putih atau dibaca oleh orang dengan buta warna.',
    mapTitle: 'Pratinjau desain simbol',
    ref: { source: 'Olivieri dan Reichenbacher (2024)', doi: '10.1080/15230406.2023.2283063', text: 'Rujukan tentang desain simbol dan keterbacaan peta. Ambang ukuran huruf di sini adalah contoh aturan kelas.' },
    ask: 'Jika hanya boleh memakai satu variabel visual, mana yang paling aman untuk peta wisata cetak?',
    sim(c) {
      const en = UI.select(c.form, 'enk', 'Pembeda kategori', [['bentuk', 'Bentuk dan warna'], ['warna', 'Warna saja']], 'warna');
      const g = UI.checks(c.form, 'abu', 'Pratinjau', [['abu', 'Tampilkan abu abu', true]]);
      const fs = UI.range(c.form, 'fs', 'Ukuran huruf label', 6, 16, 1, 8, 'px');
      const sz = UI.range(c.form, 'sz', 'Ukuran simbol', 4, 14, 1, 7, 'px');
      UI.legend(c.legend, [['#e8660d', 'Daya tarik'], ['#2f6f9f', 'Layanan'], ['#a0461f', 'Gerbang'], ['#6b4fa0', 'Halte']]);
      return () => {
        const abu = g().includes('abu'), s = P.svg(c.map); P.base(s, { zones: false });
        P.poi.forEach(p => P.symbol(s, p, { shape: en() === 'warna' ? 'circle' : undefined, r: sz(), fs: fs() }));
        P.frame(s); c.map.querySelector('svg').style.filter = abu ? 'grayscale(1)' : 'none';
        const cek = [
          ['Kategori terbedakan saat abu abu', en() === 'bentuk' || !abu ? (en() === 'bentuk' ? 'ok' : 'warn') : 'bad', en() === 'bentuk' ? 'Bentuk tetap membedakan kategori.' : abu ? 'Warna menjadi mirip; kategori sulit dibedakan.' : 'Nyalakan pratinjau abu abu untuk menguji.'],
          ['Ukuran huruf label', fs() >= 10 ? 'ok' : 'bad', fs() >= 10 ? `${fs()} px memenuhi batas contoh 10 px.` : `${fs()} px di bawah batas contoh 10 px.`],
          ['Ukuran simbol', sz() >= 7 ? 'ok' : 'warn', sz() >= 7 ? 'Simbol cukup besar untuk disentuh dan dilihat.' : 'Simbol mudah tertutup label.']
        ];
        c.out.innerHTML = tbl(['Uji', 'Hasil', 'Catatan'], cek.map(([a, k, n]) => [a, UI.tag(k === 'ok' ? 'Lolos' : k === 'warn' ? 'Perlu cek' : 'Gagal', k), n]));
      };
    }
  },
  14: {
    label: 'Penyusunan peta', title: 'Kelengkapan elemen peta tematik',
    intro: 'Centang elemen yang dipasang pada peta. Simulasi menggambar elemen itu dan menghitung kelengkapan sebelum peta dibagikan.',
    mapTitle: 'Tata letak peta destinasi',
    ref: { source: 'Moreno dkk. (2025)', doi: '10.1080/12265934.2025.2462820', text: 'Rujukan tentang penyusunan peta untuk perencanaan ruang wisata. Daftar elemen di sini mengikuti kaidah kartografi umum.' },
    ask: 'Elemen mana yang paling sering terlupa, dan apa risikonya bagi pembaca peta?',
    sim(c) {
      const el = [['judul', 'Judul', true], ['legenda', 'Legenda', false], ['skala', 'Skala', true], ['utara', 'Arah utara', true], ['sumber', 'Sumber data', false], ['tanggal', 'Tanggal', false]];
      const k = UI.checks(c.form, 'el', 'Elemen peta', el);
      UI.legend(c.legend, [['#e8660d', 'Daya tarik'], ['#2f6f9f', 'Layanan'], ['#93c47d', 'Zona lindung']]);
      return () => {
        const on = k(), s = P.svg(c.map); P.base(s); P.poi.filter(p => p.jenis !== 'halte').forEach(p => P.symbol(s, p, { label: p.jenis === 'atraksi', r: 8 }));
        P.frame(s, { north: on.includes('utara'), scale: on.includes('skala') });
        if (on.includes('judul')) P.txt(s, 14, 26, 'Daya Tarik dan Layanan Lembah Puspa', { 'font-size': 16, 'font-weight': 700, fill: '#a0461f' });
        if (on.includes('legenda')) { const g = P.el('g', { transform: 'translate(452,300)' }, s); P.el('rect', { x: 0, y: 0, width: 140, height: 62, rx: 6, fill: '#fff', opacity: .92, stroke: '#ecdfd3' }, g); [['#e8660d', 'Daya tarik'], ['#2f6f9f', 'Layanan'], ['#93c47d', 'Zona lindung']].forEach(([w, t], i) => { P.el('rect', { x: 8, y: 8 + i * 17, width: 10, height: 10, fill: w }, g); P.txt(g, 24, 17 + i * 17, t, { 'font-size': 10 }); }); }
        const foot = [on.includes('sumber') ? 'Sumber: data contoh PAR 103' : '', on.includes('tanggal') ? 'Desember 2026' : ''].filter(Boolean).join(' · ');
        if (foot) P.txt(s, 130, 392, foot, { 'font-size': 10, fill: '#6b625c' });
        const pct = Math.round(on.length / el.length * 100), miss = el.filter(e => !on.includes(e[0])).map(e => e[1]);
        c.out.innerHTML = `<p>Kelengkapan: <strong>${pct}%</strong></p><progress max="100" value="${pct}"></progress>` + tbl(['Elemen', 'Status'], el.map(e => [e[1], UI.tag(on.includes(e[0]) ? 'Ada' : 'Belum', on.includes(e[0]) ? 'ok' : 'bad')])) + `<p>${miss.length ? 'Lengkapi: ' + miss.join(', ') + '.' : 'Semua elemen dasar sudah ada.'}</p>`;
      };
    }
  },
  15: {
    label: 'Interpretasi', title: 'Dari peta ke bukti dan rekomendasi',
    intro: 'Pilih sebuah klaim tentang kawasan, lalu uji dengan waktu tempuh dari kedua gerbang dan sepuluh perjalanan contoh. Simulasi menilai apakah klaim didukung bukti dari peta.',
    mapTitle: 'Waktu tempuh dari gerbang',
    ref: { source: 'Suh dkk. (2025)', doi: '10.1080/14616688.2025.2578611', text: 'Rujukan tentang membaca pola ruang kunjungan wisata. Perjalanan di sini adalah sampel contoh.' },
    ask: 'Bukti tambahan apa yang Anda perlukan sebelum menulis rekomendasi kepada pengelola?',
    sim(c) {
      const gt = UI.select(c.form, 'gate', 'Gerbang yang dipetakan', [['GB', 'Gerbang Barat'], ['GT', 'Gerbang Timur']], 'GB');
      const v = UI.range(c.form, 'v15', 'Kecepatan berjalan', 2, 6, 0.5, 4, 'km/jam');
      const kl = UI.select(c.form, 'klaim', 'Klaim yang diuji', [['k1', 'Danau Puspa mudah dijangkau dari kedua gerbang'], ['k2', 'Gerbang Timur lebih dekat ke Air Terjun Sela'], ['k3', 'Sebagian besar perjalanan di bawah 30 menit']], 'k3');
      const trips = [['GB', 'A1'], ['GB', 'A3'], ['GB', 'A6'], ['GB', 'A4'], ['GB', 'A1'], ['GT', 'A2'], ['GT', 'A1'], ['GT', 'A2'], ['GB', 'A2'], ['GT', 'A3']];
      UI.legend(c.legend, [['#2f7d4f', '≤ 15 menit'], ['#f39a4a', '> 15 sampai 30 menit'], ['#b23a2a', '> 30 menit']]);
      return () => {
        const DG = P.dijkstra('GB'), DT = P.dijkstra('GT'), V = v(), Dsel = gt() === 'GB' ? DG : DT, t = (g, a) => mnt((g === 'GB' ? DG : DT)[a], V);
        const col = m => m <= 15 ? '#2f7d4f' : m <= 30 ? '#f39a4a' : '#b23a2a';
        const s = P.svg(c.map); P.base(s, { zones: false }); P.symbol(s, P.byId[gt()], { r: 12 });
        A().forEach(p => P.symbol(s, p, { fill: col(mnt(Dsel[p.id], V)), text: `${p.nama} ${mnt(Dsel[p.id], V)} mnt`, pos: p.id === 'A5' ? 'bawah' : undefined })); P.frame(s);
        const ts = trips.map(([g, a]) => t(g, a)).sort((a, b) => a - b), med = (ts[4] + ts[5]) / 2, under = ts.filter(x => x < 30).length;
        let ok, why;
        if (kl() === 'k1') { const a = t('GB', 'A1'), b = t('GT', 'A1'); ok = a <= 30 && b <= 30; why = `Dari Gerbang Barat ${a} menit, dari Gerbang Timur ${b} menit.`; }
        else if (kl() === 'k2') { const a = t('GT', 'A2'), b = t('GB', 'A2'); ok = a < b; why = `Dari Gerbang Timur ${a} menit, dari Gerbang Barat ${b} menit.`; }
        else { ok = under > trips.length / 2; why = `${under} dari ${trips.length} perjalanan contoh di bawah 30 menit; median ${String(med).replace('.', ',')} menit.`; }
        c.out.innerHTML = `<p>Klaim: ${UI.tag(ok ? 'Didukung bukti' : 'Tidak didukung', ok ? 'ok' : 'bad')}</p><p>${why}</p>` + tbl(['Perjalanan', 'Waktu'], trips.map(([g, a]) => [`${P.byId[g].nama} ke ${P.byId[a].nama}`, t(g, a) + ' menit'])) + '<p class="note">Rekomendasi sebaiknya menyebut bukti, batas data, dan siapa yang bertindak.</p>';
      };
    }
  }
};

// Simulasi 2: peta nyata (OpenStreetMap) untuk Jakarta dan Yogyakarta. Lihat nyata.js.
const pilihKota = (c, isi) => {
  const k = UI.select(c.form, 'kota', 'Kota', [['jakarta', 'Jakarta'], ['yogyakarta', 'Yogyakarta']], 'jakarta');
  let last = null;
  return () => { const kk = k(); if (kk !== last) { last = kk; isi(N.kota[kk]); } return kk; };
};
const isiSelect = (el, list, val) => { el.innerHTML = list.map(p => `<option value="${p.id}">${esc(p.nama)}</option>`).join(''); if (val) el.value = val; };
const setRange = (id, v) => { const r = document.getElementById(id); r.value = v; r.dispatchEvent(new Event('input')); };
const dms = (v, pos, neg) => { const a = Math.abs(v), d = Math.floor(a), m = Math.floor((a - d) * 60), s = (a - d - m / 60) * 3600; return `${d}° ${m}′ ${s.toFixed(1).replace('.', ',')}″ ${v < 0 ? neg : pos}`; };

lessons[1].real = {
  title: 'Lokasi pada peta nyata',
  sim(c) {
    const t = UI.select(c.form, 'tujuan', 'Daya tarik', [], ''), r = UI.select(c.form, 'acuan', 'Titik acuan', [], '');
    const kota = pilihKota(c, K => { isiSelect(c.form.querySelector('#tujuan'), K.poi); isiSelect(c.form.querySelector('#acuan'), K.simpul); });
    c.form.prepend(c.form.lastElementChild);
    UI.legend(c.legend, [['#e8660d', 'Rute jalan'], ['#2b2420', 'Titik acuan'], ['#e8660d', 'Daya tarik terpilih'], ['#bfb3a8', 'Daya tarik lain']]);
    let tok = 0;
    return async () => {
      const kk = kota(), K = N.kota[kk], p = N.byId(kk, t()), q = N.byId(kk, r()), my = ++tok;
      const [{ L, map, lapis }, rt] = await Promise.all([N.peta(c.map, kk), N.rute(q, p)]);
      if (my !== tok) return;
      lapis.clearLayers();
      const jalur = L.polyline(rt.garis, { color: '#e8660d', weight: 5, opacity: .9, dashArray: rt.nyata ? null : '8 6' }).addTo(lapis);
      K.poi.filter(x => x.id !== p.id).forEach(x => N.titik(L, lapis, x, { fill: '#bfb3a8', r: 6 }));
      N.titik(L, lapis, q, { fill: '#2b2420', r: 9, tebal: true, label: true, dir: 'left', offset: [-9, 0] });
      N.titik(L, lapis, p, { fill: '#e8660d', r: 11, label: true });
      map.fitBounds(jalur.getBounds().pad(0.25), { maxZoom: 16 });
      const lurus = N.garis(q, p);
      c.out.innerHTML = tbl(['Aspek', 'Keterangan'], [
        ['Lokasi absolut', `${dms(p.lat, 'LU', 'LS')}, ${dms(p.lon, 'BT', 'BB')}<br><small>desimal ${p.lat.toFixed(4).replace('.', ',')}; ${p.lon.toFixed(4).replace('.', ',')}</small>`],
        ['Lokasi relatif', `${km(lurus)} garis lurus ke arah ${N.arah(q, p)} dari ${esc(q.nama)}; ${km(rt.d)} lewat jalan${rt.t ? `, sekitar ${Math.round(rt.t / 60)} menit berkendara tanpa macet` : ''}`],
        ['Tempat', `${esc(p.jenis)}: ${esc(p.ciri)}`]
      ]) + `<p>Jarak tempuh ${(rt.d / lurus).toFixed(2).replace('.', ',')} kali jarak garis lurus.</p><p class="note">${N.sumber(rt.nyata)}</p>`;
    };
  }
};

lessons[2].real = {
  title: 'Hierarki fungsi kawasan pada peta nyata',
  sim(c) {
    const h = UI.select(c.form, 'hub', 'Simpul pusat', [], '');
    const a = UI.range(c.form, 'inti', 'Batas inti', 500, 30000, 100, 4000, 'm');
    const b = UI.range(c.form, 'sek', 'Batas sekunder', 1000, 40000, 100, 10000, 'm');
    UI.link('inti', 'sek');
    const kota = pilihKota(c, K => { isiSelect(c.form.querySelector('#hub'), K.simpul); setRange('inti', K.inti); setRange('sek', K.sek); });
    c.form.prepend(c.form.lastElementChild);
    UI.legend(c.legend, [['#a0461f', 'Inti'], ['#f39a4a', 'Sekunder'], ['#e7d3bf', 'Pinggiran'], ['#2b2420', 'Simpul pusat']]);
    let tok = 0, fokus = '';
    return async () => {
      const kk = kota(), K = N.kota[kk], H0 = N.byId(kk, h()), my = ++tok;
      const lim1 = a(), lim2 = Math.max(b(), lim1);
      const kel = d => d == null ? ['Tak terjangkau', '#ffffff', 'mut'] : d <= lim1 ? ['Inti', '#a0461f', 'ok'] : d <= lim2 ? ['Sekunder', '#f39a4a', 'warn'] : ['Pinggiran', '#e7d3bf', 'mut'];
      const [{ L, map, lapis }, J] = await Promise.all([N.peta(c.map, kk), N.jarakJaringan(kk, H0, K.poi)]);
      if (my !== tok) return;
      lapis.clearLayers();
      const [luar] = [[lim2, '#f39a4a'], [lim1, '#a0461f']].map(([l, col]) => L.circle([H0.lat, H0.lon], { radius: l, color: col, weight: 1.5, dashArray: '6 5', fill: false, interactive: false }).addTo(lapis));
      if (fokus !== kk + H0.id) { fokus = kk + H0.id; map.fitBounds(luar.getBounds(), { padding: [10, 10] }); }
      K.poi.forEach((p, i) => N.titik(L, lapis, p, { no: i + 1, fill: kel(J.d[p.id])[1], teks: kel(J.d[p.id])[0] === 'Inti' ? '#fff' : '#2b2420' }));
      N.titik(L, lapis, H0, { fill: '#2b2420', r: 10, tebal: true, label: true, dir: 'left', offset: [-10, 0] });
      const rows = K.poi.map((p, i) => [`${i + 1}. ${esc(p.nama)}`, km(N.garis(H0, p)), J.d[p.id] == null ? '-' : km(J.d[p.id]), UI.tag(...[kel(J.d[p.id])[0], kel(J.d[p.id])[2]])]);
      const n = x => K.poi.filter(p => kel(J.d[p.id])[0] === x).length;
      c.out.innerHTML = `<p>${esc(K.nama)}, simpul ${esc(H0.nama)}: ${n('Inti')} inti, ${n('Sekunder')} sekunder, ${n('Pinggiran')} pinggiran.</p>` + tbl(['Daya tarik', 'Garis lurus', 'Jarak jalan', 'Kelas'], rows) + `<p class="note">${N.sumber(J.nyata)} Nomor pada peta sama dengan nomor baris tabel. Lingkaran putus putus menunjukkan jarak garis lurus; kelas tetap dihitung dari jarak jalan.</p>`;
    };
  }
};
