// Loader sederhana untuk dialog Bram (Bram's Money Corner, Pasar District / Harbor Market).
// Membaca bram_dialogues.json (via fetch, dengan fallback salinan tertanam untuk file://) dan
// menampilkan satu dialog_id (D01-D50) sebagai 4 baris percakapan You/Bram, dalam dua bahasa.
//
// CATATAN INTEGRASI: file ini BELUM dipanggil dari index.html. "Bram" dan "Bram's Money Corner"
// belum ada di PLAN.md (yang mendata semua tempat dan NPC resmi game ini), jadi dia belum
// dipasang sebagai NPC atau titik interior sungguhan di Harbor Market. Loader ini berdiri sendiri
// supaya bisa diuji dan dipakai (mis. lewat bram-dialog-viewer.html) tanpa mengarang NPC/objek baru
// di dunia 3D. Lihat laporan tugas untuk rincian.
//
// Pemakaian:
//   const loader = await BramDialogLoader.load('bram_dialogues.json');
//   loader.get('D01')        → { dialog_id, judul, bab, lines: [{speaker, text_en, text_id}, ...] }
//   loader.list()            → [{dialog_id, judul, bab}, ...] urut D01..D50
//   loader.render(container, 'D05')  → menulis dialog ke satu elemen DOM (opsional, hanya di browser)
(function (root) {
  'use strict';

  function group(rows) {
    const byId = new Map();
    for (const r of rows) {
      if (!byId.has(r.dialog_id)) byId.set(r.dialog_id, { dialog_id: r.dialog_id, judul: r.judul, bab: r.bab, lines: [] });
      byId.get(r.dialog_id).lines.push({ id: r.id, speaker: r.speaker, text_en: r.text_en, text_id: r.text_id });
    }
    return byId;
  }

  function makeLoader(rows) {
    const byId = group(rows);
    const order = [...byId.keys()].sort((a, b) => +a.slice(1) - +b.slice(1));
    return {
      rows,
      get(dialogId) { return byId.get(dialogId) || null; },
      list() { return order.map((k) => { const d = byId.get(k); return { dialog_id: d.dialog_id, judul: d.judul, bab: d.bab }; }); },
      byBab(bab) { return order.filter((k) => byId.get(k).bab === bab).map((k) => byId.get(k)); },
      render(container, dialogId) {       // tampilan teks sederhana (dua bahasa); hanya di browser
        const d = this.get(dialogId);
        if (!container) return d;
        if (!d) { container.textContent = `Dialog "${dialogId}" tidak ditemukan.`; return null; }
        const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
        container.innerHTML = `<h3>${esc(d.dialog_id)} · ${esc(d.judul)}</h3><p class="bab">${esc(d.bab)}</p>` +
          d.lines.map((l) => `<div class="line ${l.speaker === 'You' ? 'you' : 'bram'}"><b>${esc(l.speaker)}:</b> ${esc(l.text_en)}<br><span class="id">${esc(l.text_id)}</span></div>`).join('');
        return d;
      },
    };
  }

  async function load(url) {
    url = url || 'data/stories/bram_dialogues.json';
    try {
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return makeLoader(await r.json());
    } catch (e) {
      // fallback untuk file:// (browser memblokir fetch file lokal): salinan tertanam di halaman, kalau ada
      if (typeof document !== 'undefined') {
        const el = document.getElementById('bramDialoguesFallback');
        if (el) { try { return makeLoader(JSON.parse(el.textContent)); } catch (_) {} }
      }
      throw e;
    }
  }

  const api = { load, makeLoader };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.BramDialogLoader = api;
})(typeof window !== 'undefined' ? window : globalThis);
