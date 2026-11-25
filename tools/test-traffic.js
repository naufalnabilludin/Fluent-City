// Uji sistem lalu lintas (traffic.js) tanpa browser.
// Jaringan jalan (RN, RE) dibaca dari data/config/city_layout.json (road_network), sumber yang sama dengan index.html.
// Jalankan dari folder proyek:  node tools/test-traffic.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const T = require(path.join(root, 'traffic.js'));
const layout = JSON.parse(fs.readFileSync(path.join(root, 'data/config/city_layout.json'), 'utf8'));
const W2 = process.argv.includes('--world2');   // 7.4ae: uji jaringan dunia 2.0 (2 lajur per arah)
const net = W2 ? { ...layout.road_network_2_0, classes: layout.road_network_2_0.classes || layout.road_network.classes } : layout.road_network;
if (!net) { console.error('road_network tidak ditemukan di data/config/city_layout.json'); process.exit(2); }
const CAMPUS_W = null;                  // jalan penghubung kampus (WS|UG, optional: campus) tidak dipakai mobil NPC, jadi uji tanpa kampus
const RN = Object.fromEntries(Object.entries(net.nodes).map(([k, n]) => [k, [n.x, n.z]]));
const RE = net.edges.filter((e) => e.optional !== 'campus' || CAMPUS_W).map((e, i) => {   // sama dengan RE di index.html
  const cls = net.classes[e.class], o = e.lane_offset !== undefined ? e.lane_offset : cls.lane_offset, sh = (cls.lanes_per_direction || 1) > 1 && cls.lane_width_m ? cls.lane_width_m : 2 * o;
  return { i, a: e.a, b: e.b, o, sh, ...(W2 ? { hw: (e.width_m || cls.width_m || 12) / 2 } : {}), cls: e.class, speed: e.speed_mps !== undefined ? e.speed_mps : cls.speed_mps, npcCars: e.npc_cars !== false, name: e.name || '',
    A: RN[e.a], B: RN[e.b], len: Math.hypot(RN[e.b][0] - RN[e.a][0], RN[e.b][1] - RN[e.a][1]) };
});

function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function world(opts) {
  const sig = { t: 0, main: 'green', side: 'red' }, ext = [];
  const sys = T.create({ RN, RE: opts.RE || RE, sig, count: opts.count || 0, rand: rng(opts.seed || 1), parkChance: opts.parkChance, externals: () => ext,
    makeCar: () => ({ pos: { x: 0, z: 0 }, h: 0, v: 0, hidden: false }), placeVeh: () => {} });
  const DT = 1 / 30;
  const run = (sec, each) => { for (let i = 0, n = Math.round(sec / DT); i < n; i++) {
    sig.t = (sig.t + DT) % 22; const t = sig.t;                                  // lampu lama Jalan Stasiun × jalan raya, sama seperti index.html
    sig.main = t < 9 ? 'green' : t < 11 ? 'yellow' : 'red'; sig.side = (t >= 12 && t < 18) ? 'green' : (t >= 18 && t < 20) ? 'yellow' : 'red';
    sys.update(DT); if (each) each(DT);
  } };
  return { sys, run, ext, DT };
}
const overlapNow = (sys) => { let n = 0; const a = sys.cars.filter((v) => v.tr.alpha > 0.5 && v.tr.state !== 'fadeout'); for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (sys.collide({ x: a[i].pos.x, z: a[i].pos.z, h: a[i].h }, { x: a[j].pos.x, z: a[j].pos.z, h: a[j].h })) n++; return n; };
const results = [];
function check(name, ok, detail) { results.push(ok); console.log(`${ok ? 'LOLOS' : 'GAGAL'} · ${name}${detail ? ' — ' + detail : ''}`); }

// ---------- A. dua mobil ditabrakkan sengaja ----------
{
  console.log('\nA. Dua mobil ditabrakkan sengaja');
  const w = world({ count: 8, seed: 11, parkChance: 0 }), { sys } = w;
  w.run(8);
  const a = sys.cars[0], b = sys.cars[1];
  sys.place(a, 'WB>BC', 24, { v: 6 }); sys.place(b, 'WB>BC', 25.6, { v: 0 });          // badan tumpang tindih di lajur yang sama
  w.run(0.2);
  check('tabrakan terdeteksi', a.tr.state === 'crash' && b.tr.state === 'crash', `status ${a.tr.state}/${b.tr.state}`);
  let rec = null, t = 0;
  w.run(15, (dt) => { t += dt; if (rec === null && a.tr.state === 'lane' && b.tr.state === 'lane' && a.tr.alpha === 1 && b.tr.alpha === 1) rec = t; });
  const sep = Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
  check('pulih dalam hitungan detik', rec !== null && rec < 6, rec === null ? 'tidak pulih' : `pulih ${rec.toFixed(1)} dtk setelah tabrakan`);
  const m0 = [a.tr.moved, b.tr.moved]; w.run(30);
  check('keduanya jalan lagi', a.tr.moved - m0[0] > 25 && b.tr.moved - m0[1] > 25, `menempuh ${(a.tr.moved - m0[0]).toFixed(0)} m dan ${(b.tr.moved - m0[1]).toFixed(0)} m dalam 30 dtk`);
  const before = sys.cars.map((v) => v.tr.moved); w.run(60);
  const idle = sys.cars.filter((v, i) => v.tr.moved - before[i] < 15).length;
  check('tidak ada yang macet selamanya', idle === 0 && overlapNow(sys) === 0, `${idle} dari ${sys.cars.length} mobil diam dalam 60 dtk berikutnya; tabrakan tercatat ${sys.stats.crashes}, muncul lagi ${sys.stats.respawns}`);
  // tabrakan di tengah persimpangan: mobil lain (mis. mobil pemain) menimpa mobil yang sedang menyeberang
  const w2 = world({ count: 0, seed: 3 }), s2 = w2.sys, c1 = s2.newCar(0);
  s2.force.BC = { x: 'green', z: 'red' };
  s2.place(c1, 'WB>BC', s2.lanes['WB>BC'].L - 1, { v: 6, next: 'BC>EB' }); w2.run(0.7);
  const inBox = c1.tr.state === 'cross';
  w2.ext.push({ x: c1.pos.x + 0.6, z: c1.pos.z + 0.4, h: 0, speed: 0 }); w2.run(0.1);
  const hit = c1.tr.state === 'crash'; w2.ext.length = 0;
  w2.run(8);
  check('tabrakan di dalam persimpangan juga pulih', inBox && hit && c1.tr.state === 'lane' && c1.tr.alpha === 1 && s2.nodes.BC.inside.length === 0, `di dalam kotak: ${inBox}, tabrakan: ${hit}, status akhir ${c1.tr.state} di ${c1.tr.lane.id}, kotak persimpangan berisi ${s2.nodes.BC.inside.length} mobil`);
}

// ---------- B. 5 mobil mengantre di lampu merah, 2 lajur ----------
{
  console.log('\nB. Lima mobil mengantre di lampu merah di 2 lajur');
  const w = world({ count: 0, seed: 5 }), { sys } = w, cars = [0, 1, 2, 3, 4].map((i) => sys.newCar(i));
  const east = sys.lanes['WB>BC'], west = sys.lanes['EB>BC'];
  sys.force.BC = { x: 'red', z: 'green' };
  sys.place(cars[0], 'WB>BC', east.L - 30, { v: 6, next: 'BC>EB' }); sys.place(cars[1], 'WB>BC', east.L - 40, { v: 6, next: 'BC>UC' }); sys.place(cars[2], 'WB>BC', east.L - 50, { v: 6, next: 'BC>EB' });
  sys.place(cars[3], 'EB>BC', west.L - 30, { v: 6, next: 'BC>WB' }); sys.place(cars[4], 'EB>BC', west.L - 42, { v: 6, next: 'BC>WB' });
  let maxOver = 0; w.run(14, () => { maxOver = Math.max(maxOver, overlapNow(sys)); });
  const stopped = cars.every((v) => v.v === 0), atLine = [cars[0], cars[3]].every((v) => v.tr.lane.L - v.tr.s < 0.6);
  const gaps = [cars[0].tr.s - cars[1].tr.s, cars[1].tr.s - cars[2].tr.s, cars[3].tr.s - cars[4].tr.s];
  check('semua berhenti di garis henti lajurnya', stopped && atLine && sys.nodes.BC.inside.length === 0, `mobil terdepan ${(east.L - cars[0].tr.s).toFixed(2)} m dan ${(west.L - cars[3].tr.s).toFixed(2)} m dari garis; tidak ada yang di dalam persimpangan`);
  check('antre dengan jarak aman, tanpa menembus', maxOver === 0 && gaps.every((g) => g >= T.CAR_LEN + 1), `jarak antar-mobil ${gaps.map((g) => g.toFixed(1)).join(', ')} m (panjang mobil ${T.CAR_LEN} m)`);
  check('lajur lawan tidak dipakai', cars.every((v) => v.tr.shift === 0), 'semua tetap di lajurnya');
  sys.force.BC = { x: 'green', z: 'red' };
  let left = null, t = 0; maxOver = 0;
  w.run(25, (dt) => { t += dt; maxOver = Math.max(maxOver, overlapNow(sys)); if (left === null && cars.every((v) => v.tr.lane !== east && v.tr.lane !== west || v.tr.state === 'cross')) left = t; });
  check('semua jalan lagi setelah lampu hijau', left !== null && sys.stats.crashes === 0 && maxOver === 0, left === null ? 'masih ada yang tertinggal' : `kelimanya melewati persimpangan dalam ${left.toFixed(1)} dtk, tanpa tabrakan (satu belok kiri menunggu arah lawan)`);
  // jalur keluar penuh: tidak boleh berhenti di tengah persimpangan
  const w2 = world({ count: 0, seed: 6 }), s2 = w2.sys, blk = s2.newCar(0), cm = s2.newCar(1);
  s2.force.BC = { x: 'green', z: 'red' }; s2.force.EB = { x: 'red', z: 'red' };
  w2.ext.push({ x: s2.lanePt(s2.lanes['BC>EB'], 3, 0)[0], z: s2.lanePt(s2.lanes['BC>EB'], 3, 0)[1], h: Math.PI / 2, speed: 0 });       // mobil mogok tepat di jalur keluar
  s2.place(blk, 'BC>EB', 30, {}); blk.tr.parkT = 0;
  s2.place(cm, 'WB>BC', east.L - 25, { v: 6, next: 'BC>EB' });
  let inBox = 0; w2.run(5, () => { if (cm.tr.state === 'cross') inBox++; });
  check('hijau tetapi jalur keluar penuh → menunggu di garis henti', inBox === 0 && cm.v === 0 && cm.tr.reason === 'exit', `alasan berhenti: ${cm.tr.reason}; tidak pernah masuk kotak persimpangan`);
}

// ---------- C. parkir ruko dipenuhi sengaja ----------
{
  console.log('\nC. Parkir ruko dipenuhi sengaja');
  const w = world({ count: 0, seed: 7 }), { sys } = w, bay = sys.bays.find((b) => b.name === 'FreshMart'), lane = bay.lane;
  sys.force.BC = { x: 'green', z: 'red' };
  console.log(`   ${sys.bays.length} kantong parkir: ` + sys.bays.map((b) => `${b.name} (${b.slots} slot + ${b.cap - b.slots} tunggu, masuk s=${b.sIn.toFixed(0)}, keluar s=${b.sOut.toFixed(0)} di ${b.lane.id})`).join('; '));
  const park = [0, 1, 2].map((i) => sys.newCar(i)); park.forEach((v) => sys.parkAt(v, 'FreshMart', 1e9));          // 3 slot penuh
  const late = [3, 4, 5, 6, 7].map((i) => sys.newCar(i));
  let k = 0, timer = 0, minMain = Infinity, stopMain = 0;
  const track = (dt) => {
    timer -= dt; if (timer <= 0 && k < late.length) { sys.place(late[k], lane.id, 1, { v: 6, wantBay: true, next: 'BC>EB' }); k++; timer = 4; }
    for (const v of late) { const tr = v.tr; if (tr.lane === lane && tr.state === 'lane' && !tr.bay && tr.s > bay.sIn - 8 && tr.s < bay.sEnd + 3) { minMain = Math.min(minMain, v.v); if (v.v < 0.5) stopMain += dt; } }
  };
  w.run(40, track);
  const waiting = late.filter((v) => v.tr.bay === bay), off = waiting.every((v) => Math.abs(sys.proj(lane, v.pos.x, v.pos.z)[1]) > 3);
  check('slot penuh → dua mobil menunggu di kantong, di luar lajur utama', waiting.length === bay.cap - bay.slots && off && waiting.every((v) => v.v === 0), `${waiting.length} mobil di kantong tunggu, ${sys.proj(lane, waiting[0].pos.x, waiting[0].pos.z)[1].toFixed(2)} m dari tengah lajur`);
  check('slot dan kantong penuh → mobil baru tidak masuk dan tidak berhenti', sys.stats.skippedFull === late.length - waiting.length && stopMain === 0, `${sys.stats.skippedFull} mobil batal parkir dan lanjut; kecepatan terendah di lajur utama dekat parkiran ${minMain.toFixed(1)} m/dtk`);
  check('jalan utama tidak terblokir', late.filter((v) => !v.tr.bay).every((v) => v.tr.lane !== lane) && sys.stats.crashes === 0, 'semua mobil yang lewat sudah meninggalkan ruas itu; tanpa tabrakan');
  // slot kosong lagi: mobil keluar lewat pintu keluar, yang menunggu maju
  park.forEach((v, i) => { v.tr.parkT = i * 2; });
  const m0 = park.map((v) => v.tr.moved); let maxOver = 0; w.run(45, () => { maxOver = Math.max(maxOver, overlapNow(sys)); });
  const gone = park.every((v) => !v.tr.bay), adv = waiting.every((v) => !v.tr.bay || bay.queue.indexOf(v) < bay.slots);
  check('mobil parkir keluar lewat ujung hilir dan yang menunggu maju ke slot', gone && adv && maxOver === 0, `${park.filter((v) => !v.tr.bay).length}/3 sudah keluar; antrean kantong kini ${bay.queue.length} mobil`);
}

// ---------- D. macet biasa: mobil mogok di lajur → disalip lewat lajur lawan ----------
{
  console.log('\nD. Macet biasa (bukan tabrakan)');
  const w = world({ count: 0, seed: 9 }), { sys } = w, lane = sys.lanes['WN>UC'], v = sys.newCar(0), v2 = sys.newCar(1);
  const p = sys.lanePt(lane, 30, 0); w.ext.push({ x: p[0], z: p[1], h: lane.h, speed: 0 });       // mis. taksi berhenti lama di lajur
  sys.place(v, lane.id, 5, { v: 6 }); sys.place(v2, lane.id, 0.5, { v: 6 });
  let tStop = null, tPass = null, t = 0;
  w.run(40, (dt) => { t += dt; if (tStop === null && v.v === 0) tStop = t; if (tPass === null && v.tr.lane === lane && v.tr.s > 38 && v.tr.shift === 0) tPass = t; });
  check('berhenti di belakang penghalang, lalu menyalip setelah ± 6 dtk', tStop !== null && tPass !== null && sys.stats.overtakes >= 1 && sys.stats.crashes === 0, tPass === null ? 'tidak menyalip' : `berhenti t=${tStop.toFixed(1)}, kembali ke lajurnya di depan penghalang t=${tPass.toFixed(1)}; ${sys.stats.overtakes} kali menyalip`);
  // lajur lawan ramai → tidak menyalip, akhirnya dipindah (memudar) supaya tidak macet selamanya
  const w2 = world({ count: 0, seed: 10 }), s2 = w2.sys, l2 = s2.lanes['WN>UC'], q = s2.newCar(0);
  const p2 = s2.lanePt(l2, 30, 0); w2.ext.push({ x: p2[0], z: p2[1], h: l2.h, speed: 0 });
  for (let a = 10; a < 60; a += 8) { const o = s2.lanePt(l2, a, -3); w2.ext.push({ x: o[0], z: o[1], h: l2.h + Math.PI, speed: 0 }); }
  s2.place(q, l2.id, 5, { v: 6 }); w2.run(30);
  check('lajur lawan penuh → tidak menyalip; setelah 18 dtk dipindah ke titik aman', s2.stats.overtakes === 0 && s2.stats.unstuck === 1 && s2.stats.crashes === 0, `menyalip ${s2.stats.overtakes}, dipindah ${s2.stats.unstuck}`);
}

// ---------- E. ketahanan: 12 mobil, 20 menit ----------
{
  console.log('\nE. Ketahanan: 12 mobil, 20 menit waktu game');
  let worst = 0, crashes = 0, respawns = 0, overtakes = 0, parked = 0, unstuck = 0, maxOver = 0, wrong = 0;
  for (const seed of [21, 22, 23]) {
    const w = world({ count: 12, seed }), { sys } = w; const still = sys.cars.map(() => 0);
    w.run(1200, (dt) => { sys.cars.forEach((v, i) => {
      const tr = v.tr, legit = tr.bay || tr.reason === 'red' || tr.reason === 'park';
      still[i] = v.v < 0.1 && !legit ? still[i] + dt : 0; worst = Math.max(worst, still[i]);
      if (tr.state === 'lane' && !tr.bay && !tr.overtake && Math.abs(sys.proj(tr.lane, v.pos.x, v.pos.z)[1]) > 0.6) wrong++;
    }); });
    maxOver = Math.max(maxOver, overlapNow(sys));
    crashes += sys.stats.crashes; respawns += sys.stats.respawns; overtakes += sys.stats.overtakes; parked += sys.stats.parked; unstuck += sys.stats.unstuck;
  }
  check('tidak ada mobil yang macet lama', worst < 30, `berhenti tanpa alasan sah paling lama ${worst.toFixed(1)} dtk (3 × 20 menit)`);
  check('mobil tetap di lajurnya', wrong === 0, `${wrong} kali keluar lajur di luar menyalip/parkir`);
  console.log(`   catatan: tabrakan ${crashes}, muncul lagi ${respawns}, menyalip ${overtakes}, parkir ${parked}, dipindah karena macet ${unstuck}, tumpang tindih di akhir ${maxOver}`);
  results.push(maxOver === 0);
}
// ---------- F. kecepatan mengikuti kelas jalan (Tahap 4a) ----------
{
  console.log('\nF. Kecepatan mengikuti kelas jalan');
  const classes = net.classes, seen = {};
  for (const [name, cls] of Object.entries(classes)) {
    const RE2 = RE.map((e) => ({ ...e, cls: name, speed: cls.speed_mps }));
    const w = world({ count: 6, seed: 5, parkChance: 0, RE: RE2 }), { sys } = w; let top = 0, over = 0, total = 0;
    w.run(10);                                                            // pemanasan: mobil muncul dengan kecepatan awal, lalu menyesuaikan diri
    w.run(120, (dt) => { for (const v of sys.cars) if (v.tr.state === 'lane' && !v.tr.bay) { total += dt; if (v.v > cls.speed_mps + 0.05) over += dt; else top = Math.max(top, v.v); } });
    seen[name] = top;
    check(`kelas ${name}: mencapai ${cls.speed_mps} m/dtk dan hampir tidak pernah melampauinya`, top >= cls.speed_mps - 0.6 && over / total < 0.02, `tertinggi sesuai batas ${top.toFixed(2)} m/dtk; di atas batas ${(100 * over / total).toFixed(2)} % waktu (mobil muncul ulang melambat dulu)`);
  }
  check('urutan kecepatan boulevard > collector > local', seen.boulevard > seen.collector && seen.collector > seen.local, Object.entries(seen).map(([k, v]) => k + ' ' + v.toFixed(1)).join(', '));
}
const bad = results.filter((r) => !r).length;
console.log(bad ? `\nADA ${bad} PEMERIKSAAN GAGAL` : '\nSemua pemeriksaan lolos.');
process.exit(bad ? 1 : 0);
