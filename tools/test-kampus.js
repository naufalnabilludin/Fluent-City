// Uji kampus Fluent University di browser (bukan Node): tempel ke konsol tab game di http://localhost:5174
// (JANGAN di 5173: itu simpanan pemain), atau jalankan lewat alat otomasi browser. Hasil: window.KAMPUS_RESULT.
// Menguji lewat jalur pemain: E di pintu, label benda (jarak ≤ 1,5 m), papan kata, papan penghormatan,
// dialog intro tiap NPC kampus dengan pilihan best/ok/rude, perubahan relasi, dan sapaan relasi_sapaan.
(async () => {
  const L = window.LINGO, $ = (id) => document.getElementById(id);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let t = 1000;
  const frames = (n = 6) => { for (let i = 0; i < n; i++) { t += 1 / 30; L.step(1 / 30, t, false); } };
  const key = async (code) => { window.dispatchEvent(new KeyboardEvent('keydown', { code, key: code.replace('Key', '').toLowerCase(), bubbles: true }));
    window.dispatchEvent(new KeyboardEvent('keyup', { code, key: code.replace('Key', '').toLowerCase(), bubbles: true })); frames(2); await sleep(30); };
  const until = async (fn, ms = 4000) => { const t0 = Date.now(); while (!fn()) { if (Date.now() - t0 > ms) return false; frames(3); await sleep(40); } return true; };
  const put = (x, z, face) => { L.P.pos.set(x, 0, z); L.P.vel.set(0, 0, 0); L.P.face = face; L.cam.yaw = face; L.cam.snap = true; frames(4); };
  const errors = [];
  const onErr = (e) => errors.push(String(e.message || e.reason || e));
  window.addEventListener('error', onErr); window.addEventListener('unhandledrejection', onErr);
  const origErr = console.error; console.error = (...a) => { errors.push(a.map(String).join(' ')); origErr.apply(console, a); };

  // mulai permainan (simpanan baru di port uji)
  if ($('ovGo') && !$('overlay').hidden) $('ovGo').click();
  await sleep(300); if (L.ann && L.ann.open) L.closeAnnouncement();
  await until(() => L.ui.mode === 'play', 5000);
  const R = { buildings: [], npcs: [], errors };

  for (const [k, B] of Object.entries(L.CAMPUS_BLD)) {
    const r = { key: k, name: B.name, enter: false, objects: 0, labels: [], word: null, board: 0, honorOut: false, honorIn: false, exit: false, notes: [] };
    R.buildings.push(r);
    const din = L.DOORS.find((d) => d.id === k + '_in'), dout = L.DOORS.find((d) => d.id === k + '_out');
    // papan penghormatan di luar
    const hb = L.interiorBoards.filter((b) => b.place === k && b.kind === 'honor');
    const hOut = hb.find((b) => Math.abs(b.x) < 400), hIn = hb.find((b) => Math.abs(b.x) >= 400);
    const faceTo = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);
    // pintu luar: berdiri di titik muncul saat keluar, menghadap pintu
    put(dout.to[0], dout.to[1], faceTo(dout.to[0], dout.to[1], din.x, din.z));
    await until(() => L.activeDoor === din, 2000);
    if (L.activeDoor !== din) r.notes.push('pintu luar tidak aktif');
    // papan penghormatan luar (sebelum masuk); titik baca 0,85 m di depan papan → hadap ke dinding fasad
    if (hOut) {
      put(hOut.x + hOut.nx * 0.9, hOut.z + hOut.nz * 0.9, Math.atan2(-hOut.nx, -hOut.nz));     // 0,9 m di depan papan, menghadap papan
      await until(() => L.activeBoard === hOut, 1500);
      if (L.activeBoard === hOut) { await key('KeyE'); r.honorOut = !$('board').hidden && $('boardList').textContent.includes(hOut.honor.name) && $('boardList').textContent.includes(hOut.honor.text); await key('KeyE'); }
      else r.notes.push('papan penghormatan luar tidak aktif');
      put(dout.to[0], dout.to[1], faceTo(dout.to[0], dout.to[1], din.x, din.z));
      await until(() => L.activeDoor === din, 2000);
    }
    await key('KeyE');
    r.enter = await until(() => L.P.inside === k && L.ui.mode === 'play', 6000);
    if (!r.enter) { r.notes.push('gagal masuk'); continue; }
    // 10 benda berlabel: cari posisi berdiri yang memunculkan label benda itu
    const objs = L.interiorObjects.filter((o) => o.place === k);
    for (const o of objs) {
      let ok = false;
      for (const rad of [0.7, 1.0, 1.3]) {
        for (let a = 0; a < 16 && !ok; a++) {
          const ang = a * Math.PI / 8, x = o.x + Math.sin(ang) * rad, z = o.z + Math.cos(ang) * rad;
          put(x, z, ang + Math.PI); frames(3);
          if (Math.hypot(L.P.pos.x - x, L.P.pos.z - z) > 0.05) continue;     // terdorong tabrakan = tidak bisa berdiri di situ
          if (L.vocabNear === o && $('vocabPanel').classList.contains('on')) {
            const w = L.vocabFor(o); ok = $('vpWord').textContent === w.word && $('vpMeaning').textContent === w.meaning_id && $('vpExEn').textContent === w.example_en;
            if (ok) r.labels.push(`${o.anchor}=${w.word}`);
          }
        }
        if (ok) break;
      }
      if (ok) r.objects++; else r.notes.push('label tidak muncul: ' + o.anchor);
    }
    // baca satu kata (tombol Dengar di panel label; speechSynthesis boleh diam di browser uji)
    const last = objs[objs.length - 1];
    if (L.vocabNear) { const w = L.vocabFor(L.vocabNear); r.word = `${w.word} · ${w.meaning_id} · “${w.example_en}”`; try { L.hearVocab(); } catch (e) { r.notes.push('hearVocab: ' + e.message); } }
    // papan kata (50 kata) dengan E
    const vb = L.interiorBoards.find((b) => b.place === k && !b.kind);
    {
      const R0 = L.INTERIOR[k], nx = vb.x < R0.x - 9 ? 1 : 0, nz = vb.z > R0.z + 6 ? -1 : 0;
      put(vb.x + nx * 1.0, vb.z + nz * 1.0, Math.atan2(-nx, -nz));
      await until(() => L.activeBoard === vb, 1500);
      if (L.activeBoard === vb) { await key('KeyE'); r.board = $('board').hidden ? 0 : $('boardList').querySelectorAll('.vrow').length; await key('KeyE'); }
      else r.notes.push('papan kata tidak aktif');
    }
    // papan penghormatan di dalam (dinding selatan, dekat pintu)
    if (hIn) {
      put(hIn.x + hIn.nx * 0.9, hIn.z + hIn.nz * 0.9, Math.atan2(-hIn.nx, -hIn.nz));
      await until(() => L.activeBoard === hIn, 1500);
      if (L.activeBoard === hIn) { await key('KeyE'); r.honorIn = !$('board').hidden && $('boardList').textContent.includes(hIn.honor.name) && $('boardList').textContent.includes(hIn.honor.text); await key('KeyE'); }
      else r.notes.push('papan penghormatan dalam tidak aktif');
    }
    // keluar
    put(din.to[0], din.to[1], 0);
    await until(() => L.activeDoor === dout, 2000);
    await key('KeyE');
    r.exit = await until(() => L.P.inside === null && L.ui.mode === 'play', 6000) && Math.hypot(L.P.pos.x - dout.to[0], L.P.pos.z - dout.to[1]) < 0.3;
  }

  // NPC kampus: intro dengan best, lalu ulang dengan ok, lalu rude (aturan B), sapaan per tingkat relasi
  for (const d of L.CAMPUS_NPCS) {
    const n = L.NPCS.find((x) => x.id === d.id), r = { id: d.id, name: n && n.name, runs: [], greet: [], notes: [] };
    R.npcs.push(r);
    if (!n) { r.notes.push('NPC tidak ada'); continue; }
    const din = L.DOORS.find((x) => x.id === d.key + '_in');
    for (const rating of ['best', 'ok', 'rude']) {
      // masuk lewat pintu bila belum di dalam
      if (L.P.inside !== d.key) { const dout = L.DOORS.find((x) => x.id === d.key + '_out'); put(dout.to[0], dout.to[1], Math.atan2(din.x - dout.to[0], din.z - dout.to[1])); await until(() => L.activeDoor === din, 2000); await key('KeyE'); await until(() => L.P.inside === d.key && L.ui.mode === 'play', 6000); }
      put(n.x, n.z + 1.75, Math.PI);
      await until(() => L.activeNpc === n, 2000);
      if (L.activeNpc !== n) { r.notes.push('NPC tidak aktif (' + rating + ')'); break; }
      // intro hanya sekali (once): untuk menguji ok dan rude, status NPC dikembalikan ke "belum kenal" (khusus uji);
      // ok dan rude mulai dari relasi 1 supaya penurunan terlihat (relasi tidak bisa di bawah 0)
      if (rating !== 'best') { const st = L.npcState(n.id); st.met = false; st.done = []; st.relasi = 1; delete L.save.missions[d.id + '_intro']; }
      const before = L.npcState(n.id).relasi;
      await key('KeyE');
      if (!L.dlg.active) { r.notes.push('dialog tidak terbuka (' + rating + ')'); break; }
      const run = { rating, conv: L.dlg.conv.id, turns: [], relasi: '' };
      for (let g = 0; g < 5 && L.dlg.active && L.dlg.phase === 'choose'; g++) {
        const node = L.dlg.conv.nodes[L.dlg.nodeId], i = node.choices.findIndex((c) => c.rating === rating);
        const npcLine = $('dlgSay').textContent;
        L.choose(i);
        run.turns.push({ npc: npcLine.slice(0, 60), pick: node.choices[i].text.slice(0, 50), fb: $('dlgFeedback').textContent.slice(0, 70) });
        L.advanceDialog();
      }
      for (let g = 0; g < 4 && L.dlg.active; g++) L.advanceDialog();
      if (L.dlg.active) L.closeDialog(false);
      run.relasi = `${before} → ${L.npcState(n.id).relasi}`;
      r.runs.push(run);
      frames(4); await until(() => L.ui.mode === 'play', 2000);
      if (rating === 'best') {                      // sesudah intro: E lagi → sapaan dari relasi_sapaan (tanpa pilihan)
        put(n.x, n.z + 1.75, Math.PI); await until(() => L.activeNpc === n, 2000); await key('KeyE');
        r.afterIntro = (L.dlg.active ? 'dialog ' + L.dlg.conv.id + ' · ' : 'toast · ') + (L.dlg.active ? $('dlgSay').textContent : ($('toast') ? $('toast').textContent : '')).slice(0, 90);
        for (let g = 0; g < 3 && L.dlg.active; g++) L.advanceDialog();
        if (L.dlg.active) L.closeDialog(false);
        frames(4); await until(() => L.ui.mode === 'play', 2000);
      }
    }
    for (const rel of [0, 2, 3]) { L.npcState(n.id).relasi = rel; r.greet.push(`${rel}: ${L.pilotGreetLine(n)}`); }
    L.npcState(n.id).relasi = 0;
  }
  console.error = origErr; window.removeEventListener('error', onErr); window.removeEventListener('unhandledrejection', onErr);
  window.KAMPUS_RESULT = R;
  console.log('[uji kampus] selesai', JSON.stringify(R).length);
})();
