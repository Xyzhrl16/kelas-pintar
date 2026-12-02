import React, { useState } from 'react';
import { StudentProfile, ParentMessage, BimbelSession, TutorReportNote, BimbelProgram } from '../../types';
import { BIMBEL_PROGRAMS } from '../../data/bimbelData';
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
  Award,
  Lock,
  KeyRound,
  ShieldCheck,
  AlertCircle,
  Edit3,
  Trash2,
  Save,
  X,
  Target,
  Calendar,
  TrendingUp,
  ClipboardCheck,
  GraduationCap
} from 'lucide-react';

interface OrangTuaDashboardProps {
  student: StudentProfile;
  onSendMessage: (msg: ParentMessage) => void;
  onUpdateMessage?: (msg: ParentMessage) => void;
  onDeleteMessage?: (messageId: string) => void;
  onLockPortal?: () => void;
  bimbelSessions?: BimbelSession[];
  tutorNotes?: TutorReportNote[];
  onUpdateBimbelPlan?: (program: BimbelProgram, targetScore: number) => void;
}

export const OrangTuaDashboard: React.FC<OrangTuaDashboardProps> = ({
  student,
  onSendMessage,
  onUpdateMessage,
  onDeleteMessage,
  onLockPortal,
  bimbelSessions = [],
  tutorNotes = [],
  onUpdateBimbelPlan,
}) => {
  const [activeTab, setActiveTab] = useState<'laporan' | 'panduan' | 'konsultasi' | 'pesan' | 'sandi'>('laporan');

  // Bimbel program & target score editor state
  const [selectedProgram, setSelectedProgram] = useState<BimbelProgram>(
    student.bimbelProgram || 'Reguler MI & SD'
  );
  const [targetScoreInput, setTargetScoreInput] = useState<number>(student.targetScore || 85);
  const [planSavedMsg, setPlanSavedMsg] = useState(false);

  // Password setting state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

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

  // Edit and Delete message states
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editSender, setEditSender] = useState('');
  const [editSticker, setEditSticker] = useState('🌟');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [actionToast, setActionToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const stickers = ['🌟', '❤️', '🚀', '🌈', '🏅', '🧸', '🌺', '🎨'];

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');
    if (newPassword.length < 4) {
      setPasswordError('Kata sandi minimal 4 karakter (misal: ortu123 atau PIN 4 angka).');
      sounds.playWrong();
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Konfirmasi kata sandi tidak cocok.');
      sounds.playWrong();
      return;
    }
    try {
      localStorage.setItem('kelas_pintar_pass_orang_tua', newPassword);
      setPasswordSuccess('Kata sandi Ruang Orang Tua berhasil diperbarui! Ananda tidak dapat mengakses tanpa izin.');
      sounds.playSuccessSound();
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      setPasswordError('Gagal menyimpan sandi ke penyimpanan browser.');
    }
  };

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
          subject: 'Matematika Ceria',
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

  const triggerToast = (type: 'success' | 'error', message: string) => {
    setActionToast({ type, message });
    setTimeout(() => {
      setActionToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  const startEditMessage = (msg: ParentMessage) => {
    setEditingMessageId(msg.id);
    setEditText(msg.message);
    setEditSender(msg.from);
    setEditSticker(msg.sticker || '🌟');
    setDeleteConfirmId(null);
  };

  const cancelEditMessage = () => {
    setEditingMessageId(null);
    setEditText('');
    setEditSender('');
    setEditSticker('🌟');
  };

  const saveEditMessage = (messageId: string) => {
    if (!editText.trim()) {
      triggerToast('error', 'Isi catatan tidak boleh kosong.');
      sounds.playWrong();
      return;
    }

    const existingMsg = student.parentMessages.find((m) => m.id === messageId);
    if (!existingMsg) return;

    const updated: ParentMessage = {
      ...existingMsg,
      message: editText.trim(),
      from: editSender.trim() || 'Bunda & Ayah',
      sticker: editSticker,
      date: 'Diedit baru saja',
    };

    if (onUpdateMessage) {
      onUpdateMessage(updated);
    }
    sounds.playSuccessSound();
    triggerToast('success', 'Catatan pesan cinta berhasil diperbarui! ✨');
    cancelEditMessage();
  };

  const handleDeleteMessage = (messageId: string) => {
    if (onDeleteMessage) {
      onDeleteMessage(messageId);
    }
    sounds.playPop();
    triggerToast('success', 'Catatan pesan cinta telah dihapus.');
    setDeleteConfirmId(null);
    if (editingMessageId === messageId) {
      cancelEditMessage();
    }
  };

  const tryOutHistory = student.tryOutHistory || [];
  const avgTryOutScore =
    tryOutHistory.length > 0
      ? Math.round(tryOutHistory.reduce((sum, item) => sum + item.score, 0) / tryOutHistory.length)
      : 0;
  const attendedSessions = bimbelSessions.filter((s) => s.attended).length;
  const nextSession = bimbelSessions.find((s) => s.status !== 'Selesai');
  const currentTargetScore = student.targetScore || 85;

  const handleSaveBimbelPlan = (e: React.FormEvent) => {
    e.preventDefault();
    const clampedTarget = Math.min(100, Math.max(60, Number(targetScoreInput) || 85));
    setTargetScoreInput(clampedTarget);
    if (onUpdateBimbelPlan) {
      onUpdateBimbelPlan(selectedProgram, clampedTarget);
    }
    sounds.playSuccessSound();
    setPlanSavedMsg(true);
    setTimeout(() => setPlanSavedMsg(false), 3000);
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
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-rose-100 mb-1">
                <span className="uppercase tracking-wider">Mitra Bimbel Matematika</span>
                <span>·</span>
                <span>{student.bimbelProgram || 'Reguler MI & SD'}</span>
                <span>·</span>
                <span>{student.bimbelGroup || 'Grup Bintang Matematika'}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                Ruang Mitra Orang Tua Bimbel
              </h2>
              <p className="text-sm text-rose-100/90 mt-1 max-w-2xl leading-relaxed">
                Pantau progres Try Out Matematika, presensi les, catatan Kakak Tentor, dan kirimkan pesan semangat untuk ananda <strong className="text-white underline decoration-white/40">{student.name}</strong>.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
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

            {onLockPortal && (
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  onLockPortal();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white border border-white/30 font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer active:scale-95"
                title="Kunci Ruang Orang Tua segera agar ananda tidak dapat mengakses"
              >
                <Lock className="w-4 h-4 text-rose-200" />
                <span>Kunci Ruang Orang Tua</span>
              </button>
            )}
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
          <span>Rapor Try Out & Bimbel</span>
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

        <button
          onClick={() => setActiveTab('sandi')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'sandi'
              ? 'bg-white text-rose-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <KeyRound className="w-4 h-4 text-rose-500" />
          <span>Pengaturan Kunci Sandi Ortu</span>
        </button>
      </div>

      {/* TAB 1: RAPOR TRY OUT & LAPORAN BIMBEL ANANDA */}
      {activeTab === 'laporan' && (
        <div className="space-y-6">
          {/* Top 3 Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            
            {/* Card 1: Rata-rata Try Out vs Target */}
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <span>Capaian Try Out Bimbel</span>
                  <TrendingUp className="w-4 h-4 text-rose-500" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display font-extrabold text-3xl text-slate-900">
                    {avgTryOutScore}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    / Target {currentTargetScore}
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                  Rata-rata nilai dari {tryOutHistory.length} paket Try Out yang telah diselesaikan {student.nickname}.
                </p>
              </div>
              <div
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl border ${
                  avgTryOutScore >= currentTargetScore
                    ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                    : 'text-amber-700 bg-amber-50 border-amber-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {avgTryOutScore >= currentTargetScore
                    ? 'Melampaui Target Nilai Bimbel!'
                    : `Butuh +${Math.max(1, currentTargetScore - avgTryOutScore)} poin menuju target`}
                </span>
              </div>
            </div>

            {/* Card 2: Presensi Les Bimbel */}
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <span>Presensi Kelas Bimbel</span>
                  <Calendar className="w-4 h-4 text-teal-600" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display font-extrabold text-3xl text-slate-900">
                    {attendedSessions}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    dari {bimbelSessions.length} sesi terjadwal
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                  {nextSession
                    ? `Jadwal berikutnya: ${nextSession.day}, ${nextSession.time} (${nextSession.subject}).`
                    : 'Semua sesi minggu ini telah diikuti dengan baik.'}
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-teal-700 bg-teal-50 px-3 py-2 rounded-xl border border-teal-200">
                <ClipboardCheck className="w-4 h-4 shrink-0" />
                <span>{student.bimbelGroup || 'Grup Bintang 4A'} · Aktif</span>
              </div>
            </div>

            {/* Card 3: Karakter & Ketuntasan Modul */}
            <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <span>Akhlak & Ketuntasan Materi</span>
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display font-extrabold text-3xl text-slate-900">
                    {student.completedTopicIds.length}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    Modul & LKPD Tuntas
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                  Ananda menjaga kejujuran saat Try Out & mengumpulkan {student.badges.filter((b) => b.unlocked).length} medali karakter.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-2 rounded-xl border border-amber-200">
                <Star className="w-4 h-4 fill-amber-500 text-amber-600 shrink-0" />
                <span>Predikat Sikap: Sangat Baik (A)</span>
              </div>
            </div>
          </div>

          {/* Program Bimbel & Target Skor Selector */}
          <form
            onSubmit={handleSaveBimbelPlan}
            className="bg-white p-6 rounded-3xl border-2 border-rose-200/80 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Target className="w-5 h-5 text-rose-500" />
                  <span>Pengaturan Program Bimbel & Target Nilai Ananda</span>
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Sesuaikan paket bimbingan belajar dan target skor Try Out agar Tentor & Ananda fokus ke capaian yang diinginkan.
                </p>
              </div>
              {planSavedMsg && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Rencana Bimbel Diperbarui!
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {BIMBEL_PROGRAMS.map((prog) => {
                const isSelected = selectedProgram === prog.id;
                return (
                  <button
                    key={prog.id}
                    type="button"
                    onClick={() => {
                      sounds.playPop();
                      setSelectedProgram(prog.id);
                    }}
                    className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-rose-500 bg-rose-50/70 shadow-sm'
                        : 'border-slate-200 bg-slate-50/60 hover:border-rose-300'
                    }`}
                  >
                    <div className="font-display font-bold text-sm text-slate-900">
                      {prog.title}
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                      {prog.tagline}
                    </p>
                    <div className="text-[10px] font-bold text-rose-700 mt-2">
                      {prog.scheduleSummary}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
              <div className="w-full sm:max-w-xs">
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Target Minimal Skor Try Out (60 - 100)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={60}
                    max={100}
                    step={5}
                    value={targetScoreInput}
                    onChange={(e) => setTargetScoreInput(Number(e.target.value))}
                    className="flex-1 accent-rose-600"
                  />
                  <span className="font-display font-extrabold text-lg text-rose-700 w-12 text-center">
                    {targetScoreInput}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 rounded-2xl bg-linear-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-extrabold text-xs sm:text-sm shadow-sm transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Program & Target Bimbel</span>
              </button>
            </div>
          </form>

          {/* Riwayat Try Out & Presensi Sesi Les */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Riwayat Skor Try Out */}
            <div className="lg:col-span-7 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-800 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  <span>Riwayat Nilai Try Out {student.nickname}</span>
                </h3>
                <span className="text-xs font-bold text-slate-500">
                  {tryOutHistory.length} Paket Selesai
                </span>
              </div>

              {tryOutHistory.length === 0 ? (
                <div className="p-6 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-500">
                  Belum ada riwayat Try Out. Ajak ananda mencoba simulasi di menu Siswa.
                </div>
              ) : (
                <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                  {tryOutHistory.map((item) => {
                    const reached = item.score >= currentTargetScore;
                    return (
                      <div
                        key={item.id}
                        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-slate-800 truncate">
                            {item.packageTitle}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 font-medium">
                            {item.subject} · {item.date} · Benar {item.correctCount}/{item.totalCount}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className={`font-display font-extrabold text-xl ${
                              reached ? 'text-emerald-600' : 'text-amber-600'
                            }`}
                          >
                            {item.score}
                          </div>
                          <div className="text-[10px] font-bold text-slate-400">
                            {reached ? 'Tuntas Target' : 'Perlu Latihan'}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Agenda & Presensi Sesi Les */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-display font-bold text-base sm:text-lg text-slate-800 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-teal-600" />
                  <span>Jadwal & Presensi Les</span>
                </h3>
                <span className="text-xs font-bold text-teal-700">
                  {attendedSessions}/{bimbelSessions.length} Hadir
                </span>
              </div>

              <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                {bimbelSessions.length === 0 ? (
                  <div className="p-6 text-center rounded-2xl bg-slate-50 border border-dashed border-slate-200 text-xs text-slate-500">
                    Belum ada jadwal bimbel minggu ini.
                  </div>
                ) : (
                  bimbelSessions.map((session) => (
                    <div
                      key={session.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-slate-800">
                          {session.day}, {session.time}
                        </span>
                        <span
                          className={`text-[11px] font-bold ${
                            session.attended
                              ? 'text-emerald-700'
                              : session.status === 'Hari Ini'
                              ? 'text-amber-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {session.attended ? 'Hadir' : session.status}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-teal-800">
                        {session.subject} — {session.topic}
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        {session.tutorAvatar} {session.tutorName} · {session.roomType}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Catatan Perkembangan dari Kakak Tentor */}
          <div className="bg-amber-50 border-2 border-amber-200/90 rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-amber-800" />
                <h4 className="font-display font-bold text-base sm:text-lg text-amber-950">
                  Laporan Perkembangan Terbaru dari Kakak Tentor
                </h4>
              </div>
              <span className="text-xs font-bold text-amber-800">
                {tutorNotes.length} Catatan
              </span>
            </div>

            {tutorNotes.length === 0 ? (
              <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed font-medium">
                Belum ada catatan baru dari Kakak Tentor. Catatan evaluasi dari Ruang Tentor/Guru akan muncul otomatis di sini.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tutorNotes.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white/90 p-4 rounded-2xl border border-amber-200 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-extrabold text-amber-950">{item.tutorName}</span>
                      <span className="text-amber-700 font-semibold">{item.date}</span>
                    </div>
                    <div className="text-xs font-bold text-teal-700">
                      {item.subject} · Fokus: {item.focusArea}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      "{item.note}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PANDUAN PENDAMPINGAN MATEMATIKA DI RUMAH */}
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
              Saat makan buah (semangka, melon, apel) atau martabak, ajak Ananda memotongnya menjadi 4 atau 8 bagian. Tanyakan: "Kalau Bunda makan 2 potong dari 8 bagian, pecahan sederhananya berapa?"
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Anak memahami pecahan bukan sebagai angka abstrak yang menyeramkan, melainkan sebagai bagian nyata dari kelezatan makanan.
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl">
              🛒
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800">
              2. Belanja Cerdas & Hitung Kembalian di Warung
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Libatkan Ananda saat berbelanja kebutuhan ringan: minta ia menjumlahkan harga 2-3 barang lalu memperkirakan uang kembalian dari selembar Rp20.000.
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Melatih penjumlahan, pengurangan, serta kemandirian finansial dan ketelitian sejak usia MI/SD.
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center text-2xl">
              ⏱️
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800">
              3. Tebak Jam & Jadwal Berulang (KPK)
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Ajak Ananda membaca jam dinding analog sebelum berangkat sekolah atau les, dan hitung berapa menit lagi waktu berjalan hingga pukul berikutnya.
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Memperkuat pemahaman satuan waktu, kelipatan angka 5 & 15, serta disiplin mengatur jadwal harian.
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center text-2xl">
              🎲
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800">
              4. Permainan Kartu Angka & Dadu Keluarga
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              Gunakan 2 dadu saat bermain ular tangga atau kartu remi angka: minta Ananda mengalikan atau menjumlahkan dua angka yang muncul sebelum melangkah.
            </p>
            <div className="bg-slate-50 p-3 rounded-2xl text-xs text-slate-600 border border-slate-200">
              <strong>Manfaat:</strong> Menghafal perkalian dan pembagian secara menyenangkan tanpa rasa tertekan atau cemas.
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: KONSULTAN BELAJAR MATEMATIKA & PARENTING */}
      {activeTab === 'konsultasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-teal-600" />
              Tanya Konsultan Belajar Matematika
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Konsultasikan cara mendampingi belajar berhitung dan soal cerita anak usia SD/MI dengan pendekatan ramah, sabar, dan tanpa stres.
            </p>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Topik Matematika Terkait</label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-700"
              >
                <option value="Pecahan & Berhitung Matematika">Pecahan Senilai & Soal Cerita Matematika</option>
                <option value="Perkalian, Pembagian & Hafalan Dasar">Perkalian, Pembagian & Trik Cepat Berhitung</option>
                <option value="KPK, FPB & Geometri Bangun Ruang">KPK, FPB, Skala & Bangun Ruang</option>
                <option value="Mengatasi Kecemasan Anak Saat Ujian Matematika">Mengatasi Rasa Cemas Anak Saat Soal Cerita / Try Out</option>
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
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800">
                  Riwayat Catatan yang Telah Terkirim
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Bunda & Ayah dapat mengubah atau menghapus catatan sewaktu-waktu.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-extrabold shrink-0">
                {student.parentMessages.length} Catatan
              </span>
            </div>

            {/* Notification Toast */}
            {actionToast && (
              <div
                className={`mb-4 p-3 rounded-2xl text-xs font-bold flex items-center justify-between gap-2 border animate-in fade-in slide-in-from-top-1 ${
                  actionToast.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  {actionToast.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                  <span>{actionToast.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActionToast(null)}
                  className="p-1 rounded-lg hover:bg-black/5 text-slate-500 transition-colors"
                  aria-label="Tutup notifikasi"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[480px] pr-1">
              {student.parentMessages.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-rose-50/50 border border-dashed border-rose-200 flex flex-col items-center justify-center gap-2 my-auto">
                  <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-2xl">
                    💌
                  </div>
                  <h4 className="text-sm font-bold text-slate-700">Belum Ada Catatan Pesan</h4>
                  <p className="text-xs text-slate-500 max-w-xs leading-relaxed font-medium">
                    Tuliskan pesan motivasi hangat untuk {student.name} pada formulir di sebelah kiri agar muncul di beranda belajarnya!
                  </p>
                </div>
              ) : (
                student.parentMessages.map((msg) => {
                  const isEditing = editingMessageId === msg.id;
                  const isConfirmingDelete = deleteConfirmId === msg.id;

                  if (isEditing) {
                    return (
                      <div
                        key={msg.id}
                        className="p-4 rounded-2xl bg-white border-2 border-rose-300 shadow-md space-y-3 animate-in fade-in"
                      >
                        <div className="flex items-center justify-between pb-2 border-b border-rose-100">
                          <span className="text-xs font-extrabold text-rose-700 flex items-center gap-1.5">
                            <Edit3 className="w-3.5 h-3.5 text-rose-600" />
                            Ubah Catatan Pesan Cinta
                          </span>
                          <button
                            type="button"
                            onClick={cancelEditMessage}
                            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 text-xs font-semibold"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Edit Sender & Sticker */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div>
                            <label className="text-[11px] font-bold text-slate-600 block mb-1">
                              Nama Pengirim
                            </label>
                            <input
                              type="text"
                              value={editSender}
                              onChange={(e) => setEditSender(e.target.value)}
                              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-rose-400"
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-bold text-slate-600 block mb-1">
                              Pilih Stiker Ceria
                            </label>
                            <div className="flex gap-1 overflow-x-auto py-0.5">
                              {stickers.map((stk) => (
                                <button
                                  key={stk}
                                  type="button"
                                  onClick={() => setEditSticker(stk)}
                                  className={`w-7 h-7 rounded-lg text-sm flex items-center justify-center transition-all ${
                                    editSticker === stk
                                      ? 'bg-rose-500 scale-110 shadow-xs'
                                      : 'bg-slate-100 hover:bg-rose-100'
                                  }`}
                                >
                                  {stk}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Edit Message Text */}
                        <div>
                          <label className="text-[11px] font-bold text-slate-600 block mb-1">
                            Isi Pesan Motivasi
                          </label>
                          <textarea
                            rows={3}
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:border-rose-400"
                          />
                        </div>

                        {/* Save & Cancel buttons */}
                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={cancelEditMessage}
                            className="px-3 py-1.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-bold transition-colors"
                          >
                            Batal
                          </button>
                          <button
                            type="button"
                            onClick={() => saveEditMessage(msg.id)}
                            className="px-4 py-1.5 rounded-xl bg-linear-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-all active:scale-98"
                          >
                            <Save className="w-3.5 h-3.5" />
                            Simpan Perubahan
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={msg.id}
                      className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 flex flex-col gap-2 transition-all hover:border-rose-300"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white border border-rose-100 flex items-center justify-center text-2xl shadow-xs shrink-0">
                          {msg.sticker}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-rose-900 truncate">{msg.from}</span>
                            <div className="flex items-center gap-1 shrink-0">
                              <span className="text-[10px] text-slate-400 font-medium mr-1">{msg.date}</span>
                              <button
                                type="button"
                                onClick={() => startEditMessage(msg)}
                                title="Ubah Catatan"
                                aria-label="Ubah Catatan"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-100 transition-colors"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteConfirmId(msg.id)}
                                title="Hapus Catatan"
                                aria-label="Hapus Catatan"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-100 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 mt-1 font-medium leading-relaxed break-words">
                            "{msg.message}"
                          </p>
                        </div>
                      </div>

                      {/* Confirmation Prompt when Delete Clicked */}
                      {isConfirmingDelete && (
                        <div className="mt-2 pt-2 border-t border-rose-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-red-50/80 p-2.5 rounded-xl animate-in fade-in">
                          <span className="text-xs font-bold text-red-700">
                            Hapus pesan ini dari beranda {student.name}?
                          </span>
                          <div className="flex items-center gap-1.5 self-end sm:self-auto">
                            <button
                              type="button"
                              onClick={() => setDeleteConfirmId(null)}
                              className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                            >
                              Batal
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteMessage(msg.id)}
                              className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold shadow-xs transition-colors flex items-center gap-1"
                            >
                              <Trash2 className="w-3 h-3" />
                              Ya, Hapus
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: PENGATURAN KUNCI SANDI ORANG TUA */}
      {activeTab === 'sandi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center font-bold">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800">
                  Ubah Kata Sandi Ruang Orang Tua
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Pastikan kata sandi ini hanya diketahui oleh Ayah & Bunda agar ananda tidak dapat masuk tanpa izin.
                </p>
              </div>
            </div>

            <form onSubmit={handleSavePassword} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Kata Sandi Baru / PIN Orang Tua
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Ketik kata sandi baru (contoh: ortu2026)"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-rose-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Ulangi Kata Sandi Baru
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang kata sandi baru"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-rose-500"
                />
              </div>

              {passwordError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              {passwordSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{passwordSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Simpan Kata Sandi Orang Tua</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <ShieldCheck className="w-5 h-5 text-rose-500" />
                <h3 className="font-display font-bold text-base text-slate-800">
                  Status Keamanan Portal Orang Tua
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-bold">Status Kunci:</span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
                    <Lock className="w-3 h-3" /> Dilindungi Kata Sandi
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-bold">Akses Siswa:</span>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                    Ditolak Tanpa Sandi
                  </span>
                </div>
              </div>

              <div className="bg-pink-50 p-4 rounded-2xl border border-pink-200 text-xs text-pink-900 leading-relaxed font-medium">
                💡 <strong>Catatan untuk Orang Tua:</strong> Kata sandi standar awal adalah <code>ortu123</code> atau PIN <code>5678</code>. Ubah sandi ini jika smartphone atau tablet sering dipakai bermain oleh anak-anak.
              </div>
            </div>

            {onLockPortal && (
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-2">
                  Selesai memantau rapor dan catatan? Kunci kembali portal ini agar langsung kembali ke akun Ananda:
                </p>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    onLockPortal();
                  }}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-rose-400" />
                  <span>Kunci Ruang Orang Tua Sekarang</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
