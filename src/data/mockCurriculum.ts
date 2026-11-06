import { CurriculumTopic, Badge, StudentProfile, QuizQuestion, GradeLevel, ModulPembelajaran } from '../types';

export const INITIAL_TOPICS: CurriculumTopic[] = [
  // =================== KELAS 1 (FASE A) ===================
  {
    id: 'mat-berhitung-1',
    title: 'Berhitung Ceria 1-20 dengan Buah Jeruk',
    grade: 1,
    subject: 'Matematika Ceria',
    phase: 'Fase A (Kls 1-2)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Mengenal angka dan membilang benda-benda manis di sekitar kita mulai dari angka 1 sampai 20.',
    visualAnalogy: 'Menghitung jeruk itu seperti menaruh kelereng ke dalam kotak mainan satu per satu dengan gembira!',
    realWorldExample: 'Menghitung jumlah jeruk manis yang dibeli ibu di pasar untuk adik dan kakak.',
    characterValue: 'Ketelitian dan kebiasaan bersyukur atas rezeki makanan sehat.',
    funFact: 'Anak ayam yang baru menetas juga bisa membedakan jumlah biji jagung sedikit dan banyak!',
    learningSteps: [
      'Tunjuk benda satu per satu sambil menyebutkan angka secara urut: satu, dua, tiga...',
      'Kelompokkan benda menjadi kelompok lima-lima agar lebih mudah dihitung.',
      'Tuliskan lambang bilangannya dengan rapi di buku tulismu!'
    ]
  },
  {
    id: 'ipas-indra-1',
    title: 'Mengenal Panca Indra: Mata, Telinga, dan Kulit Kita',
    grade: 1,
    subject: 'IPAS Petualang Alam',
    phase: 'Fase A (Kls 1-2)',
    icon: 'Sprout',
    color: 'from-emerald-400 to-teal-600',
    summary: 'Mencari tahu fungsi 5 indra ajaib tubuh kita untuk melihat warna-warni pelangi dan mendengar kicau burung.',
    visualAnalogy: 'Panca indra itu seperti 5 detektif cilik di tubuhmu yang mengabarkan keindahan dunia setiap hari!',
    realWorldExample: 'Mata melihat buku gambar yang berwarna cerah, dan hidung mencium aroma wangi masakan bunda.',
    characterValue: 'Menjaga kesehatan tubuh anugerah Tuhan Yang Maha Esa.',
    funFact: 'Hidung manusia bisa mengingat hingga 50.000 aroma wangi yang berbeda!',
    learningSteps: [
      'Gunakan mata untuk mengamati warna dan bentuk.',
      'Gunakan telinga untuk mendengarkan nasihat baik orang tua dan guru.',
      'Rawat kebersihan indra dengan rajin mandi dan cuci tangan.'
    ]
  },
  {
    id: 'b-indo-huruf-1',
    title: 'Bermain Suku Kata "Ba-Bi-Bu" Bersama Kucing Lucu',
    grade: 1,
    subject: 'Bahasa Indonesia Bertutur',
    phase: 'Fase A (Kls 1-2)',
    icon: 'BookOpen',
    color: 'from-sky-400 to-blue-600',
    summary: 'Membaca suku kata dengan nyanyian gembira agar membaca buku cerita jadi sangat mudah dan menyenangkan.',
    visualAnalogy: 'Merangkai huruf b dan a menjadi "ba" seperti menyusun dua balok lego warna-warni!',
    realWorldExample: 'Mengeja kata "B-U-K-U" pada sampul buku ceritamu sendiri.',
    characterValue: 'Semangat belajar membaca dan gemar bertanya hal baru.',
    funFact: 'Membaca buku cerita 10 menit setiap hari membuat otakmu lebih cerdas dan kreatif!',
    learningSteps: [
      'Kenali bunyi huruf vokal: A, I, U, E, O.',
      'Gabungkan huruf konsonan B dengan vokal: ba, bi, bu, be, bo.',
      'Baca kata-kata sederhana: baju, bola, buku.'
    ]
  },
  {
    id: 'pai-rukun-1',
    title: 'Rukun Iman & Menyayangi Ciptaan Allah',
    grade: 1,
    subject: 'Pendidikan Agama Islam (PAI)',
    phase: 'Fase A (Kls 1-2)',
    icon: 'HeartHandshake',
    color: 'from-teal-400 to-emerald-600',
    summary: 'Mengenal 6 rukun iman dengan lagu ceria dan membiasakan diri menyayangi kucing serta tanaman.',
    visualAnalogy: 'Rukun iman itu seperti pondasi rumah yang kokoh, membuat hati kita tenang dan selalu berbuat baik.',
    realWorldExample: 'Memberi makan kucing jalanan yang lapar dan menyiram bunga di pekarangan rumah.',
    characterValue: 'Kasih sayang (Rahman) kepada seluruh makhluk hidup di bumi.',
    funFact: 'Kucing adalah hewan kesayangan Nabi Muhammad SAW yang selalu dijaga dengan penuh kelembutan!',
    learningSteps: [
      'Hafalkan 6 rukun iman melalui nyanyian merdu.',
      'Biasakan mengucap Bismillah sebelum melakukan kebaikan.',
      'Ucapkan Alhamdulillah saat mendapat nikmat dan kebahagiaan.'
    ]
  },

  // =================== KELAS 2 (FASE A) ===================
  {
    id: 'mat-penjumlahan-2',
    title: 'Penjumlahan Kelereng Ceria (1-100)',
    grade: 2,
    subject: 'Matematika Ceria',
    phase: 'Fase A (Kls 1-2)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Menjumlahkan dan mengurangkan puluhan dengan cara mengelompokkan kantong kelereng secara cepat.',
    visualAnalogy: 'Menjumlahkan puluhan seperti menumpuk koin sepuluh-sepuluh, sangat rapi dan mudah!',
    realWorldExample: 'Menghitung tabungan receh koin di celengan ayam buatan sendiri.',
    characterValue: 'Hemat, cermat, dan gemar menabung sejak kecil.',
    funFact: 'Celengan pertama di dunia dibuat berbentuk babi dan ayam dari tanah liat ratusan tahun lalu!',
    learningSteps: [
      'Pahami nilai tempat: satuan dan puluhan.',
      'Jumlahkan satuan terlebih dahulu, baru kemudian puluhannya.',
      'Gunakan teknik menyimpan jika hasil satuan melebihi angka 9.'
    ]
  },
  {
    id: 'ipas-hewan-2',
    title: 'Mengenal Hewan Jinak dan Liar di Sekitar Kita',
    grade: 2,
    subject: 'IPAS Petualang Alam',
    phase: 'Fase A (Kls 1-2)',
    icon: 'Sprout',
    color: 'from-emerald-400 to-teal-600',
    summary: 'Membedakan hewan peliharaan jinak yang aman dan hewan liar yang harus kita jaga habitatnya di hutan.',
    visualAnalogy: 'Hewan peliharaan seperti teman bermain di rumah, sedangkan hewan liar adalah penjaga keseimbangan hutan rimba!',
    realWorldExample: 'Memelihara ikan cupang atau kelinci di pekarangan dengan membersihkan kandangnya teratur.',
    characterValue: 'Tanggung jawab merawat hewan dan melestarikan alam.',
    funFact: 'Kelinci melompat gembira berputar di udara yang disebut "binky" saat merasa sangat bahagia!',
    learningSteps: [
      'Sebutkan 3 contoh hewan peliharaan jinak di sekitar kita.',
      'Sebutkan 3 contoh hewan liar yang hidup bebas di hutan.',
      'Pelajari makanan favorit masing-masing hewan (rumput, daging, biji).'
    ]
  },

  // =================== KELAS 3 (FASE B) ===================
  {
    id: 'mat-perkalian-3',
    title: 'Trik Mudah Perkalian dengan Konsep Penjumlahan Berulang',
    grade: 3,
    subject: 'Matematika Ceria',
    phase: 'Fase B (Kls 3-4)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Menguasai perkalian dasar dengan membayangkan keranjang apel: 3 x 4 artinya ada 3 keranjang berisi 4 apel.',
    visualAnalogy: 'Perkalian adalah jalan pintas penjumlahan yang sangat cepat bagaikan kereta kilat!',
    realWorldExample: 'Membeli 4 bungkus roti yang masing-masing berisi 3 kue bolu cokelat lezat.',
    characterValue: 'Ketekunan dan rasa percaya diri menyelesaikan tantangan angka.',
    funFact: 'Tabel perkalian pertama kali ditemukan pada lembaran bambu di Tiongkok kuno lebih dari 2.300 tahun lalu!',
    learningSteps: [
      'Ubah perkalian menjadi penjumlahan berulang (misal: 3 x 4 = 4 + 4 + 4).',
      'Gunakan jari tangan untuk menghitung kelipatan dengan cepat.',
      'Latih daya ingatmu dengan teka-teki perkalian ceria!'
    ]
  },
  {
    id: 'ipas-wujud-3',
    title: 'Menyelidiki Wujud Benda: Padat, Cair, dan Gas di Dapur',
    grade: 3,
    subject: 'IPAS Petualang Alam',
    phase: 'Fase B (Kls 3-4)',
    icon: 'Sprout',
    color: 'from-emerald-400 to-teal-600',
    summary: 'Melihat keajaiban es batu yang mencair menjadi air dan menguap menjadi asap uap saat dipanaskan ibu di dapur.',
    visualAnalogy: 'Partikel benda padat berpegangan tangan erat, partikel cair berdansa santai, dan partikel gas terbang bebas!',
    realWorldExample: 'Mengamati es sirup manis yang mencair saat kita bermain di siang hari yang terik.',
    characterValue: 'Rasa ingin tahu ilmiah dan kehati-hatian menggunakan benda panas.',
    funFact: 'Air adalah satu-satunya zat di bumi yang bisa ditemukan alami dalam wujud padat, cair, dan gas sekaligus!',
    learningSteps: [
      'Amati es batu (padat) yang bentuknya tetap.',
      'Biarkan di udara hangat hingga mencair menjadi air (cair) yang mengikuti bentuk wadah.',
      'Perhatikan uap air (gas) saat air dimasak hingga mendidih.'
    ]
  },

  // =================== KELAS 4 (FASE B) ===================
  {
    id: 'mat-pecahan-4',
    title: 'Pecahan Senilai dengan Martabak Manis',
    grade: 4,
    subject: 'Matematika Ceria',
    phase: 'Fase B (Kls 3-4)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Mengenal pecahan senilai dengan cara memotong makanan favorit kita bersama teman dan keluarga.',
    visualAnalogy: '1 loyang martabak dipotong 4 (1/4) memiliki ukuran sama persis jika dipotong menjadi 8 lalu kita mengambil 2 bagian (2/8).',
    realWorldExample: 'Membagi martabak manis untuk adik dan kakak di rumah secara adil.',
    characterValue: 'Keadilan dan berbagi rezeki dengan ikhlas.',
    funFact: 'Kata "pecahan" berasal dari bahasa Arab "kasr" yang berarti memecah atau membagi menjadi bagian-bagian kecil!',
    learningSteps: [
      'Pahami pembilang (bagian atas) adalah bagian yang kita miliki.',
      'Pahami penyebut (bagian bawah) adalah total semua potongan yang ada.',
      'Kalikan pembilang dan penyebut dengan angka yang sama untuk membuat pecahan senilai!'
    ]
  },
  {
    id: 'ipas-tumbuhan-4',
    title: 'Bagian Tubuh Tumbuhan & Rahasia Fotosintesis',
    grade: 4,
    subject: 'IPAS Petualang Alam',
    phase: 'Fase B (Kls 3-4)',
    icon: 'Sprout',
    color: 'from-emerald-400 to-teal-600',
    summary: 'Menyelidiki bagaimana tumbuhan di sekitar madrasah dan rumah memasak makanannya sendiri menggunakan sinar matahari.',
    visualAnalogy: 'Daun itu seperti dapur mungil tanaman! Klorofil adalah kokinya, cahaya matahari adalah kompornya, dan air adalah bahan masakannya.',
    realWorldExample: 'Mengamati tanaman lidah buaya atau pohon mangga di halaman rumah yang segar setelah disiram di pagi hari.',
    characterValue: 'Rasa syukur atas karunia alam dan kepedulian merawat tanaman.',
    funFact: 'Saat memasak makanan melalui fotosintesis, tumbuhan menghasilkan oksigen bersih yang kita hirup setiap detik!',
    learningSteps: [
      'Kenali Akar: Penyerap air dan zat hara dari dalam tanah.',
      'Kenali Batang: Pipa penyalur makanan ke seluruh tubuh tumbuhan.',
      'Kenali Daun: Tempat memasak makanan dengan bantuan cahaya mentari.',
      'Kenali Bunga & Buah: Tempat perkembangbiakan dan penyimpanan cadangan makanan.'
    ]
  },
  {
    id: 'b-indo-dongeng-4',
    title: 'Membaca Dongeng Nusantara & Menemukan Pesan Bijak',
    grade: 4,
    subject: 'Bahasa Indonesia Bertutur',
    phase: 'Fase B (Kls 3-4)',
    icon: 'BookOpen',
    color: 'from-sky-400 to-blue-600',
    summary: 'Menikmati cerita rakyat nusantara, memahami watak tokoh, dan mengambil hikmah budi pekerti yang baik.',
    visualAnalogy: 'Membaca cerita itu seperti memakai teropong ajaib yang membawa kita bertualang ke desa-desa indah masa lampau.',
    realWorldExample: 'Belajar dari dongeng Kancil yang menggunakan kecerdikannya untuk menolong sesama binatang dari bahaya banjir.',
    characterValue: 'Kejujuran dan menggunakan kecerdasan untuk menolong sesama, bukan untuk menjahili orang lain.',
    funFact: 'Indonesia memiliki lebih dari seribu dongeng dan legenda rakyat dari Sabang sampai Merauke!',
    learningSteps: [
      'Kenali Tokoh Utama: Siapa yang diceritakan dalam dongeng.',
      'Temukan Masalah: Apa kesulitan yang dihadapi sang tokoh.',
      'Petik Amanat: Nilai kebaikan apa yang bisa kita tiru dalam kehidupan sehari-hari.'
    ]
  },
  {
    id: 'pai-akhlak-4',
    title: 'Adab Berbakti kepada Orang Tua & Guru',
    grade: 4,
    subject: 'Pendidikan Agama Islam (PAI)',
    phase: 'Fase B (Kls 3-4)',
    icon: 'HeartHandshake',
    color: 'from-teal-400 to-emerald-600',
    summary: 'Mempraktikkan tutur kata yang santun, mendoakan kedua orang tua, dan mendengarkan nasihat guru dengan hormat.',
    visualAnalogy: 'Doa anak yang salih dan berbakti itu bagaikan payung sejuk yang melindungi orang tua di dunia dan di akhirat.',
    realWorldExample: 'Mencium tangan ayah bunda sebelum berangkat sekolah dan mengucap salam dengan senyuman hangat.',
    characterValue: 'Birrul Walidain (berbakti), kesantunan, dan rasa hormat yang mendalam.',
    funFact: 'Senyuman tulus kepada sesama dan orang tua dicatat sebagai amalan sedekah yang bernilai tinggi!',
    learningSteps: [
      'Bicara dengan suara lembut dan tidak membentak.',
      'Membantu tugas ringan di rumah tanpa mengeluh.',
      'Menghafal doa harian untuk kebaikan kedua orang tua.'
    ]
  },
  {
    id: 'pancasila-gotongroyong-4',
    title: 'Gotong Royong & Kerukunan di Lingkungan Sekitar',
    grade: 4,
    subject: 'Pendidikan Pancasila',
    phase: 'Fase B (Kls 3-4)',
    icon: 'Users',
    color: 'from-rose-400 to-red-500',
    summary: 'Menerapkan nilai luhur Pancasila sila ke-3 dalam kerja bakti membersihkan lingkungan dan saling tolong-menolong.',
    visualAnalogy: 'Satu lidi mudah sekali dipatahkan, tapi jika diikat menjadi sapu lidi yang banyak, ia bisa membersihkan halaman yang sangat luas!',
    realWorldExample: 'Ikut kerja bakti membersihkan selokan di komplek atau merapikan meja piket kelas bersama teman.',
    characterValue: 'Persatuan, kekeluargaan, dan rela berkorban untuk kepentingan bersama.',
    funFact: 'Istilah "Gotong Royong" adalah ciri khas luhur bangsa Indonesia yang sangat dikagumi oleh masyarakat dunia.',
    learningSteps: [
      'Saling menghargai tanpa membeda-bedakan suku, agama, dan asal daerah.',
      'Bekerja sama menyelesaikan tugas kelompok di kelas.',
      'Membantu tetangga yang membutuhkan dengan tangan terbuka.'
    ]
  },

  // =================== KELAS 5 (FASE C) ===================
  {
    id: 'mat-pecahancampuran-5',
    title: 'Operasi Pecahan Campuran & Perbandingan Skala',
    grade: 5,
    subject: 'Matematika Ceria',
    phase: 'Fase C (Kls 5-6)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Memecahkan soal cerita matematika pecahan campuran dan membaca skala peta denah madrasah.',
    visualAnalogy: 'Skala peta itu seperti pintu Doraemon yang mengecilkan pulau besar Indonesia ke dalam selembar kertas atlas!',
    realWorldExample: 'Menghitung jarak sebenarnya dari rumah ke sekolah menggunakan peta Google Maps dan skala 1:10.000.',
    characterValue: 'Penalaran kritis dan ketepatan berhitung matematis.',
    funFact: 'Peta pertama yang dibuat manusia digambar di atas tanah liat Babilonia lebih dari 2.500 tahun lalu!',
    learningSteps: [
      'Samakan penyebut sebelum menjumlahkan pecahan tidak senilai.',
      'Ubah pecahan campuran menjadi pecahan biasa terlebih dahulu.',
      'Gunakan perbandingan untuk menghitung jarak pada peta.'
    ]
  },
  {
    id: 'ipas-pernapasan-5',
    title: 'Sistem Pernapasan Manusia: Hidung hingga Paru-paru',
    grade: 5,
    subject: 'IPAS Petualang Alam',
    phase: 'Fase C (Kls 5-6)',
    icon: 'Sprout',
    color: 'from-emerald-400 to-teal-600',
    summary: 'Menelusuri perjalanan udara bersih yang masuk ke trakea dan bertukar oksigen di dalam gelembung alveolus paru-paru.',
    visualAnalogy: 'Paru-paru kita bagaikan pohon terbalik di dalam dada; cabangnya adalah bronkus dan buahnya adalah jutaan kantung alveolus!',
    realWorldExample: 'Menghirup udara segar di pegunungan dan merasakan dada mengembang lega saat berolahraga pagi.',
    characterValue: 'Menjaga kesehatan organ tubuh dan menjauhi asap rokok / polusi udara.',
    funFact: 'Paru-paru manusia memiliki luas permukaan setara dengan setengah lapangan tenis jika dibentangkan!',
    learningSteps: [
      'Pahami urutan pernapasan: Hidung -> Faring -> Trakea -> Bronkus -> Alveolus.',
      'Ketahui fungsi bulu hidung menyaring debu dan kotoran.',
      'Praktikkan latihan napas dalam untuk meredakan rasa cemas dan lelah.'
    ]
  },

  // =================== KELAS 6 (FASE C) ===================
  {
    id: 'mat-bangunruang-6',
    title: 'Volume & Luas Permukaan Kubus serta Balok',
    grade: 6,
    subject: 'Matematika Ceria',
    phase: 'Fase C (Kls 5-6)',
    icon: 'PieChart',
    color: 'from-amber-400 to-orange-500',
    summary: 'Menghitung kapasitas air di dalam akuarium berbentuk balok dan menghitung sisi kubus ajaib Rubik.',
    visualAnalogy: 'Menghitung volume balok seperti mengisi kardus besar dengan kubus-kubus kecil satuan sampai penuh!',
    realWorldExample: 'Menghitung berapa liter air yang dibutuhkan untuk mengisi penuh bak mandi di rumah.',
    characterValue: 'Ketelitian arsitektur dan pemanfaatan ruang yang efisien.',
    funFact: 'Kubus Rubik memiliki 43 triliun kombinasi putaran yang berbeda, namun selalu bisa diselesaikan!',
    learningSteps: [
      'Ketahui rumus volume kubus: V = s x s x s.',
      'Ketahui rumus volume balok: V = panjang x lebar x tinggi.',
      'Konversikan satuan cm kubik ke dalam liter (1 liter = 1.000 cm3).'
    ]
  },
  {
    id: 'ipas-tatasurya-6',
    title: 'Petualangan Tata Surya: Mengitari Matahari & Planet-planet',
    grade: 6,
    subject: 'IPAS Petualang Alam',
    phase: 'Fase C (Kls 5-6)',
    icon: 'Sprout',
    color: 'from-emerald-400 to-teal-600',
    summary: 'Mengenal 8 planet agung pengeliling matahari, orbit lintasan gravitasi, dan satelit bulan penjaga malam bumi.',
    visualAnalogy: 'Tata surya kita bagaikan komedi putar raksasa di angkasa luar yang berputar teratur tanpa pernah bertubrukan!',
    realWorldExample: 'Mengamati terjadinya siang dan malam akibat rotasi bumi serta pergantian tahun akibat revolusi bumi.',
    characterValue: 'Kekaguman luar biasa atas keteraturan alam semesta ciptaan Sang Maha Kuasa.',
    funFact: 'Satu hari di planet Venus lebih lama daripada satu tahun di planet tersebut karena ia berputar sangat lambat!',
    learningSteps: [
      'Urutkan 8 planet dari yang terdekat ke matahari: Merkurius, Venus, Bumi, Mars, Yupiter, Saturnus, Uranus, Neptunus.',
      'Bedakan antara rotasi (berputar pada poros) dan revolusi (mengelilingi matahari).',
      'Pahami mengapa bumi adalah satu-satunya planet yang memiliki air cair dan kehidupan.'
    ]
  },
  {
    id: 'akidah-adab-3',
    title: 'Adab Mulia Terhadap Guru & Sahabat di Madrasah',
    grade: 3,
    subject: 'Akidah Akhlak (Khusus MI)',
    phase: 'Fase B (Kls 3-4)',
    icon: 'HeartHandshake',
    color: 'from-teal-500 to-emerald-700',
    summary: 'Mempraktikkan adab santun saat berbicara dengan ustadz/ustadzah, mengucapkan salam, serta tidak memotong pembicaraan teman.',
    visualAnalogy: 'Adab yang baik bagaikan wewangian kesturi yang membuat siapa saja di dekat kita merasa nyaman dan bahagia.',
    realWorldExample: 'Mengucapkan "Assalamu’alaikum" sambil tersenyum ramah dan membungkuk hormat saat berpapasan dengan bapak/ibu guru di lorong madrasah.',
    characterValue: 'Tawadhu’ (rendah hati), hormat kepada ilmu dan pendidik, serta menyebarkan kedamaian.',
    funFact: 'Imam Malik rahimahullah berpesan: "Pelajarilah adab terlebih dahulu sebelum engkau mempelajari ilmu!"',
    learningSteps: [
      'Ucapkan salam dengan suara jelas dan lembut saat bertemu guru.',
      'Dengarkan penjelasan guru di kelas tanpa berbicara sendiri atau mengganggu teman.',
      'Beri ruang dan bantu teman yang membutuhkan bantuan belajar tanpa meremehkan.'
    ]
  },
  {
    id: 'akidah-asmaulhusna-5',
    title: 'Mengenal & Meneladani Asmaul Husna: Ar-Rahman, Ar-Rahim, & Al-Kariim',
    grade: 5,
    subject: 'Akidah Akhlak (Khusus MI)',
    phase: 'Fase C (Kls 5-6)',
    icon: 'Sparkles',
    color: 'from-emerald-500 to-teal-800',
    summary: 'Meresapi makna nama-nama indah Allah SWT dan membiasakan diri menjadi pribadi yang pengasih, penyayang, dan dermawan.',
    visualAnalogy: 'Asmaul Husna bagaikan bintang gemerlap di langit malam yang menerangi jalan hati kita agar selalu memilih jalan kebaikan.',
    realWorldExample: 'Menyisihkan uang saku untuk kotak infak jumat madrasah atau membantu kawan yang lupa membawa bekal makan siang.',
    characterValue: 'Kedermawanan, empati sosial yang tinggi, dan ketulusan berbagi tanpa pamrih.',
    funFact: 'Barangsiapa menghafal dan memahami 99 Asmaul Husna serta mengamalkannya dalam kehidupan, Allah menjanjikan surga yang penuh kenikmatan!',
    learningSteps: [
      'Pahami makna Ar-Rahman (Maha Pengasih kepada seluruh makhluk) dan Ar-Rahim (Maha Penyayang kepada orang beriman).',
      'Pahami makna Al-Kariim (Maha Mulia dan Maha Dermawan tanpa batas).',
      'Praktikkan sifat mulia ini dengan saling menolong dalam kebaikan di kelas.'
    ]
  },
  {
    id: 'pancasila-simbol-2',
    title: 'Mengenal 5 Simbol Garuda Pancasila & Kerukunan Hidup',
    grade: 2,
    subject: 'Pendidikan Pancasila',
    phase: 'Fase A (Kls 1-2)',
    icon: 'Award',
    color: 'from-rose-500 to-amber-600',
    summary: 'Mengenal perisai dada burung Garuda: Bintang, Rantai, Pohon Beringin, Kepala Banteng, serta Padi dan Kapas.',
    visualAnalogy: 'Perisai Garuda seperti tameng ksatria kebaikan yang menjaga persaudaraan seluruh anak bangsa dari Sabang sampai Merauke!',
    realWorldExample: 'Bermain lompat tali atau kelereng bersama kawan yang berbeda suku dan agama dengan penuh kerukunan.',
    characterValue: 'Toleransi, persatuan bangsa, dan cinta tanah air sejak usia dini.',
    funFact: 'Jumlah bulu pada sayap Garuda Pancasila berjumlah 17, ekor 8, pangkal ekor 19, dan leher 45, melambangkan tanggal 17 Agustus 1945!',
    learningSteps: [
      'Sebutkan 5 lambang pada perisai Garuda Pancasila secara berurutan.',
      'Hubungkan lambang Bintang dengan sikap rajin berdoa sebelum belajar.',
      'Hubungkan lambang Pohon Beringin dengan sikap menjaga kerukunan antarteman.'
    ]
  },
  {
    id: 'b-indo-pantun-5',
    title: 'Berbalas Pantun Nasihat & Puisi Keindahan Alam Nusantara',
    grade: 5,
    subject: 'Bahasa Indonesia Bertutur',
    phase: 'Fase C (Kls 5-6)',
    icon: 'BookOpen',
    color: 'from-blue-500 to-indigo-600',
    summary: 'Mengekspresikan gagasan dan nasihat luhur melalui seni pantun tradisional berima rima a-b-a-b yang santun dan memesona.',
    visualAnalogy: 'Pantun itu bagaikan teka-teki berirama indah; dua baris pertama membuka jalan, dua baris berikutnya menyampaikan mutiara pesan!',
    realWorldExample: 'Membacakan pantun jenaka dan nasihat saat pertunjukan seni madrasah atau saat berdiskusi kelompok di kelas.',
    characterValue: 'Kecintaan pada warisan sastra luhur bangsa dan kesantunan bertutur kata.',
    funFact: 'Pantun telah diakui oleh UNESCO sebagai Warisan Budaya Takbenda Dunia dari Indonesia sejak tahun 2020!',
    learningSteps: [
      'Pahami ciri pantun: memiliki 4 baris, baris 1-2 adalah sampiran, baris 3-4 adalah isi.',
      'Perhatikan rima akhir yang berpola a-b-a-b.',
      'Ciptakan 1 bait pantun nasihat rajin belajar untuk sahabat karibmu.'
    ]
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'bintang-kejujuran',
    name: 'Bintang Kejujuran',
    icon: 'ShieldCheck',
    description: 'Selalu bersikap jujur saat kuis dan mengakui kesalahan dengan berani.',
    unlocked: true,
    unlockedDate: '28 Oktober 2026',
    category: 'Karakter'
  },
  {
    id: 'penjelajah-alam',
    name: 'Penjelajah Sains Cilik',
    icon: 'Compass',
    description: 'Menyelesaikan 3 modul penyelidikan alam dan fotosintesis tanaman.',
    unlocked: true,
    unlockedDate: '29 Oktober 2026',
    category: 'Akademik'
  },
  {
    id: 'jagoan-hitung',
    name: 'Jagoan Hitung Ceria',
    icon: 'Calculator',
    description: 'Mampu memecahkan teka-teki pecahan martabak manis.',
    unlocked: true,
    unlockedDate: '30 Oktober 2026',
    category: 'Akademik'
  },
  {
    id: 'sahabat-peduli',
    name: 'Sahabat Gotong Royong',
    icon: 'Heart',
    description: 'Membantu teman sekelas dan aktif dalam tugas kelompok madrasah.',
    unlocked: false,
    category: 'Karakter'
  },
  {
    id: 'kutubuku-rajin',
    name: 'Petualang Cerita Nusantara',
    icon: 'Sparkles',
    description: 'Membaca 5 dongeng tradisional dan merangkum pesan bijaknya.',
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
  completedTopicIds: ['mat-pecahan-4', 'ipas-tumbuhan-4'],
  badges: INITIAL_BADGES,
  hobby: 'Membaca Dongeng & Mengamati Tanaman',
  favoriteSubject: 'IPAS Petualang Alam',
  bio: 'Aku ingin menjadi penjelajah sains cilik yang jujur, ceria, dan gemar menolong teman!',
  parentMessages: [
    {
      id: 'msg-1',
      from: 'Bunda & Ayah',
      sticker: '🌟',
      message: 'Salsa sayang, Bunda bangga sekali melihatmu rajin membaca buku dongeng semalam! Tetap semangat ya nak, jangan lupa berdoa sebelum belajar. Love you!',
      date: 'Hari ini, 07:15 WIB',
      read: false
    },
    {
      id: 'msg-2',
      from: 'Ayah',
      sticker: '🚀',
      message: 'Nanti sore sepulang dari kantor, Ayah bawakan martabak manis ya! Kita coba potong bareng-bareng sambil belajar pecahan senilai seperti di Kelas Pintar!',
      date: 'Kemarin, 16:30 WIB',
      read: true
    }
  ]
};

// =================== SOAL KUIS SESUAI TINGKAT KELAS 1 s/d 6 ===================
export const GRADE_QUIZZES: Record<GradeLevel, QuizQuestion[]> = {
  1: [
    {
      id: 101,
      question: 'Jika Salsa memiliki 3 buah jeruk manis di piring, lalu Bunda memberikan lagi 2 buah jeruk, berapa jumlah seluruh jeruk Salsa sekarang?',
      options: ['4 buah jeruk', '5 buah jeruk', '6 buah jeruk', '7 buah jeruk'],
      correctIndex: 1,
      hint: 'Coba hitung dengan jarimu: mulai dari 3, lalu lanjutkan hitung dua langkah: 4, 5!',
      explanation: 'Hebat sekali! 3 + 2 = 5 buah jeruk manis. Jarimu pintar berhitung!'
    },
    {
      id: 102,
      question: 'Bagian tubuh manakah yang kita gunakan untuk melihat pelangi yang indah di langit?',
      options: ['Telinga', 'Mata', 'Hidung', 'Lidah'],
      correctIndex: 1,
      hint: 'Indra ini ada dua di wajahmu dan memiliki bulu mata yang lentik!',
      explanation: 'Bintang lima! Mata adalah indra penglihatan karunia Tuhan untuk melihat keindahan dunia.'
    },
    {
      id: 103,
      question: 'Sebelum mulai makan bersama keluarga di meja makan, adab terpuji yang sebaiknya kita ucapkan adalah...',
      options: ['Mengeluh lauknya', 'Membaca Bismillah dan berdoa', 'Langsung makan terburu-buru', 'Bermain telepon genggam'],
      correctIndex: 1,
      hint: 'Membaca nama Allah membuat makanan kita menjadi berkah dan sehat!',
      explanation: 'Alhamdulillah! Mengucap Bismillah dan berdoa sebelum makan adalah adab mulia anak saleh.'
    }
  ],
  2: [
    {
      id: 201,
      question: 'Berapakah hasil dari 25 butir kelereng ditambah 15 butir kelereng?',
      options: ['30 kelereng', '35 kelereng', '40 kelereng', '45 kelereng'],
      correctIndex: 2,
      hint: 'Jumlahkan satuannya dulu: 5 + 5 = 10 (simpan 1). Lalu puluhannya: 2 + 1 + 1 = 4!',
      explanation: 'Tepat sekali! 25 + 15 = 40 butir kelereng. Kamu jagoan berhitung yang teliti!'
    },
    {
      id: 202,
      question: 'Manakah di antara hewan berikut yang termasuk hewan jinak dan aman dipelihara di pekarangan rumah?',
      options: ['Singa hutan', 'Kelinci manis', 'Ular kobra', 'Buaya muara'],
      correctIndex: 1,
      hint: 'Hewan ini suka melompat-lompat dan gemar memakan wortel segar!',
      explanation: 'Bagus sekali! Kelinci adalah hewan jinak pemakan tumbuhan yang sangat ramah untuk dipelihara.'
    },
    {
      id: 203,
      question: 'Saat teman sekelasmu terjatuh saat lari pagi di lapangan, sikap terpuji yang kamu lakukan adalah...',
      options: ['Menertawakannya bersama teman', 'Segera menolongnya berdiri dan membawanya ke UKS', 'Pura-pura tidak melihat', 'Memarahinya'],
      correctIndex: 1,
      hint: 'Tolong-menolong adalah wujud nyata kasih sayang kepada sahabat!',
      explanation: 'Masya Allah, jawabanmu mulia sekali! Menolong teman yang terjatuh adalah tanda hati yang berbudi pekerti luhur.'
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
      question: 'Ketika es batu diletakkan di bawah terik matahari, es tersebut akan berubah wujud dari padat menjadi cair. Peristiwa ini disebut...',
      options: ['Membeku', 'Mencair', 'Menguap', 'Menyublim'],
      correctIndex: 1,
      hint: 'Pikirkan es krim yang meleleh saat terkena panas!',
      explanation: 'Tepat sekali! Perubahan benda padat menjadi cair akibat panas disebut mencair.'
    },
    {
      id: 303,
      question: 'Dalam musyawarah kelas untuk memilih ketua regu kebersihan, jika pendapatmu tidak terpilih, sikap yang bijak adalah...',
      options: ['Ngambek dan tidak mau piket', 'Menerima keputusan bersama dengan lapang dada dan ikhlas', 'Memusuhi teman yang terpilih', 'Membuat keributan'],
      correctIndex: 1,
      hint: 'Musyawarah mufakat mengajarkan kita untuk saling menghargai!',
      explanation: 'Hebat! Menghormati keputusan musyawarah dengan ikhlas adalah cerminan nilai luhur Pancasila sila ke-4.'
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
      question: 'Bagian tumbuhan manakah yang bertugas sebagai "dapur" untuk memasak makanan melalui proses fotosintesis?',
      options: ['Akar', 'Batang', 'Daun', 'Biji'],
      correctIndex: 2,
      hint: 'Bagian ini biasanya berwarna hijau segar karena mengandung klorofil!',
      explanation: 'Bintang lima untukmu! Daun memiliki zat hijau daun (klorofil) yang menangkap sinar mentari untuk memasak makanan.'
    },
    {
      id: 403,
      question: 'Ketika adikmu tidak sengaja menumpahkan air minum di atas meja belajarmu, tindakan santun dan bijak yang kamu lakukan adalah...',
      options: [
        'Memarahi adik sampai menangis',
        'Membantu adik mengelap meja dengan sabar sambil menasihatinya pelan-pelan',
        'Meninggalkan meja begitu saja',
        'Mengadu dengan berteriak kepada ibu'
      ],
      correctIndex: 1,
      hint: 'Ingat sifat pemaaf dan adab menyayangi saudara yang lebih muda ya!',
      explanation: 'Alhamdulillah, kamu anak yang berhati mulia! Menyikapi kekhilafan dengan sabar dan membantu merapikan adalah akhlak terpuji.'
    }
  ],
  5: [
    {
      id: 501,
      question: 'Di dalam paru-paru manusia, tempat terjadinya pertukaran gas oksigen (O2) dan karbon dioksida (CO2) adalah pada kantung tipis bernama...',
      options: ['Trakea', 'Alveolus', 'Bronkus', 'Laring'],
      correctIndex: 1,
      hint: 'Bentuknya berupa gelembung-gelembung udara mungil yang jumlahnya jutaan!',
      explanation: 'Sempurna! Alveolus adalah tempat pertukaran gas pernapasan yang dikelilingi pembuluh darah kapiler.'
    },
    {
      id: 502,
      question: 'Jika jarak pada peta adalah 4 cm dan skala peta tertulis 1 : 100.000, maka jarak sebenarnya di lapangan adalah...',
      options: ['400 meter', '4 kilometer', '40 kilometer', '400 kilometer'],
      correctIndex: 1,
      hint: 'Kalikan 4 cm x 100.000 = 400.000 cm. Ingat 1 km = 100.000 cm!',
      explanation: 'Cerdas! 4 x 100.000 cm = 400.000 cm = 4 km. Kamu mahir membaca peta atlas!'
    },
    {
      id: 503,
      question: 'Membayar zakat fitrah sebelum salat Idul Fitri bagi umat Islam yang mampu bertujuan untuk...',
      options: [
        'Pamer kekayaan kepada tetangga',
        'Membersihkan jiwa dan menyucikan harta serta berbagi kebahagiaan dengan fakir miskin',
        'Mendapatkan pujian dari kepala desa',
        'Mengurangi uang jajan pribadi'
      ],
      correctIndex: 1,
      hint: 'Zakat menumbuhkan kepedulian sosial yang adil dan merata.',
      explanation: 'Tepat dan mulia! Zakat fitrah menyucikan diri kita dan memastikan saudara-saudara kita yang membutuhkan dapat tersenyum bahagia di hari raya.'
    }
  ],
  6: [
    {
      id: 601,
      question: 'Sebuah bak mandi berbentuk balok memiliki panjang 100 cm, lebar 80 cm, dan tinggi 50 cm. Berapakah volume air maksimal yang dapat ditampung (1 liter = 1.000 cm3)?',
      options: ['200 liter', '300 liter', '400 liter', '500 liter'],
      correctIndex: 2,
      hint: 'Hitung volume: 100 x 80 x 50 = 400.000 cm3. Lalu bagi dengan 1.000!',
      explanation: 'Luar biasa! 100 x 80 x 50 = 400.000 cm3 = 400 liter. Kemampuan matematikamu setingkat insinyur cilik!'
    },
    {
      id: 602,
      question: 'Planet apakah di tata surya kita yang memiliki ukuran paling besar dan terkenal dengan Bintik Merah Raksasanya?',
      options: ['Mars', 'Saturnus', 'Yupiter', 'Neptunus'],
      correctIndex: 2,
      hint: 'Planet gas raksasa urutan ke-5 dari matahari!',
      explanation: 'Bintang lima! Yupiter adalah planet terbesar di tata surya dengan massa lebih dari gabungan seluruh planet lainnya.'
    },
    {
      id: 603,
      question: 'Sebagai siswa kelas 6 yang sebentar lagi menjadi alumni, sikap teladan apa yang paling baik ditunjukkan kepada adik-adik kelas 1 sampai 5?',
      options: [
        'Merasa paling hebat dan sombong',
        'Memberi contoh santun, bertutur kata baik, dan rajin beribadah',
        'Memerintah adik kelas semaunya',
        'Tidak mempedulikan ketertiban madrasah'
      ],
      correctIndex: 1,
      hint: 'Keteladanan adalah cara memimpin yang paling mulia!',
      explanation: 'Masya Allah! Menjadi teladan yang santun, disiplin, dan pengayom adalah tanda kedewasaan karakter siswa tingkat akhir.'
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

  // Specialized rich modules for prominent topics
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

  if (topic.id === 'ipas-tumbuhan-4') {
    return {
      capaianPembelajaran: 'Peserta didik menganalisis hubungan antara bentuk dan fungsi bagian tubuh pada tumbuhan serta memahami proses fotosintesis sebagai penghasil oksigen dan makanan.',
      tujuanPembelajaran: [
        'Mengidentifikasi bagian-bagian tubuh tumbuhan (akar, batang, daun, bunga, buah/biji) beserta fungsinya.',
        'Mendeskripsikan proses fotosintesis dengan analogi koki dapur tumbuhan.',
        'Menunjukkan kepedulian menyiram tanaman dan menjaga kelestarian lingkungan sekolah/rumah.'
      ],
      materiPokok: [
        {
          subJudul: '1. Mengenal 5 Organ Utama Tumbuhan',
          uraian: 'Tumbuhan memiliki organ yang bekerja kompak:\n• Akar: Mencengkeram tanah dan menyerap air serta mineral.\n• Batang: Penopang tubuh dan jalan raya penyalur air dari akar ke daun.\n• Daun: Dapur utama tempat memasak makanan melalui fotosintesis.\n• Bunga: Organ perkembangbiakan yang menghasilkan buah dan biji.\n• Buah & Biji: Pelindung biji dan cadangan makanan lezat.',
          contohKasus: 'Pohon mangga di halaman madrasah memiliki akar tunggang yang kuat sehingga tidak roboh saat tertiup angin kencang.'
        },
        {
          subJudul: '2. Dapur Daun & Resep Rahasia Fotosintesis',
          uraian: 'Tumbuhan adalah makhluk ajaib yang bisa membuat makanannya sendiri (autotrof). Resep memasaknya:\nAir (diserap akar) + Gas Karbon Dioksida (diserap stomata daun) + Cahaya Mentari (ditangkap klorofil hijau daun) = Glukosa (makanan tumbuhan) + Gas OKSIGEN (O2) yang bersih untuk kita hirup!',
          contohKasus: 'Duduk di bawah pohon rindang pada siang hari terasa sangat sejuk karena pohon sedang melepaskan oksigen segar hasil fotosintesis.'
        }
      ],
      aktivitasLKPD: {
        judulAktivitas: 'Detektif Daun Pekarangan Madrasah/Rumah',
        alatBahan: 'Buku catatan, kaca pembesar (opsional), 2 helai daun yang berbeda bentuk.',
        langkahKerja: [
          'Petik sehelai daun yang jatuh di tanah (jangan merusak tanaman hidup ya!).',
          'Raba permukaan daun bagian atas dan bawah. Amati tulang daunnya (menyirip, menjari, atau sejajar).',
          'Celupkan daun ke dalam gelas berisi air hangat di bawah sinar matahari selama 10 menit. Amati gelembung kecil oksigen yang muncul di permukaan daun!'
        ],
        pertanyaanRefleksi: 'Apa yang terjadi jika di bumi tidak ada tumbuhan hijau? Tindakan apa yang bisa kamu lakukan hari ini untuk merawat tanaman di sekitarmu?'
      },
      rangkumanInti: [
        'Akar, batang, dan daun memiliki tugas spesifik saling mendukung kehidupan tumbuhan.',
        'Fotosintesis memerlukan air, karbon dioksida, klorofil, dan cahaya matahari.',
        'Hasil fotosintesis adalah makanan bagi tumbuhan serta oksigen bersih bagi manusia dan hewan.'
      ],
      refleksiKarakter: 'Merawat tanaman adalah wujud rasa syukur kepada Sang Pencipta yang telah menganugerahkan alam yang asri dan udara sejuk.'
    };
  }

  // Dynamic pedagogical generator tailored for each subject & topic
  return {
    capaianPembelajaran: `Peserta didik mampu memahami capaian pembelajaran esensial materi "${topic.title}" pada jenjang ${topic.phase} serta menerapkan pemahaman konsep secara kontekstual dan bermakna.`,
    tujuanPembelajaran: [
      `Memahami konsep dasar materi "${topic.title}" melalui pengamatan langsung dan analogi konkret kehidupan sehari-hari.`,
      `Menganalisis contoh nyata (${topic.realWorldExample}) serta menyelesaikan langkah eksplorasi bertahap.`,
      `Menginternalisasi nilai budi pekerti luhur dan karakter mulia: "${topic.characterValue}".`
    ],
    materiPokok: [
      {
        subJudul: `1. Konsep Dasar & Pemahaman Kontekstual`,
        uraian: `${topic.summary}\n\nAgar kamu mudah membayangkannya: "${topic.visualAnalogy}". Materi ini sangat dekat dengan kehidupan kita sehari-hari dan dirancang agar kamu dapat memahaminya dengan riang gembira.`,
        contohKasus: topic.realWorldExample
      },
      {
        subJudul: `2. Tahapan Penyelidikan & Kaidah Penting`,
        uraian: `Ada tahapan penting yang perlu kamu perhatikan:\n${topic.learningSteps.map((s, idx) => `• Langkah ${idx + 1}: ${s}`).join('\n')}\n\nFakta seru yang perlu kamu ketahui: ${topic.funFact}`
      }
    ],
    aktivitasLKPD: {
      judulAktivitas: `Lembar Kerja Peserta Didik (LKPD): Penyelidikan ${topic.title}`,
      alatBahan: 'Buku catatan tematik, alat tulis pensil dan penghapus, serta benda konkret di sekitar kelas atau rumah.',
      langkahKerja: [
        `Tuliskan judul modul "${topic.title}" di buku catatanmu.`,
        `Amati lingkungan sekitarmu dan diskusikan contoh: "${topic.realWorldExample}".`,
        `Tuliskan 1 kesimpulan berharga yang kamu peroleh dari materi ini.`
      ],
      pertanyaanRefleksi: `Bagaimana materi ini membantumu menjadi pelajar yang semakin rajin, cerdas, dan memiliki budi pekerti luhur (${topic.characterValue})?`
    },
    rangkumanInti: [
      `Materi "${topic.title}" merupakan kompetensi penting dalam mata pelajaran ${topic.subject}.`,
      `Intisari konsep: ${topic.summary}`,
      `Nilai karakter yang dipelajari: ${topic.characterValue}`
    ],
    refleksiKarakter: topic.characterValue
  };
}

