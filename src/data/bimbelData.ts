import { TryOutPackage, BimbelSession, TryOutResult, KlinikPRRequest, TutorReportNote, BimbelProgram } from '../types';

export const FOCUSED_SUBJECT = 'Matematika Ceria';

export const BIMBEL_PROGRAMS: {
  id: BimbelProgram;
  title: string;
  tagline: string;
  scheduleSummary: string;
  focus: string;
}[] = [
  {
    id: 'Reguler MI & SD',
    title: 'Bimbel Reguler Matematika',
    tagline: 'Pendampingan PR Matematika harian & penguatan konsep berhitung dasar hingga soal cerita.',
    scheduleSummary: '3x Pertemuan / Minggu · Maks. 8 Siswa',
    focus: 'Operasi Hitung, Pecahan, KPK/FPB & Geometri',
  },
  {
    id: 'Intensif PTS & PAS',
    title: 'Intensif PTS & PAS Matematika',
    tagline: 'Drilling bank soal ulangan harian, PTS, dan PAS Matematika lengkap dengan trik cepat.',
    scheduleSummary: '4x Pertemuan / Minggu · Try Out Mingguan',
    focus: 'Simulasi Ujian & Bedah Soal Cerita HOTS',
  },
  {
    id: 'Klinik Berhitung & Literasi',
    title: 'Klinik Berhitung Cepat & Jarimatika',
    tagline: 'Bimbingan bertahap khusus penguasaan perkalian, pembagian, dan logika numerasi.',
    scheduleSummary: '2x Pertemuan / Minggu · Semi-Privat',
    focus: 'Kecepatan & Ketelitian Berhitung Dasar',
  },
  {
    id: 'Persiapan ANBK & Olimpiade',
    title: 'ANBK Numerasi & KSM Matematika',
    tagline: 'Latihan soal AKM numerasi dan pembinaan Olimpiade / Kompetisi Sains Madrasah Matematika.',
    scheduleSummary: '3x Pertemuan / Minggu · Mentor Olimpiade',
    focus: 'Penalaran Tingkat Tinggi (HOTS) & AKM Numerasi',
  },
];

export const TRYOUT_PACKAGES: TryOutPackage[] = [
  {
    id: 'to-mat-pecahan',
    title: 'Try Out 1: Drilling Pecahan Senilai & Soal Cerita',
    subject: 'Matematika Ceria',
    category: 'Try Out PTS/PAS',
    durationMinutes: 10,
    difficulty: 'Menengah',
    description: 'Latihan soal pecahan senilai, perbandingan sederhana, dan soal cerita pasar & kue yang sering keluar di PTS Matematika.',
    questions: [
      {
        id: 1,
        question: 'Ibu memotong sebuah semangka menjadi 8 bagian sama besar. Salsa makan 2 potong dan adik makan 2 potong. Berapa bagian semangka yang sudah dimakan seluruhnya?',
        options: ['2/8 bagian', '4/8 atau 1/2 bagian', '6/8 bagian', '1/4 bagian'],
        correctIndex: 1,
        hint: 'Jumlahkan potongan yang dimakan Salsa dan adik (2 + 2 = 4) dari total 8 potongan ya!',
        explanation: 'Tepat sekali! Total yang dimakan adalah 2 + 2 = 4 potong dari 8 bagian, yaitu 4/8 yang senilai dengan 1/2 semangka.'
      },
      {
        id: 2,
        question: 'Manakah pecahan di bawah ini yang nilainya sama besar (senilai) dengan pecahan 1/3?',
        options: ['2/5', '3/9', '2/4', '3/6'],
        correctIndex: 1,
        hint: 'Coba kalikan angka atas (pembilang) dan angka bawah (penyebut) pecahan 1/3 dengan angka 3!',
        explanation: 'Hebat! Jika 1/3 dikalikan 3 pada pembilang dan penyebutnya, menjadi (1x3)/(3x3) = 3/9. Jadi 1/3 senilai dengan 3/9!'
      },
      {
        id: 3,
        question: 'Di toko buah, harga 1/2 kg jeruk adalah Rp8.000. Jika Ayah membeli 2 kg jeruk manis untuk dibagikan kepada tetangga, berapa yang harus Ayah bayar?',
        options: ['Rp16.000', 'Rp24.000', 'Rp32.000', 'Rp40.000'],
        correctIndex: 2,
        hint: 'Cari tahu dulu harga 1 kg jeruk! Karena 1 kg terdiri dari dua buah 1/2 kg, maka harga 1 kg = Rp8.000 + Rp8.000.',
        explanation: 'Keren! Harga 1 kg jeruk adalah Rp16.000. Maka untuk 2 kg, Ayah membayar 2 x Rp16.000 = Rp32.000.'
      },
      {
        id: 4,
        question: 'Pita merah panjangnya 3/4 meter, sedangkan pita biru panjangnya 1/4 meter. Berapa selisih panjang kedua pita tersebut?',
        options: ['1/4 meter', '2/4 atau 1/2 meter', '4/4 meter', '2/8 meter'],
        correctIndex: 1,
        hint: 'Karena penyebutnya sudah sama-sama 4, kamu tinggal mengurangkan pembilangnya: 3 dikurangi 1!',
        explanation: 'Mantap! 3/4 - 1/4 = 2/4 meter, dan jika disederhanakan menjadi 1/2 meter.'
      },
      {
        id: 5,
        question: 'Kakak memiliki 24 butir kelereng. Sebanyak 1/4 bagian diberikan kepada sahabatnya. Berapa butir kelereng yang diberikan?',
        options: ['4 butir', '6 butir', '8 butir', '12 butir'],
        correctIndex: 1,
        hint: '1/4 dari 24 artinya kamu membagi 24 kelereng menjadi 4 kelompok yang sama banyak (24 : 4)!',
        explanation: 'Luar biasa! 24 dibagi 4 sama dengan 6 butir kelereng. Sikap berbagi kepada sahabat sangat mulia!'
      }
    ]
  },
  {
    id: 'to-mat-kpk-fpb',
    title: 'Try Out 2: Operasi Hitung, KPK & FPB Ceria',
    subject: 'Matematika Ceria',
    category: 'Try Out PTS/PAS',
    durationMinutes: 10,
    difficulty: 'Dasar',
    description: 'Menguji ketelitian operasi perkalian, pembagian, kelipatan persekutuan terkecil (KPK), dan FPB dalam soal cerita.',
    questions: [
      {
        id: 1,
        question: 'Pak Ahmad membeli 6 kotak pensil untuk hadiah lomba di bimbel. Setiap kotak berisi 12 pensil. Berapa jumlah seluruh pensil Pak Ahmad?',
        options: ['62 pensil', '72 pensil', '78 pensil', '84 pensil'],
        correctIndex: 1,
        hint: 'Hitung 6 x 12 = (6 x 10) + (6 x 2)!',
        explanation: 'Benar! 6 x 10 = 60 dan 6 x 2 = 12. Jika dijumlahkan menjadi 60 + 12 = 72 pensil.'
      },
      {
        id: 2,
        question: 'Lampu hias merah menyala setiap 4 detik sekali, dan lampu biru menyala setiap 6 detik sekali. Jika menyala bersamaan pada detik ke-0, pada detik ke berapa keduanya menyala bersamaan lagi?',
        options: ['Detik ke-8', 'Detik ke-10', 'Detik ke-12', 'Detik ke-24'],
        correctIndex: 2,
        hint: 'Cari Kelipatan Persekutuan Terkecil (KPK) dari 4 dan 6. Kelipatan 4: 4, 8, 12... Kelipatan 6: 6, 12...',
        explanation: 'Brilian! KPK dari 4 dan 6 adalah 12. Jadi kedua lampu menyala bersama lagi pada detik ke-12.'
      },
      {
        id: 3,
        question: 'Ibu memiliki 12 kue bolu dan 18 kue donat yang ingin dimasukkan ke dalam piring dengan jumlah isi yang sama banyak. Berapa paling banyak piring yang bisa disiapkan Ibu?',
        options: ['3 piring', '4 piring', '6 piring', '12 piring'],
        correctIndex: 2,
        hint: 'Cari Faktor Persekutuan Terbesar (FPB) dari 12 dan 18: bilangan terbesar yang bisa membagi habis 12 dan 18!',
        explanation: 'Tepat sekali! FPB dari 12 dan 18 adalah 6. Setiap piring akan berisi 2 bolu dan 3 donat.'
      },
      {
        id: 4,
        question: 'Hasil dari 125 + 45 : 5 adalah...',
        options: ['34', '134', '140', '170'],
        correctIndex: 1,
        hint: 'Ingat aturan urutan hitung: pembagian (45 : 5) harus dikerjakan terlebih dahulu sebelum penjumlahan!',
        explanation: 'Hebat! Kerjakan 45 : 5 = 9 terlebih dahulu, kemudian 125 + 9 = 134.'
      }
    ]
  },
  {
    id: 'to-mat-geometri',
    title: 'Try Out 3: Skala Peta, Keliling & Volume Bangun Ruang',
    subject: 'Matematika Ceria',
    category: 'Drilling Soal HOTS',
    durationMinutes: 12,
    difficulty: 'Menengah',
    description: 'Drilling soal luas keliling bangun datar, skala denah, serta volume kubus dan balok untuk persiapan PAS.',
    questions: [
      {
        id: 1,
        question: 'Kebun sayur madrasah berbentuk persegi panjang dengan panjang 12 meter dan lebar 8 meter. Berapakah keliling pagar yang dibutuhkan untuk mengelilingi kebun tersebut?',
        options: ['20 meter', '40 meter', '80 meter', '96 meter'],
        correctIndex: 1,
        hint: 'Rumus keliling persegi panjang adalah 2 x (panjang + lebar)!',
        explanation: 'Tepat! Keliling = 2 x (12 + 8) = 2 x 20 = 40 meter.'
      },
      {
        id: 2,
        question: 'Sebuah kotak mainan berbentuk kubus memiliki panjang rusuk 10 cm. Berapakah volume kotak mainan tersebut?',
        options: ['100 cm³', '300 cm³', '600 cm³', '1.000 cm³'],
        correctIndex: 3,
        hint: 'Volume kubus = rusuk x rusuk x rusuk!',
        explanation: 'Mantap! Volume kubus = 10 x 10 x 10 = 1.000 cm³ (setara 1 liter).'
      },
      {
        id: 3,
        question: 'Jarak rumah Salsa ke ruang bimbel pada denah adalah 3 cm. Jika skala denah tertulis 1 : 50.000, berapa jarak sebenarnya dalam meter?',
        options: ['150 meter', '1.500 meter', '15.000 meter', '500 meter'],
        correctIndex: 1,
        hint: 'Kalikan 3 cm x 50.000 = 150.000 cm. Ingat 1 meter = 100 cm, jadi bagi dengan 100!',
        explanation: 'Cerdas! 150.000 cm : 100 = 1.500 meter (atau 1,5 km).'
      },
      {
        id: 4,
        question: 'Sebuah akuarium balok memiliki panjang 50 cm, lebar 30 cm, dan tinggi 40 cm. Berapa liter air maksimal untuk mengisi penuh akuarium? (1 liter = 1.000 cm³)',
        options: ['12 liter', '40 liter', '60 liter', '120 liter'],
        correctIndex: 2,
        hint: 'Hitung 50 x 30 x 40 terlebih dahulu, lalu coret tiga angka nol di belakang!',
        explanation: 'Sempurna! Volume = 50 x 30 x 40 = 60.000 cm³ = 60 liter air.'
      }
    ]
  },
  {
    id: 'to-mat-anbk',
    title: 'Try Out 4: Persiapan ANBK Numerasi & Logika HOTS',
    subject: 'Matematika Ceria',
    category: 'Persiapan ANBK',
    durationMinutes: 12,
    difficulty: 'Tantangan HOTS',
    description: 'Soal penalaran numerasi AKM/ANBK berbasis pola bilangan, tabel data, dan pemecahan masalah sehari-hari.',
    questions: [
      {
        id: 1,
        question: 'Perhatikan pola bilangan tabungan mingguan Zaki: Minggu ke-1 Rp5.000, Minggu ke-2 Rp8.000, Minggu ke-3 Rp11.000, Minggu ke-4 Rp14.000. Berapa tabungan Zaki pada Minggu ke-6?',
        options: ['Rp17.000', 'Rp19.000', 'Rp20.000', 'Rp23.000'],
        correctIndex: 2,
        hint: 'Setiap minggu tabungan Zaki bertambah tetap Rp3.000! Minggu ke-5 adalah Rp17.000, lalu tambahkan Rp3.000 lagi untuk Minggu ke-6.',
        explanation: 'Luar biasa! Selisihnya +Rp3.000 setiap minggu: Rp14.000 -> Rp17.000 (Minggu 5) -> Rp20.000 (Minggu 6).'
      },
      {
        id: 2,
        question: 'Di kantin sehat bimbel, 1 gelas jus jeruk dan 2 roti manis harganya Rp14.000. Jika harga 1 gelas jus jeruk adalah Rp6.000, berapakah harga 1 roti manis?',
        options: ['Rp3.000', 'Rp4.000', 'Rp5.000', 'Rp8.000'],
        correctIndex: 1,
        hint: 'Kurangi total harga Rp14.000 dengan harga jus jeruk Rp6.000. Sisa uangnya adalah harga untuk 2 roti!',
        explanation: 'Tepat! Rp14.000 - Rp6.000 = Rp8.000 untuk 2 roti. Maka 1 roti harganya Rp8.000 : 2 = Rp4.000.'
      },
      {
        id: 3,
        question: 'Dalam sebuah kelas bimbel berisi 8 siswa, rata-rata nilai kuis pertama adalah 85. Jika nilai 7 siswa dijumlahkan menjadi 590, berapakah nilai siswa ke-8?',
        options: ['80', '85', '90', '95'],
        correctIndex: 2,
        hint: 'Total nilai seluruh 8 siswa = 8 x 85 = 680. Sekarang kurangkan 680 dengan 590!',
        explanation: 'Brilian! Total nilai 8 siswa = 8 x 85 = 680. Nilai siswa ke-8 = 680 - 590 = 90.'
      },
      {
        id: 4,
        question: 'Salsa berangkat les pukul 15:15 WIB dan tiba di kelas pukul 15:35 WIB. Jika sesi belajar berlangsung selama 75 menit tanpa istirahat, pukul berapa Salsa selesai les?',
        options: ['16:30 WIB', '16:45 WIB', '16:50 WIB', '17:00 WIB'],
        correctIndex: 2,
        hint: 'Salsa mulai les saat tiba pukul 15:35 WIB. 75 menit sama dengan 1 jam 15 menit!',
        explanation: 'Sempurna! Pukul 15:35 + 1 jam 15 menit = pukul 16:50 WIB.'
      }
    ]
  }
];

export const INITIAL_BIMBEL_SESSIONS: BimbelSession[] = [
  {
    id: 'sesi-1',
    day: 'Senin',
    dateLabel: 'Minggu Ini · 15:30 WIB',
    time: '15:30 - 16:45 WIB',
    subject: 'Matematika Ceria',
    topic: 'Drilling Pecahan Senilai & Soal Cerita Pasar',
    tutorName: 'Kak Siti Rahma, S.Pd.',
    tutorAvatar: '👩‍🏫',
    roomType: 'Tatap Muka (Kelas Kecil)',
    status: 'Selesai',
    attended: true,
    tutorNote: 'Salsa sudah sangat lancar menyederhanakan pecahan dengan media gambar martabak. Perlu sedikit latihan lagi pada soal cerita perkalian pecahan.'
  },
  {
    id: 'sesi-2',
    day: 'Rabu',
    dateLabel: 'Hari Ini · 15:30 WIB',
    time: '15:30 - 16:45 WIB',
    subject: 'Matematika Ceria',
    topic: 'Trik Cepat KPK, FPB & Operasi Hitung Campuran',
    tutorName: 'Kak Budi Santoso, M.Pd.',
    tutorAvatar: '👨‍🏫',
    roomType: 'Tatap Muka (Kelas Kecil)',
    status: 'Hari Ini',
    attended: false
  },
  {
    id: 'sesi-3',
    day: 'Jumat',
    dateLabel: 'Jumat · 16:00 WIB',
    time: '16:00 - 17:15 WIB',
    subject: 'Matematika Ceria',
    topic: 'Geometri Bangun Ruang, Luas Keliling & Skala Peta',
    tutorName: 'Kak Siti Rahma, S.Pd.',
    tutorAvatar: '👩‍🏫',
    roomType: 'Live Interaktif Online',
    status: 'Akan Datang',
    attended: false
  },
  {
    id: 'sesi-4',
    day: 'Sabtu',
    dateLabel: 'Sabtu · 09:30 WIB',
    time: '09:30 - 11:00 WIB',
    subject: 'Matematika Ceria',
    topic: 'Try Out Akbar Numerasi & Klinik PR Matematika',
    tutorName: 'Tim Tentor Matematika Kelas Pintar',
    tutorAvatar: '🧮',
    roomType: 'Tatap Muka (Kelas Kecil)',
    status: 'Akan Datang',
    attended: false
  }
];

export const INITIAL_TRYOUT_RESULTS: TryOutResult[] = [
  {
    id: 'res-init-1',
    packageId: 'to-mat-kpk-fpb',
    packageTitle: 'Try Out 2: Operasi Hitung, KPK & FPB Ceria',
    subject: 'Matematika Ceria',
    score: 100,
    correctCount: 4,
    totalCount: 4,
    date: '2 hari lalu',
    durationSeconds: 185,
  },
  {
    id: 'res-init-2',
    packageId: 'to-mat-pecahan',
    packageTitle: 'Try Out 1: Drilling Pecahan Senilai & Soal Cerita',
    subject: 'Matematika Ceria',
    score: 80,
    correctCount: 4,
    totalCount: 5,
    date: '5 hari lalu',
    durationSeconds: 240,
  }
];

export const INITIAL_KLINIK_REQUESTS: KlinikPRRequest[] = [
  {
    id: 'klinik-1',
    studentName: 'Salsa Ramadhani',
    subject: 'Matematika Ceria',
    topic: 'Soal cerita pembagian pecahan dengan penyebut berbeda',
    preferredTime: 'Kamis, 16:00 WIB (20 Menit)',
    notes: 'Aku masih bingung menyamakan penyebut saat angka penyebutnya besar kak.',
    status: 'Dijadwalkan',
    tutorResponse: 'Siap Salsa! Kak Siti sudah siapkan trik KPK Jari Ceria buat Kamis sore jam 16.00 ya!',
    createdAt: 'Kemarin, 18:10 WIB'
  }
];

export const INITIAL_TUTOR_NOTES: TutorReportNote[] = [
  {
    id: 'tnote-1',
    tutorName: 'Kak Siti Rahma, S.Pd. (Tentor Matematika)',
    subject: 'Matematika Ceria',
    date: 'Hari ini',
    focusArea: 'Pecahan & Ketelitian Berhitung',
    note: 'Alhamdulillah, Salsa sangat antusias saat sesi bimbingan kelompok kecil. Pemahaman konsep pecahan senilai sudah mencapai 85%. Di rumah, Ayah & Bunda dapat sesekali memberi tebak-tebakan membagi kue atau buah agar makin mahir!'
  },
  {
    id: 'tnote-2',
    tutorName: 'Kak Budi Santoso, M.Pd. (Tentor Numerasi HOTS)',
    subject: 'Matematika Ceria',
    date: '2 hari lalu',
    focusArea: 'Operasi Hitung, KPK & FPB',
    note: 'Salsa meraih skor 100 pada Try Out Operasi Hitung & KPK! Ketelitiannya dalam soal cerita meningkat pesat dan ia selalu menjaga kejujuran saat latihan.'
  }
];
