// Mode "Peta nyata": peta OpenStreetMap untuk Jakarta dan Yogyakarta.
// Leaflet hanya dimuat ketika mode ini dibuka, sehingga mode materi tetap ringan.
const N = (() => {
  const kota = {
    jakarta: {
      nama: 'Jakarta', inti: 4000, sek: 10000,
      simpul: [
        { id: 'GMB', nama: 'Stasiun Gambir', lat: -6.1767, lon: 106.8307 },
        { id: 'KOT', nama: 'Stasiun Jakarta Kota', lat: -6.1376, lon: 106.8146 },
        { id: 'BHI', nama: 'Bundaran HI', lat: -6.1950, lon: 106.8230 }
      ],
      poi: [
        { id: 'monas', nama: 'Monumen Nasional', lat: -6.1754, lon: 106.8272, jenis: 'monumen dan ruang terbuka kota', ciri: 'ikon nasional di tengah Lapangan Merdeka' },
        { id: 'munas', nama: 'Museum Nasional', lat: -6.1764, lon: 106.8219, jenis: 'museum', ciri: 'koleksi arkeologi dan etnografi Nusantara' },
        { id: 'istiqlal', nama: 'Masjid Istiqlal', lat: -6.1702, lon: 106.8310, jenis: 'wisata religi', ciri: 'masjid nasional yang berhadapan dengan Katedral' },
        { id: 'katedral', nama: 'Gereja Katedral', lat: -6.1690, lon: 106.8331, jenis: 'wisata religi dan arsitektur', ciri: 'gereja neogotik awal abad ke-20' },
        { id: 'kotatua', nama: 'Kota Tua (Museum Fatahillah)', lat: -6.1352, lon: 106.8133, jenis: 'kawasan cagar budaya', ciri: 'bangunan kolonial di sekitar Taman Fatahillah' },
        { id: 'glodok', nama: 'Pecinan Glodok', lat: -6.1450, lon: 106.8130, jenis: 'budaya dan kuliner', ciri: 'permukiman Tionghoa dan pasar lama' },
        { id: 'sunda', nama: 'Pelabuhan Sunda Kelapa', lat: -6.1236, lon: 106.8091, jenis: 'wisata maritim', ciri: 'pelabuhan kapal pinisi yang masih aktif' },
        { id: 'ancol', nama: 'Taman Impian Jaya Ancol', lat: -6.1258, lon: 106.8355, jenis: 'rekreasi pesisir', ciri: 'taman hiburan dan pantai kota' },
        { id: 'ragunan', nama: 'Taman Margasatwa Ragunan', lat: -6.3125, lon: 106.8202, jenis: 'wisata alam dan satwa', ciri: 'kebun binatang dan ruang hijau di selatan kota' },
        { id: 'tmii', nama: 'Taman Mini Indonesia Indah', lat: -6.3025, lon: 106.8952, jenis: 'wisata budaya', ciri: 'anjungan rumah adat provinsi' }
      ]
    },
    yogyakarta: {
      nama: 'Yogyakarta', inti: 1500, sek: 5000,
      simpul: [
        { id: 'TGU', nama: 'Stasiun Tugu', lat: -7.7891, lon: 110.3633 },
        { id: 'NOL', nama: 'Titik Nol Kilometer', lat: -7.8013, lon: 110.3648 },
        { id: 'GWG', nama: 'Terminal Giwangan', lat: -7.8336, lon: 110.3925 }
      ],
      poi: [
        { id: 'keraton', nama: 'Keraton Yogyakarta', lat: -7.8053, lon: 110.3642, jenis: 'istana dan budaya', ciri: 'pusat kosmologis sumbu filosofi kota' },
        { id: 'tamansari', nama: 'Taman Sari', lat: -7.8100, lon: 110.3594, jenis: 'situs sejarah', ciri: 'bekas taman air keraton' },
        { id: 'malioboro', nama: 'Jalan Malioboro', lat: -7.7926, lon: 110.3658, jenis: 'belanja dan jalan kota', ciri: 'koridor pejalan kaki dan pedagang' },
        { id: 'vredeburg', nama: 'Benteng Vredeburg', lat: -7.8003, lon: 110.3664, jenis: 'museum', ciri: 'benteng kolonial di ujung Malioboro' },
        { id: 'alkid', nama: 'Alun-alun Kidul', lat: -7.8118, lon: 110.3632, jenis: 'ruang publik', ciri: 'lapangan dengan dua beringin kembar' },
        { id: 'tugu', nama: 'Tugu Yogyakarta', lat: -7.7829, lon: 110.3671, jenis: 'monumen', ciri: 'titik utara sumbu filosofi' },
        { id: 'gembira', nama: 'Gembira Loka Zoo', lat: -7.8063, lon: 110.3965, jenis: 'wisata satwa', ciri: 'kebun binatang di tepi Sungai Gajah Wong' },
        { id: 'kotagede', nama: 'Kotagede', lat: -7.8290, lon: 110.4003, jenis: 'kawasan cagar budaya', ciri: 'bekas ibu kota Mataram dan sentra perak' },
        { id: 'prambanan', nama: 'Candi Prambanan', lat: -7.7520, lon: 110.4915, jenis: 'situs warisan dunia', ciri: 'kompleks candi Hindu abad ke-9' },
        { id: 'parangtritis', nama: 'Pantai Parangtritis', lat: -8.0250, lon: 110.3290, jenis: 'wisata pantai', ciri: 'pantai selatan dengan gumuk pasir' }
      ]
    }
  };
  const byId = (k, id) => [...kota[k].simpul, ...kota[k].poi].find(p => p.id === id);
  const R = 6371000, rad = d => d * Math.PI / 180;
  const garis = (a, b) => { const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon); const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  const arah = (a, b) => { const y = Math.sin(rad(b.lon - a.lon)) * Math.cos(rad(b.lat)), x = Math.cos(rad(a.lat)) * Math.sin(rad(b.lat)) - Math.sin(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(b.lon - a.lon)); const g = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360; return ['utara', 'timur laut', 'timur', 'tenggara', 'selatan', 'barat daya', 'barat', 'barat laut'][Math.round(g / 45) % 8]; };
  const FAKTOR = 1.3; // perkiraan rasio jarak jalan terhadap garis lurus bila layanan rute tidak terjangkau
  const OSRM = 'https://router.project-osrm.org';

  let muat = null;
  function leaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (muat) return muat;
    muat = new Promise((ok, gagal) => {
      const tunggu = (el, prop, src) => new Promise((y, n) => { el.onload = y; el.onerror = () => n(new Error(src)); el[prop] = src; document.head.appendChild(el); });
      const css = document.createElement('link'); css.rel = 'stylesheet';
      Promise.all([tunggu(css, 'href', 'vendor/leaflet/leaflet.css'), tunggu(document.createElement('script'), 'src', 'vendor/leaflet/leaflet.js')])
        .then(() => ok(window.L), e => { muat = null; gagal(e); });
    });
    return muat;
  }

  // Satu peta Leaflet per elemen #map; dibuat ulang hanya saat kota berganti.
  async function peta(el, k) {
    const L = await leaflet();
    if (el._peta && el._kota === k) { return { L, map: el._peta, lapis: el._lapis, baru: false }; }
    if (el._peta) el._peta.remove();
    el.innerHTML = '<div class="lmap" role="region"></div>';
    const div = el.firstChild; div.setAttribute('aria-label', `Peta OpenStreetMap ${kota[k].nama}`);
    const map = L.map(div, { scrollWheelZoom: false, zoomSnap: 0.5 });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">kontributor OpenStreetMap</a>' }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
    L.control.scale({ imperial: false }).addTo(map);
    const pts = [...kota[k].simpul, ...kota[k].poi].map(p => [p.lat, p.lon]);
    map.fitBounds(pts, { padding: [24, 24] });
    Object.assign(el, { _peta: map, _kota: k, _lapis: L.layerGroup().addTo(map) });
    return { L, map, lapis: el._lapis, baru: true };
  }

  async function ambil(url, ms = 7000) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms);
    try { const r = await fetch(url, { signal: ac.signal }); if (!r.ok) throw new Error(r.status); const j = await r.json(); if (j.code !== 'Ok') throw new Error(j.code); return j; }
    finally { clearTimeout(t); }
  }
  const ll = p => `${p.lon},${p.lat}`;
  const cacheJarak = {}, cacheRute = {};

  // Jarak jalan dari satu simpul ke banyak titik (OSRM table). Gagal → perkiraan garis lurus × FAKTOR.
  function jarakJaringan(k, src, tujuan) {
    const key = k + src.id;
    if (!cacheJarak[key]) cacheJarak[key] = ambil(`${OSRM}/table/v1/driving/${[src, ...tujuan].map(ll).join(';')}?sources=0&annotations=distance`)
      .then(j => ({ nyata: true, d: Object.fromEntries(tujuan.map((p, i) => [p.id, j.distances[0][i + 1]])) }))
      .catch(() => { delete cacheJarak[key]; return { nyata: false, d: Object.fromEntries(tujuan.map(p => [p.id, garis(src, p) * FAKTOR])) }; });
    return cacheJarak[key];
  }
  function rute(a, b) {
    const key = a.id + '>' + b.id;
    if (!cacheRute[key]) cacheRute[key] = ambil(`${OSRM}/route/v1/driving/${ll(a)};${ll(b)}?overview=full&geometries=geojson`)
      .then(j => ({ nyata: true, d: j.routes[0].distance, t: j.routes[0].duration, garis: j.routes[0].geometry.coordinates.map(([x, y]) => [y, x]) }))
      .catch(() => { delete cacheRute[key]; return { nyata: false, d: garis(a, b) * FAKTOR, t: null, garis: [[a.lat, a.lon], [b.lat, b.lon]] }; });
    return cacheRute[key];
  }

  // o.no: nomor pada penanda (sama dengan nomor baris tabel); nama muncul saat penanda disentuh atau diarahkan.
  function titik(L, lapis, p, o = {}) {
    const r = o.r || 9, gelap = o.teks || '#fff';
    const m = o.no != null
      ? L.marker([p.lat, p.lon], { icon: L.divIcon({ className: '', html: `<span class="lno" style="background:${o.fill};color:${gelap}">${o.no}</span>`, iconSize: [24, 24], iconAnchor: [12, 12] }), title: p.nama, keyboard: false })
      : L.circleMarker([p.lat, p.lon], { radius: r, color: o.stroke || '#fff', weight: 2, fillColor: o.fill || '#e8660d', fillOpacity: 1 });
    m.addTo(lapis).bindTooltip(p.nama, { permanent: !!o.label, direction: o.dir || 'right', offset: o.offset || [o.no != null ? 12 : r, 0], className: 'ltip' + (o.tebal ? ' ltip-b' : '') });
    return m;
  }
  const sumber = ok => ok ? 'Jarak jalan dihitung oleh OSRM dari jaringan jalan OpenStreetMap (profil mobil).' : `Layanan rute tidak terjangkau, jadi jarak jalan diperkirakan ${String(FAKTOR).replace('.', ',')} × jarak garis lurus.`;
  const catatan = 'Peta nyata memakai OpenStreetMap. Koordinat daya tarik adalah titik perkiraan untuk latihan; batas kelas dan ambang tetap bahan diskusi, bukan hasil penelitian.';

  return { kota, byId, garis, arah, peta, jarakJaringan, rute, titik, sumber, catatan };
})();
