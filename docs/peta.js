const P = (() => {
  const U = 50, W = 12, H = 8, M = 250;
  const NS = 'http://www.w3.org/2000/svg';
  const poi = [
    {id:'GB',nama:'Gerbang Barat',jenis:'gerbang',x:0.5,y:4},
    {id:'GT',nama:'Gerbang Timur',jenis:'gerbang',x:11.5,y:3},
    {id:'A1',nama:'Danau Puspa',jenis:'atraksi',x:6,y:4.5,rating:4.6,kap:420,puncak:520,sens:'tinggi',buka:true,waktu:'alam'},
    {id:'A2',nama:'Air Terjun Sela',jenis:'atraksi',x:9.6,y:1.4,rating:4.4,kap:160,puncak:210,sens:'tinggi',buka:true,waktu:'alam'},
    {id:'A3',nama:'Desa Kreatif',jenis:'atraksi',x:3,y:2,rating:4.2,kap:300,puncak:180,sens:'sedang',buka:true,waktu:'budaya'},
    {id:'A4',nama:'Kebun Teh',jenis:'atraksi',x:4.2,y:6.5,rating:4.0,kap:350,puncak:150,sens:'rendah',buka:true,waktu:'agro'},
    {id:'A5',nama:'Bukit Pandang',jenis:'atraksi',x:8.6,y:6.4,rating:4.5,kap:120,puncak:190,sens:'sedang',buka:false,waktu:'alam'},
    {id:'A6',nama:'Situs Batu Tua',jenis:'atraksi',x:1.8,y:6.2,rating:3.9,kap:90,puncak:60,sens:'tinggi',buka:true,waktu:'budaya'},
    {id:'S1',nama:'Pusat Informasi',jenis:'layanan',x:1.5,y:4},
    {id:'S2',nama:'Toilet Danau',jenis:'layanan',x:6.9,y:5.3},
    {id:'S3',nama:'Parkir Timur',jenis:'layanan',x:10.7,y:3.6},
    {id:'S4',nama:'Warung Desa',jenis:'layanan',x:3.6,y:2.9},
    {id:'H1',nama:'Halte Puspa',jenis:'halte',x:1.4,y:5}
  ];
  const junc = [{id:'J1',x:3,y:4},{id:'J2',x:6,y:3},{id:'J3',x:8.6,y:3.4},{id:'J4',x:5,y:5.8},{id:'J5',x:7.8,y:5.6}];
  const edges = [['GB','S1',1.05],['S1','H1',1.1],['S1','J1',1.15],['H1','A6',1.3],['J1','S4',1.2],['S4','A3',1.1],['J1','J2',1.25],['J2','A1',1.2],['J2','J3',1.3],['J3','A2',1.7],['J3','S3',1.15],['S3','GT',1.05],['A6','A4',1.35],['A4','J4',1.2],['J4','A1',1.25],['J4','J5',1.3],['J5','A5',1.6],['J5','S2',1.2],['S2','A1',1.1],['J1','J4',1.45]];
  const zonaInti = [[8.4,0],[12,0],[12,2.3],[10.4,2.6],[8.8,2.4]];
  const zonaPenyangga = [[7.6,0],[8.4,0],[8.8,2.4],[10.4,2.6],[12,2.3],[12,3.0],[10.2,3.2],[8.2,3.0],[7.4,1.6]];
  const desa = [
    {id:'D1',nama:'Desa Kreatif',x:2.6,y:1.6,pend:1850},
    {id:'D2',nama:'Desa Teh',x:4.6,y:7.1,pend:1320},
    {id:'D3',nama:'Desa Telaga',x:5.2,y:3.9,pend:960},
    {id:'D4',nama:'Desa Timur',x:10.6,y:4.6,pend:2240}
  ];
  const all = [...poi, ...junc];
  const byId = Object.fromEntries(all.map(p => [p.id, p]));
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const adj = {};
  edges.forEach(([a, b, f]) => { const d = dist(byId[a], byId[b]) * M * f; (adj[a] = adj[a] || []).push([b, d]); (adj[b] = adj[b] || []).push([a, d]); });
  function dijkstra(src, blocked = []) {
    const D = {}; const done = new Set(); all.forEach(p => D[p.id] = Infinity); D[src] = 0;
    const bset = new Set(blocked.map(e => e.slice().sort().join('-')));
    while (true) {
      let u = null; for (const k in D) if (!done.has(k) && D[k] < Infinity && (u === null || D[k] < D[u])) u = k;
      if (u === null) break; done.add(u);
      (adj[u] || []).forEach(([v, w]) => { if (bset.has([u, v].sort().join('-'))) return; if (D[u] + w < D[v]) D[v] = D[u] + w; });
    }
    return D;
  }
  function route(src, dst, blocked = []) {
    const D = {}, prev = {}, done = new Set(); all.forEach(p => D[p.id] = Infinity); D[src] = 0;
    const bset = new Set(blocked.map(e => e.slice().sort().join('-')));
    while (true) {
      let u = null; for (const k in D) if (!done.has(k) && D[k] < Infinity && (u === null || D[k] < D[u])) u = k;
      if (u === null || u === dst) break; done.add(u);
      (adj[u] || []).forEach(([v, w]) => { if (bset.has([u, v].sort().join('-'))) return; if (D[u] + w < D[v]) { D[v] = D[u] + w; prev[v] = u; } });
    }
    const path = []; let c = dst; while (prev[c]) { path.push([prev[c], c]); c = prev[c]; }
    return { d: D[dst], edges: path.reverse() };
  }
  function segDist(x, y) { let best = Infinity; edges.forEach(([a, b]) => { const A = byId[a], B = byId[b]; const dx = B.x - A.x, dy = B.y - A.y; const t = Math.max(0, Math.min(1, ((x - A.x) * dx + (y - A.y) * dy) / (dx * dx + dy * dy))); best = Math.min(best, Math.hypot(x - A.x - t * dx, y - A.y - t * dy)); }); return best * M; }
  function elev(x, y) {
    return 380 + 22 * x + 340 * Math.exp(-((x - 8.6) ** 2 + (y - 6.4) ** 2) / 3.2) + 300 * Math.exp(-((x - 10) ** 2 + (y - 0.8) ** 2) / 4) - 140 * Math.exp(-((x - 6) ** 2 + (y - 4.5) ** 2) / 2.5) + 60 * Math.exp(-((x - 1.8) ** 2 + (y - 6.2) ** 2) / 2);
  }
  function slope(x, y) { const h = 0.05; const gx = (elev(x + h, y) - elev(x - h, y)) / (2 * h * M); const gy = (elev(x, y + h) - elev(x, y - h)) / (2 * h * M); return Math.hypot(gx, gy) * 100; }
  function inPoly(x, y, poly) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c; } return c; }
  function zona(x, y) { return inPoly(x, y, zonaInti) ? 'inti' : inPoly(x, y, zonaPenyangga) ? 'penyangga' : 'pemanfaatan'; }
  function isLake(x, y) { return ((x - 6) / 1.05) ** 2 + ((y - 4.5) / 0.6) ** 2 < 1 && !(Math.abs(x - 6) < 0.05); }
  function cells() { const out = []; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) out.push({ i, j, x: i + 0.5, y: j + 0.5 }); return out; }
  function el(tag, attrs = {}, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function txt(parent, x, y, s, attrs = {}) { const t = el('text', Object.assign({ x, y, 'font-size': 12, 'font-family': 'Poppins,Segoe UI,sans-serif', fill: '#2b2420' }, attrs), parent); t.textContent = s; return t; }
  function svg(target, opts = {}) {
    target.innerHTML = '';
    const s = el('svg', { viewBox: `0 0 ${W * U} ${H * U}`, role: 'img', 'aria-label': opts.label || (target.dataset.title ? target.dataset.title + ', kawasan contoh Lembah Puspa' : 'Peta kawasan contoh Lembah Puspa') }, target);
    el('rect', { x: 0, y: 0, width: W * U, height: H * U, fill: '#f6efe6' }, s);
    return s;
  }
  function cellLayer(s, colorFn, opts = {}) {
    cells().forEach(c => { const col = colorFn(c); if (!col) return; el('rect', { x: c.i * U, y: c.j * U, width: U, height: U, fill: col, opacity: opts.op ?? 0.85, stroke: opts.grid ? '#fff' : 'none', 'stroke-width': 0.6 }, s); });
  }
  function lake(s) { el('ellipse', { cx: 6 * U, cy: 4.5 * U, rx: 1.05 * U, ry: 0.6 * U, fill: '#8cc7e3', stroke: '#5aa6cc' }, s); }
  function zones(s, show = true) {
    if (!show) return;
    el('polygon', { points: zonaPenyangga.map(p => p.map(v => v * U).join(',')).join(' '), fill: '#cfe5b4', stroke: '#7aa35a', 'stroke-dasharray': '5 3', opacity: .75 }, s);
    el('polygon', { points: zonaInti.map(p => p.map(v => v * U).join(',')).join(' '), fill: '#93c47d', stroke: '#4f8a3a', opacity: .8 }, s);
  }
  function roads(s, opts = {}) {
    const hi = new Set((opts.highlight || []).map(e => e.slice().sort().join('-')));
    const off = new Set((opts.blocked || []).map(e => e.slice().sort().join('-')));
    edges.forEach(([a, b]) => {
      const k = [a, b].sort().join('-'); const A = byId[a], B = byId[b];
      el('line', { x1: A.x * U, y1: A.y * U, x2: B.x * U, y2: B.y * U, stroke: off.has(k) ? '#b23a2a' : hi.has(k) ? '#e8660d' : (opts.color || '#8a7a6e'), 'stroke-width': hi.has(k) ? 5 : (opts.width || 3), 'stroke-dasharray': off.has(k) ? '6 4' : 'none', 'stroke-linecap': 'round', opacity: opts.op ?? 0.9 }, s);
    });
  }
  const shape = { atraksi: 'circle', layanan: 'square', gerbang: 'triangle', halte: 'diamond' };
  const warna = { atraksi: '#e8660d', layanan: '#2f6f9f', gerbang: '#a0461f', halte: '#6b4fa0' };
  function symbol(s, p, o = {}) {
    const x = p.x * U, y = p.y * U, r = o.r || 9, fill = o.fill || (o.gray ? '#666' : warna[p.jenis] || '#555');
    const sh = o.shape || shape[p.jenis] || 'circle';
    let n;
    if (sh === 'circle') n = el('circle', { cx: x, cy: y, r, fill }, s);
    else if (sh === 'square') n = el('rect', { x: x - r * .85, y: y - r * .85, width: r * 1.7, height: r * 1.7, fill }, s);
    else if (sh === 'triangle') n = el('polygon', { points: `${x},${y - r} ${x - r},${y + r * .8} ${x + r},${y + r * .8}`, fill }, s);
    else n = el('polygon', { points: `${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`, fill }, s);
    n.setAttribute('stroke', o.stroke || '#fff'); n.setAttribute('stroke-width', o.sw || 2);
    const lw = String(o.text || p.nama).length * (o.fs || 13) * 0.6, kanan = x + r + 3 + lw > W * U - 4, atas = p.jenis === 'gerbang', bawah = o.pos === 'bawah'; if (o.label !== false) txt(s, bawah ? x : atas ? (kanan ? x + r : x - r) : kanan ? x - r - 3 : x + r + 3, bawah ? y + r + 15 : atas ? y - r - 5 : y + 4, o.text || p.nama, { 'text-anchor': bawah ? 'middle' : kanan ? 'end' : 'start',  'font-size': o.fs || 13, 'font-weight': 600, fill: o.gray ? '#333' : '#2b2420', 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3 });
    return n;
  }
  function base(s, o = {}) { if (o.zones !== false) zones(s); lake(s); roads(s, o.roads || {}); }
  function frame(s, o = {}) {
    if (o.north !== false) { const g = el('g', { transform: `translate(${W * U - 30},34)` }, s); el('polygon', { points: '0,-18 8,6 0,0 -8,6', fill: '#2b2420' }, g); txt(g, -4, 20, 'U', { 'font-weight': 700 }); }
    if (o.scale !== false) { const y = H * U - 16; el('rect', { x: 14, y: y - 6, width: 2 * U, height: 6, fill: '#2b2420' }, s); el('rect', { x: 14 + U, y: y - 6, width: U, height: 6, fill: '#fff', stroke: '#2b2420' }, s); txt(s, 14, y - 10, '0'); txt(s, 14 + 2 * U - 18, y - 10, '500 m'); }
  }
  function ramp(t, a = [253, 241, 230], b = [160, 70, 31]) { t = Math.max(0, Math.min(1, t)); return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`; }
  function hero(target) { const s = svg(target, { label: 'Peta ilustrasi kawasan contoh Lembah Puspa' }); cellLayer(s, c => ramp((elev(c.x, c.y) - 300) / 650, [246, 239, 230], [214, 170, 120]), { op: .9 }); base(s); poi.filter(p => p.jenis !== 'halte').forEach(p => symbol(s, p, { label: p.jenis === 'atraksi' })); frame(s); }
  return { route, segDist, U, W, H, M, poi, junc, edges, desa, byId, dist, dijkstra, elev, slope, zona, isLake, inPoly, cells, el, txt, svg, cellLayer, base, zones, lake, roads, symbol, frame, ramp, hero, warna, zonaInti, zonaPenyangga };
})();
