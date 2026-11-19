/* Jejak English 1.2 - Mulai Bicara Sendiri
   Lima unit tematik dari hidup Naufal. Empat latihan per unit:
   listen (cerita + gloss + rangkuman), vocab (kata sifat + konektor),
   speak (jawab dengan kerangka, dicek aturan), write (jurnal terpandu, dicek aturan). */

window.UNITS = [
  {
    id: 'u1',
    label: 'Rutinitas',
    title: 'A Simple Routine',
    titleId: 'Rutinitas Sederhana',
    glyph: 'sun',
    connectorFocus: ['and', 'but', 'so', 'because'],
    story: {
      lines: [
        { en: 'Every morning I wake up at six.', tr: 'Setiap pagi aku bangun jam enam.' },
        { en: 'I make coffee, and I check my messages.', tr: 'Aku membuat kopi, dan memeriksa pesan-pesan.' },
        { en: 'I write for three hours, but I often feel sleepy before lunch.', tr: 'Aku menulis selama tiga jam, tapi sering merasa mengantuk sebelum makan siang.' },
        { en: 'In the afternoon I take a short walk because the fresh air helps me think.', tr: 'Siang hari aku jalan kaki sebentar karena udara segar membantuku berpikir.' },
        { en: 'I like my routine, but it is sometimes boring, so I try new coffee shops on weekends.', tr: 'Aku suka rutinitasku, tapi kadang membosankan, jadi aku mencoba kedai kopi baru di akhir pekan.' }
      ],
      gloss: {
        'sleepy': 'mengantuk',
        'fresh': 'segar',
        'routine': 'rutinitas',
        'boring': 'membosankan',
        'messages': 'pesan-pesan'
      }
    },
    listen: [
      {
        q: 'Which sentence best summarizes the story?',
        qTr: 'Kalimat mana yang paling tepat merangkum cerita ini?',
        opts: [
          'Naufal has a simple routine of writing and walking.',
          'Naufal works at a busy cafe every morning.',
          'Naufal never feels tired during the day.'
        ],
        why: 'Ceritanya tentang menulis tiga jam dan jalan kaki sore - rutinitas yang sederhana, bukan tentang kafe atau tidak pernah lelah.'
      },
      {
        q: 'Why does he take a walk in the afternoon?',
        qTr: 'Kenapa dia jalan kaki di siang hari?',
        opts: [
          'Because the fresh air helps him think.',
          'Because he is bored of writing.',
          'Because his coffee is finished.'
        ],
        why: '"because the fresh air helps me think" - udara segar membantunya berpikir.'
      },
      {
        q: 'What does he do on weekends?',
        qTr: 'Apa yang dia lakukan di akhir pekan?',
        opts: [
          'He tries new coffee shops.',
          'He sleeps all day.',
          'He writes for six hours.'
        ],
        why: '"so I try new coffee shops on weekends" - mencoba kedai kopi baru.'
      }
    ],
    vocab: {
      items: [
        { en: 'and', tr: 'dan (menambahkan)', ex: 'I write, and I edit.', exTr: 'Aku menulis, dan aku menyunting.' },
        { en: 'but', tr: 'tapi (berlawanan)', ex: 'I like it, but it is tiring.', exTr: 'Aku menyukainya, tapi melelahkan.' },
        { en: 'so', tr: 'jadi (akibat)', ex: 'I was tired, so I rested.', exTr: 'Aku lelah, jadi aku beristirahat.' },
        { en: 'because', tr: 'karena (alasan)', ex: 'I rested because I was tired.', exTr: 'Aku beristirahat karena lelah.' },
        { en: 'sleepy', tr: 'mengantuk', ex: 'I feel sleepy before lunch.', exTr: 'Aku merasa mengantuk sebelum makan siang.' },
        { en: 'boring', tr: 'membosankan', ex: 'The same routine can be boring.', exTr: 'Rutinitas yang sama bisa membosankan.' }
      ],
      drill: [
        { a: 'I wake up at six.', b: 'I make coffee.', aTr: 'Aku bangun jam enam.', bTr: 'Aku membuat kopi.', answer: 'and' },
        { a: 'I write for three hours.', b: 'I feel sleepy before lunch.', aTr: 'Aku menulis tiga jam.', bTr: 'Aku mengantuk sebelum makan siang.', answer: 'but' },
        { a: 'The air is fresh.', b: 'I take a walk.', aTr: 'Udaranya segar.', bTr: 'Aku jalan kaki.', answer: 'so' },
        { a: 'I take a walk', b: 'it helps me think.', aTr: 'Aku jalan kaki', bTr: 'itu membantuku berpikir.', answer: 'because', lower: true }
      ]
    },
    speak: {
      question: 'What is your daily routine?',
      questionTr: 'Apa rutinitas harianmu?',
      frame: 'I usually ___ in the morning, and then I ___. I like it because ___.',
      frameTr: 'Aku biasanya ___ di pagi hari, lalu aku ___. Aku menyukainya karena ___.',
      requiredGroups: [['and'], ['because']],
      groupLabels: ['and', 'because'],
      minWords: 12,
      model: 'I usually write in the morning, and then I take a short walk. I like it because it helps me think clearly.',
      modelTr: 'Aku biasanya menulis di pagi hari, lalu aku jalan kaki sebentar. Aku menyukainya karena itu membantuku berpikir jernih.'
    },
    write: {
      starter: 'Every day I ___. I like it because ___, but ___.',
      starterTr: 'Setiap hari aku ___. Aku menyukainya karena ___, tapi ___.',
      requiredGroups: [['because'], ['but']],
      groupLabels: ['because', 'but'],
      minWords: 10,
      hint: 'Ceritakan satu hal yang kamu lakukan tiap hari, alasan kamu menyukainya, dan satu sisi yang kurang enak darinya.',
      model: 'Every day I write for a few hours. I like it because I can create something new, but it is sometimes tiring.',
      modelTr: 'Setiap hari aku menulis selama beberapa jam. Aku menyukainya karena bisa menciptakan sesuatu yang baru, tapi kadang melelahkan.'
    }
  },

  {
    id: 'u2',
    label: 'Teman',
    title: 'Someone I Know',
    titleId: 'Orang yang Saya Kenal',
    glyph: 'people',
    connectorFocus: ['and', 'but', 'so', 'because'],
    story: {
      lines: [
        { en: 'Yesterday I met my old friend Rama.', tr: 'Kemarin aku bertemu teman lamaku, Rama.' },
        { en: 'He is very friendly, and he always makes me laugh.', tr: 'Dia sangat ramah, dan selalu membuatku tertawa.' },
        { en: 'Rama is busy with his new job, but he still finds time for his friends.', tr: 'Rama sibuk dengan pekerjaan barunya, tapi dia tetap meluangkan waktu untuk teman-temannya.' },
        { en: 'He is honest, so I trust him completely.', tr: 'Dia jujur, jadi aku percaya sepenuhnya padanya.' },
        { en: 'I think he is one of the kindest people I know, because he always listens carefully.', tr: 'Menurutku dia salah satu orang paling baik hati yang kukenal, karena dia selalu mendengarkan dengan saksama.' }
      ],
      gloss: {
        'friendly': 'ramah',
        'honest': 'jujur',
        'trust': 'percaya',
        'kindest': 'paling baik hati',
        'carefully': 'dengan saksama'
      }
    },
    listen: [
      {
        q: 'Which sentence best summarizes the story?',
        qTr: 'Kalimat mana yang paling tepat merangkum cerita ini?',
        opts: [
          'Naufal describes his friend Rama as friendly and honest.',
          'Naufal is looking for a new job.',
          'Rama does not have time for his friends.'
        ],
        why: 'Ceritanya menggambarkan sifat Rama - ramah dan jujur - bukan soal pekerjaan Naufal.'
      },
      {
        q: 'Why does Naufal trust Rama?',
        qTr: 'Kenapa Naufal percaya pada Rama?',
        opts: [
          'Because Rama is honest.',
          'Because Rama has a new job.',
          'Because Rama lives nearby.'
        ],
        why: '"He is honest, so I trust him completely" - jujur, jadi dipercaya.'
      },
      {
        q: 'What does Rama still do, even though he is busy?',
        qTr: 'Apa yang tetap Rama lakukan, walau sibuk?',
        opts: [
          'He finds time for his friends.',
          'He stops answering messages.',
          'He changes his job again.'
        ],
        why: '"but he still finds time for his friends" - tetap meluangkan waktu untuk teman.'
      }
    ],
    vocab: {
      items: [
        { en: 'friendly', tr: 'ramah', ex: 'My neighbor is very friendly.', exTr: 'Tetanggaku sangat ramah.' },
        { en: 'patient', tr: 'sabar', ex: 'A good teacher is patient.', exTr: 'Guru yang baik itu sabar.' },
        { en: 'busy', tr: 'sibuk', ex: 'She is busy this week.', exTr: 'Dia sibuk minggu ini.' },
        { en: 'funny', tr: 'lucu', ex: 'He tells funny stories.', exTr: 'Dia bercerita hal-hal yang lucu.' },
        { en: 'honest', tr: 'jujur', ex: 'I trust honest people.', exTr: 'Aku percaya pada orang yang jujur.' },
        { en: 'kind', tr: 'baik hati', ex: 'She is kind to everyone.', exTr: 'Dia baik hati pada semua orang.' }
      ],
      drill: [
        { a: 'Rama is friendly.', b: 'he always makes me laugh.', aTr: 'Rama ramah.', bTr: 'dia selalu membuatku tertawa.', answer: 'and', lower: true },
        { a: 'He is busy.', b: 'he finds time for friends.', aTr: 'Dia sibuk.', bTr: 'dia meluangkan waktu untuk teman.', answer: 'but', lower: true },
        { a: 'He is honest.', b: 'I trust him.', aTr: 'Dia jujur.', bTr: 'aku percaya padanya.', answer: 'so', lower: true },
        { a: 'I like him', b: 'he listens carefully.', aTr: 'Aku menyukainya', bTr: 'dia mendengarkan dengan saksama.', answer: 'because', lower: true }
      ]
    },
    speak: {
      question: 'Describe someone you know well.',
      questionTr: 'Jelaskan seseorang yang kamu kenal baik.',
      frame: 'My friend ___ is ___, and ___. I like this person because ___.',
      frameTr: 'Temanku ___ itu ___, dan ___. Aku menyukai orang ini karena ___.',
      requiredGroups: [['and'], ['because']],
      groupLabels: ['and', 'because'],
      minWords: 12,
      model: 'My friend Rama is funny, and he always makes jokes. I like this person because he is also very honest.',
      modelTr: 'Temanku Rama itu lucu, dan dia selalu membuat lelucon. Aku menyukai orang ini karena dia juga sangat jujur.'
    },
    write: {
      starter: 'I know someone who is ___. I like this person because ___, but ___.',
      starterTr: 'Aku kenal seseorang yang ___. Aku menyukai orang ini karena ___, tapi ___.',
      requiredGroups: [['because'], ['but']],
      groupLabels: ['because', 'but'],
      minWords: 10,
      hint: 'Pilih satu orang - teman, saudara, kolega - lalu sebutkan satu sifatnya, alasan kamu menyukainya, dan satu hal kecil yang kadang mengganggu.',
      model: 'I know someone who is patient. I like this person because she always listens, but she is sometimes too quiet.',
      modelTr: 'Aku kenal seseorang yang sabar. Aku menyukai orang ini karena dia selalu mendengarkan, tapi dia kadang terlalu pendiam.'
    }
  },

  {
    id: 'u3',
    label: 'Tempat',
    title: 'My Favorite Place',
    titleId: 'Tempat Favorit',
    glyph: 'map',
    connectorFocus: ['and', 'but', 'so', 'because'],
    story: {
      lines: [
        { en: 'There is a small warung near my house in Serang.', tr: 'Ada warung kecil dekat rumahku di Serang.' },
        { en: 'I like it because the food is cheap, and the owner is friendly.', tr: 'Aku menyukainya karena makanannya murah, dan pemiliknya ramah.' },
        { en: 'The place is simple, but it is always clean.', tr: 'Tempatnya sederhana, tapi selalu bersih.' },
        { en: 'I usually go there in the evening, so I can relax after work.', tr: 'Aku biasanya ke sana di malam hari, jadi bisa bersantai setelah bekerja.' },
        { en: 'It is not fancy, but it feels like home.', tr: 'Tempatnya tidak mewah, tapi terasa seperti rumah.' }
      ],
      gloss: {
        'warung': 'warung makan kecil',
        'cheap': 'murah',
        'simple': 'sederhana',
        'relax': 'bersantai',
        'fancy': 'mewah'
      }
    },
    listen: [
      {
        q: 'Which sentence best summarizes the story?',
        qTr: 'Kalimat mana yang paling tepat merangkum cerita ini?',
        opts: [
          'Naufal likes a simple, cheap warung near his house.',
          'Naufal is looking for a new restaurant in Jakarta.',
          'The warung near his house is always crowded.'
        ],
        why: 'Ceritanya tentang warung sederhana dan murah dekat rumahnya, bukan restoran baru atau keramaian.'
      },
      {
        q: 'Why does he like the warung?',
        qTr: 'Kenapa dia menyukai warung itu?',
        opts: [
          'Because the food is cheap and the owner is friendly.',
          'Because it is the most expensive place in town.',
          'Because it just opened last week.'
        ],
        why: '"I like it because the food is cheap, and the owner is friendly" - murah dan pemiliknya ramah.'
      },
      {
        q: 'When does he usually go there?',
        qTr: 'Kapan dia biasanya pergi ke sana?',
        opts: [
          'In the evening, after work.',
          'Early in the morning.',
          'Only on weekends.'
        ],
        why: '"I usually go there in the evening, so I can relax after work" - malam hari, setelah bekerja.'
      }
    ],
    vocab: {
      items: [
        { en: 'cheap', tr: 'murah', ex: 'The food here is cheap.', exTr: 'Makanan di sini murah.' },
        { en: 'simple', tr: 'sederhana', ex: 'I like a simple place.', exTr: 'Aku suka tempat yang sederhana.' },
        { en: 'clean', tr: 'bersih', ex: 'The warung is always clean.', exTr: 'Warungnya selalu bersih.' },
        { en: 'fancy', tr: 'mewah', ex: 'It is not a fancy restaurant.', exTr: 'Itu bukan restoran yang mewah.' },
        { en: 'quiet', tr: 'tenang', ex: 'I like quiet places to think.', exTr: 'Aku suka tempat tenang untuk berpikir.' },
        { en: 'crowded', tr: 'ramai, penuh orang', ex: 'The market is crowded on weekends.', exTr: 'Pasarnya ramai di akhir pekan.' }
      ],
      drill: [
        { a: 'The food is cheap.', b: 'the owner is friendly.', aTr: 'Makanannya murah.', bTr: 'pemiliknya ramah.', answer: 'and', lower: true },
        { a: 'The place is simple.', b: 'it is always clean.', aTr: 'Tempatnya sederhana.', bTr: 'selalu bersih.', answer: 'but', lower: true },
        { a: 'I want to relax after work.', b: 'I go there in the evening.', aTr: 'Aku ingin bersantai setelah kerja.', bTr: 'aku ke sana di malam hari.', answer: 'so', lower: true },
        { a: 'I like this place', b: 'it feels like home.', aTr: 'Aku suka tempat ini', bTr: 'rasanya seperti rumah.', answer: 'because', lower: true }
      ]
    },
    speak: {
      question: 'What is your favorite place?',
      questionTr: 'Apa tempat favoritmu?',
      frame: 'My favorite place is ___. I like it because ___, and ___.',
      frameTr: 'Tempat favoritku adalah ___. Aku menyukainya karena ___, dan ___.',
      requiredGroups: [['because'], ['and']],
      groupLabels: ['because', 'and'],
      minWords: 12,
      model: 'My favorite place is a small warung near my house. I like it because the food is cheap, and it always feels calm.',
      modelTr: 'Tempat favoritku adalah warung kecil dekat rumahku. Aku menyukainya karena makanannya murah, dan selalu terasa tenang.'
    },
    write: {
      starter: 'My favorite place is ___. I like it because ___, but ___.',
      starterTr: 'Tempat favoritku adalah ___. Aku menyukainya karena ___, tapi ___.',
      requiredGroups: [['because'], ['but']],
      groupLabels: ['because', 'but'],
      minWords: 10,
      hint: 'Bisa warung, kamar, taman, atau tempat kerjamu. Sebutkan alasan kamu menyukainya dan satu hal yang bukan sempurna darinya.',
      model: 'My favorite place is my desk by the window. I like it because the light is good, but it gets noisy in the afternoon.',
      modelTr: 'Tempat favoritku adalah mejaku dekat jendela. Aku menyukainya karena cahayanya bagus, tapi jadi berisik di siang hari.'
    }
  },

  {
    id: 'u4',
    label: 'Pekerjaan',
    title: 'My Work',
    titleId: 'Pekerjaan Saya',
    glyph: 'case',
    connectorFocus: ['and', 'but', 'so', 'because'],
    story: {
      lines: [
        { en: 'My job is writing.', tr: 'Pekerjaanku adalah menulis.' },
        { en: 'I write articles, and I also edit content for a website.', tr: 'Aku menulis artikel, dan juga menyunting konten untuk sebuah situs.' },
        { en: 'The work is interesting, but it can be busy, especially before a deadline.', tr: 'Pekerjaannya menarik, tapi bisa sibuk, terutama menjelang tenggat waktu.' },
        { en: 'I enjoy it because I can share stories with many people.', tr: 'Aku menikmatinya karena bisa membagikan cerita kepada banyak orang.' },
        { en: 'Sometimes I feel tired, so I take short breaks between tasks.', tr: 'Kadang aku merasa lelah, jadi aku mengambil jeda singkat di antara tugas.' }
      ],
      gloss: {
        'articles': 'artikel',
        'deadline': 'tenggat waktu',
        'enjoy': 'menikmati',
        'breaks': 'jeda, istirahat',
        'tasks': 'tugas-tugas'
      }
    },
    listen: [
      {
        q: 'Which sentence best summarizes the story?',
        qTr: 'Kalimat mana yang paling tepat merangkum cerita ini?',
        opts: [
          'Naufal writes and edits, and he enjoys sharing stories.',
          'Naufal wants to quit his writing job.',
          'Naufal only works on weekends.'
        ],
        why: 'Ceritanya tentang menulis, menyunting, dan menikmati berbagi cerita - bukan tentang berhenti kerja.'
      },
      {
        q: 'Why does he enjoy his work?',
        qTr: 'Kenapa dia menikmati pekerjaannya?',
        opts: [
          'Because he can share stories with many people.',
          'Because the deadlines are never stressful.',
          'Because he works alone all day.'
        ],
        why: '"I enjoy it because I can share stories with many people" - bisa membagikan cerita.'
      },
      {
        q: 'What does he do when he feels tired?',
        qTr: 'Apa yang dia lakukan saat merasa lelah?',
        opts: [
          'He takes short breaks between tasks.',
          'He stops working for the whole day.',
          'He writes even faster.'
        ],
        why: '"so I take short breaks between tasks" - mengambil jeda singkat.'
      }
    ],
    vocab: {
      items: [
        { en: 'interesting', tr: 'menarik', ex: 'My work is interesting.', exTr: 'Pekerjaanku menarik.' },
        { en: 'creative', tr: 'kreatif', ex: 'Writing is a creative job.', exTr: 'Menulis adalah pekerjaan yang kreatif.' },
        { en: 'careful', tr: 'teliti, berhati-hati', ex: 'An editor must be careful.', exTr: 'Seorang editor harus teliti.' },
        { en: 'tiring', tr: 'melelahkan', ex: 'Deadlines can be tiring.', exTr: 'Tenggat waktu bisa melelahkan.' },
        { en: 'flexible', tr: 'fleksibel', ex: 'I like a flexible schedule.', exTr: 'Aku suka jadwal yang fleksibel.' },
        { en: 'rewarding', tr: 'memuaskan, membuahkan hasil', ex: 'Finishing an article feels rewarding.', exTr: 'Menyelesaikan artikel terasa memuaskan.' }
      ],
      drill: [
        { a: 'I write articles.', b: 'I edit content.', aTr: 'Aku menulis artikel.', bTr: 'aku menyunting konten.', answer: 'and', lower: true },
        { a: 'The work is interesting.', b: 'it can be busy.', aTr: 'Pekerjaannya menarik.', bTr: 'bisa sibuk.', answer: 'but', lower: true },
        { a: 'I feel tired.', b: 'I take a short break.', aTr: 'Aku merasa lelah.', bTr: 'aku mengambil jeda singkat.', answer: 'so', lower: true },
        { a: 'I enjoy my work', b: 'I can share stories.', aTr: 'Aku menikmati pekerjaanku', bTr: 'aku bisa membagikan cerita.', answer: 'because', lower: true }
      ]
    },
    speak: {
      question: 'What is your job like?',
      questionTr: 'Seperti apa pekerjaanmu?',
      frame: 'My job is ___. I like it because ___, but ___.',
      frameTr: 'Pekerjaanku adalah ___. Aku menyukainya karena ___, tapi ___.',
      requiredGroups: [['because'], ['but']],
      groupLabels: ['because', 'but'],
      minWords: 12,
      model: 'My job is writing and editing. I like it because I can share stories with people, but it gets busy before a deadline.',
      modelTr: 'Pekerjaanku adalah menulis dan menyunting. Aku menyukainya karena bisa membagikan cerita, tapi jadi sibuk menjelang tenggat waktu.'
    },
    write: {
      starter: 'My work is ___. I enjoy it because ___, so ___.',
      starterTr: 'Pekerjaanku adalah ___. Aku menikmatinya karena ___, jadi ___.',
      requiredGroups: [['because'], ['so']],
      groupLabels: ['because', 'so'],
      minWords: 10,
      hint: 'Sebutkan jenis pekerjaanmu, alasan kamu menikmatinya, dan satu hal yang kamu lakukan sebagai hasilnya.',
      model: 'My work is writing for a community website. I enjoy it because it helps other people learn, so I try to write clearly every time.',
      modelTr: 'Pekerjaanku adalah menulis untuk situs komunitas. Aku menikmatinya karena membantu orang lain belajar, jadi aku berusaha menulis dengan jelas setiap saat.'
    }
  },

  {
    id: 'u5',
    label: 'Rencana',
    title: 'My Plans',
    titleId: 'Rencana Saya',
    glyph: 'compass',
    connectorFocus: ['and', 'but', 'so', 'because'],
    story: {
      lines: [
        { en: 'Next month I will go to Pare.', tr: 'Bulan depan aku akan pergi ke Pare.' },
        { en: 'I hope to improve my English, so I can use it for my writing work.', tr: 'Aku berharap bisa meningkatkan bahasa Inggrisku, jadi aku bisa memakainya untuk pekerjaan menulisku.' },
        { en: 'I am a little nervous, but I am also excited.', tr: 'Aku sedikit gugup, tapi juga tidak sabar.' },
        { en: 'I plan to study every day, and I want to speak more confidently.', tr: 'Aku berencana belajar setiap hari, dan ingin bicara dengan lebih percaya diri.' },
        { en: 'I believe this experience will help me grow.', tr: 'Aku percaya pengalaman ini akan membantuku berkembang.' }
      ],
      gloss: {
        'improve': 'meningkatkan',
        'nervous': 'gugup',
        'excited': 'tidak sabar, bersemangat',
        'confidently': 'dengan percaya diri',
        'grow': 'berkembang'
      }
    },
    listen: [
      {
        q: 'Which sentence best summarizes the story?',
        qTr: 'Kalimat mana yang paling tepat merangkum cerita ini?',
        opts: [
          'Naufal is going to Pare to improve his English.',
          'Naufal has already finished his English course.',
          'Naufal does not want to study anymore.'
        ],
        why: 'Ceritanya tentang rencana pergi ke Pare untuk belajar bahasa Inggris, bukan tentang sudah selesai atau menyerah.'
      },
      {
        q: 'Why does he want to improve his English?',
        qTr: 'Kenapa dia ingin meningkatkan bahasa Inggrisnya?',
        opts: [
          'So he can use it for his writing work.',
          'So he can stop writing completely.',
          'So he can move to another country.'
        ],
        why: '"so I can use it for my writing work" - untuk pekerjaan menulisnya.'
      },
      {
        q: 'How does he feel about the plan?',
        qTr: 'Bagaimana perasaannya tentang rencana ini?',
        opts: [
          'A little nervous, but also excited.',
          'Completely confident already.',
          'Bored and uninterested.'
        ],
        why: '"I am a little nervous, but I am also excited" - gugup sekaligus tidak sabar.'
      }
    ],
    vocab: {
      items: [
        { en: 'nervous', tr: 'gugup', ex: 'I feel nervous before a trip.', exTr: 'Aku merasa gugup sebelum perjalanan.' },
        { en: 'excited', tr: 'tidak sabar, bersemangat', ex: 'She is excited about the new course.', exTr: 'Dia tidak sabar dengan kursus barunya.' },
        { en: 'confident', tr: 'percaya diri', ex: 'I want to speak confidently.', exTr: 'Aku ingin bicara dengan percaya diri.' },
        { en: 'determined', tr: 'bertekad', ex: 'He is determined to finish the course.', exTr: 'Dia bertekad menyelesaikan kursusnya.' },
        { en: 'hopeful', tr: 'penuh harapan', ex: 'I am hopeful about this plan.', exTr: 'Aku penuh harapan dengan rencana ini.' },
        { en: 'ready', tr: 'siap', ex: 'I feel ready for Pare.', exTr: 'Aku merasa siap untuk Pare.' }
      ],
      drill: [
        { a: 'I want to improve my English.', b: 'I can use it for work.', aTr: 'Aku ingin meningkatkan bahasa Inggrisku.', bTr: 'aku bisa memakainya untuk kerja.', answer: 'so', lower: true },
        { a: 'I am nervous.', b: 'I am also excited.', aTr: 'Aku gugup.', bTr: 'aku juga tidak sabar.', answer: 'but', lower: true },
        { a: 'I will study every day,', b: 'I want to speak confidently.', aTr: 'Aku akan belajar setiap hari,', bTr: 'aku ingin bicara dengan percaya diri.', answer: 'and', lower: true },
        { a: 'I feel hopeful', b: 'this plan matters to me.', aTr: 'Aku merasa penuh harapan', bTr: 'rencana ini penting bagiku.', answer: 'because', lower: true }
      ]
    },
    speak: {
      question: 'What are your plans for the future?',
      questionTr: 'Apa rencanamu untuk masa depan?',
      frame: 'I hope to ___, so I will ___. I feel ___ because ___.',
      frameTr: 'Aku berharap bisa ___, jadi aku akan ___. Aku merasa ___ karena ___.',
      requiredGroups: [['so'], ['because']],
      groupLabels: ['so', 'because'],
      minWords: 14,
      model: 'I hope to improve my English, so I will study every day in Pare. I feel excited because this is a new chapter for me.',
      modelTr: 'Aku berharap bisa meningkatkan bahasa Inggrisku, jadi aku akan belajar setiap hari di Pare. Aku merasa bersemangat karena ini babak baru bagiku.'
    },
    write: {
      starter: 'I hope to ___, so I ___. I feel ___ because ___.',
      starterTr: 'Aku berharap bisa ___, jadi aku ___. Aku merasa ___ karena ___.',
      requiredGroups: [['so'], ['because']],
      groupLabels: ['so', 'because'],
      minWords: 12,
      hint: 'Tulis satu rencana nyata untukmu - bisa soal Pare, pekerjaan, atau hal lain - lengkap dengan langkah dan perasaanmu.',
      model: 'I hope to speak English more confidently, so I practice every day. I feel determined because I know this will help my career.',
      modelTr: 'Aku berharap bisa bicara bahasa Inggris dengan lebih percaya diri, jadi aku berlatih setiap hari. Aku merasa bertekad karena aku tahu ini akan membantu karierku.'
    }
  }
];
