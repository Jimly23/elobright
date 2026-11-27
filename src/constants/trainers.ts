export interface TrainerSession {
  id: string;
  sessionNumber: number;
  label: string;
  title: string;
  description: string;
  duration: string;
  format: string;
  topics: string[];
  keyTakeaways: string[];
  practicePrompt: string;
}

export interface Trainer {
  id: number;
  slug: string;
  name: string;
  role: string;
  specialty: string;
  education: string;
  experience: string;
  sessions: string;
  rating: number;
  expertise: string[];
  languages: string;
  image: string;
  available: boolean;
  price: string;
  bio: string;
  highlights: string[];
  sessionsList: TrainerSession[];
}

export const TRAINERS: Trainer[] = [
  {
    id: 1,
    slug: 'gabrielle-r',
    name: 'Gabrielle R.',
    role: 'TOEFL Speaking Coach',
    specialty: 'Speaking confidence',
    education: 'Universitas Indonesia',
    experience: '7 years',
    sessions: '1.200+',
    rating: 4.9,
    expertise: ['TOEFL Speaking', 'Pronunciation', 'Fluency'],
    languages: 'English · Indonesian',
    image: '/trainer/Trainer 2.png',
    available: true,
    price: 'Rp 149.000',
    bio: 'Speak clearly and confidently under time pressure. Program terstruktur untuk menguasai seluruh tipe tugas TOEFL iBT Speaking — mulai dari Independent Task hingga Academic Integrated Synthesis dengan strategi catatan cepat dan intonasi natural.',
    highlights: [
      '6 sesi materi terstruktur TOEFL Speaking',
      'Template jawaban & strategi 15 detik persiapan',
      'Latihan rekaman suara & evaluasi rubrik ETS',
    ],
    sessionsList: [
      {
        id: 'gabrielle-sesi-1',
        sessionNumber: 1,
        label: 'Sesi 1',
        title: '15-Second Idea Mapping: Menaklukkan Independent Speaking',
        description:
          'Pelajari cara menyusun opini, 2 alasan kuat, dan contoh spesifik hanya dalam waktu persiapan 15 detik tanpa blank.',
        duration: '45 menit',
        format: 'Video + Drill',
        topics: ['Independent Task', 'Idea Structuring', 'Time Framing'],
        keyTakeaways: [
          'Formula PREP (Point, Reason, Example, Point) untuk respons 45 detik',
          'Cara menghindari jeda panjang ("umm/uhh") saat memulai jawaban',
          'Bank ide cepat untuk topik kampus, teknologi, dan kebiasaan belajar',
        ],
        practicePrompt:
          'Do you prefer studying alone or in a study group? Explain your preference in 45 seconds using one concrete example.',
      },
      {
        id: 'gabrielle-sesi-2',
        sessionNumber: 2,
        label: 'Sesi 2',
        title: 'Campus Situation Mastery: Merangkum Kebijakan & Opini Mahasiswa',
        description:
          'Teknik mencatat poin utama pengumuman kampus dan menangkap sikap pembicara secara akurat untuk Task 2.',
        duration: '50 menit',
        format: 'Video + Audio',
        topics: ['Task 2 Integrated', 'Note-Taking', 'Paraphrasing'],
        keyTakeaways: [
          'Membaca teks pengumuman 45 detik dengan fokus pada perubahan + 2 alasan',
          'Membedakan opini utama pembicara dan alasan penolakan/dukungannya',
          'Struktur transisi 60 detik yang ringkas dan bebas pengulangan',
        ],
        practicePrompt:
          'Summarize the university announcement about library hours and explain why the female student disagrees with the change.',
      },
      {
        id: 'gabrielle-sesi-3',
        sessionNumber: 3,
        label: 'Sesi 3',
        title: 'Academic Concept Synthesis: Menghubungkan Reading & Lecture',
        description:
          'Kuasai Task 3 dengan menghubungkan definisi akademik dari teks bacaan dengan ilustrasi dosen di rekaman kuliah.',
        duration: '55 menit',
        format: 'Video + Worksheet',
        topics: ['Task 3 Academic', 'Concept Mapping', 'Example Synthesis'],
        keyTakeaways: [
          'Menemukan kalimat definisi inti di paragraf bacaan dalam 20 detik',
          'Mencatat dua studi kasus atau eksperimen dosen tanpa menulis kalimat penuh',
          'Membagi porsi waktu 15 detik definisi + 45 detik penjelasan contoh',
        ],
        practicePrompt:
          'Explain the concept of "cognitive dissonance" using the professor’s example from the psychology lecture.',
      },
      {
        id: 'gabrielle-sesi-4',
        sessionNumber: 4,
        label: 'Sesi 4',
        title: 'Lecture Summary Pro: Teknik Catatan Simbol & Poin Utama',
        description:
          'Latihan menyaring kuliah akademik berdurasi 2 menit menjadi ringkasan lisan yang runtut dan bernilai tinggi untuk Task 4.',
        duration: '50 menit',
        format: 'Video + Audio',
        topics: ['Task 4 Lecture', 'Symbol Shorthand', 'Academic Flow'],
        keyTakeaways: [
          'Sistem singkatan dan panah untuk mencatat sebab-akibat dengan cepat',
          'Menangkap dua sub-topik kuliah meski kosakata terasa teknis',
          'Menutup jawaban tepat sebelum timer 60 detik habis',
        ],
        practicePrompt:
          'Using points and examples from the biology lecture, explain two adaptations desert animals use to conserve water.',
      },
      {
        id: 'gabrielle-sesi-5',
        sessionNumber: 5,
        label: 'Sesi 5',
        title: 'Natural Delivery Clinic: Intonasi, Pace & Kejelasan Pelafalan',
        description:
          'Hilangkan nada kaku seperti membaca skrip dengan latihan word stress, phrasing, dan kontrol kecepatan bicara.',
        duration: '40 menit',
        format: 'Pronunciation Lab',
        topics: ['Pronunciation', 'Intonation', 'Fluency Flow'],
        keyTakeaways: [
          'Penekanan kata kunci (content words) agar terdengar jelas bagi penilai',
          'Teknik chunking kalimat agar napas dan ritme tetap stabil',
          'Perbaikan bunyi konsonan akhir yang sering hilang saat berbicara cepat',
        ],
        practicePrompt:
          'Record a 45-second response focusing on pausing cleanly at comma boundaries and stressing contrast words.',
      },
      {
        id: 'gabrielle-sesi-6',
        sessionNumber: 6,
        label: 'Sesi 6',
        title: 'Full TOEFL Speaking Simulation & Score Rubric Breakdown',
        description:
          'Simulasi penuh 4 tugas TOEFL Speaking berurutan lengkap dengan checklist evaluasi berdasarkan rubrik resmi.',
        duration: '60 menit',
        format: 'Mock Test + Review',
        topics: ['Full Simulation', 'ETS Rubric', 'Score Boost'],
        keyTakeaways: [
          'Simulasi kondisi ujian asli untuk Task 1–4 tanpa jeda panjang',
          'Audit mandiri pada aspek Delivery, Language Use, dan Topic Development',
          'Rencana perbaikan 7 hari menjelang hari ujian resmi',
        ],
        practicePrompt:
          'Complete all 4 timed speaking prompts back-to-back and score each recording using the 0–4 ETS rubric.',
      },
    ],
  },
  {
    id: 2,
    slug: 'rizki-teguh',
    name: 'Rizki Teguh',
    role: 'TOEFL Reading Coach',
    specialty: 'Reading strategy',
    education: 'Universitas Gadjah Mada',
    experience: '9 years',
    sessions: '1.800+',
    rating: 4.8,
    expertise: ['TOEFL Reading', 'Academic Texts', 'Inference'],
    languages: 'English · Indonesian',
    image: '/trainer/Trainer 1.png',
    available: true,
    price: 'Rp 149.000',
    bio: 'Master academic texts with proven strategies. Latih kecepatan membaca, akurasi analisis paragraf, dan ketepatan menjawab 10 tipe soal TOEFL iBT Reading tanpa kehabisan waktu.',
    highlights: [
      '6 sesi strategi taktis TOEFL Reading',
      'Bedah paragraf akademik sains, sejarah & sosial',
      'Latihan manajemen waktu 18 menit per passage',
    ],
    sessionsList: [
      {
        id: 'rizki-sesi-1',
        sessionNumber: 1,
        label: 'Sesi 1',
        title: 'Active Skimming & Structural Mapping dalam 90 Detik',
        description:
          'Cara memetakan ide pokok setiap paragraf secara cepat sebelum masuk ke pertanyaan pertama.',
        duration: '45 menit',
        format: 'Video + Passage Drill',
        topics: ['Skimming', 'Topic Sentence', 'Passage Map'],
        keyTakeaways: [
          'Membaca kalimat pertama dan penanda transisi untuk memahami alur teks',
          'Menandai hubungan kontras, sebab-akibat, dan contoh antarparagraf',
          'Menghemat hingga 4 menit waktu baca pada setiap teks panjang',
        ],
        practicePrompt:
          'Read a 700-word academic passage in 90 seconds and write a 1-line summary for each paragraph.',
      },
      {
        id: 'rizki-sesi-2',
        sessionNumber: 2,
        label: 'Sesi 2',
        title: 'Factual, Negative Factual & Trap Eliminator',
        description:
          'Kenali jebakan opsi jawaban seperti extreme modifiers, out-of-scope claims, dan pembalikan makna.',
        duration: '50 menit',
        format: 'Video + Quiz',
        topics: ['Factual Detail', 'EXCEPT Questions', 'Distractors'],
        keyTakeaways: [
          'Teknik keyword anchoring untuk menemukan bukti langsung di teks',
          'Menghindari pilihan jawaban yang memakai kata teks tetapi salah relasi',
          'Checklist cepat menyelesaikan soal NOT/EXCEPT tanpa ragu',
        ],
        practicePrompt:
          'Identify why 3 distractor options fail in a set of 5 Negative Factual TOEFL questions.',
      },
      {
        id: 'rizki-sesi-3',
        sessionNumber: 3,
        label: 'Sesi 3',
        title: 'Inference & Rhetorical Purpose: Membaca Maksud Penulis',
        description:
          'Latihan menarik kesimpulan logis yang pasti didukung teks serta memahami alasan penulis menyisipkan contoh.',
        duration: '50 menit',
        format: 'Video + Case Study',
        topics: ['Inference', 'Author Purpose', 'Logical Link'],
        keyTakeaways: [
          'Membedakan kesimpulan yang valid dengan asumsi di luar teks',
          'Menjawab soal "Why does the author mention..." lewat konteks kalimat sebelumnya',
          'Mengenali kata penanda penekanan dan pergeseran argumen',
        ],
        practicePrompt:
          'Analyze 4 Rhetorical Purpose questions and trace the exact claim each example supports.',
      },
      {
        id: 'rizki-sesi-4',
        sessionNumber: 4,
        label: 'Sesi 4',
        title: 'Academic Vocabulary in Context Tanpa Kamus',
        description:
          'Pecahkan makna kata akademik sulit lewat petunjuk definisi, sinonim, dan kontras di sekitar kalimat.',
        duration: '40 menit',
        format: 'Video + Word Lab',
        topics: ['Context Clues', 'Academic Lexis', 'Substitution'],
        keyTakeaways: [
          '4 jenis context clues paling sering muncul di teks TOEFL',
          'Metode substitusi langsung opsi ke dalam kalimat asli',
          'Daftar 120 kosakata akademik berfrekuensi tinggi di bidang sains & sosial',
        ],
        practicePrompt:
          'Guess the meaning of 10 highlighted academic words purely from surrounding sentence cues.',
      },
      {
        id: 'rizki-sesi-5',
        sessionNumber: 5,
        label: 'Sesi 5',
        title: 'Sentence Simplification, Insert Text & Prose Summary',
        description:
          'Taklukkan tiga tipe soal bernilai tinggi di akhir setiap passage dengan metode eliminasi presisi.',
        duration: '55 menit',
        format: 'Video + Practice',
        topics: ['Prose Summary', 'Insert Text', 'Sentence Meaning'],
        keyTakeaways: [
          'Memilih 3 gagasan utama dan membuang detail minor pada Prose Summary',
          'Menggunakan pronoun & reference cues untuk soal Insert Text',
          'Mempertahankan ide inti sekaligus hubungan logis pada Sentence Simplification',
        ],
        practicePrompt:
          'Complete 3 Prose Summary items and justify why each unchosen option is a minor detail or distortion.',
      },
      {
        id: 'rizki-sesi-6',
        sessionNumber: 6,
        label: 'Sesi 6',
        title: 'Timed Reading Sprint & Diagnostic Error Review',
        description:
          'Simulasi penuh dengan batas waktu ketat dan analisis pola kesalahan untuk menembus skor 26+.',
        duration: '60 menit',
        format: 'Mock Test + Review',
        topics: ['Pacing Strategy', 'Error Log', 'Target 26+'],
        keyTakeaways: [
          'Pembagian checkpoint waktu per 5 soal agar tidak terburu-buru di akhir',
          'Klasifikasi kesalahan: kosakata, tergesa-gesa, atau salah tafsir struktur',
          'Strategi menebak cerdas jika waktu tersisa kurang dari 1 menit',
        ],
        practicePrompt:
          'Finish 2 full TOEFL passages in 35 minutes and categorize every missed question in your error log.',
      },
    ],
  },
  {
    id: 3,
    slug: 'maretta-p',
    name: 'Maretta P.',
    role: 'IELTS Speaking Coach',
    specialty: 'Test strategy',
    education: 'Monash University',
    experience: '9 years',
    sessions: '2.100+',
    rating: 4.9,
    expertise: ['IELTS Speaking', 'Cue Card', 'Band 7.5+'],
    languages: 'English · Indonesian',
    image: '/trainer/Trainer 4.png',
    available: false,
    price: 'Rp 169.000',
    bio: 'Ace the interview with natural, fluent answers. Pendampingan lengkap IELTS Speaking Part 1, 2, dan 3 agar jawaban terdengar autentik, kaya kosakata idiomatis, dan terstruktur menuju Band 7.5+.',
    highlights: [
      '6 sesi intensif IELTS Speaking Part 1–3',
      'Strategi Cue Card 2 menit tanpa kehabisan ide',
      'Simulasi wawancara & penilaian 4 kriteria IELTS',
    ],
    sessionsList: [
      {
        id: 'maretta-sesi-1',
        sessionNumber: 1,
        label: 'Sesi 1',
        title: 'Part 1 Warm-Up: Jawaban Natural Tanpa Terkesan Menghafal',
        description:
          'Bangun kesan pertama yang kuat di 4 menit awal wawancara dengan jawaban singkat yang padat dan ekspresif.',
        duration: '45 menit',
        format: 'Video + Drill',
        topics: ['Part 1', 'Natural Tone', 'Answer Extension'],
        keyTakeaways: [
          'Aturan 2–3 kalimat: jawaban langsung + alasan + nuansa personal',
          'Menghindari frasa hafalan yang terdengar kaku bagi examiner',
          'Menguasai topik favorit: hometown, work/study, hobbies, dan routines',
        ],
        practicePrompt:
          'Answer 5 Part 1 questions in a row using varied opening phrases and one personal detail per answer.',
      },
      {
        id: 'maretta-sesi-2',
        sessionNumber: 2,
        label: 'Sesi 2',
        title: 'Part 2 Cue Card Storytelling: Bicara Lancar Selama 2 Menit',
        description:
          'Gunakan peta cerita Past-Present-Future agar monolog Part 2 mengalir mulus tanpa kehabisan bahan.',
        duration: '50 menit',
        format: 'Video + Template',
        topics: ['Part 2 Cue Card', 'Storytelling', '1-Min Prep'],
        keyTakeaways: [
          'Memanfaatkan 1 menit catatan dengan bullet poin kata benda dan emosi',
          'Menghubungkan seluruh poin cue card secara organik dalam cerita',
          'Teknik memperpanjang detail deskriptif bila masih tersisa 30 detik',
        ],
        practicePrompt:
          'Prepare for 60 seconds and speak for 2 full minutes describing a memorable skill you learned recently.',
      },
      {
        id: 'maretta-sesi-3',
        sessionNumber: 3,
        label: 'Sesi 3',
        title: 'Part 3 Abstract Discussion: Berargumen Seperti Penutur Mahir',
        description:
          'Jawab pertanyaan analitis dan perbandingan sosial di Part 3 dengan perspektif seimbang dan contoh relevan.',
        duration: '55 menit',
        format: 'Video + Case Drill',
        topics: ['Part 3 Discussion', 'Critical Thinking', 'Speculation'],
        keyTakeaways: [
          'Kerangka A.R.E.A (Answer, Reason, Example, Alternative perspective)',
          'Frasa elegan untuk membeli waktu berpikir secara natural',
          'Menguasai modal verbs & conditionals untuk memprediksi tren masa depan',
        ],
        practicePrompt:
          'Discuss how technology has changed family communication across generations for 45 seconds per prompt.',
      },
      {
        id: 'maretta-sesi-4',
        sessionNumber: 4,
        label: 'Sesi 4',
        title: 'Lexical Resource Upgrade: Collocation & Idiom Tepat Konteks',
        description:
          'Tingkatkan skor Lexical Resource ke Band 7.5–8.0 dengan kolokasi alami dan kosakata topik spesifik.',
        duration: '45 menit',
        format: 'Video + Vocab Bank',
        topics: ['Lexical Resource', 'Collocations', 'Band 8 Lexis'],
        keyTakeaways: [
          'Mengganti kata umum ("good", "very", "important") dengan kolokasi presisi',
          'Kapan idiom terdengar natural dan kapan sebaiknya dihindari',
          'Topik wajib: lingkungan, pendidikan, urbanisasi, dan budaya',
        ],
        practicePrompt:
          'Rewrite 6 basic spoken answers using natural verb-noun collocations without sounding forced.',
      },
      {
        id: 'maretta-sesi-5',
        sessionNumber: 5,
        label: 'Sesi 5',
        title: 'Fluency & Pronunciation Clinic: Rhythm & Connected Speech',
        description:
          'Perbaiki kelancaran, pengucapan, dan linking sounds agar berbicara terasa ringan dan mudah dipahami.',
        duration: '40 menit',
        format: 'Audio Lab',
        topics: ['Pronunciation', 'Connected Speech', 'Self-Correction'],
        keyTakeaways: [
          'Membedakan keraguan karena berpikir ide vs keraguan mencari kosakata',
          'Latihan sentence stress untuk menegaskan kontras dan emosi',
          'Cara melakukan self-correction cepat tanpa memutus alur bicara',
        ],
        practicePrompt:
          'Shadow a Band 8.5 speaking sample and compare sentence stress patterns with your own recording.',
      },
      {
        id: 'maretta-sesi-6',
        sessionNumber: 6,
        label: 'Sesi 6',
        title: 'Mock Face-to-Face IELTS Interview & Band Score Evaluation',
        description:
          'Simulasi wawancara penuh berdurasi 14 menit lengkap dengan estimasi Band Score per kriteria.',
        duration: '60 menit',
        format: 'Mock Interview',
        topics: ['Full Interview', 'Band Breakdown', 'Feedback'],
        keyTakeaways: [
          'Simulasi transisi realistis dari Part 1 ke Part 2 hingga Part 3',
          'Penilaian detail pada Fluency, Lexical, Grammar, dan Pronunciation',
          'Strategi menjaga ketenangan dan fokus saat menghadapi pertanyaan tak terduga',
        ],
        practicePrompt:
          'Run a complete 14-minute simulated IELTS Speaking test and review your 4-band criteria scores.',
      },
    ],
  },
  {
    id: 4,
    slug: 'm-fadel',
    name: 'M.Fadel',
    role: 'IELTS Writing Coach',
    specialty: 'Writing that scores',
    education: 'Nanyang Technological University',
    experience: '8 years',
    sessions: '950+',
    rating: 4.8,
    expertise: ['IELTS Writing', 'Task 1 & 2', 'Academic Essay'],
    languages: 'English · Indonesian',
    image: '/trainer/Trainer 3.png',
    available: true,
    price: 'Rp 169.000',
    bio: 'Structure Task 1 and Task 2 for a higher band. Pelajari cara menulis laporan data yang presisi dan esai argumentatif yang kohesif untuk menembus target Band 7.0+ di IELTS Academic Writing.',
    highlights: [
      '6 sesi bedah tuntas IELTS Writing Task 1 & Task 2',
      'Model esai Band 8 lengkap dengan catatan examiner',
      'Latihan struktur, kohesi & akurasi tata bahasa',
    ],
    sessionsList: [
      {
        id: 'fadel-sesi-1',
        sessionNumber: 1,
        label: 'Sesi 1',
        title: 'Task 1 Data Mastery: Grafik, Tabel & Overview Penentu Skor',
        description:
          'Kuasai cara menulis paragraf Overview yang tajam serta mengelompokkan data tren dan perbandingan tanpa bertele-tele.',
        duration: '50 menit',
        format: 'Video + Model Answer',
        topics: ['Task 1 Charts', 'Overview Paragraph', 'Data Grouping'],
        keyTakeaways: [
          'Mengapa Overview adalah syarat mutlak untuk menembus Band 7+ Task Achievement',
          'Memilih angka kunci dan membandingkan proporsi paling menonjol',
          'Variasi kalimat tren naik, turun, fluktuasi, dan stabil secara akurat',
        ],
        practicePrompt:
          'Write a 40-word Overview and two grouped body paragraphs for a multi-line graph in 20 minutes.',
      },
      {
        id: 'fadel-sesi-2',
        sessionNumber: 2,
        label: 'Sesi 2',
        title: 'Task 1 Process & Maps: Passive Voice & Spatial Sequencing',
        description:
          'Hadapi soal diagram proses dan peta perubahan wilayah yang sering muncul dengan kosakata lokasi dan urutan tepat.',
        duration: '45 menit',
        format: 'Video + Worksheet',
        topics: ['Process Diagram', 'Map Comparison', 'Passive Voice'],
        keyTakeaways: [
          'Penggunaan passive voice dan sequencing connectors pada proses manufaktur/alam',
          'Kosakata arah kompas dan transformasi bangunan pada soal Maps',
          'Menentukan titik awal dan pengelompokan tahap agar laporan tetap ringkas',
        ],
        practicePrompt:
          'Describe the transformation of a coastal town across two time periods using accurate passive structures.',
      },
      {
        id: 'fadel-sesi-3',
        sessionNumber: 3,
        label: 'Sesi 3',
        title: 'Task 2 Essay Architecture: Thesis, Topic Sentence & Alur Logis',
        description:
          'Bangun kerangka esai 250+ kata dalam 5 menit pertama agar seluruh paragraf menjawab prompt secara langsung.',
        duration: '50 menit',
        format: 'Video + Blueprint',
        topics: ['Task 2 Structure', 'Thesis Statement', 'Paragraph Unity'],
        keyTakeaways: [
          'Formula Introduction 2 kalimat: paraphrase prompt + posisi thesis yang jelas',
          'Struktur paragraf isi PEEL (Point, Explain, Example, Link)',
          'Menghindari contoh yang terlalu umum dan kesimpulan yang memperkenalkan ide baru',
        ],
        practicePrompt:
          'Draft a 5-minute outline and full Introduction for an essay on remote work productivity.',
      },
      {
        id: 'fadel-sesi-4',
        sessionNumber: 4,
        label: 'Sesi 4',
        title: '5 Tipe Esai Task 2: Opinion, Discussion & Problem-Solution',
        description:
          'Pahami perbedaan halus tiap jenis pertanyaan Task 2 agar tidak kehilangan poin Task Response karena salah pendekatan.',
        duration: '55 menit',
        format: 'Video + Case Study',
        topics: ['Agree/Disagree', 'Both Views', 'Two-Part Questions'],
        keyTakeaways: [
          'Cara menjaga konsistensi posisi pada esai "To what extent do you agree?"',
          'Menyeimbangkan dua sudut pandang pada esai "Discuss both views and give your opinion"',
          'Menjawab semua sub-pertanyaan secara proporsional pada Two-Part Essays',
        ],
        practicePrompt:
          'Compare two essay outlines for a "Discuss both views" prompt and refine the balanced conclusion.',
      },
      {
        id: 'fadel-sesi-5',
        sessionNumber: 5,
        label: 'Sesi 5',
        title: 'Cohesion & Grammatical Range: Menuju Band 7.5–8.0',
        description:
          'Upgrade kualitas kalimat kompleks, referencing, dan penggunaan linking devices tanpa terkesan mekanis.',
        duration: '45 menit',
        format: 'Video + Editing Lab',
        topics: ['Cohesion', 'Complex Sentences', 'Grammar Accuracy'],
        keyTakeaways: [
          'Mengganti pengulangan kata benda dengan referencing ("this trend", "such measures")',
          'Memadukan relative clauses, participle clauses, dan conditional sentences',
          'Daftar kesalahan artikel, subject-verb agreement, dan koma yang paling sering terjadi',
        ],
        practicePrompt:
          'Edit a Band 6.0 sample essay to eliminate repetitive connectors and fix 5 complex sentence errors.',
      },
      {
        id: 'fadel-sesi-6',
        sessionNumber: 6,
        label: 'Sesi 6',
        title: '60-Minute Writing Simulation & Examiner Rubric Audit',
        description:
          'Latihan manajemen waktu 20 menit Task 1 + 40 menit Task 2 disertai panduan self-audit sebelum dikumpulkan.',
        duration: '60 menit',
        format: 'Mock Test + Review',
        topics: ['Timed Writing', 'Rubric Audit', 'Proofreading'],
        keyTakeaways: [
          'Strategi 3 menit proofreading terakhir untuk memangkas kesalahan grammar fatal',
          'Audit mandiri berdasarkan 4 band descriptors resmi IELTS Writing',
          'Checklist target kata dan keseimbangan bobot antara Task 1 dan Task 2',
        ],
        practicePrompt:
          'Complete a full 60-minute Task 1 + Task 2 simulation and run the 5-point proofreading audit.',
      },
    ],
  },
];

export function getTrainerBySlug(slug: string): Trainer | undefined {
  return TRAINERS.find((trainer) => trainer.slug === slug);
}

export function getOtherTrainers(currentSlug: string): Trainer[] {
  return TRAINERS.filter((trainer) => trainer.slug !== currentSlug);
}
