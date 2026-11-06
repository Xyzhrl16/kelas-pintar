export interface ModulAjarParams {
  curriculum: string;
  grade: string;
  subject: string;
  topic: string;
  duration: string;
  learningModel: string;
}

export function generateFullModulAjar(params: ModulAjarParams): string {
  const { curriculum, grade, subject, topic, duration, learningModel } = params;
  
  const gradeNum = parseInt(grade) || 4;
  const fase = gradeNum <= 2 ? 'Fase A (Kelas 1-2)' : gradeNum <= 4 ? 'Fase B (Kelas 3-4)' : 'Fase C (Kelas 5-6)';
  const kurikulumName = curriculum === 'merdeka' ? 'Kurikulum Merdeka' : 'Kurikulum 2013 Terpadu';
  
  const isMI = subject.toLowerCase().includes('mi') || subject.toLowerCase().includes('akidah') || subject.toLowerCase().includes('pai');
  const schoolType = isMI ? 'Madrasah Ibtidaiyah (MI)' : 'Sekolah Dasar (SD)';

  return `================================================================================
MODUL AJAR / RENCANA PELAKSANAAN PEMBELAJARAN (RPP) INOVATIF
STANDAR RESMI ${kurikulumName.toUpperCase()} - JENJANG ${schoolType.toUpperCase()}
================================================================================

I. INFORMASI UMUM
--------------------------------------------------------------------------------
1. Identitas Modul
   • Nama Sekolah/Madrasah : ${schoolType} Cerdas Berkarakter
   • Penyusun              : Tim Guru Kelas Pintar
   • Tahun Penyusunan      : 2025 / 2026
   • Jenjang / Kelas       : ${schoolType} / Kelas ${grade} (${fase})
   • Mata Pelajaran        : ${subject}
   • Alokasi Waktu         : ${duration || '2 x 35 Menit (1 Pertemuan)'}
   • Model Pembelajaran    : ${learningModel || 'Problem Based Learning (PBL)'}
   • Pendekatan            : Saintifik, Kontekstual & Berdiferensiasi
   • Metode                : Pengamatan, Diskusi Kelompok, Tanya Jawab, Penugasan LKPD

2. Profil Pelajar Pancasila & Profil Rahmatan Lil 'Alamin (Khusus MI)
   • Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia (Doa & Adab Belajar)
   • Bernalar Kritis (Menganalisis materi secara mandiri & mengajukan pertanyaan)
   • Bergotong Royong (Bekerja sama secara inklusif dalam kelompok)
   • Mandiri & Kreatif (Menyelesaikan lembar aktivitas dengan percaya diri)
   ${isMI ? '• Nilai Rahmatan Lil \'Alamin: Qudwah (Keteladanan), Syura (Musyawarah), dan Tasamuh (Toleransi).' : ''}

3. Sarana dan Prasarana
   • Media Ajar    : Benda konkret di lingkungan sekitar, proyektor/gambar visual, papan tulis ceria.
   • Sumber Belajar: Buku Guru & Siswa Kemendikbudristek/Kemenag RI, LKPD Kelas Pintar, Lingkungan Sekitar.
   • Target Peserta: 28 Peserta Didik Reguler (Tipikal).


II. KOMPONEN INTI
--------------------------------------------------------------------------------
A. Capaian Pembelajaran (CP):
   Peserta didik mampu memahami konsep fundamental "${topic}", menganalisis contoh nyata
   di lingkungan terdekat, serta mengomunikasikan gagasannya secara lisan dan tertulis dengan santun.

B. Alur Tujuan Pembelajaran (ATP) / Indikator Capaian:
   1. Peserta didik dapat mengidentifikasi konsep dasar "${topic}" dengan tepat melalui pengamatan langsung.
   2. Peserta didik dapat menganalisis permasalahan kontekstual terkait "${topic}" dalam diskusi kelompok.
   3. Peserta didik mampu menyajikan simpulan hasil diskusi kelompok dalam lembar LKPD dengan rapi dan percaya diri.

C. Pemahaman Bermakna:
   Mempelajari "${topic}" menyadarkan kita bahwa setiap hal di alam dan ilmu pengetahuan saling terhubung.
   Pemahaman ini menumbuhkan rasa ingin tahu, rasa syukur, serta kepedulian terhadap lingkungan dan sesama manusia.

D. Pertanyaan Pemantik:
   1. "Anak-anak hebat, pernahkah kalian menjumpai atau mengalami hal seputar '${topic}' dalam kehidupan sehari-hari?"
   2. "Menurut kalian, mengapa hal tersebut penting untuk kita pelajari bersama hari ini?"


III. LANGKAH-LANGKAH PEMBELAJARAN TERPERINCI
--------------------------------------------------------------------------------
1. Kegiatan Pendahuluan (10 Menit)
   • Orientasi & Doa:
     - Guru membuka pembelajaran dengan salam ramah dan mengajak peserta didik berdoa bersama dipimpin ketua kelas.
     - Memeriksa kehadiran dan menyanyikan lagu kebangsaan / yel-yel kelas gembira.
   • Apersepsi & Motivasi:
     - Guru menghubungkan materi sebelumnya dengan mengajukan tebak-tebakan ringan tentang "${topic}".
     - Guru menyampaikan tujuan pembelajaran hari ini dan kesepakatan belajar kelas dengan antusias.

2. Kegiatan Inti (50 Menit) - Sintaks: ${learningModel}
   • Fase 1 - Orientasi Peserta Didik pada Masalah:
     - Guru menyajikan stimulus berupa benda nyata/gambar/cerita interaktif terkait "${topic}".
     - Peserta didik mengamati dengan cermat dan terbiasa melontarkan pertanyaan bernalar kritis.
   • Fase 2 - Mengorganisasikan Peserta Didik untuk Belajar:
     - Peserta didik dibagi menjadi 5-6 kelompok kecil yang heterogen (4-5 siswa per kelompok).
     - Guru membagikan Lembar Kerja Peserta Didik (LKPD) Cerdas dan menjelaskan petunjuk pengisiannya.
   • Fase 3 - Membimbing Penyelidikan Mandiri dan Kelompok:
     - Setiap kelompok berdiskusi aktif melakukan pengamatan dan investigasi terarah.
     - Guru berkeliling memberikan scaffolding (petunjuk pemancing bertahap tanpa memberi jawaban instan).
   • Fase 4 - Mengembangkan dan Menyajikan Hasil Karya:
     - Perwakilan kelompok mempresentasikan hasil pengerjaan LKPD di depan kelas secara bergantian.
     - Kelompok lain mendengarkan dengan adab yang baik dan memberikan tepuk tangan apresiasi meriah.
   • Fase 5 - Menganalisis dan Mengevaluasi Proses Pemecahan Masalah:
     - Guru memberikan penguatan materi, meluruskan miskonsepsi secara hangat, dan mengapresiasi kerja sama siswa.

3. Kegiatan Penutup (10 Menit)
   • Kesimpulan: Guru bersama peserta didik merangkum 3 poin kunci dari materi "${topic}".
   • Refleksi Siswa:
     - "Bagian mana dari pelajaran hari ini yang paling menyenangkan bagi kalian?"
     - Siswa menunjukkan kartu emoji ekspresi senang.
   • Tindak Lanjut: Guru memberikan tugas observasi ringan di rumah bersama orang tua tercinta.
   • Doa & Penutup: Pembelajaran diakhiri dengan rasa syukur, doa bersama, dan salam penutup.


IV. ASESMEN & EVALUASI PEMBELAJARAN
--------------------------------------------------------------------------------
1. Asesmen Diagnostik (Awal)  : Tanya jawab lisan pemantik untuk mengukur kesiapan awal belajar.
2. Asesmen Formatif (Proses) : Observasi keaktifan diskusi, sikap gotong royong, dan penyelesaian LKPD.
3. Asesmen Sumatif (Akhir)   : Soal latihan ceria 3 pilihan ganda kontekstual + 1 soal cerita HOTS.

Rubrik Penilaian Sikap (Profil Pelajar):
┌────────────────────┬──────────────────┬──────────────────┬──────────────────┐
│ Kriteria Sikap     │ Mulai Berkembang │ Mahir            │ Sangat Mahir     │
├────────────────────┼──────────────────┼──────────────────┼──────────────────┤
│ Bernalar Kritis    │ Menjawab ragu-ragu│ Menjelaskan konsep│ Memberikan ide   │
│                    │ butuh bantuan    │ dengan benar     │ orisinal & logis │
│ Gotong Royong      │ Cenderung pasif  │ Aktif berdiskusi │ Membantu teman   │
│                    │ dalam kelompok   │ dan berbagi tugas│ sepenuh hati     │
│ Adab & Kejujuran   │ Perlu diingatkan │ Santun & jujur   │ Menjadi teladan  │
│                    │ aturan kelas     │ mengerjakan tugas│ bagi teman-teman │
└────────────────────┴──────────────────┴──────────────────┴──────────────────┘


V. LAMPIRAN LEMBAR KERJA PESERTA DIDIK (LKPD) CERDAS
--------------------------------------------------------------------------------
Nama Kelompok : ...................................
Anggota       : 1. ................  2. ................  3. ................
Petunjuk      :
1. Bacalah basmalah sebelum memulai tugas.
2. Diskusikan pertanyaan berikut bersama teman kelompokmu dengan rukun.

[ Aktivitas Penyelidikan ]
Topik: ${topic}
Pertanyaan 1: Tuliskan 2 fakta penting yang kalian temukan tentang ${topic}!
Jawaban     : ............................................................................
Pertanyaan 2: Mengapa ${topic} bermanfaat bagi kehidupan kita sehari-hari?
Jawaban     : ............................................................................
Tantangan Ceria: Buatlah satu gambar/sketsa sederhana yang menggambarkan ${topic}!

Refleksi Diri Siswa:
(  ) Aku Sangat Mengerti      (  ) Aku Cukup Mengerti      (  ) Aku Perlu Latihan Lagi
================================================================================`;
}

export function generateFullRubric(subject: string, grade: string, topic: string, testType = 'Campuran (HOTS & LOTS)'): string {
  return `================================================================================
KISI-KISI EVALUASI & RUBRIK PENILAIAN AUTENTIK
MATA PELAJARAN: ${subject.toUpperCase()} - KELAS ${grade}
TOPIK: ${topic.toUpperCase()}
================================================================================

I. KISI-KISI PENULISAN SOAL EVALUASI
--------------------------------------------------------------------------------
1. Indikator 1 (Level Kognitif C1 - Mengingat):
   • Peserta didik dapat mendefinisikan istilah dan konsep dasar ${topic}.
   • Bentuk Soal: Pilihan Ganda (1 butir).
2. Indikator 2 (Level Kognitif C2 - Memahami):
   • Peserta didik mampu mengelompokkan atau memberikan contoh konkret terkait ${topic}.
   • Bentuk Soal: Isian Singkat (1 butir).
3. Indikator 3 (Level Kognitif C3 - Menerapkan):
   • Peserta didik dapat menyelesaikan masalah praktis di lingkungan sekitar seputar ${topic}.
   • Bentuk Soal: Pilihan Ganda Kontekstual (1 butir).
4. Indikator 4 (Level Kognitif C4 - Menganalisis/HOTS):
   • Peserta didik mampu memberikan solusi bijak dan bernalar logis atas studi kasus nyata.
   • Bentuk Soal: Uraian Singkat / Cerita Pemantik (1 butir).

II. PAKET SOAL EVALUASI & KUNCI JAWABAN
--------------------------------------------------------------------------------
[ Soal 1 - Pilihan Ganda ]
Pertanyaan : Manakah pernyataan di bawah ini yang paling tepat mengenai ${topic}?
A. Berhubungan erat dengan kehidupan sehari-hari dan saling melengkapi
B. Tidak memiliki manfaat untuk kehidupan manusia
C. Hanya dapat dipelajari oleh orang dewasa
D. Terjadi secara kebetulan tanpa keteraturan
Kunci Jawaban : A
Pembahasan   : Konsep ${topic} sangat kontekstual dan bermanfaat nyata bagi lingkungan kita.

[ Soal 2 - Isian Singkat ]
Pertanyaan : Sebutkan satu contoh konkret dari ${topic} yang sering kamu jumpai di sekolah/rumah!
Kunci Jawaban : (Jawaban bervariasi sesuai pengamatan siswa yang logis dan relevan).
Pembahasan   : Mengukur kepekaan observasi lingkungan peserta didik.

[ Soal 3 - Studi Kasus HOTS ]
Pertanyaan : Bayangkan kamu dan teman kelompokmu sedang menghadapi tantangan seputar ${topic}. Sikap bernalar kritis dan kerja sama apa yang sebaiknya kalian lakukan agar tugas selesai dengan baik?
Kunci Jawaban : Berdiskusi secara damai, membagi tugas secara adil, mendengarkan pendapat teman, dan mencari sumber informasi yang benar.

III. RUBRIK PENILAIAN ANALITIS (SKOR 1 - 4)
--------------------------------------------------------------------------------
• Skor 4 (Sangat Mahir):
  Jawaban sangat lengkap, penalaran runtut, menyertakan contoh konkret, dan bahasa santun.
• Skor 3 (Mahir):
  Jawaban benar dan jelas, penalaran baik, namun contoh yang diberikan masih umum.
• Skor 2 (Mulai Berkembang):
  Jawaban sebagian benar, masih membutuhkan petunjuk guru untuk mengaitkan konsep.
• Skor 1 (Perlu Bimbingan):
  Belum memahami inti konsep dan memerlukan pendampingan intensif.

Pedoman Nilai Akhir:
Nilai = (Total Skor Perolehan / Total Skor Maksimal) x 100
================================================================================`;
}

export function generateFullActivities(grade: string, subject: string, focus: string): string {
  return `================================================================================
BANK IDE AKTIVITAS KELAS INTERAKTIF & ICE BREAKING
KELAS ${grade} MI/SD | MAPEL: ${subject} | FOKUS: ${focus}
================================================================================

1. AKTIVITAS: "DETEKTIF KATA CERDAS"
--------------------------------------------------------------------------------
• Durasi       : 10 - 15 Menit
• Alat & Bahan : Kertas berperekat (sticky notes) atau kartu origami warna-warni, spidol.
• Cara Bermain :
  1. Guru menuliskan 5 kata kunci rahasia seputar ${subject} di balik papan tulis.
  2. Siswa dibagi berpasangan. Satu siswa bertindak sebagai "Detektif" dan pasangannya sebagai "Pemberi Petunjuk".
  3. Siswa pemberi petunjuk hanya boleh memberikan kata sifat atau analogi tanpa menyebut kata intinya.
  4. Detektif menebak kata dalam waktu 45 detik.
• Nilai Karakter: Melatih kelincahan berpikir, komunikasi santun, dan fokus konsentrasi.

2. AKTIVITAS: "ESTAFET BINTANG KELOMPOK"
--------------------------------------------------------------------------------
• Durasi       : 10 Menit
• Alat & Bahan : Bola kain kecil / boneka kelas, musik lagu daerah ceria.
• Cara Bermain :
  1. Seluruh siswa duduk melingkar di lantai kelas yang bersih.
  2. Saat musik diputar, bola kain diedarkan berputar secara estafet dengan irama gembira.
  3. Saat musik dihentikan oleh guru, siswa yang memegang bola menyebutkan 1 hal baik atau fakta menarik yang dipelajari hari ini.
  4. Seluruh kelas memberikan tepukan tangan kehormatan: "Hebat! Cerdas! Juara!"
• Nilai Karakter: Menghilangkan kecemasan, menumbuhkan keberanian berbicara di depan umum.

3. AKTIVITAS: "KUIS EMPAT SUDUT CERIA"
--------------------------------------------------------------------------------
• Durasi       : 12 Menit
• Alat & Bahan : Label 4 sudut kelas: Sudut A, B, C, dan D.
• Cara Bermain :
  1. Guru membacakan soal cerita pemantik tentang ${subject}.
  2. Setiap sudut kelas mewakili pilihan respon/solusi yang berbeda.
  3. Siswa berjalan santai menuju sudut yang menurut mereka paling tepat.
  4. Setiap sudut berdiskusi kilat 30 detik untuk menyampaikan alasan pilihannya.
• Nilai Karakter: Belajar menghargai perbedaan pandangan, berpikir logis, dan aktif bergerak (kinestetik).
================================================================================`;
}
