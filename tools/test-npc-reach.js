// Uji jangkauan NPC di browser (checklist QA brief v4): buka http://localhost:5174/ (dunia 2.0 bawaan) atau /?world=1 (dunia 1.0), klik "mulai", lalu
//   fetch('/tools/test-npc-reach.js').then(r => r.text()).then(t => (0, eval)(t))
// Hasil di window.NPCR ({ done, ok, failures[], detail }). JANGAN di 5173 (simpanan pemain). Butuh ± 1 menit.
// Memeriksa untuk setiap NPC (kecuali sopir taksi): (1) ada titik berdiri yang bebas collider dan bisa dicapai dengan berjalan kaki dari
// titik awal (luar ruangan) atau dari titik tiba pintu (ruang dalam); di dunia 2.0 juga dari pedestrian spine; (2) dari titik itu, menghadap NPC,
// NPC menjadi aktif; (3) E memicu dialognya (panel Bram untuk Bram); (4) di dialog, setiap giliran berpilihan punya tiga pilihan best/ok/rude.
(async () => {
  const L = window.LINGO, sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const R = window.NPCR = { done: false, ok: false, failures: [], detail: {} };
  const fail = (m) => R.failures.push(m);
  let t = 5000; const frames = (n, dt = 1 / 30) => { for (let i = 0; i < n; i++) { t += dt; L.step(dt, t, false); } };
  L.save.player.level = 'C1'; if (L.syncUnlocks) L.syncUnlocks(); for (const k of Object.keys(L.INTERIOR)) if (!L.save.world.unlocked.includes(k)) L.save.world.unlocked.push(k);
  L.ui.mode = 'play'; L.P.inside = null;
  const npcs = L.NPCS.filter((n) => n.id !== 'hadi');
  const dyn = new Set([...L.NPCS.map((n) => n.col), ...L.walkers.map((w) => w.col)]);
  const RAD = L.CFG.radius + 0.01, CELL = 0.2;                  // radius kapsul pemain; sel 0,2 m supaya celah sempit (1.0: lorong pasar 0,9 m) tidak hilang
  const solid = L.colliders.filter((c) => !c.off && !dyn.has(c));
  // grid terbatas pada kotak [x0,x1] x [z0,z1]; true = bebas
  const makeGrid = (x0, x1, z0, z1) => {
    const W = Math.ceil((x1 - x0) / CELL), H = Math.ceil((z1 - z0) / CELL), free = new Uint8Array(W * H).fill(1);
    const mark = (ax0, ax1, az0, az1) => { for (let j = Math.max(0, Math.floor((az0 - z0) / CELL)); j <= Math.min(H - 1, Math.floor((az1 - z0) / CELL)); j++) for (let i = Math.max(0, Math.floor((ax0 - x0) / CELL)); i <= Math.min(W - 1, Math.floor((ax1 - x0) / CELL)); i++) free[j * W + i] = 0; };
    for (const c of solid) { if (c.type === 'box') mark(c.minX - RAD, c.maxX + RAD, c.minZ - RAD, c.maxZ + RAD); else { const r = c.r + RAD; mark(c.x - r, c.x + r, c.z - r, c.z + r); } }
    return { x0, z0, W, H, free, at: (x, z) => { const i = Math.floor((x - x0) / CELL), j = Math.floor((z - z0) / CELL); return i >= 0 && j >= 0 && i < W && j < H ? j * W + i : -1; } };
  };
  const flood = (g, sx, sz) => {
    const seen = new Uint8Array(g.W * g.H), q = []; let s = g.at(sx, sz); if (s < 0) return seen;
    if (!g.free[s]) { for (let dj = -3; dj <= 3 && !g.free[s]; dj++) for (let di = -3; di <= 3; di++) { const k = s + dj * g.W + di; if (k >= 0 && k < g.free.length && g.free[k]) { s = k; break; } } }
    seen[s] = 1; q.push(s);
    for (let h = 0; h < q.length; h++) { const k = q[h], i = k % g.W, j = (k - i) / g.W; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= g.W || nj >= g.H) continue; const nk = nj * g.W + ni; if (g.free[nk] && !seen[nk]) { seen[nk] = 1; q.push(nk); } } }
    return seen;
  };
  // luar ruangan: seluruh kota (dunia 2.0: ±215, dunia 1.0: ±130)
  const lim = L.WORLD2 ? 215 : 130, outG = makeGrid(-lim, lim, -lim, lim), outSeen = flood(outG, L.START.x, L.START.z);
  const spine = L.WORLD2 ? L.CITY_LAYOUT.road_network_2_0.pedestrian_spine : null;
  if (spine) { const bad = spine.points.filter(([x, z]) => !outSeen[outG.at(x, z)]); if (bad.length) fail(`spine: ${bad.length} titik tidak terjangkau dari titik awal pemain`); R.detail.spineReachable = bad.length === 0; }
  const doorsIn = L.DOORS.filter((d) => d.to && Math.abs(d.to[0]) > lim + 5 && d.inside);   // ruang dalam jauh: di luar kota (1.0: x >= 200, 2.0: x >= 260)
  const results = {};
  for (const n of npcs) {
    const out = Math.abs(n.pos.x) <= lim + 5 && Math.abs(n.pos.z) <= lim + 5, rec = results[n.id] = { out };
    let g = outG, seen = outSeen, inside = null;
    if (!out) {                                              // ruang dalam: lantai dari pintu terdekat (lift dan pintu tempat)
      let best = null; for (const d of doorsIn) { const dd = Math.hypot(d.to[0] - n.pos.x, d.to[1] - n.pos.z) + (/_in$/.test(d.id) ? -1000 : 0); if (Math.abs(d.to[0] - n.pos.x) < 30 && (!best || dd < best.dd)) best = { d, dd }; }   // pintu masuk dari luar didahulukan
      if (!best) { fail(`${n.id}: tidak ada pintu ke ruangnya (x ${n.pos.x.toFixed(0)})`); continue; }
      inside = best.d.inside; g = makeGrid(n.pos.x - 22, n.pos.x + 22, n.pos.z - 16, n.pos.z + 16); seen = flood(g, best.d.to[0], best.d.to[1]); rec.door = best.d.id;
    }
    let spot = null;
    for (const rad of [1.4, 1.7, 2.0, 2.15]) { for (let k = 0; k < 24 && !spot; k++) { const a = k * Math.PI / 12, x = n.pos.x + Math.cos(a) * rad, z = n.pos.z + Math.sin(a) * rad, c = g.at(x, z); if (c >= 0 && g.free[c] && seen[c] && L.NPCS.every((m) => m === n || Math.hypot(m.pos.x - x, m.pos.z - z) > 0.9)) spot = [x, z]; } if (spot) break; }
    if (!spot) { fail(`${n.id} (${n.name}): tidak ada titik berdiri yang bebas dan terjangkau dalam 2 m`); continue; }
    L.P.inside = inside; L.P.pos.set(spot[0], 0, spot[1]); L.P.vel.set(0, 0, 0); L.P.face = Math.atan2(n.pos.x - spot[0], n.pos.z - spot[1]); L.ui.mode = 'play';
    frames(4);
    if (L.ui.mode === 'announce') { if (L.closeAnnouncement) L.closeAnnouncement(); L.ui.mode = 'play'; frames(4); }   // zona pengumuman stasiun (perilaku 1.0)
    if (!n.active) { rec.active = false; fail(`${n.id} (${n.name}): tidak aktif dari titik berdiri (${spot.map((v) => v.toFixed(1))}, jarak ${n.dist.toFixed(2)})`); continue; }
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE', key: 'e' })); await sleep(250); frames(2);
    if (n.id === 'tutor_jejak') { if (L.ui.mode !== 'board') fail('tutor_jejak: E tidak membuka panel tutor Jejak English'); else { rec.dialog = 'panel'; L.closeBoard(); } L.ui.mode = 'play'; frames(2); continue; }   // Bu Ratna: panel tes Jejak, bukan dialog pilihan (by design)
    if (n.id === 'bram') { if (L.ui.mode !== 'bram') fail('bram: E tidak membuka panel Bram'); else { rec.dialog = 'panel'; L.closeBram(); } frames(2); continue; }
    if (!(L.dlg && L.dlg.active && L.dlg.npc === n)) { fail(`${n.id} (${n.name}): E tidak memicu dialognya (mode ${L.ui.mode})`); if (L.dlg && L.dlg.active) L.closeDialog(false); L.ui.mode = 'play'; continue; }
    const nodes = Object.values(L.dlg.conv.nodes || {}), turns = nodes.filter((q) => Array.isArray(q.choices) && q.choices.length && !q.isReply);
    rec.turns = turns.length;
    for (const q of turns) { const rs = new Set(q.choices.map((c) => c.rating)); if (q.choices.length !== 3 || !rs.has('best') || !rs.has('ok') || !(rs.has('rude') || rs.has('poor'))) { fail(`${n.id}: giliran dengan pilihan ${[...rs].join('/')} (${q.choices.length}), seharusnya tiga: best/ok/rude`); break; } }
    L.closeDialog(false); L.ui.mode = 'play'; frames(2);
  }
  R.detail.npcs = Object.keys(results).length; R.detail.outdoor = Object.values(results).filter((q) => q.out).length; R.detail.interior = Object.values(results).filter((q) => !q.out).length;
  R.detail.dialogs = Object.values(results).filter((q) => q.turns !== undefined).length; R.detail.results = results;
  R.ok = R.failures.length === 0; R.done = true;
})();
