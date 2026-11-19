/* Jejak English 1.1 - Keluar dari Kalimat Tunggal
   Lima kota, satu situasi per kota, empat latihan yang berbagi cerita yang sama. */

window.CITIES = [
  {
    id: 'c1',
    city: 'Serang',
    label: 'Rumah',
    title: 'Before I Go',
    titleId: 'Sebelum Aku Pergi',
    situation: 'Malam sebelum berangkat. Kamu pamitan ke ibu di rumah, tas sudah dikemas, hati masih campur aduk.',
    glyph: 'home',
    dialog: {
      people: [
        { name: 'Naufal', voice: 'buttery' },
        { name: 'Ibu', voice: 'airy' }
      ],
      lines: [
        { who: 0, en: 'Mom, I finished packing my bag.', tr: 'Bu, tasku sudah selesai kukemas.' },
        { who: 1, en: 'That was fast. Did you take your jacket?', tr: 'Cepat sekali. Jaketmu sudah dibawa?' },
        { who: 0, en: 'Yes. I decided to bring the blue one.', tr: 'Sudah. Aku memutuskan membawa yang biru.' },
        { who: 1, en: 'Good. The nights in Pare can be cold.', tr: 'Bagus. Malam di Pare bisa dingin.' },
        { who: 0, en: 'I feel a little nervous, to be honest.', tr: 'Sejujurnya aku agak gugup.' },
        { who: 1, en: 'That is normal. You are going far from home.', tr: 'Itu normal. Kamu akan pergi jauh dari rumah.' },
        { who: 0, en: 'I promise I will call you every week.', tr: 'Aku janji akan menelepon setiap minggu.' },
        { who: 1, en: 'Please do. I will miss you.', tr: 'Tolong ya. Ibu akan merindukanmu.' }
      ]
    },
    listen: [
      {
        q: 'What did Naufal finish doing?',
        qTr: 'Apa yang baru saja Naufal selesaikan?',
        opts: ['He finished packing his bag.', 'He finished cooking dinner.', 'He finished writing a story.'],
        why: 'Di kalimat pertama dia bilang "I finished packing my bag" - mengemas tas.'
      },
      {
        q: 'How does Naufal feel about leaving?',
        qTr: 'Bagaimana perasaan Naufal soal keberangkatannya?',
        opts: ['A little nervous.', 'Very angry.', 'Completely bored.'],
        why: '"I feel a little nervous, to be honest" - agak gugup, dan ibunya bilang itu normal.'
      },
      {
        q: 'What does Naufal promise his mother?',
        qTr: 'Apa yang Naufal janjikan ke ibunya?',
        opts: ['To call her every week.', 'To come home next month.', 'To buy her a new jacket.'],
        why: '"I promise I will call you every week" - menelepon setiap minggu.'
      }
    ],
    vocab: {
      items: [
        { en: 'pack', tr: 'mengemas', ex: 'I packed my bag last night.', exTr: 'Aku mengemas tasku tadi malam.' },
        { en: 'decide', tr: 'memutuskan', ex: 'She decided to stay at home.', exTr: 'Dia memutuskan untuk tinggal di rumah.' },
        { en: 'bring', tr: 'membawa', ex: 'Please bring a warm jacket.', exTr: 'Tolong bawa jaket yang hangat.' },
        { en: 'nervous', tr: 'gugup', ex: 'He is nervous before a trip.', exTr: 'Dia gugup sebelum perjalanan.' },
        { en: 'promise', tr: 'berjanji', ex: 'I promise to write to you.', exTr: 'Aku berjanji akan menulis untukmu.' },
        { en: 'miss', tr: 'merindukan', ex: 'They miss their family.', exTr: 'Mereka merindukan keluarganya.' }
      ],
      build: [
        { words: ['I', 'decided', 'to', 'study', 'in', 'Pare'], tr: 'Aku memutuskan untuk belajar di Pare.' },
        { words: ['She', 'will', 'miss', 'me', 'very', 'much'], tr: 'Dia akan sangat merindukanku.' },
        { words: ['I', 'packed', 'my', 'bag', 'last', 'night'], tr: 'Aku mengemas tasku tadi malam.' }
      ]
    },
    echo: [
      {
        hear: 'I feel a little nervous, to be honest.',
        hearTr: 'Sejujurnya aku agak gugup.',
        prompt: 'Now tell her why you feel nervous.',
        promptTr: 'Sekarang katakan kenapa kamu gugup.',
        model: 'I feel nervous because I have never lived far from home.',
        modelTr: 'Aku gugup karena belum pernah tinggal jauh dari rumah.'
      },
      {
        hear: 'I promise I will call you every week.',
        hearTr: 'Aku janji akan menelepon setiap minggu.',
        prompt: 'Now tell her which day you will call.',
        promptTr: 'Sekarang katakan hari apa kamu akan menelepon.',
        model: 'I will call you every Sunday night.',
        modelTr: 'Aku akan menelepon setiap Minggu malam.'
      },
      {
        hear: 'Mom, I finished packing my bag.',
        hearTr: 'Bu, tasku sudah selesai kukemas.',
        prompt: 'Now tell her what you put inside.',
        promptTr: 'Sekarang katakan apa saja yang kamu masukkan.',
        model: 'I put my clothes, my books and my blue jacket inside.',
        modelTr: 'Aku memasukkan pakaian, buku, dan jaket biruku.'
      }
    ],
    story: {
      parts: [
        'Last night I finished packing my bag. I ',
        { n: 1 },
        ' to bring my blue jacket because the nights in Pare are cold. I feel a little ',
        { n: 2 },
        ', but my mother says it is normal. I ',
        { n: 3 },
        ' to call her every week.'
      ],
      blanks: [
        { n: 1, accept: ['decided', 'decide'], show: 'decided', tr: 'memutuskan (bentuk lampau)' },
        { n: 2, accept: ['nervous'], show: 'nervous', tr: 'gugup' },
        { n: 3, accept: ['promised', 'promise'], show: 'promised', tr: 'berjanji (bentuk lampau)' }
      ],
      pool: ['decided', 'nervous', 'promised', 'packed', 'missed']
    }
  },

  {
    id: 'c2',
    city: 'Tangerang',
    label: 'Teman Lama',
    title: 'An Old Friend',
    titleId: 'Teman Lama',
    situation: 'Di sebuah kedai di Tangerang kamu bertemu Rama, teman yang dua tahun tidak kamu lihat. Dia bertanya soal rencanamu.',
    glyph: 'cup',
    dialog: {
      people: [
        { name: 'Naufal', voice: 'buttery' },
        { name: 'Rama', voice: 'rounded' }
      ],
      lines: [
        { who: 0, en: 'Rama! I did not expect to see you here.', tr: 'Rama! Aku tidak menyangka bertemu kamu di sini.' },
        { who: 1, en: 'Naufal! How are you? It has been two years.', tr: 'Naufal! Apa kabar? Sudah dua tahun.' },
        { who: 0, en: 'I am good. Actually, I am moving to Pare next month.', tr: 'Aku baik. Sebenarnya, bulan depan aku pindah ke Pare.' },
        { who: 1, en: 'Pare? For the English courses?', tr: 'Pare? Untuk kursus bahasa Inggris?' },
        { who: 0, en: 'Yes. I want to improve my English for my writing work.', tr: 'Iya. Aku ingin memperbaiki bahasa Inggrisku untuk pekerjaan menulis.' },
        { who: 1, en: 'That is a great plan. How long will you stay?', tr: 'Itu rencana yang bagus. Berapa lama kamu akan tinggal?' },
        { who: 0, en: 'About three months. I saved some money for it.', tr: 'Sekitar tiga bulan. Aku sudah menabung untuk itu.' },
        { who: 1, en: 'I hope it goes well. Send me a message from there.', tr: 'Semoga lancar. Kirimi aku kabar dari sana.' }
      ]
    },
    listen: [
      {
        q: 'Where is Naufal moving next month?',
        qTr: 'Ke mana Naufal pindah bulan depan?',
        opts: ['To Pare.', 'To Jakarta.', 'To Semarang.'],
        why: '"I am moving to Pare next month" - ke Pare, bulan depan.'
      },
      {
        q: 'Why does he want to improve his English?',
        qTr: 'Kenapa dia ingin memperbaiki bahasa Inggrisnya?',
        opts: ['For his writing work.', 'For a school exam.', 'For a holiday abroad.'],
        why: '"for my writing work" - untuk pekerjaan menulisnya, bukan ujian atau liburan.'
      },
      {
        q: 'How did he prepare for the trip?',
        qTr: 'Bagaimana dia bersiap untuk perjalanan itu?',
        opts: ['He saved some money.', 'He bought a car.', 'He rented a house.'],
        why: '"I saved some money for it" - dia menabung lebih dulu.'
      }
    ],
    vocab: {
      items: [
        { en: 'expect', tr: 'menyangka, mengharapkan', ex: 'I did not expect to see you.', exTr: 'Aku tidak menyangka bertemu kamu.' },
        { en: 'improve', tr: 'memperbaiki, meningkatkan', ex: 'She wants to improve her writing.', exTr: 'Dia ingin meningkatkan tulisannya.' },
        { en: 'plan', tr: 'rencana', ex: 'That is a good plan.', exTr: 'Itu rencana yang bagus.' },
        { en: 'stay', tr: 'tinggal, menginap', ex: 'We will stay for three months.', exTr: 'Kami akan tinggal selama tiga bulan.' },
        { en: 'save', tr: 'menabung', ex: 'He saved money for the course.', exTr: 'Dia menabung untuk kursus itu.' },
        { en: 'hope', tr: 'berharap', ex: 'I hope it goes well.', exTr: 'Aku berharap semuanya lancar.' }
      ],
      build: [
        { words: ['I', 'want', 'to', 'improve', 'my', 'English'], tr: 'Aku ingin meningkatkan bahasa Inggrisku.' },
        { words: ['He', 'saved', 'money', 'for', 'the', 'course'], tr: 'Dia menabung untuk kursus itu.' },
        { words: ['How', 'long', 'will', 'you', 'stay', 'there'], tr: 'Berapa lama kamu akan tinggal di sana?' }
      ]
    },
    echo: [
      {
        hear: 'Actually, I am moving to Pare next month.',
        hearTr: 'Sebenarnya, bulan depan aku pindah ke Pare.',
        prompt: 'Now tell him how long you will stay.',
        promptTr: 'Sekarang katakan berapa lama kamu akan tinggal.',
        model: 'I will stay there for about three months.',
        modelTr: 'Aku akan tinggal di sana sekitar tiga bulan.'
      },
      {
        hear: 'I want to improve my English for my writing work.',
        hearTr: 'Aku ingin memperbaiki bahasa Inggrisku untuk pekerjaan menulis.',
        prompt: 'Now tell him what kind of writing you do.',
        promptTr: 'Sekarang katakan jenis tulisan apa yang kamu kerjakan.',
        model: 'I write articles and copy for a literacy community.',
        modelTr: 'Aku menulis artikel dan naskah untuk komunitas literasi.'
      },
      {
        hear: 'That is a great plan. How long will you stay?',
        hearTr: 'Itu rencana yang bagus. Berapa lama kamu akan tinggal?',
        prompt: 'Now thank him and ask about his work.',
        promptTr: 'Sekarang ucapkan terima kasih dan tanyakan pekerjaannya.',
        model: 'Thank you. What about you? How is your work going?',
        modelTr: 'Terima kasih. Kalau kamu? Bagaimana pekerjaanmu?'
      }
    ],
    story: {
      parts: [
        'Today I met my old friend Rama in Tangerang. I told him I am ',
        { n: 1 },
        ' to Pare next month to study English. He asked how long I would ',
        { n: 2 },
        ' there, and I said about three months. I ',
        { n: 3 },
        ' the course will help my writing work.'
      ],
      blanks: [
        { n: 1, accept: ['moving', 'going'], show: 'moving', tr: 'pindah (sedang berlangsung)' },
        { n: 2, accept: ['stay'], show: 'stay', tr: 'tinggal' },
        { n: 3, accept: ['hope'], show: 'hope', tr: 'berharap' }
      ],
      pool: ['moving', 'stay', 'hope', 'saved', 'expect']
    }
  },

  {
    id: 'c3',
    city: 'Jakarta',
    label: 'Stasiun',
    title: 'At the Station',
    titleId: 'Di Stasiun',
    situation: 'Stasiun Jakarta, sore hari. Kamu harus memastikan peron yang benar sebelum kereta malam berangkat.',
    glyph: 'train',
    dialog: {
      people: [
        { name: 'Naufal', voice: 'buttery' },
        { name: 'Petugas', voice: 'glassy' }
      ],
      lines: [
        { who: 0, en: 'Excuse me, could you help me? I am looking for the train to Semarang.', tr: 'Permisi, bisa bantu saya? Saya mencari kereta ke Semarang.' },
        { who: 1, en: 'Of course. Which train is on your ticket?', tr: 'Tentu. Kereta yang mana di tiket Anda?' },
        { who: 0, en: 'The one that departs at seven in the evening.', tr: 'Yang berangkat jam tujuh malam.' },
        { who: 1, en: 'That train leaves from platform four.', tr: 'Kereta itu berangkat dari peron empat.' },
        { who: 0, en: 'Thank you. What time does it arrive in Semarang?', tr: 'Terima kasih. Jam berapa tiba di Semarang?' },
        { who: 1, en: 'Around five in the morning. It is a long trip.', tr: 'Sekitar jam lima pagi. Perjalanannya panjang.' },
        { who: 0, en: 'Do I need to transfer anywhere?', tr: 'Apakah saya perlu berpindah kereta?' },
        { who: 1, en: 'No, it goes straight there. Just wait near the gate.', tr: 'Tidak, langsung sampai. Tunggu saja di dekat gerbang.' }
      ]
    },
    listen: [
      {
        q: 'Which platform does his train leave from?',
        qTr: 'Dari peron berapa keretanya berangkat?',
        opts: ['Platform four.', 'Platform seven.', 'Platform five.'],
        why: '"That train leaves from platform four" - peron empat. Angka tujuh dan lima muncul tapi untuk jam.'
      },
      {
        q: 'What time does the train arrive in Semarang?',
        qTr: 'Jam berapa kereta tiba di Semarang?',
        opts: ['Around five in the morning.', 'At seven in the evening.', 'At four in the afternoon.'],
        why: 'Jam tujuh malam adalah waktu berangkat. Tibanya sekitar jam lima pagi.'
      },
      {
        q: 'Does Naufal need to change trains?',
        qTr: 'Apakah Naufal perlu berpindah kereta?',
        opts: ['No, the train goes straight there.', 'Yes, once in Solo.', 'Yes, twice.'],
        why: '"No, it goes straight there" - langsung, tanpa transfer.'
      }
    ],
    vocab: {
      items: [
        { en: 'depart', tr: 'berangkat', ex: 'The train departs at seven.', exTr: 'Keretanya berangkat jam tujuh.' },
        { en: 'platform', tr: 'peron', ex: 'We waited on platform four.', exTr: 'Kami menunggu di peron empat.' },
        { en: 'arrive', tr: 'tiba, sampai', ex: 'We will arrive in the morning.', exTr: 'Kami akan tiba pada pagi hari.' },
        { en: 'transfer', tr: 'berpindah (kendaraan)', ex: 'You do not need to transfer.', exTr: 'Anda tidak perlu berpindah kereta.' },
        { en: 'wait', tr: 'menunggu', ex: 'Please wait near the gate.', exTr: 'Tolong tunggu di dekat gerbang.' },
        { en: 'trip', tr: 'perjalanan', ex: 'It is a long trip.', exTr: 'Itu perjalanan yang panjang.' }
      ],
      build: [
        { words: ['The', 'train', 'departs', 'at', 'seven'], tr: 'Keretanya berangkat jam tujuh.' },
        { words: ['We', 'will', 'arrive', 'in', 'the', 'morning'], tr: 'Kami akan tiba pada pagi hari.' },
        { words: ['Please', 'wait', 'near', 'the', 'gate'], tr: 'Tolong tunggu di dekat gerbang.' }
      ]
    },
    echo: [
      {
        hear: 'Excuse me, could you help me?',
        hearTr: 'Permisi, bisa bantu saya?',
        prompt: 'Now ask where the train to Semarang leaves from.',
        promptTr: 'Sekarang tanyakan dari mana kereta ke Semarang berangkat.',
        model: 'Could you tell me where the train to Semarang leaves from?',
        modelTr: 'Bisa beri tahu dari mana kereta ke Semarang berangkat?'
      },
      {
        hear: 'What time does it arrive in Semarang?',
        hearTr: 'Jam berapa tiba di Semarang?',
        prompt: 'Now ask if you need to transfer.',
        promptTr: 'Sekarang tanyakan apakah kamu perlu berpindah kereta.',
        model: 'Do I need to transfer anywhere on the way?',
        modelTr: 'Apakah saya perlu berpindah kereta di tengah jalan?'
      },
      {
        hear: 'That train leaves from platform four.',
        hearTr: 'Kereta itu berangkat dari peron empat.',
        prompt: 'Now thank the officer politely.',
        promptTr: 'Sekarang ucapkan terima kasih dengan sopan.',
        model: 'Thank you very much for your help.',
        modelTr: 'Terima kasih banyak atas bantuannya.'
      }
    ],
    story: {
      parts: [
        'At the station in Jakarta I asked an officer for help. My train to Semarang ',
        { n: 1 },
        ' at seven in the evening from platform four. He said we would ',
        { n: 2 },
        ' around five in the morning. I did not need to ',
        { n: 3 },
        ' because the train goes straight there.'
      ],
      blanks: [
        { n: 1, accept: ['departs', 'leaves', 'depart'], show: 'departs', tr: 'berangkat' },
        { n: 2, accept: ['arrive'], show: 'arrive', tr: 'tiba' },
        { n: 3, accept: ['transfer'], show: 'transfer', tr: 'berpindah kereta' }
      ],
      pool: ['departs', 'arrive', 'transfer', 'wait', 'trip']
    }
  },

  {
    id: 'c4',
    city: 'Semarang',
    label: 'Transit',
    title: 'A Short Rest',
    titleId: 'Istirahat Sebentar',
    situation: 'Ruang tunggu Semarang, subuh. Seseorang menanyakan kursi di sebelahmu, dan percakapan kecil pun dimulai.',
    glyph: 'bench',
    dialog: {
      people: [
        { name: 'Perempuan', voice: 'airy' },
        { name: 'Naufal', voice: 'buttery' }
      ],
      lines: [
        { who: 0, en: 'Is this seat free? The waiting room is very full.', tr: 'Apakah kursi ini kosong? Ruang tunggunya penuh sekali.' },
        { who: 1, en: 'Yes, please sit down. I am just resting for a while.', tr: 'Iya, silakan duduk. Saya hanya istirahat sebentar.' },
        { who: 0, en: 'Thank you. Are you travelling far?', tr: 'Terima kasih. Perjalanan Anda jauh?' },
        { who: 1, en: 'I am going to Pare, in East Java. I come from Serang.', tr: 'Saya menuju Pare, di Jawa Timur. Saya dari Serang.' },
        { who: 0, en: 'Serang is quite far. You must be tired.', tr: 'Serang cukup jauh. Anda pasti lelah.' },
        { who: 1, en: 'A little. I have been on the train since last night.', tr: 'Sedikit. Saya di kereta sejak tadi malam.' },
        { who: 0, en: 'What will you do in Pare?', tr: 'Apa yang akan Anda lakukan di Pare?' },
        { who: 1, en: 'I will study English there for three months.', tr: 'Saya akan belajar bahasa Inggris di sana selama tiga bulan.' }
      ]
    },
    listen: [
      {
        q: 'Why does the woman ask about the seat?',
        qTr: 'Kenapa perempuan itu menanyakan kursi?',
        opts: ['The waiting room is very full.', 'She wants to buy a ticket.', 'She lost her bag.'],
        why: '"The waiting room is very full" - ruang tunggu penuh, jadi dia mencari tempat duduk.'
      },
      {
        q: 'Where does Naufal come from?',
        qTr: 'Naufal berasal dari mana?',
        opts: ['Serang.', 'Semarang.', 'Pare.'],
        why: '"I come from Serang" - asalnya Serang. Semarang hanya tempat transit, Pare tujuannya.'
      },
      {
        q: 'How long has he been travelling?',
        qTr: 'Sudah berapa lama dia dalam perjalanan?',
        opts: ['Since last night.', 'For three months.', 'Since this morning.'],
        why: '"since last night" - sejak tadi malam. Tiga bulan adalah lama belajarnya nanti di Pare.'
      }
    ],
    vocab: {
      items: [
        { en: 'seat', tr: 'kursi, tempat duduk', ex: 'Is this seat free?', exTr: 'Apakah kursi ini kosong?' },
        { en: 'rest', tr: 'beristirahat', ex: 'I am resting for a while.', exTr: 'Saya beristirahat sebentar.' },
        { en: 'travel', tr: 'melakukan perjalanan', ex: 'Are you travelling far?', exTr: 'Perjalanan Anda jauh?' },
        { en: 'far', tr: 'jauh', ex: 'Serang is quite far from here.', exTr: 'Serang cukup jauh dari sini.' },
        { en: 'tired', tr: 'lelah', ex: 'You must be tired.', exTr: 'Anda pasti lelah.' },
        { en: 'study', tr: 'belajar', ex: 'I will study English there.', exTr: 'Saya akan belajar bahasa Inggris di sana.' }
      ],
      build: [
        { words: ['I', 'am', 'travelling', 'to', 'East', 'Java'], tr: 'Saya sedang menuju Jawa Timur.' },
        { words: ['You', 'must', 'be', 'very', 'tired'], tr: 'Anda pasti sangat lelah.' },
        { words: ['I', 'will', 'study', 'English', 'for', 'three', 'months'], tr: 'Saya akan belajar bahasa Inggris selama tiga bulan.' }
      ]
    },
    echo: [
      {
        hear: 'Yes, please sit down. I am just resting for a while.',
        hearTr: 'Iya, silakan duduk. Saya hanya istirahat sebentar.',
        prompt: 'Now ask her where she is going.',
        promptTr: 'Sekarang tanyakan ke mana dia akan pergi.',
        model: 'Where are you going, if I may ask?',
        modelTr: 'Kalau boleh tahu, Anda mau ke mana?'
      },
      {
        hear: 'I am going to Pare, in East Java. I come from Serang.',
        hearTr: 'Saya menuju Pare, di Jawa Timur. Saya dari Serang.',
        prompt: 'Now tell her what you do for work.',
        promptTr: 'Sekarang katakan apa pekerjaanmu.',
        model: 'I am a writer. I work for a literacy community.',
        modelTr: 'Saya seorang penulis. Saya bekerja untuk komunitas literasi.'
      },
      {
        hear: 'I have been on the train since last night.',
        hearTr: 'Saya di kereta sejak tadi malam.',
        prompt: 'Now tell her how you feel about the trip.',
        promptTr: 'Sekarang katakan bagaimana perasaanmu tentang perjalanan ini.',
        model: 'I am tired, but I am also excited to arrive.',
        modelTr: 'Saya lelah, tapi juga tidak sabar untuk sampai.'
      }
    ],
    story: {
      parts: [
        'In the waiting room in Semarang, a woman asked if the ',
        { n: 1 },
        ' next to me was free. We talked for a while. I told her I come from Serang and that I am ',
        { n: 2 },
        ' to Pare. She said I must be ',
        { n: 3 },
        ' because the trip is long.'
      ],
      blanks: [
        { n: 1, accept: ['seat'], show: 'seat', tr: 'kursi' },
        { n: 2, accept: ['travelling', 'traveling', 'going'], show: 'travelling', tr: 'melakukan perjalanan' },
        { n: 3, accept: ['tired'], show: 'tired', tr: 'lelah' }
      ],
      pool: ['seat', 'travelling', 'tired', 'rest', 'far']
    }
  },

  {
    id: 'c5',
    city: 'Pare',
    label: 'Tujuan',
    title: 'The First Morning',
    titleId: 'Pagi Pertama',
    situation: 'Pagi pertama di Pare. Kamu datang ke kantor kursus untuk mendaftar dan mencari kamar.',
    glyph: 'gate',
    dialog: {
      people: [
        { name: 'Petugas', voice: 'rounded' },
        { name: 'Naufal', voice: 'buttery' }
      ],
      lines: [
        { who: 0, en: 'Good morning. Are you here to register for a course?', tr: 'Selamat pagi. Apakah Anda datang untuk mendaftar kursus?' },
        { who: 1, en: 'Yes. My name is Naufal. I sent a message last week.', tr: 'Iya. Nama saya Naufal. Saya mengirim pesan minggu lalu.' },
        { who: 0, en: 'Let me check. Ah yes, the speaking course. Welcome to Pare.', tr: 'Saya periksa dulu. Ah iya, kelas speaking. Selamat datang di Pare.' },
        { who: 1, en: 'Thank you. Do you also help students find a room to rent?', tr: 'Terima kasih. Apakah Anda juga membantu siswa mencari kamar?' },
        { who: 0, en: 'We do. There is a boarding house two minutes from here.', tr: 'Iya. Ada rumah kos dua menit dari sini.' },
        { who: 1, en: 'That sounds perfect. When do the classes begin?', tr: 'Itu bagus sekali. Kapan kelasnya mulai?' },
        { who: 0, en: 'Tomorrow at seven. Please come a little early on the first day.', tr: 'Besok jam tujuh. Tolong datang sedikit lebih awal di hari pertama.' },
        { who: 1, en: 'I will. I hope I can speak more confidently after this.', tr: 'Baik. Saya berharap bisa bicara lebih percaya diri setelah ini.' }
      ]
    },
    listen: [
      {
        q: 'Why is Naufal at the office?',
        qTr: 'Kenapa Naufal datang ke kantor itu?',
        opts: ['To register for a course.', 'To return a book.', 'To look for a job.'],
        why: '"Are you here to register for a course?" dan dia menjawab "Yes" - untuk mendaftar kursus.'
      },
      {
        q: 'What does he ask about besides the course?',
        qTr: 'Selain kursus, apa lagi yang dia tanyakan?',
        opts: ['A room to rent.', 'A bus ticket.', 'A phone number.'],
        why: '"Do you also help students find a room to rent?" - dia menanyakan kamar sewaan.'
      },
      {
        q: 'When do the classes begin?',
        qTr: 'Kapan kelasnya mulai?',
        opts: ['Tomorrow at seven.', 'Next week.', 'This afternoon.'],
        why: '"Tomorrow at seven" - besok jam tujuh, dan dia diminta datang lebih awal.'
      }
    ],
    vocab: {
      items: [
        { en: 'register', tr: 'mendaftar', ex: 'I want to register for a course.', exTr: 'Saya ingin mendaftar kursus.' },
        { en: 'course', tr: 'kursus, kelas', ex: 'The speaking course starts tomorrow.', exTr: 'Kelas speaking mulai besok.' },
        { en: 'rent', tr: 'menyewa', ex: 'I need a room to rent.', exTr: 'Saya butuh kamar untuk disewa.' },
        { en: 'begin', tr: 'mulai', ex: 'The classes begin tomorrow morning.', exTr: 'Kelasnya mulai besok pagi.' },
        { en: 'early', tr: 'lebih awal', ex: 'Please come a little early.', exTr: 'Tolong datang sedikit lebih awal.' },
        { en: 'confidently', tr: 'dengan percaya diri', ex: 'I hope I can speak confidently.', exTr: 'Saya berharap bisa bicara dengan percaya diri.' }
      ],
      build: [
        { words: ['I', 'want', 'to', 'register', 'for', 'a', 'course'], tr: 'Saya ingin mendaftar kursus.' },
        { words: ['The', 'classes', 'begin', 'tomorrow', 'morning'], tr: 'Kelasnya mulai besok pagi.' },
        { words: ['I', 'hope', 'I', 'can', 'speak', 'confidently'], tr: 'Saya berharap bisa bicara dengan percaya diri.' }
      ]
    },
    echo: [
      {
        hear: 'Yes. My name is Naufal. I sent a message last week.',
        hearTr: 'Iya. Nama saya Naufal. Saya mengirim pesan minggu lalu.',
        prompt: 'Now tell the staff which course you chose.',
        promptTr: 'Sekarang katakan kelas mana yang kamu pilih.',
        model: 'I chose the speaking course for three months.',
        modelTr: 'Saya memilih kelas speaking selama tiga bulan.'
      },
      {
        hear: 'Do you also help students find a room to rent?',
        hearTr: 'Apakah Anda juga membantu siswa mencari kamar?',
        prompt: 'Now say what kind of room you want.',
        promptTr: 'Sekarang katakan kamar seperti apa yang kamu cari.',
        model: 'I am looking for a quiet room near the school.',
        modelTr: 'Saya mencari kamar yang tenang dekat sekolah.'
      },
      {
        hear: 'I hope I can speak more confidently after this.',
        hearTr: 'Saya berharap bisa bicara lebih percaya diri setelah ini.',
        prompt: 'Now say what you want to do with your English.',
        promptTr: 'Sekarang katakan untuk apa kamu ingin memakai bahasa Inggrismu.',
        model: 'I want to use my English for my writing work.',
        modelTr: 'Saya ingin memakai bahasa Inggris untuk pekerjaan menulis saya.'
      }
    ],
    story: {
      parts: [
        'This morning I went to the office to ',
        { n: 1 },
        ' for my course in Pare. The staff helped me find a room to ',
        { n: 2 },
        ' near the school. The classes ',
        { n: 3 },
        ' tomorrow at seven, and I hope I can speak more confidently after three months here.'
      ],
      blanks: [
        { n: 1, accept: ['register'], show: 'register', tr: 'mendaftar' },
        { n: 2, accept: ['rent'], show: 'rent', tr: 'menyewa' },
        { n: 3, accept: ['begin', 'start'], show: 'begin', tr: 'mulai' }
      ],
      pool: ['register', 'rent', 'begin', 'early', 'course']
    }
  }
];
