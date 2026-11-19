// Memeriksa content/reading.json terhadap vocab.json (Fase 3a).
// Aturan: cerita hanya memakai (1) kata tempat "library" di vocab.json, (2) kata fungsi, (3) daftar kecil kata dasar
// di bawah ini, dan (4) nama penduduk. Kata di luar keempat kelompok itu dilaporkan sebagai MASALAH.
// Juga memeriksa new_words di "seed_dialogs" content/dialog.json: id harus ada di vocab.json untuk tempat dialognya.
// Jalankan dari folder proyek:  node tools/check-reading.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const vocab = JSON.parse(fs.readFileSync(path.join(root, 'data/config/vocab.json'), 'utf8'));
const reading = JSON.parse(fs.readFileSync(path.join(root, 'content', 'reading.json'), 'utf8'));
const dialog = JSON.parse(fs.readFileSync(path.join(root, 'content', 'dialog.json'), 'utf8'));

const FUNCTION = ('the a an this that these those my your his her its our their some any no every each all both many much more most few ' +
  'i you he she it we they me him us them who what which when where why how there here someone nobody something ' +
  'is are am was were be been being has have had do does did will would can could should must may might ' +
  'in on at to for of with from by about after before under over into near between behind during until than as like back away ' +
  'and but or so because if then while also too very not never always often now today again still just only already soon later ' +
  'one two three four five six seven eight nine ten first second last next same other s').split(' ');
// Kata dasar (bukan kata fungsi murni). Dipakai seperlunya supaya kalimat tetap wajar; dilaporkan di CATATAN.md.
const BASIC = ('read reads reading write writes written say says show look looks find finds found sit turn put puts go goes went come comes came give gives ' +
  'want wants wanted need like love know think ask start starts finish ' +
  'book day week time people person friend student reader readers word town sea home question story text dollars ' +
  'good new old real true clear quiet long short slow little sad sorry different best beautiful open closed thank').split(' ');
const NAMES = ['maya', 'kiki', 'sam', 'jordan'];

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function matcher(place) {
  const pats = vocab.filter((w) => w.place === place).map((w) => {
    const parts = w.word.toLowerCase().split(' ').map(esc), infl = '(?:s|es|d|ed|ing)?';
    return { w, len: w.word.length, src: parts.length === 1 ? parts[0] + infl : parts[0] + infl + '\\s+' + parts.slice(1, -1).map((p) => p + '\\s+').join('') + parts[parts.length - 1] + infl };
  }).sort((a, b) => b.len - a.len);
  return new RegExp('\\b(?:' + pats.map((p) => p.src).join('|') + ')\\b', 'gi');
}

let problems = 0;
const basicUsed = new Set();
for (const st of reading.stories) {
  const re = matcher(st.place);
  const chunks = [st.title_en, ...st.text, ...st.questions.flatMap((q) => [q.q_en, ...q.choices.map((c) => c.text_en)])];
  const vocabHits = new Set(), unknown = new Set();
  let nWords = 0, nVocab = 0;
  for (const chunk of chunks) {
    const rest = chunk.replace(re, (m) => { vocabHits.add(m.toLowerCase()); nVocab += m.split(/\s+/).length; nWords += m.split(/\s+/).length; return ' '; });
    for (const tok of rest.toLowerCase().match(/[a-z]+(?:-[a-z]+)*/g) || []) {
      nWords++;
      if (FUNCTION.includes(tok) || NAMES.includes(tok)) continue;
      if (BASIC.includes(tok)) { basicUsed.add(tok); continue; }
      unknown.add(tok);
    }
  }
  if (!st.questions.length) {               // bacaan bebas tanpa soal (cerita 6–8): kosakata tidak dibatasi, hanya dilaporkan
    console.log(`${st.id} (${st.level}): ${nWords} kata, bacaan tanpa soal · ${unknown.size} kata di luar daftar (info, bukan masalah)`);
    continue;
  }
  const correct = st.questions.every((q) => q.choices.length === 3 && q.choices.filter((c) => c.correct).length === 1 && q.choices.every((c) => c.feedback_id));
  console.log(`${st.id} (${st.level}): ${nWords} kata, ${vocabHits.size} kata library berbeda (${Math.round(nVocab / nWords * 100)}% teks), 3 soal ${st.questions.length === 3 && correct ? 'OK' : 'BERMASALAH'}`);
  if (unknown.size) { problems += unknown.size; console.log('   MASALAH, kata di luar daftar:', [...unknown].join(', ')); }
  if (!(st.questions.length === 3 && correct)) problems++;
}
console.log(`Kata dasar (di luar library dan kata fungsi) yang dipakai: ${basicUsed.size}\n   ${[...basicUsed].sort().join(', ')}`);

const byId = Object.fromEntries(vocab.map((w) => [w.id, w]));
for (const d of dialog.seed_dialogs || []) {
  const ids = Object.values(d.nodes).flatMap((n) => n.choices.flatMap((c) => c.new_words || []));
  const bad = ids.filter((id) => !byId[id] || (d.words_from !== 'any' && byId[id].place !== d.place));
  const turns = Object.keys(d.nodes).length;
  const shape = Object.values(d.nodes).every((n) => n.choices.length === 3 && ['best', 'ok', 'rude'].every((r) => n.choices.filter((c) => c.rating === r).length === 1) && n.choices.every((c) => c.feedback_id && c.text_en && c.text_id));
  const nexts = Object.values(d.nodes).every((n) => n.choices.every((c) => c.next === 'end' || d.nodes[c.next]));
  console.log(`${d.dialog_id}: ${turns} giliran, ${new Set(ids).size} kata baru berbeda, bentuk ${shape && nexts ? 'OK' : 'BERMASALAH'}` + (bad.length ? `, new_words TIDAK COCOK: ${bad.join(', ')}` : ''));
  if (bad.length || !shape || !nexts) problems++;
}
console.log(problems ? `\nADA ${problems} MASALAH` : '\nSemua lolos.');
process.exit(problems ? 1 : 0);
