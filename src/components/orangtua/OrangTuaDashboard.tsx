import React, { useState } from 'react';
import { StudentProfile, ParentMessage } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { 
  Users, 
  Heart, 
  Sparkles, 
  Send, 
  MessageCircle, 
  CheckCircle2, 
  BookOpen, 
  Home, 
  Smile, 
  Star, 
  HelpCircle,
  Clock,
  Award
} from 'lucide-react';

interface OrangTuaDashboardProps {
  student: StudentProfile;
  onSendMessage: (msg: ParentMessage) => void;
}

export const OrangTuaDashboard: React.FC<OrangTuaDashboardProps> = ({
  student,
  onSendMessage,
}) => {
  const [activeTab, setActiveTab] = useState<'laporan' | 'panduan' | 'konsultasi' | 'pesan'>('laporan');

  // Consultation state
  const [parentQuestion, setParentQuestion] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('Pecahan & Berhitung Matematika');
  const [isConsulting, setIsConsulting] = useState(false);
  const [consultationAnswer, setConsultationAnswer] = useState<string>('');

  // New message form state
  const [newMessageText, setNewMessageText] = useState('');
  const [selectedSticker, setSelectedSticker] = useState('🌟');
  const [senderName, setSenderName] = useState('Bunda & Ayah');
  const [messageSentSuccess, setMessageSentSuccess] = useState(false);

  const stickers = ['🌟', '❤️', '🚀', '🌈', '🏅', '🧸', '🌺', '🎨'];

  const handleConsult = async () => {
    if (!parentQuestion.trim() && !selectedTopic) return;
    setIsConsulting(true);
    sounds.playClueSound();

    try {
      const res = await fetch('/api/ai/parent-companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: student.name,
          grade: student.grade,
          subject: 'Matematika & IPAS',
          topic: selectedTopic,
          challengeQuestion: parentQuestion,
        }),
      });

      const data = await res.json();
      if (data.success && data.guidance) {
        setConsultationAnswer(data.guidance);
        sounds.playSuccessSound();
      }
    } catch {
      setConsultationAnswer(
        `Ayah & Bunda yang hebat, mendampingi anak memang membutuhkan kesabaran luar biasa. Cobalah membagi waktu belajar menjadi sesi-sesi kecil 15 menit diselingi camilan sehat dan cerita seru ya! ❤️`
      );
    } finally {
      setIsConsulting(false);
    }
  };

  const handleSendNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;

    const newMsg: ParentMessage = {
      id: `msg-${Date.now()}`,
      from: senderName,
      sticker: selectedSticker,
      message: newMessageText.trim(),
      date: 'Baru saja',
      read: false,
    };

    onSendMessage(newMsg);
    sounds.playStarChime();
    setNewMessageText('');
    setMessageSentSuccess(true);
    setTimeout(() => setMessageSentSuccess(false), 3000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Warm Parent Greeting Banner */}
      <div className="bg-linear-to-r from-rose-500 via-rose-600 to-pink-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-56 h-56 bg-white/10 rounded-full blur-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-3xl shadow-md shrink-0">
              👨‍👩‍👧
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 text-rose-100 border border-white/30">
                  Mitra Komunikasi & Pendampingan
                </span>
                <span className="text-xs font-medium text-rose-100">
                  MI & SD Sederajat
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                Ruang Mitra Orang Tua Pintar
              </h2>
              <p className="text-sm text-rose-100/90 mt-1 max-w-2xl leading-relaxed">
                Bersama mendampingi tumbuh kembang dan perjalanan belajar ananda <strong className="text-white underline decoration-white/40">{student.name}</strong> dengan suasana rumah yang hangat, penuh apresiasi, dan menyenangkan.
              </p>
            </div>
          </div>

          <div className="bg-white/15 backdrop-blur-md p-4 rounded-2xl border border-white/20 flex items-center gap-4 text-center">
            <div>
              <div className="text-[11px] text-rose-200 font-semibold">Total Bintang</div>
              <div className="font-display font-extrabold text-xl sm:text-2xl text-white">
                ⭐ {student.stars}
              </div>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div>
              <div className="text-[11px] text-rose-200 font-semibold">Rutinitas Belajar</div>
              <div className="font-display font-extrabold text-xl sm:text-2xl text-white">
                🔥 {student.streakDays} Hari
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab('laporan')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'laporan'
              ? 'bg-white text-rose-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Award className="w-4 h-4 text-rose-600" />
          <span>Laporan Belajar Ananda</span>
        </button>

        <button
          onClick={() => setActiveTab('panduan')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'panduan'
              ? 'bg-white text-rose-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Home className="w-4 h-4 text-amber-500" />
          <span>Panduan Pendampingan di Rumah</span>
        </button>

        <button
          onClick={() => setActiveTab('konsultasi')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'konsultasi'
              ? 'bg-white text-rose-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <MessageCircle className="w-4 h-4 text-teal-600" />
          <span>Konsultan Belajar & Parenting</span>
        </button>

        <button
          onClick={() => setActiveTab('pesan')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'pesan'
              ? 'bg-white text-rose-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Heart className="w-4 h-4 text-pink-600" />
          <span>Kirim Catatan Kasih Sayang</span>
        </button>
      </div>

      {/* TAB 1: LAPORAN BELAJAR ANANDA */}
      {activeTab === 'laporan' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* Card 1: Topik Aktif */}
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Fokus Belajar Minggu Ini
              </span>
              <h4 className="font-display font-bold text-lg text-slate-800 mb-2">
                Pecahan Martabak & Rahasia Tumbuhan
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                Ananda sedang mempelajari konsep pembagian adil melalui pecahan senilai serta bagian tubuh tanaman yang menghasilkan oksigen.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                <CheckCircle2 className="w-4 h-4" />
                <span>2 Modul Selesai Dipelajari</span>
              </div>
            </div>

            {/* Card 2: Capaian Karakter */}
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Observasi Karakter Terpuji
              </span>
              <h4 className="font-display font-bold text-lg text-slate-800 mb-2">
                Bintang Kejujuran Diraih ⭐
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                Ananda secara konsisten memilih untuk berpikir mandiri dan mengonfirmasi janji kejujuran saat menyelesaikan latihan kuis.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-xl border border-amber-200">
                <Star className="w-4 h-4 fill-amber-500 text-amber-600" />
                <span>Nilai Akhlak: Sangat Baik (A)</span>
              </div>
            </div>

            {/* Card 3: Waktu Layar Sehat */}
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                Durasi Belajar Ramah Anak
              </span>
              <h4 className="font-display font-bold text-lg text-slate-800 mb-2">
                Rata-rata 25 Menit / Hari
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                Durasi ideal untuk anak usia SD/MI agar mata tidak cepat lelah dan tetap memiliki banyak waktu bermain aktif di luar ruangan.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-sky-700 bg-sky-50 px-3 py-1.5 rounded-xl border border-sky-200">
                <Clock className="w-4 h-4" />
                <span>Pola Belajar Sangat Sehat</span>
              </div>
            </div>

          </div>

          {/* Teacher Note to Parents */}
          <div className="bg-amber-50 border-2 border-amber-200/90 rounded-3xl p-6">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-xl">📝</span>
              <h4 className="font-display font-bold text-base text-amber-950">
                Pesan dari Wali Kelas (Ibu Siti Rahma, S.Pd.)
              </h4>
            </div>
            <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed font-medium">
              "Alhamdulillah, Ananda Salsa menunjukkan antusiasme yang tinggi saat kegiatan mengamati tumbuhan di halaman sekolah. Ia sangat santun dan gemar membantu teman yang kesulitan. Di rumah, Ayah Bunda bisa mengajaknya melihat tanaman hias di pot atau bersama-sama membagi kue untuk memperkuat pemahaman pecahannya. Terima kasih atas kerja sama luar biasa Ayah Bunda!"
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: PANDUAN PENDAMPINGAN DI RUMAH */}
      {activeTab === 'panduan' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-2xl">
              🥧
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800">
              1. Matematika Rasa Martabak di Meja Makan
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Saat makan buah (semangka, melon, apel) atau martabak, ajak Ananda memotongnya menjadi 4 bagian. Tanyakan: "Kalau Bunda makan 1 potong, berapa bagian yang Bunda makan?"
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Anak memahami pecahan bukan sebagai angka abstrak yang menyeramkan, melainkan sebagai bagian nyata dari kelezatan makanan.
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl">
              🌿
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800">
              2. Petualang Sains Daun Pekarangan
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Ajak Ananda menyiram tanaman di pagi hari. Tunjukkan embun di atas daun dan biarkan ia meraba tekstur daun yang terkena sinar matahari.
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Menumbuhkan rasa syukur kepada Sang Pencipta dan rasa cinta lingkungan sejak dini tanpa perlu buku teori yang kaku.
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center text-2xl">
              📖
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800">
              3. 10 Menit Dongeng Pengantar Tidur
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Bacakan satu cerita rakyat atau kisah sahabat Nabi. Di akhir cerita, tanyakan pendapatnya: "Menurutmu, sifat tokoh mana yang paling kamu kagumi?"
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Memperkaya kosakata, mengasah empati, dan mempererat ikatan batin (bonding) sebelum tidur lelap.
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center text-2xl">
              🤝
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800">
              4. Misi Kecil Berbakti (Gotong Royong Rumah)
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Beri tanggung jawab kecil yang menyenangkan, seperti merapikan sendok di rak atau melipat selimut sendiri, disertai pujian hangat saat ia berhasil.
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Membangun rasa percaya diri, kemandirian, dan pembiasaan adil dalam keluarga.
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: KONSULTAN BELAJAR & PARENTING */}
      {activeTab === 'konsultasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-teal-600" />
              Tanya Konsultan Pendampingan
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Konsultasikan cara mendampingi belajar ananda dengan pendekatan psikologi anak usia SD/MI yang ramah, santun, dan aplikatif.
            </p>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Materi Terkait</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-700"
              >
                <option value="Pecahan & Berhitung Matematika">Pecahan & Berhitung Matematika</option>
                <option value="Menumbuhkan Minat Baca & Dongeng">Menumbuhkan Minat Baca & Cerita</option>
                <option value="Menghafal & Memahami Sains/IPAS">Menghafal & Memahami Sains/IPAS</option>
                <option value="Adab, Kejujuran & Kedisiplinan">Adab, Kejujuran & Kedisiplinan</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">
                Kendala yang Dihadapi Ananda di Rumah
              </label>
              <textarea
                rows={4}
                value={parentQuestion}
                onChange={(e) => setParentQuestion(e.target.value)}
                placeholder="Misal: Salsa sering merasa cemas kalau ada soal cerita berhitung panjang, bagaimana cara menenangkannya?"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:border-rose-400"
              />
            </div>

            <button
              onClick={handleConsult}
              disabled={isConsulting}
              className="w-full py-3 bg-linear-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
            >
              {isConsulting ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Meramu Nasihat Hangat...</span>
                </>
              ) : (
                <>
                  <Heart className="w-4 h-4" />
                  <span>Dapatkan Solusi Praktis</span>
                </>
              )}
            </button>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col min-h-[420px]">
            <h3 className="font-display font-bold text-lg text-slate-800 pb-3 mb-3 border-b border-slate-100 flex items-center gap-2">
              <Smile className="w-5 h-5 text-rose-500" />
              Rekomendasi Pendampingan Cerdas
            </h3>

            <div className="flex-1 overflow-y-auto max-h-[480px] p-5 bg-rose-50/30 rounded-2xl border border-rose-100 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed font-medium">
              {consultationAnswer || (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400">
                  <Heart className="w-16 h-16 text-rose-200 mb-3" />
                  <p className="font-bold text-slate-600">Belum ada pertanyaan</p>
                  <p className="text-xs text-slate-400 max-w-sm mt-1">
                    Silakan tuliskan situasi atau kendala yang dialami anak di rumah untuk mendapatkan panduan praktis penuh empati.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: KIRIM CATATAN KASIH SAYANG */}
      {activeTab === 'pesan' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs">
            <h3 className="font-display font-bold text-lg text-slate-800 mb-1 flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-500" />
              Tulis Pesan Cinta untuk {student.nickname}
            </h3>
            <p className="text-xs text-slate-500 font-medium mb-5">
              Pesan ini akan langsung muncul di halaman beranda anak sebagai suntikan semangat belajar!
            </p>

            <form onSubmit={handleSendNote} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Pengirim</label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-2">Pilih Stiker Ceria</label>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {stickers.map((stk) => (
                    <button
                      key={stk}
                      type="button"
                      onClick={() => {
                        setSelectedSticker(stk);
                        sounds.playStarChime();
                      }}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
                        selectedSticker === stk
                          ? 'bg-rose-100 border-2 border-rose-500 scale-110 shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200'
                      }`}
                    >
                      {stk}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Isi Pesan Motivasi</label>
                <textarea
                  rows={4}
                  value={newMessageText}
                  onChange={(e) => setNewMessageText(e.target.value)}
                  placeholder={`Contoh: Selamat pagi Salsa sayang! Bunda bangga melihat kegigihanmu berhitung semalam. Terus tersenyum dan berdoa ya nak!`}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:border-rose-400"
                />
              </div>

              <button
                type="submit"
                disabled={!newMessageText.trim()}
                className="w-full py-3 bg-linear-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>Kirimkan ke Dashboard Ananda</span>
              </button>

              {messageSentSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Pesan penuh kasih berhasil dikirim ke halaman Salsa! ❤️</span>
                </div>
              )}
            </form>
          </div>

          {/* List of Sent Messages */}
          <div className="md:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col">
            <h3 className="font-display font-bold text-lg text-slate-800 pb-3 mb-4 border-b border-slate-100">
              Riwayat Catatan yang Telah Terkirim
            </h3>

            <div className="space-y-3 flex-1 overflow-y-auto max-h-[450px]">
              {student.parentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-2xl shadow-xs shrink-0">
                    {msg.sticker}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-rose-900">{msg.from}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{msg.date}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1 font-medium leading-relaxed">
                      "{msg.message}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
