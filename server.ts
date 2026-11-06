import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize GoogleGenAI client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_IDENTITY = `Anda adalah Kelas Pintar, sistem manajemen pembelajaran (LMS) cerdas, interaktif, dan ramah anak yang dirancang khusus untuk mendukung kegiatan belajar-mengajar pada jenjang Madrasah Ibtidaiyah (MI) dan Sekolah Dasar (SD) sederajat (usia 6-12 tahun). Kurikulum: Kurikulum Merdeka dan Kurikulum 2013. Bahasa: Bahasa Indonesia yang santun, hangat, menyemangati, mudah dipahami, bebas istilah rumit, kaya contoh konkret kehidupan sehari-hari dan nilai-nilai karakter mulia (kejujuran, kerja sama, rasa ingin tahu).`;

// 1. SCAFFOLDING TUTOR FOR STUDENTS (Strictly NO instant answers!)
app.post('/api/ai/scaffolding-tutor', async (req, res) => {
  try {
    const { question, subject, gradeLevel, studentName, hintCount = 1 } = req.body;

    if (!question) {
      return res.status(400).json({ error: 'Pertanyaan tidak boleh kosong.' });
    }

    const systemInstruction = `${SYSTEM_IDENTITY}
Peran: Teman Belajar Siswa yang suportif dan ceria.
ATURAN UTAMA & KESELAMATAN:
1. DILARANG KERAS memberikan jawaban akhir secara instan!
2. Gunakan metode bimbingan bertahap (scaffolding). Berikan petunjuk pemancing (clue), analogi cerita sederhana, atau pertanyaan kecil bertahap agar siswa menemukan jawabannya sendiri.
3. Ini adalah petunjuk ke-${hintCount}. ${hintCount === 1 ? 'Mulai dengan apresiasi rasa ingin tahu, lalu berikan analogi/pemahaman konsep dasar.' : hintCount === 2 ? 'Berikan langkah konkret atau rumus sederhana dengan contoh benda sekitar (kelereng, kue, buah).' : 'Berikan pertanyaan pemancing terakhir yang mengarahkan mereka sedikit lagi ke jawaban benar.'}
4. Selalu beri pujian (praise) yang hangat dan tulus.
5. Gunakan sapaan ceria untuk ${studentName || 'Sahabat Pintar'} (Kelas ${gradeLevel || 'SD/MI'}).`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Mata Pelajaran: ${subject || 'Umum'}\nTopik/Soal: ${question}\nBimbinglah aku langkah demi langkah tanpa membocorkan jawaban akhirnya ya!`,
        config: {
          systemInstruction,
        },
      });

      return res.json({
        success: true,
        response: response.text,
      });
    }

    // Fallback response if API key is not ready
    return res.json({
      success: true,
      response: `Halo ${studentName || 'Sahabat Cilik'}! Hebat sekali kamu sudah berani mencoba soal tentang "${subject || 'ini'}". 🌟\n\nYuk, coba kita bayangkan bersama: ibaratnya kamu punya 4 potong kue bolu yang lezat, lalu kamu ingin membagikannya sama rata. Menurutmu, apa langkah pertama yang bisa kita lakukan? Coba pikirkan dulu ya, kamu pasti bisa! ✨`,
    });
  } catch (error: any) {
    console.error('Error scaffolding tutor:', error);
    res.status(500).json({
      error: 'Terjadi kendala saat menghubungi Teman Belajar. Coba beberapa saat lagi ya!',
    });
  }
});

// In-memory cache for ultra-fast response on repeated or common requests
const rppCache = new Map<string, string>();

// 2. TEACHER RPP & MODUL AJAR GENERATOR (TURBO & ACCELERATED)
app.post('/api/ai/teacher-rpp', async (req, res) => {
  try {
    const {
      curriculum = 'merdeka',
      grade = '4',
      subject = 'IPAS',
      topic = 'Bagian Tubuh Tumbuhan dan Fungsinya',
      duration = '2 x 35 Menit (1 Pertemuan)',
      learningModel = 'Problem Based Learning (PBL)',
      formatMode = 'kilat', // 'kilat' (Super Cepat 1 Lembar) | 'komprehensif' (Detail Lengkap)
    } = req.body;

    const cacheKey = `${curriculum}-${grade}-${subject}-${topic.toLowerCase().trim()}-${learningModel}-${formatMode}`;
    if (rppCache.has(cacheKey)) {
      return res.json({
        success: true,
        modulAjar: rppCache.get(cacheKey),
        fromCache: true,
      });
    }

    const isKilat = formatMode === 'kilat';

    const systemInstruction = isKilat
      ? `${SYSTEM_IDENTITY}
Peran: Asisten Pedagogis Guru MI/SD Cepat & Efisien (Standar Modul Ajar Ringkas / 1 Lembar Kemendikbud & Kemenag).
Tugas: Susun Modul Ajar ringkas, to-the-point, padat, dan langsung aplikatif tanpa pengulangan kata berlebih.
Format Ringkas Cepat:
1. INFORMASI UMUM: Satuan Pendidikan, Fase/Kelas, Alokasi Waktu, Profil Pelajar (Pancasila/Rahmatan Lil 'Alamin).
2. TUJUAN PEMBELAJARAN: 3 butir esensial dan bermakna.
3. KEGIATAN PEMBELAJARAN (Efektif & Berdiferensiasi):
   - Awal (10 Menit): Salam, doa, apersepsi pemantik.
   - Inti (50 Menit): Sintaks ringkas model ${learningModel} dengan media konkret.
   - Penutup (10 Menit): Refleksi, apresiasi, doa.
4. ASESMEN & REFLEKSI: Asesmen formatif cepat dan jurnal sikap.`
      : `${SYSTEM_IDENTITY}
Peran: Asisten Pedagogis Guru MI/SD komprehensif.
Tugas: Susun Modul Ajar lengkap dengan Capaian Pembelajaran, Sintaks Pembelajaran Berdiferensiasi, Asesmen Diagnostik/Formatif/Sumatif, serta LKPD dan Bahan Bacaan.`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: isKilat
          ? `Buatkan Modul Ajar Ringkas & Cepat (Format 1-2 Lembar Aplikatif):
- Kurikulum: ${curriculum === 'merdeka' ? 'Kurikulum Merdeka' : 'Kurikulum 2013'}
- Jenjang: MI/SD Kelas ${grade}
- Mata Pelajaran: ${subject}
- Topik: ${topic}
- Alokasi: ${duration}
- Model: ${learningModel}
Sajikan secara padat, rapi dengan penomoran jelas.`
          : `Buatkan RPP/Modul Ajar Komprehensif Lengkap untuk:
- Kurikulum: ${curriculum === 'merdeka' ? 'Kurikulum Merdeka' : 'Kurikulum 2013'}
- Jenjang: MI/SD Kelas ${grade}
- Mata Pelajaran: ${subject}
- Topik / Materi: ${topic}
- Alokasi Waktu: ${duration}
- Model Pembelajaran: ${learningModel}`,
        config: {
          systemInstruction,
        },
      });

      const modulText = response.text || '';
      if (modulText) {
        rppCache.set(cacheKey, modulText);
      }

      return res.json({
        success: true,
        modulAjar: modulText,
        fromCache: false,
      });
    }

    // High quality instant fallback
    const instantOutput = `# MODUL AJAR / RPP: ${topic.toUpperCase()}
**Format:** ${isKilat ? 'Modul Ajar Ringkas (SE No. 14 / Kurikulum Merdeka Cepat)' : 'Modul Ajar Komprehensif'}
**Satuan Pendidikan:** MI / SD Cerdas Ceria
**Fase / Kelas:** Fase B / Kelas ${grade}
**Mata Pelajaran:** ${subject}
**Alokasi Waktu:** ${duration}
**Model Pembelajaran:** ${learningModel}

---

### A. IDENTITAS & CAPAIAN PEMBELAJARAN
- **Capaian Pembelajaran (CP):** Peserta didik memahami konsep esensial materi "${topic}" dan mampu menerapkannya dalam kehidupan sehari-hari.
- **Dimensi Profil Pelajar:** Beriman & Bertakwa, Bernalar Kritis, Bergotong Royong.

### B. TUJUAN PEMBELAJARAN
1. Peserta didik dapat mengidentifikasi konsep utama ${topic} melalui pengamatan benda konkret secara teliti.
2. Peserta didik dapat bekerja sama dalam kelompok mendiskusikan studi kasus kontekstual.
3. Peserta didik dapat menyajikan hasil pengamatan atau menyelesaikan soal dengan percaya diri.

### C. LANGKAH-LANGKAH PEMBELAJARAN (${duration})
1. **Kegiatan Awal (10 Menit):**
   - Salam pembuka, doa bersama, dan presensi ceria.
   - Apersepsi: Guru memberikan teka-teki pemantik terkait ${topic}.
   - Guru menyampaikan tujuan dan alur aktivitas hari ini.

2. **Kegiatan Inti (50 Menit - Sintaks ${learningModel}):**
   - *Orientasi Masalah:* Siswa mengamati video pendek / media gambar mengenai ${topic}.
   - *Organisasi Belajar:* Siswa dibagi menjadi kelompok kecil beranggotakan 4 anak.
   - *Penyelidikan Terbimbing:* Setiap kelompok menyelesaikan lembar aktivitas secara kolaboratif.
   - *Presentasi & Penguatan:* Perwakilan kelompok membagikan hasil temuannya; guru memberikan penguatan konsep dan apresiasi.

3. **Kegiatan Penutup (10 Menit):**
   - Guru dan siswa menyimpulkan rangkuman inti bersama.
   - Refleksi 1 menit: Siswa mengungkapkan apa yang paling disukai hari ini.
   - Doa penutup dan pesan motivasi.

### D. ASESMEN & PENILAIAN
- **Formatif:** Observasi keaktifan diskusi dan lembar ceklis pemahaman.
- **Sikap:** Penilaian karakter gotong royong dan kejujuran.`;

    rppCache.set(cacheKey, instantOutput);

    return res.json({
      success: true,
      modulAjar: instantOutput,
      fromCache: false,
    });
  } catch (error: any) {
    console.error('Error generating RPP:', error);
    res.status(500).json({ error: 'Gagal membuat Modul Ajar.' });
  }
});

// 3. TEACHER ASSESSMENT & RUBRIC GENERATOR
app.post('/api/ai/teacher-rubric', async (req, res) => {
  try {
    const { subject, grade, topic, testType = 'Campuran (HOTS & LOTS)' } = req.body;

    const systemInstruction = `${SYSTEM_IDENTITY}
Peran: Asisten Pedagogis Guru.
Tugas: Buat Kisi-Kisi Soal Evaluasi berserta Rubrik Penilaian analitis untuk jenjang MI/SD Kelas ${grade || '4'}.
Struktur:
1. Kisi-kisi Evaluasi (Indikator Capaian, Level Kognitif C1-C4, Bentuk Soal)
2. Paket Soal (3 Pilihan Ganda kontekstual, 2 Isian singkat, 1 Soal Cerita HOTS) beserta Kunci Jawaban & Pembahasan Ramah Anak
3. Rubrik Penilaian Sikap & Keterampilan (Kriteria: Sangat Mahir, Mahir, Mulai Berkembang, Butuh Bimbingan)`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Mata Pelajaran: ${subject}\nKelas: ${grade}\nTopik: ${topic}\nTipe Evaluasi: ${testType}`,
        config: { systemInstruction },
      });

      return res.json({ success: true, rubric: response.text });
    }

    return res.json({
      success: true,
      rubric: `### Kisi-Kisi & Rubrik Evaluasi: ${topic}\n\n**1. Kisi-Kisi:**\n- Indikator 1: Menyebutkan definisi dasar (LOTS - C1)\n- Indikator 2: Menganalisis contoh kontekstual kehidupan sehari-hari (HOTS - C4)\n\n**2. Contoh Soal HOTS:**\n"Jika di lingkungan sekitarmu terjadi peristiwa terkait ${topic}, apa tindakan bijak yang sebaiknya kamu lakukan bersama teman-temanmu?"\n\n**3. Rubrik Penilaian:**\n- **Sangat Mahir (4):** Menjawab lengkap dengan analisis logis dan solusi konkret.\n- **Mahir (3):** Menjawab dengan benar dengan penjelasan umum.\n- **Mulai Berkembang (2):** Perlu sedikit bimbingan konsep.\n- **Perlu Bimbingan (1):** Belum memahami konsep dasar.`,
    });
  } catch (error: any) {
    console.error('Error generating rubric:', error);
    res.status(500).json({ error: 'Gagal membuat rubrik evaluasi.' });
  }
});

// 4. TEACHER CLASSROOM ACTIVITIES & ICE BREAKERS
app.post('/api/ai/teacher-activities', async (req, res) => {
  try {
    const { grade, subject, focus = 'Ice Breaking & Kolaborasi' } = req.body;

    const systemInstruction = `${SYSTEM_IDENTITY}
Peran: Penyedia ide aktivitas kelas interaktif dan gamifikasi untuk Guru MI/SD.
Sajikan 3 ide aktivitas kelas yang seru, mudah dipraktikkan tanpa alat mahal, aman, membangun kekompakan tim, dan mengasah rasa ingin tahu siswa usia ${grade} SD/MI.
Setiap aktivitas memiliki:
- Nama Permainan yang Menarik
- Durasi (5-15 Menit)
- Alat & Bahan Sederhana
- Cara Bermain Langkah demi Langkah
- Nilai Karakter yang Dilatih`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Kelas: SD/MI Kelas ${grade}\nMata Pelajaran: ${subject}\nFokus: ${focus}`,
        config: { systemInstruction },
      });

      return res.json({ success: true, activities: response.text });
    }

    return res.json({
      success: true,
      activities: `### 1. Detektif Cilik Konsep (10 Menit)\n**Alat:** Kertas warna & pensil.\n**Cara Bermain:** Guru membacakan petunjuk misterius seputar pelajaran, siswa berkelompok berdiskusi dalam 60 detik untuk menebak dan menuliskan penjelasannya.\n**Nilai:** Kerja sama & penalaran kritis.\n\n### 2. Estafet Kata Bijak (7 Menit)\n**Alat:** Bola kain kecil.\n**Cara Bermain:** Siswa menyanyikan lagu gembira sembari memutar bola. Saat lagu berhenti, pemegang bola menyebutkan satu fakta menarik yang dipelajari hari ini.\n**Nilai:** Percaya diri & daya ingat.`,
    });
  } catch (error: any) {
    console.error('Error generating activities:', error);
    res.status(500).json({ error: 'Gagal membuat ide aktivitas.' });
  }
});

// 5. PARENT COMPANION & CONSULTATION
app.post('/api/ai/parent-companion', async (req, res) => {
  try {
    const { studentName, grade, subject, topic, challengeQuestion } = req.body;

    const systemInstruction = `${SYSTEM_IDENTITY}
Peran: Mitra Komunikatif dan Konsultan Pendampingan untuk Orang Tua siswa MI/SD.
Tugas:
1. Berikan penjelasan ringkas & jelas mengapa topik ini penting bagi anak di usia SD/MI.
2. Berikan 2 ide aktivitas pendampingan di rumah yang menyenangkan dan praktis (misal saat memasak, belanja, menyiram tanaman, atau bermain balok).
3. Berikan saran psikologis penanganan positif jika anak tampak bosan atau kesulitan, dengan bahasa yang penuh empati dan menenangkan orang tua.
4. Jangan gunakan istilah pedagogis yang membingungkan.`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Nama Anak: ${studentName || 'Ananda'}\nKelas: ${grade || '4'} SD/MI\nMata Pelajaran: ${subject || 'Matematika'}\nTopik yang sedang dipelajari: ${topic || 'Pecahan dan Berhitung'}\nPertanyaan/Kendala dari Orang Tua: ${challengeQuestion || 'Bagaimana cara mendampingi anak belajar di rumah tanpa stres?'}`,
        config: { systemInstruction },
      });

      return res.json({ success: true, guidance: response.text });
    }

    return res.json({
      success: true,
      guidance: `Ayah & Bunda yang luar biasa, terima kasih telah setia mendampingi ${studentName || 'Ananda'}! ❤️\n\n**Aktivitas Rumah Praktis:**\n1. *Koki Cilik:* Ajak Ananda membagi sebutir apel atau martabak menjadi bagian-bagian sama rata untuk memahami pecahan secara visual.\n2. *Apresiasi Usaha:* Pujilah ketekunan Ananda, bukan hanya hasil akhirnya, misalnya: "Bunda bangga melihat kamu pantang menyerah mencoba tadi!"\n\nJika Ananda lelah, istirahatlah sejenak selama 10 menit dengan minum air dan bernyanyi bersama. Belajar di rumah harus tetap membawa senyuman! 😊`,
    });
  } catch (error: any) {
    console.error('Error parent companion:', error);
    res.status(500).json({ error: 'Gagal menyusun panduan orang tua.' });
  }
});

// 6. GENERATE INTERACTIVE QUIZ
app.post('/api/ai/generate-quiz', async (req, res) => {
  try {
    const { subject, grade, topic } = req.body;

    const systemInstruction = `${SYSTEM_IDENTITY}
Buat 4 soal kuis interaktif pilihan ganda untuk siswa kelas ${grade || '4'} SD/MI materi ${topic || 'Pelajaran'}.
Harus berbentuk JSON valid dengan struktur:
[
  {
    "id": 1,
    "question": "Pertanyaan ramah anak dan kontekstual",
    "options": ["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"],
    "correctIndex": 0,
    "hint": "Petunjuk lembut jika siswa ragu",
    "explanation": "Penjelasan gembira mengapa jawaban itu benar dan contohnya"
  }
]`;

    if (ai) {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Buatkan 4 soal kuis pilihan ganda JSON untuk Mata Pelajaran ${subject}, Materi ${topic}, Kelas ${grade}. Berikan HANYA format JSON valid tanpa tanda kutip markdown.`,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
        },
      });

      try {
        const parsed = JSON.parse(response.text || '[]');
        return res.json({ success: true, questions: parsed });
      } catch (err) {
        // fallback parsing if needed
      }
    }

    // Default high quality starter questions
    return res.json({
      success: true,
      questions: [
        {
          id: 1,
          question: `Jika Salsa memiliki 1 loyang martabak manis dan dipotong menjadi 4 bagian sama besar, lalu Salsa memberikan 1 bagian kepada adiknya, berapakah pecahan bagian martabak adik?`,
          options: ['1/2 bagian', '1/4 bagian', '2/4 bagian', '1/3 bagian'],
          correctIndex: 1,
          hint: 'Ingat ya: angka atas (pembilang) adalah bagian yang diambil, dan angka bawah (penyebut) adalah total semua potongan!',
          explanation: 'Tepat sekali! Karena ada 1 potong yang diberikan dari total 4 potong, maka pecahannya adalah 1/4 bagian. Hebat!'
        },
        {
          id: 2,
          question: `Manakah di antara tanaman berikut yang akarnya berfungsi menyimpan cadangan makanan dan sering kita makan?`,
          options: ['Wortel dan Singkong', 'Pohon Kelapa', 'Bunga Mawar', 'Daun Bayam'],
          correctIndex: 0,
          hint: 'Pikirkan umbi-umbian yang tumbuh di dalam tanah dan rasanya manis renyah!',
          explanation: 'Bintang lima untukmu! Wortel dan singkong menyimpan cadangan makanannya di akar umbi yang bergizi tinggi.'
        },
        {
          id: 3,
          question: `Saat teman sekelasmu kesulitan merapikan buku perpustakaan, sikap terpuji sesuai Profil Pelajar Pancasila yang sebaiknya kita lakukan adalah...`,
          options: ['Menonton saja dari jauh', 'Membantu dengan ikhlas dan senang hati', 'Menertawakan teman', 'Pura-pura tidak melihat'],
          correctIndex: 1,
          hint: 'Gotong royong dan tolong-menolong membuat suasana kelas jadi sangat damai!',
          explanation: 'Alhamdulillah, jawabanmu mulia sekali! Menolong sesama dengan ikhlas adalah wujud nyata akhlak terpuji.'
        }
      ]
    });
  } catch (error: any) {
    console.error('Error generating quiz:', error);
    res.status(500).json({ error: 'Gagal membuat kuis.' });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Kelas Pintar LMS server running on port ${PORT}`);
  });
}

startServer();
