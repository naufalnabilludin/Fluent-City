// traffic.js — sistem lalu lintas Fluent City (Lingo District)
// Modul terpisah dari index.html. Tidak bergantung pada Three.js: semua gambar lewat fungsi yang dikirim index.html
// (env.draw), jadi logikanya bisa diuji di Node:  node tools/test-traffic.js
//
// Satu sistem, lima bagian yang saling terhubung:
//   1. LAJUR      tiap ruas jalan dua lajur (satu per arah), lalu lintas kanan. Mobil hanya memakai lajurnya sendiri.
//   2. ANTRE      mobil menjaga jarak dengan yang di depannya di jalur yang akan dilewati; tabrakan = badan tumpang tindih.
//   3. MACET      lama berhenti "padahal seharusnya bisa jalan" dicatat. > 6 dtk di belakang penghalang → coba menyalip
//                 lewat lajur lawan kalau kosong. Tabrakan → 3 dtk, memudar, muncul lagi di titik aman terdekat di lajurnya.
//   4. LAMPU      lampu bergantian per sumbu. Masuk persimpangan hanya kalau hijau DAN jalur keluar tidak penuh DAN
//                 tidak ada mobil dari arah lain di dalam kotak. Yang sudah di dalam dibiarkan selesai.
//   5. PARKIR     4 kantong parkir ruko di luar lajur utama: masuk di hulu, keluar di hilir, 3 slot + kantong tunggu.
//                 Kalau slot dan kantong penuh, mobil tidak masuk dan tidak berhenti di jalan utama.
(function (root) {
  'use strict';

  const CAR_LEN = 4.6;        // panjang badan mobil (m)
  const MIN_GAP = 1.4;        // jarak bumper ke bumper saat antre
  const BODY_R = 0.95;        // dua lingkaran per mobil untuk deteksi tabrakan
  const BODY_OFF = 1.1;
  const HIT_DIST = 1.7;       // dua lingkaran lebih dekat dari ini = tabrakan
  const LAT_CAR = 1.6, LAT_FOOT = 1.1;
  const BAY_SHIFT = 3.35;     // jarak kantong parkir dari tengah lajur
  const CELL = 4.8, TAPER = 2.5;
  const T_OVERTAKE = 6, T_UNSTUCK = 18, T_DEADLOCK = 22, T_CRASH = 3, T_FADE = 0.6;
  const CYCLE = 24;           // dtk: sumbu x hijau 0–9, kuning 9–11; sumbu z hijau 12–21, kuning 21–23; sisanya merah semua

  // Ruas yang tidak dipakai mobil NPC (jalur servis Jalan Stasiun, jalan penghubung kampus buntu) ditandai `npcCars: false` di data graf (city_layout.json).
  // Jarak dari titik simpul ke ujung lajur (garis henti). MC = persimpangan lama Jalan Stasiun × jalan raya.
  const TRIM = { junction: 6.5, bend: 5.5, pass: 1, MC: 7.3 };
  // Kantong parkir: lajur, koordinat awal (sepanjang sumbu lajur), jumlah slot dan kantong tunggu.
  const BAYS = [
    { name: 'FreshMart', lane: 'WB>BC', at: -39, slots: 3, pocket: 2 },
    { name: 'Noodle House', lane: 'BC>EB', at: 7.5, slots: 3, pocket: 1 },
    { name: 'City Inn', lane: 'GE>ES', at: -2.4, slots: 3, pocket: 1 },
    { name: 'Fresh Cut', lane: 'WS>WB', at: 21, slots: 3, pocket: 2 },
  ];

  const wrap = (a) => { a = (a + Math.PI) % (Math.PI * 2); if (a < 0) a += Math.PI * 2; return a - Math.PI; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

  function create(env) {
    const RN = env.RN, rand = env.rand || Math.random, draw = env.draw || null;
    const VMAX = env.speed || 7, ACC = env.accel || 4.5, BRK = env.brake || 9, VTURN = 3.8;
    const sys = { t: 0, cars: [], lanes: {}, nodes: {}, bays: [], bayRects: [], force: {}, log: [],
      stats: { crashes: 0, respawns: 0, overtakes: 0, unstuck: 0, parked: 0, skippedFull: 0 } };

    // ---------- 1. LAJUR: simpul, ruas, dan dua lajur per ruas ----------
    const edges = env.RE.filter((e) => e.o > 0 && e.npcCars !== false);
    for (const e of edges) for (const k of [e.a, e.b]) if (!sys.nodes[k]) sys.nodes[k] = { k, p: RN[k], edges: [], out: [], inn: [], inside: [], signal: null, lights: [] };
    for (const e of edges) { sys.nodes[e.a].edges.push(e); sys.nodes[e.b].edges.push(e); }
    for (const nd of Object.values(sys.nodes)) {
      const dirs = nd.edges.map((e) => { const o = e.a === nd.k ? RN[e.b] : RN[e.a], L = Math.hypot(o[0] - nd.p[0], o[1] - nd.p[1]); return [(o[0] - nd.p[0]) / L, (o[1] - nd.p[1]) / L]; });
      nd.type = nd.edges.length >= 3 ? 'junction' : (nd.edges.length === 2 && dirs[0][0] * dirs[1][0] + dirs[0][1] * dirs[1][1] < -0.9 ? 'pass' : 'bend');
      const hwMax = Math.max(0, ...nd.edges.map((e) => e.hw || 0));                 // 7.4ae: jalan lebar (12-14 m): berhenti sebelum zebra, belokan tidak menyapu mobil yang menunggu
      nd.trim = TRIM[nd.k] !== undefined ? TRIM[nd.k] : nd.type === 'junction' ? Math.max(TRIM.junction, hwMax + 3.2) : nd.type === 'bend' ? Math.max(TRIM.bend, hwMax + 1.5) : TRIM[nd.type];
    }
    let phase = 0;
    for (const nd of Object.values(sys.nodes)) {
      if (nd.type === 'junction') { nd.signal = { offset: phase }; phase += 7; }
      else if (nd.k === 'MC' && env.sig) nd.signal = { main: true };       // lampu lama: mengikuti SIG.main dari index.html
    }
    for (const e of edges) for (const [a, b] of [[e.a, e.b], [e.b, e.a]]) {
      const A = RN[a], B = RN[b], len = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / len, (B[1] - A[1]) / len], n = [-d[1], d[0]];
      const ta = sys.nodes[a].trim, tb = sys.nodes[b].trim, L = Math.max(0.5, len - ta - tb);
      const lane = { id: a + '>' + b, from: sys.nodes[a], to: sys.nodes[b], d, n, o: e.o, sh: e.sh || 2 * e.o, bs: e.hw && e.hw >= 6 ? e.hw + 1.35 - e.o : BAY_SHIFT,   // bs: geser kantong parkir; jalan lebar (7.4ae): 1,35 m di luar tepi jalan seperti dulu
        vmax: e.speed || VMAX, cls: e.cls, L, h: Math.atan2(d[0], d[1]), axis: Math.abs(d[0]) > 0.5 ? 'x' : 'z',
        start: [A[0] + d[0] * ta + n[0] * e.o, A[1] + d[1] * ta + n[1] * e.o], bay: null, conns: {}, hw: e.hw || 6 };
      sys.lanes[lane.id] = lane; sys.nodes[a].out.push(lane); sys.nodes[b].inn.push(lane);
    }
    const lanePt = (lane, s, shift) => [lane.start[0] + lane.d[0] * s + lane.n[0] * shift, lane.start[1] + lane.d[1] * s + lane.n[1] * shift];
    const proj = (lane, x, z) => { const rx = x - lane.start[0], rz = z - lane.start[1]; return [rx * lane.d[0] + rz * lane.d[1], rx * lane.n[0] + rz * lane.n[1]]; };

    // lintasan di dalam persimpangan: dari ujung lajur masuk ke awal lajur keluar
    function conn(a, b) {
      if (a.conns[b.id]) return a.conns[b.id];
      const E = lanePt(a, a.L, 0), S = lanePt(b, 0, 0), dot = a.d[0] * b.d[0] + a.d[1] * b.d[1], side = b.d[0] * a.n[0] + b.d[1] * a.n[1];
      const turn = dot > 0.9 ? 'straight' : side > 0 ? 'right' : 'left', pts = [];
      if (turn === 'straight') { pts.push(E, S); }
      else {
        const C = Math.abs(a.d[0]) > 0.5 ? [S[0], E[1]] : [E[0], S[1]];      // titik sudut
        for (let i = 0; i <= 14; i++) { const t = i / 14, u = 1 - t; pts.push([u * u * E[0] + 2 * u * t * C[0] + t * t * S[0], u * u * E[1] + 2 * u * t * C[1] + t * t * S[1]]); }
      }
      const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      // titik contoh rapat (± 0,8 m) untuk pencarian mobil di depan
      const len = cum[cum.length - 1], samp = [];
      for (let u = 0; u <= len + 1e-6; u += 0.8) samp.push([u, connPt({ pts, cum, len }, u)]);
      return (a.conns[b.id] = { pts, cum, len, turn, samp, from: a, to: b });
    }
    function connPt(c, u) {
      u = clamp(u, 0, c.len); let i = 1; while (i < c.cum.length - 1 && c.cum[i] < u) i++;
      const t = (u - c.cum[i - 1]) / Math.max(1e-6, c.cum[i] - c.cum[i - 1]), p = c.pts[i - 1], q = c.pts[i];
      return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, Math.atan2(q[0] - p[0], q[1] - p[1])];
    }

    // ---------- 4. LAMPU ----------
    function signalState(nd, axis) {
      if (!nd.signal) return 'green';
      const f = sys.force[nd.k]; if (f && f[axis]) return f[axis];
      if (nd.signal.main) return axis === 'x' ? env.sig.main : env.sig.side;
      const t = (sys.t + nd.signal.offset) % CYCLE;
      if (axis === 'x') return t < 9 ? 'green' : t < 11 ? 'yellow' : 'red';
      return t >= 12 && t < 21 ? 'green' : t >= 21 && t < 23 ? 'yellow' : 'red';
    }

    // ---------- 5. PARKIR ----------
    // Dunia 2.0: env.bays = [{ name, near: [x, z], slots, pocket }]; lajur dipilih otomatis (sisi jalan yang menghadap titik near, sepanjang lajur), kantong dipusatkan di depan titik itu.
    const bayCfgs = [];
    for (const cfg of env.bays || BAYS) {
      if (!cfg.near) { bayCfgs.push(cfg); continue; }
      let best = null;
      for (const ln of Object.values(sys.lanes)) {
        if (ln.bay || bayCfgs.some((c) => c.laneObj === ln)) continue;
        const [s, p] = proj(ln, cfg.near[0], cfg.near[1]);
        if (p < 1 || p > 30 || s < 0 || s > ln.L) continue;                // di sisi kanan lajur (arah n), di sepanjang lajur
        if (!best || p < best.p) best = { ln, s, p };
      }
      if (!best) { sys.log.push('kantong parkir: tidak ada lajur untuk ' + cfg.name); continue; }
      const nn = cfg.slots + cfg.pocket, len = TAPER * 2 + CELL * nn;
      bayCfgs.push({ name: cfg.name, laneObj: best.ln, slots: cfg.slots, pocket: cfg.pocket, sIn: clamp(best.s - len / 2, 0.5, Math.max(0.5, best.ln.L - len - 0.5)) });
    }
    for (const cfg of bayCfgs) {
      const lane = cfg.laneObj || sys.lanes[cfg.lane]; if (!lane) continue;
      const along = cfg.sIn !== undefined ? cfg.sIn : lane.axis === 'x' ? (cfg.at - lane.start[0]) * lane.d[0] : (cfg.at - lane.start[1]) * lane.d[1];
      const n = cfg.slots + cfg.pocket, sIn = along, sOut = sIn + TAPER + CELL * n, sEnd = sOut + TAPER;
      if (sIn < 0.5 || sEnd > lane.L - 0.5) { sys.log.push('kantong parkir tidak muat: ' + cfg.name); continue; }
      const bay = { name: cfg.name, lane, slots: cfg.slots, cap: n, sIn, sOut, sEnd, queue: [], pos: [] };
      for (let k = 0; k < n; k++) bay.pos.push(sIn + TAPER + CELL * (n - 1 - k + 0.5));      // indeks 0 = paling depan (dekat pintu keluar)
      bay.shiftAt = (s) => lane.bs * (s < sOut ? smooth((s - sIn) / TAPER) : 1 - smooth((s - sOut) / TAPER));
      lane.bay = bay; sys.bays.push(bay);
      const p0 = lanePt(lane, sIn, lane.bs), p1 = lanePt(lane, sEnd, lane.bs), hw = 1.45;
      const rect = { x0: Math.min(p0[0], p1[0]) - Math.abs(lane.n[0]) * hw, x1: Math.max(p0[0], p1[0]) + Math.abs(lane.n[0]) * hw,
        z0: Math.min(p0[1], p1[1]) - Math.abs(lane.n[1]) * hw, z1: Math.max(p0[1], p1[1]) + Math.abs(lane.n[1]) * hw, name: 'Parkir ' + cfg.name };
      // sambungan ke tepi lajur supaya mobil pemain juga bisa masuk
      const e0 = lanePt(lane, sIn, 1.6); rect.x0 = Math.min(rect.x0, e0[0]); rect.x1 = Math.max(rect.x1, e0[0]); rect.z0 = Math.min(rect.z0, e0[1]); rect.z1 = Math.max(rect.z1, e0[1]);
      bay.rect = rect; sys.bayRects.push(rect);
    }

    // ---------- gambar (hanya di browser) ----------
    if (draw) {
      for (const nd of Object.values(sys.nodes)) {
        if (!nd.signal) continue;
        for (const lane of nd.inn) {
          const sb = lanePt(lane, lane.L + 2.0, 0), w = 2.6;                          // garis henti
          draw.box(lane.axis === 'x' ? 0.3 : w, 0.02, lane.axis === 'x' ? w : 0.3, draw.colors.line, sb[0], 0.045, sb[1]);
          if (nd.signal.main) continue;                                              // tiang lampu lama sudah ada
          const xh = Math.max(...lane.to.edges.map((q) => q.hw || 6)), lp = lanePt(lane, Math.min(lane.L + 1.2, lane.L + lane.to.trim - xh - 1.2), lane.hw + 1.1 - lane.o);   // lampu di trotoar tepi kanan, sebelum jalan yang memotong (bukan di badan jalan)
          nd.lights.push({ lane, light: draw.light(lp[0], lp[1]), state: '' });
        }
      }
      for (const bay of sys.bays) {
        const r = bay.rect, lane = bay.lane;
        draw.flat(r.x1 - r.x0, r.z1 - r.z0, draw.colors.asphalt, (r.x0 + r.x1) / 2, 0.024, (r.z0 + r.z1) / 2);
        for (let k = 0; k <= bay.cap; k++) {                                         // garis slot (kuning) dan kantong tunggu (putih)
          const p = lanePt(lane, bay.sIn + TAPER + CELL * k, lane.bs), slot = k >= bay.cap - bay.slots;
          draw.box(lane.axis === 'x' ? 0.12 : 2.5, 0.02, lane.axis === 'x' ? 2.5 : 0.12, slot ? draw.colors.slot : draw.colors.line, p[0], 0.05, p[1]);
        }
        const sp = lanePt(lane, bay.sIn + 0.8, lane.hw + 1.0 - lane.o);                  // tanda P di trotoar, bukan di badan jalan
        if (draw.sign) draw.sign(sp[0], sp[1], lane.h);
      }
    }

    // ---------- mobil ----------
    const COLORS = env.colors || [0];
    function newCar(i) {
      const v = env.makeCar(COLORS[i % COLORS.length]);
      v.tr = { id: i, state: 'lane', lane: null, next: null, conn: null, s: 0, u: 0, shift: 0, shiftTo: 0, reason: null, stuck: 0, hard: 0,
        crashT: 0, alpha: 1, bay: null, leaving: false, merging: false, parkT: 0, wantBay: false, overtake: false, clear: null, inLane: null, grace: 0, moved: 0 };
      sys.cars.push(v); return v;
    }
    const pickNext = (lane) => { const o = lane.to.out.filter((l) => l.to !== lane.from); return o.length ? o[Math.floor(rand() * o.length)] : lane.to.out[0]; };
    function enterLane(v, lane, s) {
      const tr = v.tr; tr.state = 'lane'; tr.lane = lane; tr.s = s; tr.next = pickNext(lane); tr.conn = null; tr.go = false;
      tr.wantBay = !!lane.bay && s < lane.bay.sIn && rand() < (env.parkChance !== undefined ? env.parkChance : 0.4);
    }
    function setPose(v) {
      const tr = v.tr; let p, h;
      if (tr.state === 'cross' || (tr.conn && tr.state !== 'lane' && tr.prev === 'cross')) { p = connPt(tr.conn, tr.u); h = p[2]; }
      else { const sh = tr.bay ? tr.bay.shiftAt(tr.s) : tr.shift; p = lanePt(tr.lane, tr.s, sh); h = tr.lane.h; }
      v.pos.x = p[0]; v.pos.z = p[1]; tr.th = h;
    }
    function bodies() {                 // semua benda yang harus dihindari: mobil lalu lintas + taksi, mobil pemain, pemain
      const out = [];
      for (const v of sys.cars) if (v.tr.lane && v.tr.alpha > 0.5 && v.tr.state !== 'fadeout') out.push({ x: v.pos.x, z: v.pos.z, h: v.h, speed: v.v, car: v });
      if (env.externals) for (const b of env.externals()) out.push(b);
      return out;
    }

    // ---------- 2. ANTRE: jarak ke benda pertama di jalur yang akan dilewati ----------
    function scan(v, list) {
      const tr = v.tr; let best = Infinity, lead = null;
      const test = (dist, b) => { const g = dist - (b.foot ? 1.8 : CAR_LEN) - MIN_GAP; if (g < best) { best = g; lead = b; } };
      const lanePiece = (lane, s0, base, mine) => {
        for (const b of list) {
          if (b.car === v) continue;
          const pr = proj(lane, b.x, b.z), my = mine ? (tr.bay ? tr.bay.shiftAt(pr[0]) : tr.shift) : 0;
          if (pr[0] > s0 + (mine ? 0.5 : -2) && pr[0] < s0 + 45 && pr[0] < lane.L + 3 && Math.abs(pr[1] - my) < (b.foot ? LAT_FOOT : LAT_CAR)) test(base + pr[0] - s0, b);
        }
      };
      const connPiece = (c, u0, base) => {
        for (const b of list) {
          if (b.car === v) continue;
          let bu = -1, bd = 1e9; const thr = b.foot ? LAT_FOOT : LAT_CAR;
          for (const [u, p] of c.samp) { if (u < u0 + 0.5) continue; const d = Math.hypot(p[0] - b.x, p[1] - b.z); if (d < thr && d < bd) { bd = d; bu = u; } }
          if (bu >= 0) test(base + bu - u0, b);
        }
      };
      if (tr.state === 'cross') { connPiece(tr.conn, tr.u, 0); lanePiece(tr.next, 0, tr.conn.len - tr.u, false); }
      else {
        lanePiece(tr.lane, tr.s, 0, true);
        const dEnd = tr.lane.L - tr.s;
        if (tr.next && dEnd < 26 && !tr.bay) { const c = conn(tr.lane, tr.next); connPiece(c, -0.5, dEnd); lanePiece(tr.next, 0, dEnd + c.len, false); }
      }
      return { gap: best, lead };
    }

    // ---------- 4. PERSIMPANGAN: boleh masuk? ----------
    function canEnter(v, list) {
      const tr = v.tr, lane = tr.lane, nd = lane.to, next = tr.next, dEnd = lane.L - tr.s;
      if (nd.signal) {
        const st = signalState(nd, lane.axis);
        if (st === 'red' || (st === 'yellow' && dEnd > 3)) return 'red';
      }
      if (nd.type === 'bend' || (nd.type === 'pass' && !nd.signal)) return null;
      const c = conn(lane, next);
      for (const o of nd.inside) {                          // mobil dari arah lain masih di dalam kotak → tunggu sampai selesai
        if (o === v) continue;
        const ot = o.tr, same = ot.inLane === lane, opp = ot.inLane && ot.inLane.d[0] * lane.d[0] + ot.inLane.d[1] * lane.d[1] < -0.9;
        if (same) continue;
        if (opp && c.turn !== 'left' && ot.turn !== 'left') continue;
        return 'box';
      }
      const reach = Math.min(6.5, next.L + 2);              // jalur keluar tidak boleh penuh
      for (const b of list) {
        if (b.car === v) continue;
        const pr = proj(next, b.x, b.z);
        if (pr[0] > -2 && pr[0] < reach && Math.abs(pr[1]) < LAT_CAR && b.speed < 2) return 'exit';
      }
      return null;
    }

    // ---------- 3. MACET: menyalip lewat lajur lawan ----------
    function oppositeClear(v, list, from, to) {
      const lane = v.tr.lane;
      for (const b of list) {
        if (b.car === v) continue;
        const pr = proj(lane, b.x, b.z);
        if (pr[0] > from && pr[0] < to && Math.abs(pr[1] + lane.sh) < LAT_CAR + 0.3) return false;
      }
      return true;
    }
    function ownLaneClear(v, list, from, to) {
      const lane = v.tr.lane;
      for (const b of list) { if (b.car === v) continue; const pr = proj(lane, b.x, b.z); if (pr[0] > from && pr[0] < to && Math.abs(pr[1]) < (b.foot ? LAT_FOOT : LAT_CAR)) return false; }
      return true;
    }
    function tryOvertake(v, list) {
      const tr = v.tr, lane = tr.lane;
      if (tr.state !== 'lane' || tr.bay || tr.overtake || lane.L - tr.s < 20) return false;
      if (!oppositeClear(v, list, tr.s - 6, Math.min(lane.L + 4, tr.s + 46))) return false;
      tr.overtake = true; tr.shiftTo = -lane.sh; tr.stuck = 0; sys.stats.overtakes++;   // 2 lajur per arah: pindah ke lajur dalam searah (7.4ae)
      sys.log.push(`t=${sys.t.toFixed(1)} mobil ${tr.id} menyalip di ${lane.id}`);
      return true;
    }

    // ---------- 3. MACET: tabrakan → memudar → muncul di titik aman ----------
    function setAlpha(v, a) {
      v.tr.alpha = a;
      if (env.setAlpha) env.setAlpha(v, a);
      v.hidden = a <= 0.02; v.noCol = a < 0.95;
    }
    function safeSpot(v, list) {
      const tr = v.tr, home = tr.prev === 'cross' && tr.next ? tr.next : tr.lane;
      const free = (lane, s) => { const p = lanePt(lane, s, 0); for (const b of list) { if (b.car === v) continue; if (Math.hypot(b.x - p[0], b.z - p[1]) < 7.5) return false; } return true; };
      const tryLane = (lane, s0) => {
        const lo = lane.L > 10 ? 2 : 0.5, hi = lane.L > 10 ? lane.L - 7.5 : lane.L - 0.5; if (hi < lo) return null;
        for (let k = 0; k < 40; k++) for (const sg of k ? [1, -1] : [1]) { const s = s0 + sg * k * 2.5; if (s >= lo && s <= hi && free(lane, s)) return s; }
        return null;
      };
      let s = tryLane(home, clamp(home === tr.lane ? tr.s : 3, 2, Math.max(2, home.L - 7.5)));
      if (s !== null) return [home, s];
      const here = lanePt(home, home.L / 2, 0);              // lajurnya penuh: lajur lain yang paling dekat
      const others = Object.values(sys.lanes).filter((l) => l !== home && l.L > 10).sort((a, b) => { const pa = lanePt(a, a.L / 2, 0), pb = lanePt(b, b.L / 2, 0); return Math.hypot(pa[0] - here[0], pa[1] - here[1]) - Math.hypot(pb[0] - here[0], pb[1] - here[1]); });
      for (const l of others) { s = tryLane(l, l.L / 2); if (s !== null) return [l, s]; }
      return null;
    }
    function detach(v) {                // lepas dari kotak persimpangan dan antrean parkir
      const tr = v.tr;
      for (const nd of Object.values(sys.nodes)) { const i = nd.inside.indexOf(v); if (i >= 0) nd.inside.splice(i, 1); }
      if (tr.bay) { const i = tr.bay.queue.indexOf(v); if (i >= 0) tr.bay.queue.splice(i, 1); }
      tr.bay = null; tr.leaving = tr.merging = false; tr.clear = null; tr.overtake = false; tr.shift = tr.shiftTo = 0;
    }
    function startFade(v, why) {
      const tr = v.tr; if (tr.state === 'fadeout' || tr.state === 'fadein') return;
      if (tr.state !== 'crash') tr.prev = tr.state;
      tr.state = 'fadeout'; tr.crashT = 0; v.v = 0;
      sys.log.push(`t=${sys.t.toFixed(1)} mobil ${tr.id} memudar (${why})`);
    }
    function collide(a, b) {            // a, b: {x, z, h}
      if (Math.hypot(a.x - b.x, a.z - b.z) > 2 * (BODY_OFF + BODY_R) + 0.2) return false;
      for (const sa of [1, -1]) for (const sb of [1, -1]) {
        const ax = a.x + Math.sin(a.h) * BODY_OFF * sa, az = a.z + Math.cos(a.h) * BODY_OFF * sa, bx = b.x + Math.sin(b.h) * BODY_OFF * sb, bz = b.z + Math.cos(b.h) * BODY_OFF * sb;
        if (Math.hypot(ax - bx, az - bz) < HIT_DIST) return true;
      }
      return false;
    }
    function markCrash(v) {
      const tr = v.tr;
      if (tr.state === 'crash' || tr.state === 'fadeout' || tr.state === 'fadein' || tr.grace > 0) return;
      tr.prev = tr.state; tr.state = 'crash'; tr.crashT = 0; v.v = 0; tr.reason = 'crash'; sys.stats.crashes++;
      sys.log.push(`t=${sys.t.toFixed(1)} mobil ${tr.id} tabrakan`);
    }

    // ---------- satu langkah waktu ----------
    function update(dt) {
      sys.t += dt;
      for (const nd of Object.values(sys.nodes)) for (const L of nd.lights) { const st = signalState(nd, L.lane.axis); if (st !== L.state) { L.state = st; L.light.set(st); } }
      const list = bodies();
      for (const v of sys.cars) {
        const tr = v.tr;
        if (!tr.lane) continue;                              // belum ditempatkan
        tr.grace = Math.max(0, tr.grace - dt);
        // --- tabrakan: diam 3 dtk, memudar, pindah ke titik aman, muncul lagi ---
        if (tr.state === 'crash') { tr.crashT += dt; v.v = 0; if (tr.crashT >= T_CRASH) startFade(v, 'tabrakan'); env.placeVeh(v); continue; }
        if (tr.state === 'fadeout') {
          tr.crashT += dt; setAlpha(v, clamp(1 - tr.crashT / T_FADE, 0, 1));
          if (tr.crashT >= T_FADE) {
            const spot = safeSpot(v, list);
            if (spot) {
              detach(v); enterLane(v, spot[0], spot[1]); tr.wantBay = false; tr.state = 'fadein'; tr.crashT = 0; tr.stuck = tr.hard = 0; tr.grace = 1.5;
              setPose(v); v.h = tr.th; sys.stats.respawns++;
              const me = list.find((b) => b.car === v); if (me) { me.x = v.pos.x; me.z = v.pos.z; } else list.push({ x: v.pos.x, z: v.pos.z, h: v.h, speed: 0, car: v });
              sys.log.push(`t=${sys.t.toFixed(1)} mobil ${tr.id} muncul lagi di ${spot[0].id} s=${spot[1].toFixed(1)}`);
            }
          }
          env.placeVeh(v); continue;
        }
        if (tr.state === 'fadein') { tr.crashT += dt; setAlpha(v, clamp(tr.crashT / T_FADE, 0, 1)); if (tr.crashT >= T_FADE) { tr.state = 'lane'; setAlpha(v, 1); } env.placeVeh(v); continue; }

        // --- batas jarak: garis henti, parkir, dan benda di depan ---
        let limit = Infinity, reason = null, vcap = VMAX;
        if (tr.state === 'lane') {
          const lane = tr.lane, bay = lane.bay, dEnd = lane.L - tr.s;
          vcap = lane.vmax;                                                        // batas kecepatan mengikuti kelas jalan (data graf)
          // parkir: masuk kantong hanya kalau masih ada tempat (slot + kantong tunggu). Penuh → lanjut, tidak berhenti di jalan.
          if (bay && tr.wantBay && !tr.bay && tr.s >= bay.sIn - 0.4 && tr.s < bay.sIn + 1.2) {
            if (bay.queue.length < bay.cap && !tr.overtake) { bay.queue.push(v); tr.bay = bay; tr.parkT = 6 + rand() * 10; tr.leaving = tr.merging = false; sys.stats.parked++; }
            else { tr.wantBay = false; sys.stats.skippedFull++; sys.log.push(`t=${sys.t.toFixed(1)} mobil ${tr.id} batal parkir di ${bay.name} (penuh)`); }
          }
          if (tr.bay) {
            const b = tr.bay, idx = b.queue.indexOf(v);
            vcap = 3.5;
            if (tr.merging) { if (tr.s >= b.sEnd) { tr.bay = null; tr.merging = tr.leaving = false; tr.shift = tr.shiftTo = 0; tr.wantBay = false; } }
            else if (tr.leaving) {
              // keluar lewat ujung hilir, hanya kalau lajur utama di titik gabung kosong
              const d = b.sOut - 0.2 - tr.s;
              if (d < 0.6 && ownLaneClear(v, list, b.sOut - 14, b.sEnd + 4)) { tr.merging = true; const i = b.queue.indexOf(v); if (i >= 0) b.queue.splice(i, 1); }
              else { limit = d; reason = 'park'; }
            } else {
              limit = b.pos[Math.max(0, idx)] - tr.s; reason = 'park';
              if (idx < b.slots && Math.abs(limit) < 0.4) tr.parkT -= dt;                       // waktu parkir hanya jalan di slot, bukan di kantong tunggu
              if (idx === 0 && tr.parkT <= 0) tr.leaving = true;
            }
          } else {
            // persimpangan di ujung lajur
            if (dEnd < 30) {
              const why = canEnter(v, list);
              tr.go = !why;
              if (why) { limit = dEnd - 0.3; reason = why; }
              const c = conn(lane, tr.next);
              if (c.turn !== 'straight') vcap = Math.min(vcap, Math.sqrt(VTURN * VTURN + 2 * BRK * Math.max(0, dEnd)));
            } else tr.go = false;
            // menyalip: kembali ke lajur sendiri begitu ada ruang, atau kalau ujung lajur sudah dekat
            if (tr.overtake) {
              if (tr.shiftTo !== 0 && Math.abs(tr.shift - tr.shiftTo) < 0.2 && ownLaneClear(v, list, tr.s - 6.5, tr.s + 7.5)) tr.shiftTo = 0;
              if (tr.shiftTo === 0 && Math.abs(tr.shift) < 0.05) { tr.overtake = false; tr.shift = 0; }
              if (tr.shiftTo !== 0 && dEnd < 9) { limit = Math.min(limit, dEnd - 8); reason = reason || 'obstacle'; }   // jangan masuk persimpangan dari lajur lawan
            }
          }
        } else if (tr.conn.turn !== 'straight') vcap = VTURN;
        const sc = scan(v, list);
        if (sc.gap < limit) {
          limit = sc.gap; const L = sc.lead;
          reason = L.car ? (L.car.v < 0.3 ? (L.car.tr.state === 'crash' ? 'crash' : L.car.tr.reason) : null) : (L.speed < 0.3 ? 'obstacle' : null);
        }
        const target = Math.min(vcap, Math.sqrt(2 * BRK * Math.max(0, limit)));
        v.v = target > v.v ? Math.min(target, v.v + ACC * dt) : Math.max(target, v.v - BRK * 1.6 * dt);
        if (limit <= 0.03) v.v = 0;
        tr.reason = v.v < 0.3 ? reason : null;

        // --- maju ---
        const step = v.v * dt; tr.moved += step;
        if (tr.state === 'lane') {
          tr.s += step;
          if (tr.shift !== tr.shiftTo) { const k = 2.2 * dt; tr.shift = Math.abs(tr.shiftTo - tr.shift) <= k ? tr.shiftTo : tr.shift + Math.sign(tr.shiftTo - tr.shift) * k; }
          if (tr.clear && tr.s > 2.6) { const i = tr.clear.inside.indexOf(v); if (i >= 0) tr.clear.inside.splice(i, 1); tr.clear = null; }
          if (tr.s >= tr.lane.L) {
            if (tr.go && !tr.bay && tr.shift === 0) {       // masuk persimpangan
              const lane = tr.lane, c = conn(lane, tr.next);
              if (tr.clear) { const i = tr.clear.inside.indexOf(v); if (i >= 0) tr.clear.inside.splice(i, 1); tr.clear = null; }
              tr.u = tr.s - lane.L; tr.state = 'cross'; tr.conn = c; tr.inLane = lane; tr.turn = c.turn; lane.to.inside.push(v);
            } else { tr.s = tr.lane.L - 0.3; v.v = 0; }
          }
        } else {
          tr.u += step;
          if (tr.u >= tr.conn.len) { const nd = tr.inLane.to, over = tr.u - tr.conn.len; enterLane(v, tr.next, over); tr.clear = nd; }
        }
        setPose(v);
        v.h = wrap(v.h + wrap(tr.th - v.h) * Math.min(1, dt * 9));
        if (tr.state === 'lane' && (tr.bay || tr.shift !== tr.shiftTo)) {                       // sedikit menoleh saat pindah jalur
          const slope = tr.bay ? (tr.bay.shiftAt(tr.s + 0.6) - tr.bay.shiftAt(tr.s - 0.6)) / 1.2 : Math.sign(tr.shiftTo - tr.shift) * 2.2 / Math.max(2.5, v.v);
          const ln = tr.lane; if (v.v > 0.3) v.h = Math.atan2(ln.d[0] + ln.n[0] * slope, ln.d[1] + ln.n[1] * slope);
        }

        // --- lama berhenti padahal seharusnya bisa jalan ---
        if (v.v < 0.15) {
          if (tr.reason === 'obstacle') tr.stuck += dt;
          else if (tr.reason === 'box' || tr.reason === 'exit') tr.hard += dt;
        } else { tr.stuck = 0; tr.hard = 0; }
        if (tr.stuck > T_OVERTAKE && !tr.overtake) tryOvertake(v, list);
        if (tr.stuck > T_UNSTUCK || tr.hard > T_DEADLOCK) { sys.stats.unstuck++; startFade(v, 'macet terlalu lama'); }
        env.placeVeh(v);
      }
      // --- 2. tabrakan: badan tumpang tindih (mobil lalu lintas, taksi, mobil pemain) ---
      const solid = bodies().filter((b) => !b.foot && !(b.car && (b.car.tr.state === 'fadein' || b.car.tr.grace > 0)));
      for (let i = 0; i < solid.length; i++) for (let j = i + 1; j < solid.length; j++) {
        const a = solid[i], b = solid[j];
        if (!a.car && !b.car) continue;
        if (collide(a, b)) { if (a.car) markCrash(a.car); if (b.car) markCrash(b.car); }
      }
    }

    // jarak ke garis henti lampu merah untuk kendaraan lain (taksi): Infinity kalau tidak perlu berhenti
    sys.stopAhead = function (pos, h) {
      const fx = Math.sin(h), fz = Math.cos(h); let best = Infinity;
      for (const lane of Object.values(sys.lanes)) {
        const nd = lane.to; if (!nd.signal || nd.signal.main) continue;
        if (fx * lane.d[0] + fz * lane.d[1] < 0.8) continue;
        const pr = proj(lane, pos.x, pos.z), dEnd = lane.L - pr[0];
        if (Math.abs(pr[1]) > 1.9 || dEnd < -0.8 || dEnd > 18) continue;
        const st = signalState(nd, lane.axis);
        if (st === 'red' || (st === 'yellow' && dEnd > 3)) best = Math.min(best, Math.max(0, dEnd - 0.3));
      }
      return best;
    };

    // ---------- letakkan mobil awal ----------
    const long = Object.values(sys.lanes).filter((l) => l.L > 16);
    for (let i = 0; i < (env.count || 0); i++) {
      const v = newCar(i);
      for (let tries = 0; tries < 60; tries++) {
        const lane = long[Math.floor(rand() * long.length)], s = 3 + rand() * (lane.L - 12), p = lanePt(lane, s, 0);
        if (sys.cars.every((o) => o === v || Math.hypot(o.pos.x - p[0], o.pos.z - p[1]) > 10)) { enterLane(v, lane, s); v.tr.wantBay = false; break; }
        if (tries === 59) { enterLane(v, lane, s); v.tr.wantBay = false; }
      }
      setPose(v); v.h = v.tr.th; env.placeVeh(v);
    }

    // ---------- alat uji ----------
    sys.update = update; sys.signalState = signalState; sys.lanePt = lanePt; sys.proj = proj; sys.newCar = newCar; sys.collide = collide;
    sys.place = function (v, laneId, s, opt) {      // pindahkan mobil ke lajur tertentu (uji)
      detach(v); const lane = sys.lanes[laneId]; enterLane(v, lane, s); const tr = v.tr;
      tr.wantBay = !!(opt && opt.wantBay); if (opt && opt.next) tr.next = sys.lanes[opt.next];
      tr.stuck = tr.hard = 0; tr.grace = 0; v.v = opt && opt.v !== undefined ? opt.v : 0; setAlpha(v, 1); setPose(v); v.h = tr.th; env.placeVeh(v);
    };
    sys.parkAt = function (v, bayName, parkT) {     // letakkan mobil langsung di antrean parkir (uji)
      const bay = sys.bays.find((b) => b.name === bayName); detach(v); enterLane(v, bay.lane, bay.pos[bay.queue.length]);
      const tr = v.tr; tr.bay = bay; bay.queue.push(v); tr.parkT = parkT; tr.wantBay = false; v.v = 0; setAlpha(v, 1); setPose(v); v.h = tr.th; env.placeVeh(v);
    };
    return sys;
  }

  const api = { create, CAR_LEN, MIN_GAP, BAYS, CYCLE };
  root.LingoTraffic = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
