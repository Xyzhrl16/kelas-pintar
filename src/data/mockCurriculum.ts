import { CurriculumTopic, Badge, StudentProfile, QuizQuestion, GradeLevel, ModulPembelajaran } from '../types';
import { INITIAL_TRYOUT_RESULTS } from './bimbelData';

export const INITIAL_TOPICS: CurriculumTopic[] = [
  {
    id: 'mat-berhitung-1',
    title: 'Berhitung Ceria 1-20 & Nilai Tempat Angka',
    grade: 1,
    subject: 'Matematika Ceria',
    phase: 'Fase A (Kls 1-2)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Mengenal bilangan 1 sampai 20, membandingkan jumlah benda, dan memahami nilai puluhan serta satuan.',
    visualAnalogy: 'Menghitung jeruk itu seperti menaruh kelereng ke dalam kotak mainan satu per satu dengan teliti!',
    realWorldExample: 'Menghitung jumlah jeruk manis dan kue yang dibeli ibu di pasar untuk keluarga.',
    characterValue: 'Ketelitian dan kebiasaan bersyukur atas rezeki makanan sehat.',
    funFact: 'Anak ayam yang baru menetas juga bisa membedakan jumlah biji jagung sedikit dan banyak!',
    learningSteps: [
      'Tunjuk benda satu per satu sambil menyebutkan angka secara urut: satu, dua, tiga...',
      'Kelompokkan benda menjadi kelompok sepuluh-sepuluh agar lebih mudah dihitung.',
      'Tuliskan lambang bilangannya dengan rapi di buku tulismu!'
    ]
  },
  {
    id: 'mat-penjumlahan-2',
    title: 'Penjumlahan & Pengurangan Puluhan (1-100)',
    grade: 2,
    subject: 'Matematika Ceria',
    phase: 'Fase A (Kls 1-2)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Menjumlahkan dan mengurangkan bilangan dua angka dengan teknik menyimpan dan meminjam yang mudah.',
    visualAnalogy: 'Menjumlahkan puluhan seperti menumpuk koin sepuluh-sepuluh, sangat rapi dan cepat dihitung!',
    realWorldExample: 'Menghitung total tabungan receh koin di celengan ayam buatan sendiri.',
    characterValue: 'Hemat, cermat, dan gemar menabung sejak kecil.',
    funFact: 'Celengan pertama di dunia dibuat berbentuk babi dan ayam dari tanah liat ratusan tahun lalu!',
    learningSteps: [
      'Pahami nilai tempat: satuan berada di kanan dan puluhan di sebelah kiri.',
      'Jumlahkan satuan terlebih dahulu, baru kemudian puluhannya.',
      'Gunakan teknik menyimpan jika hasil satuan melebihi angka 9.'
    ]
  },
  {
    id: 'mat-perkalian-3',
    title: 'Trik Kilat Perkalian & Pembagian Dasar',
    grade: 3,
    subject: 'Matematika Ceria',
    phase: 'Fase B (Kls 3-4)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Menguasai perkalian dasar dengan konsep penjumlahan berulang serta pembagian adil tanpa menghafal kaku.',
    visualAnalogy: 'Perkalian adalah jalan pintas penjumlahan yang sangat cepat bagaikan kereta kilat!',
    realWorldExample: 'Membeli 4 bungkus roti yang masing-masing berisi 3 kue bolu cokelat lezat.',
    characterValue: 'Ketekunan dan rasa percaya diri menyelesaikan tantangan angka.',
    funFact: 'Tabel perkalian pertama kali ditemukan pada lembaran bambu di Tiongkok kuno lebih dari 2.300 tahun lalu!',
    learningSteps: [
      'Ubah perkalian menjadi penjumlahan berulang (misal: 3 x 4 = 4 + 4 + 4).',
      'Gunakan trik jari tangan untuk menghitung kelipatan 6 sampai 9 dengan cepat.',
      'Pahami bahwa pembagian adalah kebalikan dari perkalian.'
    ]
  },
  {
    id: 'mat-pecahan-4',
    title: 'Pecahan Senilai dengan Martabak Manis',
    grade: 4,
    subject: 'Matematika Ceria',
    phase: 'Fase B (Kls 3-4)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Mengenal pecahan senilai, membandingkan pecahan, dan menyederhanakan pecahan dengan media benda konkret.',
    visualAnalogy: '1 loyang martabak dipotong 4 (1/4) memiliki ukuran sama persis jika dipotong menjadi 8 lalu kita mengambil 2 bagian (2/8).',
    realWorldExample: 'Membagi martabak manis untuk adik dan kakak di rumah secara adil.',
    characterValue: 'Keadilan dan berbagi rezeki dengan ikhlas.',
    funFact: 'Kata "pecahan" berasal dari bahasa Arab "kasr" yang berarti memecah atau membagi menjadi bagian-bagian kecil!',
    learningSteps: [
      'Pahami pembilang (bagian atas) adalah bagian yang kita miliki.',
      'Pahami penyebut (bagian bawah) adalah total semua potongan yang ada.',
      'Kalikan atau bagi pembilang dan penyebut dengan angka yang sama untuk membuat pecahan senilai!'
    ]
  },
  {
    id: 'mat-kpk-fpb-4',
    title: 'Rahasia KPK, FPB & Bilangan Prima Ceria',
    grade: 4,
    subject: 'Matematika Ceria',
    phase: 'Fase B (Kls 3-4)',
    icon: 'PieChart',
    color: 'from-orange-400 to-rose-500',
    summary: 'Menentukan Kelipatan Persekutuan Terkecil (KPK) dan Faktor Persekutuan Terbesar (FPB) memakai pohon faktor & tabel sengkedan.',
    visualAnalogy: 'KPK itu seperti mencari kapan dua pelari bertemu lagi di garis start, sedangkan FPB adalah membagi parcel kue sama rata ke sebanyak mungkin teman!',
    realWorldExample: 'Membagi 12 pensil dan 18 buku tulis ke dalam paket hadiah terbanyak dengan isi yang sama rata.',
    characterValue: 'Keadilan membagi tugas dan keteraturan mengatur jadwal harian.',
    funFact: 'Angka 2 adalah satu-satunya bilangan prima yang bernilai genap di seluruh dunia matematika!',
    learningSteps: [
      'Kenali bilangan prima awal: 2, 3, 5, 7, 11, 13.',
      'Buat pohon faktor atau tabel pembagian prima dari kedua bilangan.',
      'Gunakan rumus KPK (ambil semua faktor pangkat terbesar) dan FPB (ambil faktor kembar pangkat terkecil).'
    ]
  },
  {
    id: 'mat-pecahancampuran-5',
    title: 'Operasi Pecahan Campuran & Perbandingan Skala',
    grade: 5,
    subject: 'Matematika Ceria',
    phase: 'Fase C (Kls 5-6)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Memecahkan soal cerita operasi hitung pecahan campuran, desimal, persen, dan membaca skala peta denah.',
    visualAnalogy: 'Skala peta itu seperti pintu ajaib yang mengecilkan pulau besar Indonesia ke dalam selembar kertas atlas!',
    realWorldExample: 'Menghitung jarak sebenarnya dari rumah ke sekolah menggunakan denah berskala 1:10.000.',
    characterValue: 'Penalaran kritis dan ketepatan berhitung matematis.',
    funFact: 'Peta pertama yang dibuat manusia digambar di atas tanah liat Babilonia lebih dari 2.500 tahun lalu!',
    learningSteps: [
      'Samakan penyebut menggunakan KPK sebelum menjumlahkan pecahan tidak senilai.',
      'Ubah pecahan campuran menjadi pecahan biasa sebelum melakukan perkalian atau pembagian.',
      'Gunakan segitiga ajaib Skala (JP = S x JS) untuk menghitung jarak sebenarnya.'
    ]
  },
  {
    id: 'mat-bangunruang-6',
    title: 'Volume, Luas Permukaan Kubus & Balok',
    grade: 6,
    subject: 'Matematika Ceria',
    phase: 'Fase C (Kls 5-6)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Menghitung kapasitas air di dalam akuarium berbentuk balok, luas jaring-jaring, dan volume kubus satuan.',
    visualAnalogy: 'Menghitung volume balok seperti mengisi kardus besar dengan kubus-kubus kecil satuan sampai penuh!',
    realWorldExample: 'Menghitung berapa liter air yang dibutuhkan untuk mengisi penuh bak mandi di rumah.',
    characterValue: 'Ketelitian arsitektur dan pemanfaatan ruang yang efisien.',
    funFact: 'Kubus Rubik memiliki 43 triliun kombinasi putaran yang berbeda, namun selalu bisa diselesaikan!',
    learningSteps: [
      'Ketahui rumus volume kubus: V = s x s x s.',
      'Ketahui rumus volume balok: V = panjang x lebar x tinggi.',
      'Konversikan satuan cm kubik ke dalam liter (1 liter = 1.000 cm³).'
    ]
  },
  {
    id: 'mat-statistika-6',
    title: 'Membaca Diagram, Rata-rata (Mean) & Logika ANBK',
    grade: 6,
    subject: 'Matematika Ceria',
    phase: 'Fase C (Kls 5-6)',
    icon: 'PieChart',
    color: 'from-teal-500 to-emerald-600',
    summary: 'Mengolah data hasil survei kelas menjadi diagram batang, mencari nilai rata-rata (mean), median, dan modus.',
    visualAnalogy: 'Rata-rata (mean) itu seperti meratakan tinggi tumpukan balok dari beberapa teman agar semuanya sama tinggi!',
    realWorldExample: 'Menghitung nilai rata-rata Try Out Matematika selama 4 minggu berturut-turut.',
    characterValue: 'Kejujuran menyajikan data apa adanya tanpa memanipulasi angka.',
    funFact: 'Diagram lingkaran pertama kali dipopulerkan pada tahun 1801 untuk membandingkan luas wilayah secara visual!',
    learningSteps: [
      'Kumpulkan dan urutkan data dari angka terkecil sampai terbesar.',
      'Hitung Mean dengan menjumlahkan semua data lalu dibagi banyaknya data.',
      'Temukan Modus (angka yang paling sering muncul) dan Median (nilai tengah).'
    ]
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'bintang-kejujuran',
    name: 'Bintang Kejujuran',
    icon: 'ShieldCheck',
    description: 'Selalu bersikap jujur saat Try Out Matematika tanpa melihat kunci sebelum selesai.',
    unlocked: true,
    unlockedDate: '28 Oktober 2026',
    category: 'Karakter'
  },
  {
    id: 'ahli-kpk-fpb',
    name: 'Master KPK & FPB',
    icon: 'Compass',
    description: 'Berhasil meraih skor 100 pada Try Out Operasi Hitung, KPK & FPB Ceria.',
    unlocked: true,
    unlockedDate: '29 Oktober 2026',
    category: 'Akademik'
  },
  {
    id: 'jagoan-hitung',
    name: 'Jagoan Pecahan Ceria',
    icon: 'Calculator',
    description: 'Mampu memecahkan teka-teki pecahan senilai martabak manis dengan tepat.',
    unlocked: true,
    unlockedDate: '30 Oktober 2026',
    category: 'Akademik'
  },
  {
    id: 'sahabat-peduli',
    name: 'Mentor Kelompok Cilik',
    icon: 'Heart',
    description: 'Membantu teman sekelompok memahami langkah soal cerita di kelas bimbel.',
    unlocked: false,
    category: 'Karakter'
  },
  {
    id: 'juara-anbk',
    name: 'Penjelajah Numerasi HOTS',
    icon: 'Sparkles',
    description: 'Menyelesaikan seluruh paket Try Out Matematika & modul kelas lanjutan.',
    unlocked: false,
    category: 'Kreativitas'
  }
];

export const INITIAL_STUDENT: StudentProfile = {
  name: 'Salsa Ramadhani',
  nickname: 'Salsa',
  school: 'MI Al-Falah / SD Ceria Bangsa',
  grade: 4,
  avatar: '👧',
  stars: 135,
  streakDays: 6,
  completedTopicIds: ['mat-pecahan-4', 'mat-perkalian-3'],
  badges: INITIAL_BADGES,
  hobby: 'Teka-teki Angka & Permainan Logika',
  favoriteSubject: 'Matematika Ceria',
  bio: 'Aku ingin jago berhitung cepat, teliti membaca soal cerita, dan selalu jujur!',
  bimbelProgram: 'Intensif PTS & PAS',
  bimbelGroup: 'Kelompok Bintang Matematika (Maks. 8 Siswa)',
  targetScore: 90,
  tryOutHistory: INITIAL_TRYOUT_RESULTS,
  parentMessages: [
    {
      id: 'msg-1',
      from: 'Bunda & Ayah',
      sticker: '🌟',
      message: 'Salsa sayang, Bunda bangga sekali melihatmu tekun berlatih pecahan semalam! Tetap semangat ya nak, jangan lupa berdoa sebelum belajar. Love you!',
      date: 'Hari ini, 07:15 WIB',
      read: false
    },
    {
      id: 'msg-2',
      from: 'Ayah',
      sticker: '🚀',
      message: 'Nanti sore sepulang dari kantor, Ayah bawakan martabak manis ya! Kita coba potong bareng-bareng sambil belajar pecahan senilai seperti di Bimbel Kelas Pintar!',
      date: 'Kemarin, 16:30 WIB',
      read: true
    }
  ]
};

// =================== SOAL KUIS CERIA MATEMATIKA ===================
export const GRADE_QUIZZES: Record<GradeLevel, QuizQuestion[]> = {
  1: [
    {
      id: 101,
      question: 'Jika Salsa memiliki 7 buah jeruk manis di piring, lalu Bunda memberikan lagi 5 buah jeruk, berapa jumlah seluruh jeruk Salsa sekarang?',
      options: ['11 buah jeruk', '12 buah jeruk', '13 buah jeruk', '14 buah jeruk'],
      correctIndex: 1,
      hint: 'Mulai dari angka 7 di kepala, lalu hitung maju 5 langkah menggunakan jarimu: 8, 9, 10, 11, 12!',
      explanation: 'Hebat sekali! 7 + 5 = 12 buah jeruk manis. Kamu teliti berhitung!'
    },
    {
      id: 102,
      question: 'Pada bilangan 18, angka yang menempati nilai puluhan adalah...',
      options: ['8', '1', '10', '18'],
      correctIndex: 1,
      hint: 'Angka di sebelah kiri menunjukkan puluhan (1 puluhan = 10) dan angka kanan adalah satuan!',
      explanation: 'Bintang lima! Pada angka 18, angka 1 bernilai 1 puluhan (10) dan angka 8 bernilai 8 satuan.'
    }
  ],
  2: [
    {
      id: 201,
      question: 'Berapakah hasil dari 25 butir kelereng ditambah 17 butir kelereng?',
      options: ['32 kelereng', '40 kelereng', '42 kelereng', '45 kelereng'],
      correctIndex: 2,
      hint: 'Jumlahkan satuannya dulu: 5 + 7 = 12 (tulis 2, simpan 1). Lalu puluhannya: 2 + 1 + 1 = 4!',
      explanation: 'Tepat sekali! 25 + 17 = 42 butir kelereng. Kamu jagoan berhitung yang teliti!'
    },
    {
      id: 202,
      question: 'Kakak punya 40 permen dan dibagikan 15 permen kepada teman-teman bimbelnya. Berapa sisa permen Kakak sekarang?',
      options: ['15 permen', '20 permen', '25 permen', '35 permen'],
      correctIndex: 2,
      hint: 'Hitung mundur atau susun ke bawah: 40 - 15. Pinjam 1 puluhan agar 10 - 5 = 5, lalu 3 - 1 = 2!',
      explanation: 'Bagus sekali! 40 - 15 = 25 permen tersisa.'
    }
  ],
  3: [
    {
      id: 301,
      question: 'Pak Ahmad membeli 4 kantong apel segar. Setiap kantong berisi 6 buah apel. Berapakah total semua apel Pak Ahmad?',
      options: ['20 buah apel', '22 buah apel', '24 buah apel', '28 buah apel'],
      correctIndex: 2,
      hint: 'Hitung perkalian 4 x 6 (atau 6 + 6 + 6 + 6)!',
      explanation: 'Luar biasa! 4 x 6 = 24 apel. Kamu sudah menguasai konsep perkalian dasar!'
    },
    {
      id: 302,
      question: 'Bu Guru mempunyai 36 pensil warna yang akan dibagikan sama rata kepada 6 siswa bimbel. Berapa pensil yang diterima setiap siswa?',
      options: ['4 pensil', '5 pensil', '6 pensil', '7 pensil'],
      correctIndex: 2,
      hint: 'Cari tahu 6 dikali berapa yang hasilnya 36!',
      explanation: 'Tepat sekali! 36 : 6 = 6 pensil untuk setiap siswa.'
    }
  ],
  4: [
    {
      id: 401,
      question: 'Jika Salsa memiliki martabak manis yang dipotong menjadi 8 bagian sama rata, dan Salsa memakan 2 bagian, pecahan manakah yang senilai dengan bagian yang dimakan Salsa?',
      options: ['1/4 bagian', '1/2 bagian', '3/4 bagian', '1/8 bagian'],
      correctIndex: 0,
      hint: 'Coba sederhanakan 2/8 dengan cara membagi angka 2 dan 8 dengan angka 2!',
      explanation: 'Hebat sekali! 2/8 itu sama dengan 1/4. Jika dibagi 2, pembilang (2:2=1) dan penyebut (8:2=4). Kamu cerdas!'
    },
    {
      id: 402,
      question: 'Berapakah Kelipatan Persekutuan Terkecil (KPK) dari bilangan 3 dan 5?',
      options: ['8', '10', '15', '30'],
      correctIndex: 2,
      hint: 'Urutkan kelipatan 3 (3, 6, 9, 12, 15...) dan kelipatan 5 (5, 10, 15...). Angka pertama yang kembar itulah KPK-nya!',
      explanation: 'Bintang lima! Bilangan kelipatan 3 dan 5 yang pertama kali sama adalah 15.'
    }
  ],
  5: [
    {
      id: 501,
      question: 'Berapakah hasil dari penjumlahan pecahan 1/2 + 1/4?',
      options: ['2/6', '1/4', '3/4', '2/4'],
      correctIndex: 2,
      hint: 'Ubah dulu 1/2 menjadi pecahan berpenyebut 4, yaitu 2/4. Setelah sama, tinggal jumlahkan 2/4 + 1/4!',
      explanation: 'Sempurna! 1/2 = 2/4, sehingga 2/4 + 1/4 = 3/4.'
    },
    {
      id: 502,
      question: 'Jika jarak pada peta adalah 4 cm dan skala peta tertulis 1 : 100.000, maka jarak sebenarnya di lapangan adalah...',
      options: ['400 meter', '4 kilometer', '40 kilometer', '400 kilometer'],
      correctIndex: 1,
      hint: 'Kalikan 4 cm x 100.000 = 400.000 cm. Ingat 1 km = 100.000 cm!',
      explanation: 'Cerdas! 4 x 100.000 cm = 400.000 cm = 4 km. Kamu mahir membaca peta atlas!'
    }
  ],
  6: [
    {
      id: 601,
      question: 'Sebuah bak mandi berbentuk balok memiliki panjang 100 cm, lebar 80 cm, dan tinggi 50 cm. Berapakah volume air maksimal yang dapat ditampung (1 liter = 1.000 cm³)?',
      options: ['200 liter', '300 liter', '400 liter', '500 liter'],
      correctIndex: 2,
      hint: 'Hitung volume: 100 x 80 x 50 = 400.000 cm³. Lalu bagi dengan 1.000!',
      explanation: 'Luar biasa! 100 x 80 x 50 = 400.000 cm³ = 400 liter. Kemampuan matematikamu setingkat insinyur cilik!'
    },
    {
      id: 602,
      question: 'Nilai kuis Matematika Salsa berturut-turut adalah 80, 90, 85, dan 105 (dengan bonus poin). Berapakah nilai rata-rata (mean) keempat kuis tersebut?',
      options: ['85', '88', '90', '92'],
      correctIndex: 2,
      hint: 'Jumlahkan keempat nilai: 80 + 90 + 85 + 105 = 360, lalu bagi dengan banyaknya data yaitu 4!',
      explanation: 'Hebat! 360 : 4 = 90. Kamu sudah mahir menghitung rata-rata data!'
    }
  ]
};

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...GRADE_QUIZZES[1],
  ...GRADE_QUIZZES[2],
  ...GRADE_QUIZZES[3],
  ...GRADE_QUIZZES[4],
  ...GRADE_QUIZZES[5],
  ...GRADE_QUIZZES[6],
];

export function getFreshQuizQuestions(count = 4): QuizQuestion[] {
  const shuffled = [...ALL_QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export const DEFAULT_QUIZ_QUESTIONS = ALL_QUIZ_QUESTIONS.slice(0, 4);

export function getModulPembelajaran(topic: CurriculumTopic): ModulPembelajaran {
  if (topic.modulPembelajaran) {
    return topic.modulPembelajaran;
  }

  if (topic.id === 'mat-pecahan-4') {
    return {
      capaianPembelajaran: 'Peserta didik mampu memahami dan menyajikan pecahan senilai menggunakan benda konkret serta gambar visual, serta menerapkan pecahan dalam kehidupan sehari-hari.',
      tujuanPembelajaran: [
        'Menjelaskan konsep pecahan senilai menggunakan analogi martabak manis dan benda konkret.',
        'Menentukan minimal 3 pecahan senilai dengan cara mengalikan atau membagi pembilang dan penyebut.',
        'Membiasakan sikap adil dan gemar berbagi makanan sehat kepada teman dan keluarga.'
      ],
      materiPokok: [
        {
          subJudul: '1. Mengenal Konsep Pecahan Sederhana',
          uraian: 'Bayangkan kamu memiliki 1 loyang martabak cokelat keju yang masih utuh. Loyang utuh ini bernilai 1. Jika martabak dipotong menjadi 4 bagian yang sama besar, maka setiap potong bernilai 1/4 (seperempat). Angka 1 di atas disebut PEMBILANG (bagian yang kita ambil), dan angka 4 di bawah disebut PENYEBUT (seluruh jumlah potongan sama besar).',
          contohKasus: 'Salsa memotong martabak menjadi 4 bagian dan memberikan 1 potong untuk adiknya. Artinya adik menerima 1/4 bagian martabak manis.'
        },
        {
          subJudul: '2. Rahasia Ajaib Pecahan Senilai',
          uraian: 'Apakah 1/4 sama besarnya dengan 2/8? Jawabannya: SAMA PERSIS! Jika martabak dipotong menjadi 8 bagian lebih kecil, dan kamu mengambil 2 potong, ukuran martabak yang kamu nikmati sama banyaknya dengan 1 potong dari 4 bagian. Rumus ajaibnya: Kalikan pembilang dan penyebut dengan angka yang sama (1x2 / 4x2 = 2/8)!',
          contohKasus: 'Faiz membagi pizza menjadi 8 iris dan memakan 2 iris. Salsa membagi pizza menjadi 4 potong dan memakan 1 potong. Keduanya menikmati porsi pizza yang sama banyak!'
        },
        {
          subJudul: '3. Trik Menemukan Pecahan Senilai',
          uraian: 'Ada dua trik cepat:\n1. Trik Perkalian: Kalikan pembilang dan penyebut dengan 2, 3, atau 4. Contoh: 1/2 = 2/4 = 3/6 = 4/8.\n2. Trik Pembagian: Bagi pembilang dan penyebut dengan bilangan pembagi yang sama. Contoh: 4/8 dibagi 4 = 1/2.'
        }
      ],
      aktivitasLKPD: {
        judulAktivitas: 'Eksplorasi Melipat Kertas Martabak Ceria',
        alatBahan: '2 lembar kertas origami warna-warni, gunting anak, dan spidol warna.',
        langkahKerja: [
          'Ambil kertas origami pertama, lipat menjadi 2 bagian sama besar lalu arsir 1 bagian (tulis 1/2).',
          'Ambil kertas origami kedua, lipat menjadi 4 bagian sama besar lalu arsir 2 bagian (tulis 2/4).',
          'Tempelkan kedua kertas berdampingan. Amati apakah luas daerah yang diarsir sama besar?'
        ],
        pertanyaanRefleksi: 'Mengapa pecahan 1/2 dan 2/4 memiliki luas daerah yang sama besar meskipun angkanya berbeda? Bagaimana kamu membagi kue secara adil di rumah?'
      },
      rangkumanInti: [
        'Pecahan terdiri dari pembilang (bagian yang dihitung) dan penyebut (total bagian keseluruhan).',
        'Pecahan senilai adalah pecahan yang memiliki nilai atau luas ukuran yang sama meskipun lambang bilangannya berbeda.',
        'Pecahan senilai dapat diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan angka yang sama.'
      ],
      refleksiKarakter: 'Belajar pecahan mengajarkan kita tentang kejujuran dan keadilan saat berbagi rezeki kepada sesama.'
    };
  }

  if (topic.id === 'mat-kpk-fpb-4') {
    return {
      capaianPembelajaran: 'Peserta didik mampu menentukan kelipatan, faktor bilangan, KPK, dan FPB untuk menyelesaikan soal cerita kontekstual dengan tepat dan teliti.',
      tujuanPembelajaran: [
        'Membedakan kelipatan dan faktor suatu bilangan cacah.',
        'Menentukan KPK dan FPB dua bilangan menggunakan pohon faktor atau tabel pembagian.',
        'Menyelesaikan masalah sehari-hari yang berkaitan dengan jadwal berulang (KPK) dan pembagian paket sama rata (FPB).'
      ],
      materiPokok: [
        {
          subJudul: '1. Kapan Menggunakan KPK vs FPB di Soal Cerita?',
          uraian: 'Banyak siswa tertukar antara KPK dan FPB saat membaca soal cerita. Trik mudah dari Kak Tentor:\n• Gunakan KPK jika soal bercerita tentang WAKTU BERSAMAAN lagi (kata kunci: setiap ... hari, lampu berkedip bersamaan, jadwal berulang).\n• Gunakan FPB jika soal bercerita tentang MEMBAGI BARANG SAMA RATA ke sejumlah wadah atau anak (kata kunci: paling banyak, sama banyak, paket bingkisan).',
          contohKasus: 'Lampu A menyala tiap 4 detik dan Lampu B tiap 6 detik -> Soal waktu bersamaan -> Cari KPK(4,6) = 12 detik.'
        },
        {
          subJudul: '2. Cara Tabel Sengkedan Super Cepat',
          uraian: 'Buat dua kolom untuk bilangan yang dicari (misalnya 12 dan 18). Bagi dengan bilangan prima (2, 3, 5, ...). Jika bilangan prima membagi HABIS kedua angka sekaligus, lingkari angka pembaginya! Di akhir:\n• FPB = Kalikan angka pembagi yang dilingkari.\n• KPK = Kalikan SEMUA angka pembagi di sisi kiri.'
        }
      ],
      aktivitasLKPD: {
        judulAktivitas: 'Tantangan Paket Bingkisan & Lampu Lalu Lintas',
        alatBahan: 'Buku berpetak matematika, pensil warna merah & biru, dan 24 kancing atau biji jagung.',
        langkahKerja: [
          'Kelompokkan 12 kancing merah dan 18 kancing biru menjadi beberapa tumpukan dengan isi merah dan biru yang sama banyak di setiap tumpukan.',
          'Catat jumlah tumpukan terbanyak yang berhasil kamu buat (itulah nilai FPB!).',
          'Tulis kembali langkah pohon faktor dari 12 dan 18 di buku catatanmu.'
        ],
        pertanyaanRefleksi: 'Bagaimana cara membedakan soal cerita KPK dan FPB dalam waktu kurang dari 10 detik?'
      },
      rangkumanInti: [
        'KPK digunakan untuk masalah jadwal atau peristiwa yang terjadi bersamaan lagi.',
        'FPB digunakan untuk masalah pembagian beberapa benda ke dalam kelompok sama rata terbanyak.',
        'Metode tabel pembagian prima mempermudah mencari KPK dan FPB sekaligus dalam satu kali hitung.'
      ],
      refleksiKarakter: 'Ketelitian menghitung langkah demi langkah melatih kesabaran dan sikap cermat dalam mengambil keputusan.'
    };
  }

  return {
    capaianPembelajaran: `Peserta didik mampu memahami capaian pembelajaran Matematika materi "${topic.title}" pada jenjang ${topic.phase} serta menerapkannya dalam pemecahan masalah konkret.`,
    tujuanPembelajaran: [
      `Memahami konsep inti Matematika "${topic.title}" melalui visualisasi benda konkret.`,
      `Menyelesaikan soal latihan bertahap dan studi kasus nyata: ${topic.realWorldExample}`,
      `Membiasakan ketelitian berhitung serta karakter mulia: "${topic.characterValue}".`
    ],
    materiPokok: [
      {
        subJudul: '1. Konsep Inti & Analogi Visual Matematika',
        uraian: `${topic.summary}\n\nAgar lebih mudah dibayangkan: "${topic.visualAnalogy}". Konsep ini sering dijumpai dalam soal cerita ulangan maupun kehidupan sehari-hari.`,
        contohKasus: topic.realWorldExample
      },
      {
        subJudul: '2. Langkah Pengerjaan & Trik Kak Tentor',
        uraian: `Ikuti urutan langkah strategis berikut agar tidak keliru:\n${topic.learningSteps.map((s, idx) => `• Langkah ${idx + 1}: ${s}`).join('\n')}\n\nFakta menarik Matematika: ${topic.funFact}`
      }
    ],
    aktivitasLKPD: {
      judulAktivitas: `LKPD Matematika: Eksplorasi ${topic.title}`,
      alatBahan: 'Buku berpetak Matematika, pensil, penggaris, dan benda hitung di sekitar rumah/kelas.',
      langkahKerja: [
        `Tuliskan judul materi "${topic.title}" dan gambarlah ilustrasi sederhana di bukumu.`,
        `Praktikkan langkah penyelesaian pada contoh nyata: "${topic.realWorldExample}".`,
        'Periksa kembali hasil hitunganmu dari awal hingga akhir untuk melatih ketelitian.'
      ],
      pertanyaanRefleksi: `Bagian langkah berhitung mana yang terasa paling seru bagimu hari ini? Bagaimana kamu melatih ${topic.characterValue}?`
    },
    rangkumanInti: [
      `Materi "${topic.title}" adalah fondasi penting dalam Bimbel Matematika Ceria.`,
      `Intisari konsep: ${topic.summary}`,
      `Karakter unggul: ${topic.characterValue}`
    ],
    refleksiKarakter: topic.characterValue
  };
}
