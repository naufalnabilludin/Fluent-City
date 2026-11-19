/* ============================================================
   Jejak English — Level 2 (B1) content
   7 topik. Tiap topik: reading (narasi), roleplay, writing, vocab.
   ============================================================ */
window.TOPICS = [
{
  id:"t1", n:1, title:"Arriving in Pare", sub:"Sampai & menata diri", color:"#0F7A60",
  focus:"used to · as soon as · a few days",
  reading:{
    kind:"story", title:"The First Night",
    minutes:2,
    intro:"Cerita tentang malam pertama Naufal di Pare. Baca sekali untuk menangkap inti, lalu baca ulang sambil membuka kata yang bergaris.",
    lines:[
      "The bus arrived in Pare late at night, almost eleven o'clock.",
      "Naufal was tired after fourteen hours on the road, but he could not stop smiling.",
      "He had planned this trip for months, and now he was finally here.",
      "A man from the course was waiting at the station with a small sign that said \"English Camp\".",
      "\"You must be Naufal,\" the man said. \"Welcome. Let me take your bag.\"",
      "They walked through narrow streets. Even at night, Naufal could hear students practicing English on the terraces.",
      "The camp was a simple house with bunk beds and a shared kitchen.",
      "His roommate, a student from Medan, was already asleep.",
      "Naufal unpacked quietly. He used to feel nervous in new places, but tonight he felt calm.",
      "As soon as he lay down, he thought about his plan: speak every day, make mistakes, and not be afraid.",
      "Tomorrow the real work would begin. For now, he closed his eyes and listened to the quiet town."
    ],
    gloss:{
      "almost":"hampir","on the road":"dalam perjalanan","could not stop":"tidak bisa berhenti",
      "had planned":"sudah merencanakan","finally":"akhirnya","sign":"papan/tanda",
      "must be":"pasti (dugaan kuat)","narrow":"sempit","terraces":"teras-teras",
      "bunk beds":"ranjang susun","shared":"bersama/berbagi","roommate":"teman sekamar",
      "unpacked":"membongkar isi tas","used to":"dulu biasa/terbiasa","nervous":"gugup",
      "calm":"tenang","as soon as":"begitu/segera setelah","afraid":"takut","quiet":"sunyi"
    },
    grammar:{
      title:"used to — kebiasaan di masa lalu",
      body:"used to + kata kerja dasar untuk sesuatu yang dulu benar tapi sekarang tidak. Contoh: I used to feel nervous (dulu saya gugup, sekarang tidak). Beda dengan 'be used to' (terbiasa)."
    },
    qs:[
      {q:"Why couldn't Naufal stop smiling even though he was tired?",
       opts:["He had planned the trip for months and finally arrived","The bus was comfortable","He met an old friend","It was his birthday"],
       why:"Teks bilang 'He had planned this trip for months, and now he was finally here.'"},
      {q:"What does 'He used to feel nervous in new places' tell us?",
       opts:["He felt nervous before, but not tonight","He is always nervous","He will be nervous tomorrow","He never feels nervous"],
       why:"'used to' = dulu biasa begitu. Kalimatnya dilanjut 'but tonight he felt calm'."},
      {q:"What is Naufal's plan, based on the last lines?",
       opts:["Speak daily, make mistakes, and not be afraid","Study grammar books all day","Go home quickly","Avoid talking to people"],
       why:"'speak every day, make mistakes, and not be afraid.'"}
    ]
  },
  roleplay:[
    {id:"t1r1", title:"Meeting your roommate",
     setup:"Pagi pertama di camp. Teman sekamarmu bangun dan menyapamu. Perkenalkan dirimu: nama, asal, dan kenapa kamu belajar bahasa Inggris di Pare.",
     firstLine:"Oh, hey! You arrived last night, right? I'm Dimas, from Medan. What's your name?",
     goal:"Perkenalkan diri, sebutkan asal (Serang/Banten), dan satu alasan belajar Inggris.",
     rubric:"Menyebutkan nama, asal, dan alasan belajar. Bonus jika menanyakan balik sesuatu ke Dimas."},
    {id:"t1r2", title:"Asking about the camp",
     setup:"Kamu belum tahu rutinitas camp. Tanyakan ke Dimas tentang jadwal: kapan kelas mulai, di mana makan, dan apa aturan 'English area'.",
     firstLine:"So, is this your first time in Pare? Ask me anything, I've been here three weeks.",
     goal:"Ajukan minimal dua pertanyaan tentang kehidupan di camp.",
     rubric:"Mengajukan setidaknya dua pertanyaan yang relevan dan sopan tentang rutinitas camp."}
  ],
  writing:{
    id:"t1w", title:"Your first night",
    prompt:"Write 3-4 sentences about arriving somewhere new (Pare, or any trip). How did you feel? What did you do first?",
    hint:"Pakai past tense: arrived, felt, unpacked. Coba selipkan 'as soon as' atau 'used to'.",
    starters:["When I arrived, I felt…","The first thing I did was…","As soon as I…"]
  },
  vocab:{
    title:"Connectors: waktu & urutan",
    note:"Kata sambung waktu membuat ceritamu mengalir, bukan kalimat-kalimat terputus.",
    items:[
      {en:"as soon as", tr:"begitu / segera setelah", ex:"As soon as I arrived, I unpacked my bag.", exTr:"Begitu sampai, saya membongkar tas."},
      {en:"after that", tr:"setelah itu", ex:"I ate dinner. After that, I went to sleep.", exTr:"Saya makan malam. Setelah itu, saya tidur."},
      {en:"used to", tr:"dulu biasa", ex:"I used to feel shy, but now I speak more.", exTr:"Dulu saya pemalu, sekarang lebih berani bicara."},
      {en:"at first", tr:"pada awalnya", ex:"At first it was hard, but it got easier.", exTr:"Awalnya sulit, tapi jadi lebih mudah."},
      {en:"finally", tr:"akhirnya", ex:"After a long trip, I finally arrived.", exTr:"Setelah perjalanan panjang, akhirnya saya tiba."},
      {en:"a few days", tr:"beberapa hari", ex:"I will rest for a few days first.", exTr:"Saya akan istirahat beberapa hari dulu."}
    ]
  }
},
{
  id:"t2", n:2, title:"New Friends", sub:"Kenalan & obrolan ringan", color:"#A85F0F",
  focus:"small talk · both · neither · so do I",
  reading:{
    kind:"story", title:"The Terrace Talk",
    minutes:2,
    intro:"Naufal mulai mengenal teman-teman sekelasnya. Perhatikan bagaimana mereka menemukan kesamaan.",
    lines:[
      "After class, the students often sat together on the terrace.",
      "Naufal found it easy to talk to them, even with his simple English.",
      "There was a girl named Sari who wanted to work abroad as a nurse.",
      "\"I love reading,\" Naufal said. \"So do I!\" Sari replied, surprised.",
      "They talked about books, and the conversation never stopped.",
      "A boy from Papua, Yan, joined them with three cups of coffee.",
      "\"Neither of us can sleep without coffee,\" he laughed, pointing at his friend.",
      "Naufal noticed something interesting.",
      "At home, he was usually the quiet one, listening more than talking.",
      "But here, everyone was a beginner, so nobody was afraid of mistakes.",
      "Both the shy students and the confident ones made funny errors, and they just laughed together.",
      "That evening, Naufal realized that making friends in English was not about perfect grammar.",
      "It was about being curious and asking real questions."
    ],
    gloss:{
      "often":"sering","even with":"bahkan dengan","abroad":"di luar negeri","nurse":"perawat",
      "so do I":"saya juga (begitu)","replied":"menjawab","surprised":"terkejut",
      "joined":"bergabung","neither of us":"kami berdua tidak","pointing at":"menunjuk ke arah",
      "noticed":"memperhatikan","the quiet one":"yang pendiam","beginner":"pemula",
      "confident":"percaya diri","errors":"kesalahan","realized":"menyadari","curious":"penasaran"
    },
    grammar:{
      title:"so do I / neither do I — menyatakan kesamaan",
      body:"Setuju dengan kalimat positif: 'I love coffee.' → 'So do I.' Setuju dengan kalimat negatif: 'I can't sleep.' → 'Neither can I.' Kata kerja bantu (do/can/am) menyesuaikan kalimat pertama."
    },
    qs:[
      {q:"Why was Naufal more talkative in Pare than at home?",
       opts:["Everyone was a beginner, so nobody feared mistakes","The class was very small","He drank a lot of coffee","The teacher forced him"],
       why:"'everyone was a beginner, so nobody was afraid of mistakes.'"},
      {q:"When Naufal said 'I love reading,' Sari answered 'So do I.' What did she mean?",
       opts:["She loves reading too","She does not read","She reads only at night","She prefers writing"],
       why:"'So do I' = saya juga (menyatakan kesamaan untuk kalimat positif)."},
      {q:"What did Naufal realize about making friends in English?",
       opts:["It's about being curious and asking real questions","It's about perfect grammar","It's about speaking fast","It's impossible for beginners"],
       why:"'not about perfect grammar. It was about being curious and asking real questions.'"}
    ]
  },
  roleplay:[
    {id:"t2r1", title:"Finding something in common",
     setup:"Kamu duduk dengan teman baru di teras. Cari satu kesamaan dengannya (hobi, makanan, atau asal). Pakai 'So do I' atau 'Me too' saat menemukan kesamaan.",
     firstLine:"I really like photography. On weekends I walk around and take photos of old buildings. How about you — what do you like to do?",
     goal:"Temukan dan tanggapi satu kesamaan, lalu ajukan satu pertanyaan lanjutan.",
     rubric:"Menanggapi dengan menyebut hobi/minat sendiri, menunjukkan kesamaan atau perbedaan, dan bertanya balik."},
    {id:"t2r2", title:"Small talk over coffee",
     setup:"Jam istirahat. Buka obrolan ringan dengan seseorang yang baru kamu temui. Tanyakan sudah berapa lama dia di Pare dan bagaimana kelasnya.",
     firstLine:"Mind if I sit here? The other tables are full.",
     goal:"Mulai obrolan ringan dan buat percakapan mengalir minimal dua giliran.",
     rubric:"Membuka obrolan dengan ramah, mengajukan pertanyaan small talk yang wajar, menjaga percakapan tetap hidup."}
  ],
  writing:{
    id:"t2w", title:"A new friend",
    prompt:"Write 3-4 sentences introducing a friend (real or imagined). Who are they? What do you have in common?",
    hint:"Coba pakai 'Both of us…' atau 'We both like…'. Contoh: Both of us love reading.",
    starters:["I have a friend named…","Both of us…","One thing we have in common is…"]
  },
  vocab:{
    title:"Menyatakan kesamaan & perbedaan",
    note:"Pola ini membuat obrolanmu terdengar natural saat kenalan.",
    items:[
      {en:"so do I", tr:"saya juga (positif)", ex:"\"I like tea.\" \"So do I.\"", exTr:"\"Saya suka teh.\" \"Saya juga.\""},
      {en:"neither do I", tr:"saya juga tidak", ex:"\"I don't like crowds.\" \"Neither do I.\"", exTr:"\"Saya tidak suka keramaian.\" \"Saya juga tidak.\""},
      {en:"both of us", tr:"kami berdua", ex:"Both of us are from Banten.", exTr:"Kami berdua dari Banten."},
      {en:"in common", tr:"kesamaan", ex:"We have a lot in common.", exTr:"Kami punya banyak kesamaan."},
      {en:"as well", tr:"juga", ex:"I write, and I read a lot as well.", exTr:"Saya menulis, dan banyak membaca juga."},
      {en:"on the other hand", tr:"di sisi lain", ex:"I like cities. On the other hand, she prefers villages.", exTr:"Saya suka kota. Di sisi lain, dia lebih suka desa."}
    ]
  }
},
{
  id:"t3", n:3, title:"In the Classroom", sub:"Bahasa di kelas", color:"#2A63B8",
  focus:"Could you…? · I'm not sure · Do you mean…?",
  reading:{
    kind:"dialog", title:"A Question in Class",
    minutes:2,
    intro:"Dialog di kelas. Naufal belum paham sesuatu dan berani bertanya. Perhatikan cara sopan meminta penjelasan.",
    lines:[
      "Teacher: Okay, today we practice the past perfect. Any questions so far?",
      "Naufal: Sorry, could you explain that again? I'm not sure I understand.",
      "Teacher: Of course. We use 'had' plus the past participle for an action before another past action.",
      "Naufal: Do you mean like \"I had eaten before she arrived\"?",
      "Teacher: Exactly! That's a perfect example.",
      "Sari: Could you give us one more, please?",
      "Teacher: Sure. \"The bus had already left when we got to the station.\"",
      "Naufal: Ah, I see. So the first action finished first.",
      "Teacher: Right. Now, work in pairs and make two sentences each.",
      "Naufal: Can I ask you something? How do we say it in a question?",
      "Teacher: Good question. \"Had you finished before the class started?\"",
      "Naufal: Thank you. That's much clearer now."
    ],
    gloss:{
      "so far":"sampai sejauh ini","could you":"bisakah Anda (sopan)","explain":"menjelaskan",
      "I'm not sure":"saya kurang yakin","past participle":"bentuk ketiga kata kerja",
      "before":"sebelum","do you mean":"maksud Anda","exactly":"tepat sekali",
      "one more":"satu lagi","already":"sudah","got to":"tiba di","I see":"saya paham",
      "in pairs":"berpasangan","clearer":"lebih jelas"
    },
    grammar:{
      title:"Kalimat sopan untuk bertanya di kelas",
      body:"Could you explain that again? (lebih sopan dari 'Explain again'). I'm not sure I understand (mengaku belum paham dengan halus). Do you mean…? (memastikan pemahaman)."
    },
    qs:[
      {q:"What does Naufal say when he doesn't understand?",
       opts:["Could you explain that again? I'm not sure I understand","Explain it now","I know everything","Stop the class"],
       why:"Cara sopan: 'Could you explain that again? I'm not sure I understand.'"},
      {q:"Why does Naufal say 'Do you mean like...'?",
       opts:["To check his understanding with an example","To change the topic","To correct the teacher","To end the lesson"],
       why:"'Do you mean…?' dipakai untuk memastikan pemahaman dengan memberi contoh."},
      {q:"What is the past perfect used for?",
       opts:["An action that happened before another past action","An action in the future","An action happening now","A command"],
       why:"'an action before another past action' — penjelasan guru."}
    ]
  },
  roleplay:[
    {id:"t3r1", title:"Asking the teacher",
     setup:"Guru baru saja menjelaskan sesuatu yang belum kamu pahami. Minta penjelasan ulang dengan sopan, lalu konfirmasi pemahamanmu dengan sebuah contoh.",
     firstLine:"...and that's how we use the present perfect. Everyone clear? Good, let's move on.",
     goal:"Minta penjelasan ulang dengan sopan dan konfirmasi dengan satu contoh.",
     rubric:"Menggunakan permintaan sopan (Could you…/Sorry, I'm not sure), lalu memberi contoh untuk memastikan paham."},
    {id:"t3r2", title:"Group discussion",
     setup:"Diskusi kelompok. Topiknya: 'Is social media good or bad for students?' Beri pendapatmu dan satu alasan, lalu tanya pendapat temanmu.",
     firstLine:"Okay team, our topic is social media. I think it's bad because it wastes time. What do you think, Naufal?",
     goal:"Beri pendapat + alasan, lalu minta pendapat anggota lain.",
     rubric:"Menyatakan pendapat dengan alasan (I think… because…), dan mengundang pendapat orang lain."}
  ],
  writing:{
    id:"t3w", title:"Explain something",
    prompt:"Explain one small thing you learned recently (a grammar point, a word, a skill) in 3-4 sentences, as if teaching a friend.",
    hint:"Pakai 'For example' untuk memberi contoh. Mengajar orang lain adalah cara terbaik untuk ingat.",
    starters:["I recently learned that…","For example,…","It is useful because…"]
  },
  vocab:{
    title:"Bahasa kelas yang sopan",
    note:"Frasa ini bikin kamu berani bertanya tanpa terdengar menuntut.",
    items:[
      {en:"Could you repeat that?", tr:"Bisa diulang?", ex:"Sorry, could you repeat that?", exTr:"Maaf, bisa diulang?"},
      {en:"I'm not sure", tr:"saya kurang yakin", ex:"I'm not sure I understand this part.", exTr:"Saya kurang yakin paham bagian ini."},
      {en:"Do you mean…?", tr:"Maksud Anda…?", ex:"Do you mean the past tense?", exTr:"Maksud Anda past tense?"},
      {en:"What does … mean?", tr:"Apa arti …?", ex:"What does 'already' mean?", exTr:"Apa arti 'already'?"},
      {en:"In other words", tr:"dengan kata lain", ex:"In other words, we add -ed.", exTr:"Dengan kata lain, kita tambahkan -ed."},
      {en:"That makes sense", tr:"itu masuk akal", ex:"Ah, that makes sense now.", exTr:"Ah, sekarang masuk akal."}
    ]
  }
},
{
  id:"t4", n:4, title:"Around Town", sub:"Kehidupan sehari-hari", color:"#B9473A",
  focus:"Would you mind…? · directions · a bit of",
  reading:{
    kind:"story", title:"The Rented Bicycle",
    minutes:2,
    intro:"Naufal menyewa sepeda untuk keliling Pare. Sebuah masalah kecil terjadi.",
    lines:[
      "In Pare, almost everyone rents a bicycle to get around.",
      "Naufal rented one too, an old blue bike with a squeaky chain.",
      "On his second day, he wanted to find a laundry and a small shop.",
      "He stopped a local woman and asked, \"Excuse me, is there a laundry near here?\"",
      "\"Yes, go straight and turn left at the second corner,\" she said kindly.",
      "Naufal thanked her and rode off, but he turned at the wrong corner.",
      "After ten minutes, he was completely lost.",
      "He saw a food stall and decided to ask again, this time in slower English.",
      "The seller did not speak much English, so they used a mix of words and hand signs.",
      "\"Laundry? Ah, there,\" the man pointed, laughing.",
      "It turned out the laundry was just behind the first corner all along.",
      "Naufal bought a bit of fried tofu to thank the seller.",
      "Getting lost, he thought, was a good way to learn a new town."
    ],
    gloss:{
      "rents":"menyewa","get around":"berkeliling","squeaky":"berdecit","chain":"rantai",
      "laundry":"binatu/laundry","go straight":"lurus terus","turn left":"belok kiri",
      "corner":"belokan/sudut","kindly":"dengan ramah","rode off":"bersepeda pergi",
      "completely lost":"benar-benar tersesat","food stall":"warung makan","seller":"penjual",
      "hand signs":"bahasa isyarat tangan","pointed":"menunjuk","it turned out":"ternyata",
      "all along":"dari tadi","a bit of":"sedikit","fried tofu":"tahu goreng"
    },
    grammar:{
      title:"Menunjukkan arah",
      body:"Go straight (lurus), turn left/right (belok kiri/kanan), at the corner (di belokan), next to / in front of / behind (di samping/depan/belakang). Would you mind showing me? (sangat sopan)."
    },
    qs:[
      {q:"Why did Naufal get lost?",
       opts:["He turned at the wrong corner","The woman gave wrong directions","His bike broke down","He forgot the address"],
       why:"'he turned at the wrong corner.'"},
      {q:"How did he communicate with the food seller?",
       opts:["A mix of words and hand signs","Only in perfect English","He wrote a letter","He called a friend"],
       why:"'they used a mix of words and hand signs.'"},
      {q:"What was Naufal's conclusion about getting lost?",
       opts:["It's a good way to learn a new town","It's always a waste of time","He should never ask locals","Bikes are useless"],
       why:"'Getting lost… was a good way to learn a new town.'"}
    ]
  },
  roleplay:[
    {id:"t4r1", title:"Asking for directions",
     setup:"Kamu tersesat dan mencari warnet (internet café). Hentikan seseorang dengan sopan dan minta arah. Pastikan kamu mengulang arahnya untuk memastikan paham.",
     firstLine:"You look a little lost — can I help you find something?",
     goal:"Minta arah dengan sopan dan ulangi untuk konfirmasi.",
     rubric:"Membuka dengan sopan, menanyakan arah dengan jelas, dan mengulang arah untuk memastikan paham."},
    {id:"t4r2", title:"At the warung",
     setup:"Kamu di warung makan. Pesan makanan, tanya apakah pedas, dan minta tagihan. Penjual ramah tapi bahasa Inggrisnya terbatas — bicara pelan dan jelas.",
     firstLine:"Mas, mau makan apa? Oh — sorry, you want to order? We have rice, noodles, chicken...",
     goal:"Pesan makanan, tanya tingkat kepedasan, dan minta tagihan.",
     rubric:"Memesan dengan jelas, menanyakan detail (pedas/harga), dan menutup transaksi dengan sopan."}
  ],
  writing:{
    id:"t4w", title:"Give directions",
    prompt:"Write 3-4 sentences giving directions from your home to a nearby place (a shop, a mosque, a friend's house).",
    hint:"Pakai: go straight, turn left/right, it's next to…, you'll see…",
    starters:["From my house, go…","Then turn…","It's right next to…"]
  },
  vocab:{
    title:"Arah & permintaan sopan",
    note:"Dipakai tiap hari saat berkeliling kota baru.",
    items:[
      {en:"go straight", tr:"lurus terus", ex:"Go straight for two blocks.", exTr:"Lurus terus dua blok."},
      {en:"turn left / right", tr:"belok kiri / kanan", ex:"Turn right at the mosque.", exTr:"Belok kanan di masjid."},
      {en:"next to", tr:"di sebelah", ex:"The shop is next to the bank.", exTr:"Tokonya di sebelah bank."},
      {en:"across from", tr:"di seberang", ex:"It's across from the school.", exTr:"Itu di seberang sekolah."},
      {en:"Would you mind…?", tr:"Maukah Anda… (sopan)", ex:"Would you mind showing me?", exTr:"Maukah Anda menunjukkannya?"},
      {en:"a bit of", tr:"sedikit", ex:"Can I have a bit of chili?", exTr:"Boleh minta sedikit cabai?"}
    ]
  }
},
{
  id:"t5", n:5, title:"About Myself", sub:"Bercerita lebih dalam", color:"#6E48B0",
  focus:"used to vs now · because of · I've always wanted",
  reading:{
    kind:"story", title:"Why I Write",
    minutes:3,
    intro:"Naufal menceritakan latar belakangnya ke teman baru. Bacaan lebih panjang, tentang perjalanannya menjadi penulis.",
    lines:[
      "One night, the students shared their stories on the terrace.",
      "When it was Naufal's turn, he spoke slowly but honestly.",
      "\"I studied communication at university,\" he began.",
      "\"After that, I worked as a copywriter for a company.\"",
      "He explained that he used to write advertisements all day, selling products with clever words.",
      "It paid the bills, but something felt empty.",
      "\"I've always wanted to write something that matters,\" he said.",
      "Because of that feeling, he left the job a few months ago.",
      "Now he writes articles, helps a literacy community, and is building his own small business.",
      "\"It's harder and the money is less stable,\" he admitted, \"but I feel more alive.\"",
      "Sari asked why he came to Pare.",
      "\"I want to read books in English, not just translations,\" Naufal answered.",
      "\"And one day, I want to write for readers all over the world, not only in Indonesia.\"",
      "The others nodded. They understood that feeling well.",
      "Everyone at the camp was chasing a bigger version of their life.",
      "That, Naufal thought, was the real reason people came here."
    ],
    gloss:{
      "turn":"giliran","honestly":"dengan jujur","studied":"belajar/kuliah","communication":"ilmu komunikasi",
      "copywriter":"penulis iklan","advertisements":"iklan","clever":"cerdik","paid the bills":"menutup biaya hidup",
      "empty":"kosong/hampa","I've always wanted":"saya selalu ingin","matters":"berarti/penting",
      "because of":"karena","literacy community":"komunitas literasi","less stable":"kurang stabil",
      "admitted":"mengakui","more alive":"lebih hidup","translations":"terjemahan","nodded":"mengangguk","chasing":"mengejar"
    },
    grammar:{
      title:"used to (dulu) vs now (sekarang)",
      body:"Untuk membandingkan masa lalu dan sekarang: 'I used to write ads, but now I write articles.' Pola ini kuat untuk menceritakan perubahan hidupmu."
    },
    qs:[
      {q:"Why did Naufal leave his copywriting job?",
       opts:["He wanted to write something that matters","The company closed","He moved to another city","He was fired"],
       why:"'I've always wanted to write something that matters' — dan 'Because of that feeling, he left the job.'"},
      {q:"What does 'It paid the bills, but something felt empty' mean?",
       opts:["The job covered his costs but felt meaningless","The job was free","He had no money at all","He loved the job completely"],
       why:"'paid the bills' = cukup untuk hidup; 'felt empty' = terasa hampa."},
      {q:"Why did Naufal come to Pare, according to the story?",
       opts:["To read English books and write for the world","To find a new job","To take a holiday","To meet his family"],
       why:"'I want to read books in English… and one day, I want to write for readers all over the world.'"}
    ]
  },
  roleplay:[
    {id:"t5r1", title:"Telling your story",
     setup:"Giliranmu bercerita di teras. Ceritakan: apa yang dulu kamu kerjakan, apa yang kamu kerjakan sekarang, dan kenapa berubah. Pakai 'used to' dan 'now'.",
     firstLine:"So Naufal, we don't know much about you yet. What did you do before coming here?",
     goal:"Ceritakan masa lalu vs sekarang dengan alasan perubahan.",
     rubric:"Membandingkan dahulu dan sekarang (used to/now), memberi alasan perubahan, bercerita dalam beberapa kalimat yang nyambung."},
    {id:"t5r2", title:"Your dreams",
     setup:"Teman bertanya tentang mimpimu. Ceritakan satu tujuan besar dan kenapa itu penting bagimu. Pakai 'I've always wanted to…' atau 'My goal is to…'.",
     firstLine:"That's cool. And what about the future — what do you really want to do one day?",
     goal:"Jelaskan satu mimpi/tujuan dan alasannya.",
     rubric:"Menyatakan tujuan jangka panjang dengan jelas dan memberi alasan yang personal."}
  ],
  writing:{
    id:"t5w", title:"Then and now",
    prompt:"Write 4-5 sentences comparing your past and present. What did you use to do? What do you do now? What changed?",
    hint:"Struktur: I used to… / Now I… / The reason is…. Ini latihan menulis reflektif yang cocok untukmu sebagai penulis.",
    starters:["A few years ago, I used to…","Now I…","The biggest change is…"]
  },
  vocab:{
    title:"Bercerita tentang diri & sebab-akibat",
    note:"Connector sebab-akibat membuat ceritamu punya 'kenapa', bukan sekadar 'apa'.",
    items:[
      {en:"because of", tr:"karena (+ kata benda)", ex:"Because of that, I changed my job.", exTr:"Karena itu, saya ganti pekerjaan."},
      {en:"that's why", tr:"itulah sebabnya", ex:"I love stories. That's why I write.", exTr:"Saya suka cerita. Itulah kenapa saya menulis."},
      {en:"I've always wanted to", tr:"saya selalu ingin", ex:"I've always wanted to travel.", exTr:"Saya selalu ingin jalan-jalan."},
      {en:"end up", tr:"berakhir menjadi", ex:"I ended up working as a writer.", exTr:"Saya akhirnya jadi penulis."},
      {en:"turning point", tr:"titik balik", ex:"That trip was a turning point for me.", exTr:"Perjalanan itu titik balik bagi saya."},
      {en:"look back", tr:"melihat ke belakang", ex:"When I look back, I feel grateful.", exTr:"Saat menengok ke belakang, saya bersyukur."}
    ]
  }
},
{
  id:"t6", n:6, title:"What Do You Think?", sub:"Pendapat & alasan", color:"#13788C",
  focus:"although · however · in my opinion · on balance",
  reading:{
    kind:"dialog", title:"Phones in Class",
    minutes:3,
    intro:"Debat ringan di kelas tentang penggunaan HP. Perhatikan kata sambung yang menyatakan pendapat dan pertentangan.",
    lines:[
      "Teacher: Today's topic: should phones be allowed in class? Naufal, your opinion?",
      "Naufal: In my opinion, phones can be useful. We can look up words quickly.",
      "Sari: However, students also get distracted. They check social media instead of listening.",
      "Naufal: That's true. Although phones help us learn, they can also waste our time.",
      "Yan: I agree with Sari. In my experience, I study better without my phone.",
      "Teacher: Good points. So what is the solution?",
      "Naufal: Maybe we can use phones only for dictionaries, not for chatting.",
      "Sari: That sounds fair. On one hand we get the benefit, on the other hand we stay focused.",
      "Yan: However, who will check if people follow the rule?",
      "Naufal: Good question. Honestly, it depends on the student.",
      "Teacher: Exactly. On balance, the tool is not the problem — the habit is.",
      "Naufal: I never thought about it that way. That's a strong point."
    ],
    gloss:{
      "allowed":"diizinkan","in my opinion":"menurut saya","look up":"mencari (di kamus)",
      "however":"namun","distracted":"terganggu/teralihkan","instead of":"alih-alih",
      "although":"meskipun","waste":"membuang","in my experience":"dari pengalaman saya",
      "solution":"solusi","fair":"adil","on one hand":"di satu sisi","benefit":"manfaat",
      "focused":"fokus","it depends on":"itu tergantung pada","on balance":"secara keseluruhan",
      "habit":"kebiasaan","strong point":"poin yang kuat"
    },
    grammar:{
      title:"although vs however",
      body:"although menggabungkan dua ide dalam satu kalimat: 'Although phones help, they distract us.' however memisahkan dua kalimat: 'Phones help. However, they distract us.' Keduanya menunjukkan pertentangan."
    },
    qs:[
      {q:"What is the teacher's final point?",
       opts:["The tool isn't the problem — the habit is","Phones should be banned forever","Students never follow rules","Phones are always good"],
       why:"'On balance, the tool is not the problem — the habit is.'"},
      {q:"How does Naufal use 'although' correctly?",
       opts:["Although phones help us learn, they can waste time","Although. Phones help us.","I although like phones","Phones although help"],
       why:"although menggabungkan dua ide bertentangan dalam satu kalimat."},
      {q:"What compromise do they reach?",
       opts:["Use phones only for dictionaries, not chatting","Ban all phones","Allow phones for everything","Remove the teacher"],
       why:"'use phones only for dictionaries, not for chatting.'"}
    ]
  },
  roleplay:[
    {id:"t6r1", title:"Give your opinion",
     setup:"Topik diskusi: 'Is it better to learn English in a class or alone?' Beri pendapatmu, satu alasan, dan akui satu sisi lawannya pakai 'although' atau 'however'.",
     firstLine:"Here's today's question: is it better to learn in a class, or study alone at home? What's your take?",
     goal:"Nyatakan pendapat, beri alasan, dan akui sisi sebaliknya.",
     rubric:"Menyatakan pendapat jelas (In my opinion…), memberi alasan, dan mengakui pandangan lain dengan although/however."},
    {id:"t6r2", title:"Disagreeing politely",
     setup:"Temanmu berpendapat 'Social media is a waste of time for everyone.' Kamu tidak sepenuhnya setuju. Tidak setuju dengan sopan dan beri pandangan seimbang.",
     firstLine:"Honestly, I think social media is just a total waste of time. Nobody learns anything useful from it. Right?",
     goal:"Tidak setuju dengan sopan dan beri pandangan seimbang.",
     rubric:"Menyatakan ketidaksetujuan dengan sopan (I see your point, but…), dan memberi sudut pandang seimbang dengan alasan."}
  ],
  writing:{
    id:"t6w", title:"Your opinion",
    prompt:"Pick a topic you care about (reading, remote work, city vs village). Write 4-5 sentences: your opinion, one reason, and one counterpoint using 'although' or 'however'.",
    hint:"Struktur opini yang matang: In my opinion… + alasan + Although/However… + kesimpulan.",
    starters:["In my opinion,…","One reason is that…","However, some people say…"]
  },
  vocab:{
    title:"Connector pendapat & pertentangan (B1)",
    note:"Ini yang membedakan bahasa Inggris pemula dari menengah: kemampuan membandingkan ide.",
    items:[
      {en:"in my opinion", tr:"menurut saya", ex:"In my opinion, reading helps a lot.", exTr:"Menurut saya, membaca sangat membantu."},
      {en:"although", tr:"meskipun", ex:"Although it's hard, I enjoy it.", exTr:"Meskipun sulit, saya menikmatinya."},
      {en:"however", tr:"namun", ex:"It's fun. However, it takes time.", exTr:"Ini seru. Namun, butuh waktu."},
      {en:"on the other hand", tr:"di sisi lain", ex:"On the other hand, it can be tiring.", exTr:"Di sisi lain, bisa melelahkan."},
      {en:"it depends on", tr:"tergantung pada", ex:"It depends on the person.", exTr:"Tergantung orangnya."},
      {en:"on balance", tr:"secara keseluruhan", ex:"On balance, I think it's worth it.", exTr:"Secara keseluruhan, saya rasa sepadan."}
    ]
  }
},
{
  id:"t7", n:7, title:"Looking Back", sub:"Refleksi & cerita masa lalu", color:"#A63B61",
  focus:"storytelling · past perfect · one of the best",
  reading:{
    kind:"story", title:"The Last Week",
    minutes:3,
    intro:"Minggu terakhir Naufal di Pare. Dia menengok kembali apa yang sudah berubah. Bacaan paling panjang — gabungan semua yang sudah kamu pelajari.",
    lines:[
      "By the last week, Pare felt like home.",
      "Naufal had arrived three months earlier as a quiet, nervous student.",
      "Now, he could hold a conversation for twenty minutes without panicking.",
      "He remembered his first night, when he had been too shy to say more than his name.",
      "A lot had changed since then.",
      "On the final evening, the students organized a small farewell dinner.",
      "They cooked together, told jokes in English, and laughed at their old mistakes.",
      "Sari was leaving for a hospital job, and Yan was returning to Papua to teach.",
      "\"Do you remember when you got lost on your bike?\" Yan asked, grinning.",
      "\"How could I forget,\" Naufal laughed. \"That was one of the best lessons I had here.\"",
      "He realized the biggest change was not his grammar or vocabulary.",
      "It was his confidence.",
      "He no longer waited for the perfect sentence before speaking.",
      "He just spoke, fixed his mistakes, and kept going.",
      "On the bus home, Naufal opened his notebook and started to write.",
      "This time, for the first time, he wrote the whole page in English."
    ],
    gloss:{
      "by the last week":"menjelang minggu terakhir","had arrived":"telah tiba","hold a conversation":"menjaga percakapan",
      "panicking":"panik","too shy to":"terlalu malu untuk","had changed":"telah berubah",
      "since then":"sejak saat itu","organized":"mengadakan","farewell":"perpisahan",
      "jokes":"lelucon","grinning":"menyeringai","how could I forget":"mana mungkin saya lupa",
      "one of the best":"salah satu yang terbaik","confidence":"percaya diri","no longer":"tidak lagi",
      "fixed":"memperbaiki","kept going":"terus melaju","notebook":"buku catatan","whole page":"satu halaman penuh"
    },
    grammar:{
      title:"Past perfect dalam bercerita",
      body:"had + past participle untuk kejadian yang lebih dulu dari masa lalu lain. 'He remembered his first night, when he had been too shy.' Berguna untuk bercerita dengan dua lapis waktu."
    },
    qs:[
      {q:"According to Naufal, what was his biggest change?",
       opts:["His confidence","His grammar only","His vocabulary only","His accent"],
       why:"'the biggest change was not his grammar or vocabulary. It was his confidence.'"},
      {q:"What does 'He no longer waited for the perfect sentence' mean?",
       opts:["He spoke without fear of mistakes","He stopped speaking","He only spoke perfectly","He waited longer than before"],
       why:"'He just spoke, fixed his mistakes, and kept going.'"},
      {q:"Why is writing the whole page in English significant at the end?",
       opts:["It shows how far he had come","He had no paper before","It was a school rule","He forgot Indonesian"],
       why:"'for the first time, he wrote the whole page in English' — menunjukkan kemajuannya."}
    ]
  },
  roleplay:[
    {id:"t7r1", title:"Share a memory",
     setup:"Ceritakan satu kenangan yang berkesan (perjalanan, pengalaman, momen penting). Gunakan past tense dan buat ceritanya punya awal, tengah, dan akhir.",
     firstLine:"We've got time before the bus comes. Tell me about a trip or experience you'll never forget.",
     goal:"Ceritakan satu kenangan dengan alur awal-tengah-akhir.",
     rubric:"Bercerita dengan past tense yang runtut, punya alur jelas, dan detail yang hidup."},
    {id:"t7r2", title:"What you've learned",
     setup:"Momen refleksi. Ceritakan apa yang berubah dari dirimu setelah sebuah pengalaman (belajar, bekerja, bepergian). Bandingkan dirimu dulu dan sekarang.",
     firstLine:"So, looking back at everything — how are you different now compared to before?",
     goal:"Refleksikan perubahan diri, bandingkan dulu vs sekarang.",
     rubric:"Membandingkan diri dulu dan sekarang dengan jelas, memberi contoh konkret perubahannya."}
  ],
  writing:{
    id:"t7w", title:"A memorable experience",
    prompt:"Write 5-6 sentences about a memorable experience. What happened? Why does it matter to you now?",
    hint:"Ini latihan penutup. Pakai past tense, selipkan satu 'had + verb3' (past perfect), dan tutup dengan refleksi. Ini bisa jadi tulisan portofolio.",
    starters:["One experience I'll never forget is…","Before that, I had never…","Looking back, it taught me…"]
  },
  vocab:{
    title:"Bahasa bercerita & refleksi",
    note:"Frasa penutup untuk mengikat ceritamu dengan makna.",
    items:[
      {en:"looking back", tr:"menengok ke belakang", ex:"Looking back, I learned a lot.", exTr:"Menengok ke belakang, saya belajar banyak."},
      {en:"one of the best", tr:"salah satu yang terbaik", ex:"It was one of the best days of my life.", exTr:"Itu salah satu hari terbaik dalam hidupku."},
      {en:"since then", tr:"sejak saat itu", ex:"Since then, I speak more confidently.", exTr:"Sejak itu, saya bicara lebih percaya diri."},
      {en:"no longer", tr:"tidak lagi", ex:"I'm no longer afraid to speak.", exTr:"Saya tidak lagi takut bicara."},
      {en:"it taught me", tr:"itu mengajari saya", ex:"The trip taught me to be brave.", exTr:"Perjalanan itu mengajari saya berani."},
      {en:"turned out", tr:"ternyata", ex:"It turned out to be a great decision.", exTr:"Ternyata itu keputusan yang hebat."}
    ]
  }
}
];
