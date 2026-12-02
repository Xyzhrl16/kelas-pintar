import React, { useState } from 'react';
import {
  StudentProfile,
  CurriculumTopic,
  BimbelSession,
  TryOutPackage,
  TryOutResult,
  KlinikPRRequest
} from '../../types';
import { MascotBanner } from './MascotBanner';
import { ScaffoldingTutorModal } from './ScaffoldingTutorModal';
import { InteractiveQuiz } from './InteractiveQuiz';
import { MateriDetailModal } from './MateriDetailModal';
import { TryOutModal } from './TryOutModal';
import { INITIAL_TOPICS, getFreshQuizQuestions } from '../../data/mockCurriculum';
import { TRYOUT_PACKAGES } from '../../data/bimbelData';
import { sounds } from '../../utils/soundEffects';
import {
  BookOpen,
  Award,
  Heart,
  CheckCircle2,
  ArrowRight,
  CalendarClock,
  ClipboardCheck,
  Target,
  Clock,
  UserCheck,
  Send,
  GraduationCap,
  PlayCircle,
  Trophy,
  Home
} from 'lucide-react';

interface SiswaDashboardProps {
  student: StudentProfile;
  onUpdateStars: (amount: number) => void;
  onCompleteTopic: (topicId: string) => void;
  onOpenProfile?: () => void;
  bimbelSessions: BimbelSession[];
  onToggleAttendance: (sessionId: string) => void;
  onCompleteTryOut: (result: TryOutResult, earnedStars: number) => void;
  klinikRequests: KlinikPRRequest[];
  onAddKlinikRequest: (req: KlinikPRRequest) => void;
}

export const SiswaDashboard: React.FC<SiswaDashboardProps> = ({
  student,
  onUpdateStars,
  onCompleteTopic,
  onOpenProfile,
  bimbelSessions,
  onToggleAttendance,
  onCompleteTryOut,
  klinikRequests,
  onAddKlinikRequest,
}) => {
  const [activeTab, setActiveTab] = useState<'beranda' | 'tryout' | 'jadwal' | 'modul'>('beranda');
  const [selectedPhase, setSelectedPhase] = useState<string>('Semua');
  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<CurriculumTopic | null>(null);
  const [activeTryOut, setActiveTryOut] = useState<TryOutPackage | null>(null);

  // Klinik PR Request Form (Focused 1 Subject: Matematika Ceria)
  const [klinikCategory, setKlinikCategory] = useState('Pecahan & Desimal');
  const [klinikTopic, setKlinikTopic] = useState('');
  const [klinikTime, setKlinikTime] = useState('Sore ini, 16:00 WIB');
  const [klinikNotes, setKlinikNotes] = useState('');
  const [klinikSubmittedToast, setKlinikSubmittedToast] = useState(false);

  const phases = [
    'Semua',
    'Fase A (Kls 1-2)',
    'Fase B (Kls 3-4)',
    'Fase C (Kls 5-6)'
  ];

  const filteredTopics =
    selectedPhase === 'Semua'
      ? INITIAL_TOPICS
      : INITIAL_TOPICS.filter((t) => t.phase === selectedPhase);

  const tryOutHistory = student.tryOutHistory || [];
  const averageTryOut =
    tryOutHistory.length > 0
      ? Math.round(tryOutHistory.reduce((acc, r) => acc + r.score, 0) / tryOutHistory.length)
      : 0;
  const targetScore = student.targetScore || 90;

  const nextSession =
    bimbelSessions.find((s) => s.status === 'Hari Ini') ||
    bimbelSessions.find((s) => s.status === 'Akan Datang') ||
    bimbelSessions[0];

  const handleTopicComplete = (topicId: string) => {
    onCompleteTopic(topicId);
    onUpdateStars(15);
    if (selectedTopic && selectedTopic.id === topicId) {
      setSelectedTopic(null);
    }
  };

  const handleQuizComplete = (earnedStars: number) => {
    onUpdateStars(earnedStars);
  };

  const handleSubmitKlinikPR = (e: React.FormEvent) => {
    e.preventDefault();
    if (!klinikTopic.trim()) return;

    const newReq: KlinikPRRequest = {
      id: `klinik-${Date.now()}`,
      studentName: student.name,
      subject: `Matematika · ${klinikCategory}`,
      topic: klinikTopic.trim(),
      preferredTime: klinikTime,
      notes: klinikNotes.trim() || 'Mohon dibimbing pelan-pelan ya Kak Tentor.',
      status: 'Menunggu Tentor',
      createdAt: 'Baru saja',
    };

    onAddKlinikRequest(newReq);
    sounds.playSuccessSound();
    setKlinikTopic('');
    setKlinikNotes('');
    setKlinikSubmittedToast(true);
    setTimeout(() => setKlinikSubmittedToast(false), 3500);
  };

  const getBestScoreForPackage = (pkgId: string) => {
    const matches = tryOutHistory.filter((r) => r.packageId === pkgId);
    if (matches.length === 0) return null;
    return Math.max(...matches.map((m) => m.score));
  };

  return (
    <div className="space-y-7 animate-in fade-in duration-300">
      {/* 1. Cheerful Mascot Header */}
      <MascotBanner
        studentName={student.name}
        grade={student.grade}
        streakDays={student.streakDays}
        onOpenTutor={() => setIsTutorOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
      />

      {/* 2. Bimbel Member Identity & Target Bar */}
      <div className="bg-white rounded-3xl p-5 border-2 border-amber-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => {
              sounds.playStarChime();
              onOpenProfile?.();
            }}
            className="w-14 h-14 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 flex items-center justify-center text-3xl cursor-pointer transition-transform hover:scale-105 shadow-2xs shrink-0"
            title="Klik untuk membuka Kartu Peserta Bimbel"
          >
            {student.avatar}
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-display font-extrabold text-base sm:text-lg text-slate-800">
                {student.name}
              </h4>
              <span className="text-xs font-bold text-teal-800">
                · Fokus Matematika · {student.bimbelProgram || 'Intensif PTS & PAS'}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              {student.bimbelGroup || 'Kelompok Bintang Matematika'} · {student.school}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-2xl flex items-center gap-2.5">
            <Trophy className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <div className="text-[10px] font-bold text-emerald-700 uppercase">Rata-rata Try Out</div>
              <div className="font-display font-extrabold text-sm text-emerald-950">
                {averageTryOut} / {targetScore} Target
              </div>
            </div>
          </div>

          {onOpenProfile && (
            <button
              type="button"
              onClick={() => {
                sounds.playStarChime();
                onOpenProfile();
              }}
              className="px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs rounded-xl border border-amber-300 transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <span>💳</span>
              <span>Kartu Bimbel & Profil</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. Segmented Navigation Tabs for Bimbel Student */}
      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto">
        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            setActiveTab('beranda');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'beranda'
              ? 'bg-white text-amber-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Home className="w-4 h-4 text-amber-600" />
          <span>Beranda Bimbel</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            setActiveTab('tryout');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'tryout'
              ? 'bg-white text-amber-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <ClipboardCheck className="w-4 h-4 text-teal-600" />
          <span>Try Out & Drilling Soal ({TRYOUT_PACKAGES.length})</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            setActiveTab('jadwal');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'jadwal'
              ? 'bg-white text-amber-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <CalendarClock className="w-4 h-4 text-orange-600" />
          <span>Jadwal Les & Klinik PR</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            setActiveTab('modul');
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'modul'
              ? 'bg-white text-amber-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <BookOpen className="w-4 h-4 text-emerald-600" />
          <span>Modul & LKPD Matematika ({INITIAL_TOPICS.length})</span>
        </button>
      </div>

      {/* TAB BERANDA BIMBEL */}
      {activeTab === 'beranda' && (
        <div className="space-y-8">
          {/* Next Bimbel Session & Quick Try Out Shortcut */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Next Session Card */}
            {nextSession && (
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border-2 border-teal-200 shadow-xs flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center text-2xl shrink-0">
                      {nextSession.tutorAvatar}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-teal-700 mb-1">
                        <span>Sesi Bimbingan Terdekat</span>
                        <span aria-hidden="true">·</span>
                        <span>{nextSession.day}, {nextSession.time}</span>
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-slate-800 leading-snug">
                        {nextSession.subject}: {nextSession.topic}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium mt-1">
                        Bersama {nextSession.tutorName} · {nextSession.roomType}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playSuccessSound();
                      onToggleAttendance(nextSession.id);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                      nextSession.attended
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : 'bg-teal-600 hover:bg-teal-700 text-white shadow-xs'
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>{nextSession.attended ? 'Hadir / Siap Mengikuti Les ✓' : 'Konfirmasi Hadir Les'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('jadwal')}
                    className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
                  >
                    <span>Lihat Semua Jadwal & Klinik PR</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Quick Try Out Challenge Card */}
            <div className="lg:col-span-5 bg-linear-to-br from-amber-50 to-orange-50 rounded-3xl p-6 border-2 border-amber-300/80 shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-amber-800 mb-1 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-orange-600" />
                  <span>Tantangan Try Out Minggu Ini</span>
                </div>
                <h3 className="font-display font-extrabold text-lg text-slate-800">
                  {TRYOUT_PACKAGES[0].title}
                </h3>
                <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                  {TRYOUT_PACKAGES[0].description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playStarChime();
                    setActiveTryOut(TRYOUT_PACKAGES[0]);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition-all active:scale-98"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Mulai Try Out (+25 ⭐)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('tryout')}
                  className="text-xs font-bold text-amber-900 hover:underline"
                >
                  Semua Paket →
                </button>
              </div>
            </div>
          </div>

          {/* Parent Notes / Pesan Kasih Sayang */}
          {student.parentMessages.length > 0 && (
            <div className="bg-rose-50 border-2 border-rose-200/80 rounded-3xl p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💌</span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-rose-950">
                    Pojok Kasih Sayang dari Ayah & Bunda
                  </h3>
                </div>
                <span className="text-xs font-semibold text-rose-700">
                  Dukungan Keluarga Terhebat ❤️
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {student.parentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-white p-4 rounded-2xl border border-rose-200 shadow-2xs flex items-start gap-3"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-rose-100 flex items-center justify-center text-xl shrink-0">
                      {msg.sticker}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-rose-900">{msg.from}</span>
                        <span className="text-[11px] text-slate-400 font-medium">{msg.date}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 mt-1 font-medium leading-relaxed italic">
                        "{msg.message}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Featured Modules Preview */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-xl text-slate-800">
                  Modul Matematika Pilihan Hari Ini
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Pelajari modul ringkas & kerjakan LKPD berhitung sebelum sesi les dimulai
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('modul')}
                className="text-xs font-extrabold text-teal-700 hover:underline flex items-center gap-1"
              >
                <span>Buka Semua ({INITIAL_TOPICS.length} Modul)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {INITIAL_TOPICS.slice(0, 3).map((topic) => {
                const isDone = student.completedTopicIds.includes(topic.id);
                return (
                  <div
                    key={topic.id}
                    onClick={() => {
                      sounds.playStarChime();
                      setSelectedTopic(topic);
                    }}
                    className="group bg-white rounded-3xl p-5 border-2 border-slate-200/90 hover:border-amber-400 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-bold text-slate-500">{topic.subject}</span>
                        <span className={`font-bold ${isDone ? 'text-emerald-700' : 'text-amber-700'}`}>
                          {isDone ? '✓ Tuntas' : '+15 ⭐'}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-base sm:text-lg text-slate-800 group-hover:text-amber-800 leading-snug mb-2">
                        {topic.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium line-clamp-2 mb-3">
                        {topic.summary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-rose-600 font-bold flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5" />
                        {topic.characterValue.split(' ')[0]}
                      </span>
                      <span className="font-extrabold text-teal-700 flex items-center gap-1">
                        <span>Buka Modul</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Badges & Karakter Pelajar Pancasila / MI */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🏅</span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800">
                    Papan Bintang & Karakter Mulia
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Apresiasi untuk ketekunan, kejujuran, dan budi pekerti luhur di kelas bimbel
                </p>
              </div>
              <div className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span>{student.badges.filter((b) => b.unlocked).length} dari {student.badges.length} Medali Terbuka</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {student.badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`p-4 rounded-3xl border-2 text-center transition-all ${
                    badge.unlocked
                      ? 'bg-amber-50/50 border-amber-300 shadow-xs'
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center text-2xl mb-2 shadow-xs ${
                      badge.unlocked
                        ? 'bg-amber-400 text-amber-950 scale-105'
                        : 'bg-slate-200 text-slate-400'
                    }`}
                  >
                    {badge.icon === 'ShieldCheck' ? '🛡️' : badge.icon === 'Compass' ? '🧭' : badge.icon === 'Calculator' ? '🧮' : badge.icon === 'Heart' ? '❤️' : '✨'}
                  </div>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-slate-800 leading-tight mb-1">
                    {badge.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium line-clamp-2 leading-relaxed">
                    {badge.description}
                  </p>
                  {badge.unlocked && badge.unlockedDate && (
                    <span className="inline-block mt-2 text-[10px] font-bold text-emerald-700">
                      Diraih {badge.unlockedDate}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB TRY OUT & DRILLING SOAL BIMBEL */}
      {activeTab === 'tryout' && (
        <div className="space-y-7">
          <div>
            <h3 className="font-display font-bold text-2xl text-slate-800">
              Bank Paket Try Out & Drilling Soal Bimbel
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
              Latih kecepatan dan ketelitianmu menghadapi PTS, PAS, dan ANBK lengkap dengan pembahasan langkah demi langkah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TRYOUT_PACKAGES.map((pkg) => {
              const bestScore = getBestScoreForPackage(pkg.id);
              return (
                <div
                  key={pkg.id}
                  className="bg-white rounded-3xl p-6 border-2 border-slate-200 hover:border-teal-400 shadow-xs transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-semibold mb-2">
                      <span>{pkg.category} · {pkg.subject}</span>
                      <span>{pkg.durationMinutes} Menit · {pkg.questions.length} Soal</span>
                    </div>
                    <h4 className="font-display font-bold text-lg text-slate-800">
                      {pkg.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1.5 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="text-xs font-bold">
                      {bestScore !== null ? (
                        <span className="text-emerald-700">Nilai Terbaik: {bestScore}/100 ✓</span>
                      ) : (
                        <span className="text-slate-500">Level: {pkg.difficulty}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        sounds.playStarChime();
                        setActiveTryOut(pkg);
                      }}
                      className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-xs transition-all active:scale-98"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>{bestScore !== null ? 'Ulangi Try Out' : 'Kerjakan Try Out'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Try Out Results History */}
          <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>Riwayat Nilai Try Out Kamu</span>
              </h4>
              <span className="text-xs font-bold text-slate-500">
                {tryOutHistory.length} Riwayat Tersimpan
              </span>
            </div>

            {tryOutHistory.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                Belum ada riwayat Try Out. Yuk coba kerjakan salah satu paket di atas!
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {tryOutHistory.map((res) => (
                  <div
                    key={res.id}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <h5 className="font-bold text-sm text-slate-800">{res.packageTitle}</h5>
                      <p className="text-xs text-slate-500 font-medium">
                        {res.subject} · Benar {res.correctCount}/{res.totalCount} soal · {res.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 self-start sm:self-auto">
                      <span
                        className={`font-display font-extrabold text-base ${
                          res.score >= targetScore
                            ? 'text-emerald-700'
                            : res.score >= 70
                            ? 'text-amber-700'
                            : 'text-rose-700'
                        }`}
                      >
                        Nilai: {res.score}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB JADWAL LES & KLINIK PR */}
      {activeTab === 'jadwal' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Weekly Schedule List */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h3 className="font-display font-bold text-xl text-slate-800">
                Jadwal Bimbingan Belajar Mingguan
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Konfirmasi kehadiranmu sebelum sesi dimulai dan baca catatan dari Kakak Tentor.
              </p>
            </div>

            <div className="space-y-3.5">
              {bimbelSessions.map((sesi) => (
                <div
                  key={sesi.id}
                  className={`bg-white p-5 rounded-3xl border-2 transition-all space-y-3 ${
                    sesi.status === 'Hari Ini'
                      ? 'border-teal-400 shadow-sm'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-teal-800">{sesi.day}, {sesi.time}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-500">{sesi.roomType}</span>
                    </div>
                    <span
                      className={`text-xs font-extrabold ${
                        sesi.status === 'Hari Ini'
                          ? 'text-orange-600'
                          : sesi.status === 'Selesai'
                          ? 'text-emerald-700'
                          : 'text-slate-500'
                      }`}
                    >
                      {sesi.status}
                    </span>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl shrink-0">
                      {sesi.tutorAvatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-display font-bold text-base text-slate-800">
                        {sesi.subject}: {sesi.topic}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">
                        Tentor: {sesi.tutorName}
                      </p>
                    </div>
                  </div>

                  {sesi.tutorNote && (
                    <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 font-medium leading-relaxed">
                      <strong className="text-emerald-800">Catatan Tentor: </strong>
                      {sesi.tutorNote}
                    </div>
                  )}

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 font-medium">
                      {sesi.attended ? 'Presensi tercatat hadir' : 'Belum konfirmasi kehadiran'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playSuccessSound();
                        onToggleAttendance(sesi.id);
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        sesi.attended
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-slate-100 hover:bg-teal-600 hover:text-white text-slate-700'
                      }`}
                    >
                      {sesi.attended ? '✓ Hadir' : 'Tandai Siap Hadir'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Klinik PR / Request Konsultasi Privat */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white p-6 rounded-3xl border-2 border-amber-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                <GraduationCap className="w-5 h-5 text-amber-600" />
                <div>
                  <h4 className="font-display font-bold text-lg text-slate-800">
                    Klinik PR & Konsultasi Privat
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Minta waktu khusus 20 menit bersama Kakak Tentor untuk membahas PR sulit!
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmitKlinikPR} className="space-y-3.5">
                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">
                    Cabang Topik Matematika
                  </label>
                  <select
                    value={klinikCategory}
                    onChange={(e) => setKlinikCategory(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                  >
                    <option value="Pecahan & Desimal">Pecahan, Senilai & Desimal</option>
                    <option value="Operasi Hitung & Perkalian">Operasi Hitung, Perkalian & Pembagian</option>
                    <option value="KPK & FPB">KPK, FPB & Bilangan Prima</option>
                    <option value="Geometri & Bangun Ruang">Geometri, Skala & Bangun Ruang</option>
                    <option value="Soal Cerita HOTS & ANBK">Soal Cerita HOTS & Numerasi ANBK</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">
                    Topik PR / Materi yang Ingin Ditanyakan
                  </label>
                  <input
                    type="text"
                    value={klinikTopic}
                    onChange={(e) => setKlinikTopic(e.target.value)}
                    placeholder="Contoh: Pembagian pecahan campuran"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">
                    Waktu yang Diinginkan
                  </label>
                  <select
                    value={klinikTime}
                    onChange={(e) => setKlinikTime(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                  >
                    <option value="Sore ini, 16:00 WIB">Sore ini, 16:00 WIB</option>
                    <option value="Besok sepulang sekolah, 15:00 WIB">Besok sepulang sekolah, 15:00 WIB</option>
                    <option value="Sabtu pagi, 11:00 WIB">Sabtu pagi, 11:00 WIB</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">
                    Catatan untuk Kakak Tentor
                  </label>
                  <textarea
                    rows={2}
                    value={klinikNotes}
                    onChange={(e) => setKlinikNotes(e.target.value)}
                    placeholder="Ceritakan bagian mana yang masih terasa membingungkan..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!klinikTopic.trim()}
                  className="w-full py-3 bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold rounded-2xl text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>Ajukan Jadwal Klinik PR</span>
                </button>

                {klinikSubmittedToast && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                    ✓ Permintaan Klinik PR terkirim ke Kakak Tentor!
                  </div>
                )}
              </form>
            </div>

            {/* Active Klinik PR Requests */}
            <div className="bg-white p-5 rounded-3xl border-2 border-slate-200 shadow-xs space-y-3">
              <h5 className="font-display font-bold text-sm text-slate-800 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-600" />
                <span>Status Pengajuan Klinik PR Kamu</span>
              </h5>

              {klinikRequests.length === 0 ? (
                <p className="text-xs text-slate-500">Belum ada pengajuan Klinik PR.</p>
              ) : (
                <div className="space-y-2.5">
                  {klinikRequests.map((req) => (
                    <div
                      key={req.id}
                      className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-800">{req.subject}</span>
                        <span
                          className={`font-extrabold ${
                            req.status === 'Dijadwalkan'
                              ? 'text-teal-700'
                              : req.status === 'Selesai'
                              ? 'text-emerald-700'
                              : 'text-amber-700'
                          }`}
                        >
                          {req.status}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">{req.topic}</p>
                      <p className="text-[11px] text-slate-500">Waktu: {req.preferredTime}</p>
                      {req.tutorResponse && (
                        <div className="mt-1.5 p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-xs text-teal-900 font-medium">
                          <strong>Balasan Tentor: </strong>
                          {req.tutorResponse}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB MODUL & LKPD MATEMATIKA */}
      {activeTab === 'modul' && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🧮</span>
                <h3 className="font-display font-bold text-2xl text-slate-800">
                  Modul & LKPD Bimbel Matematika MI / SD
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Disusun bertahap dari Fase A hingga Fase C lengkap dengan LKPD berhitung, rangkuman rumus, dan refleksi karakter
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              {phases.map((phase) => (
                <button
                  key={phase}
                  type="button"
                  onClick={() => {
                    setSelectedPhase(phase);
                    sounds.playClueSound();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedPhase === phase
                      ? 'bg-amber-400 text-amber-950 shadow-xs'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {phase}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTopics.map((topic) => {
              const isDone = student.completedTopicIds.includes(topic.id);

              return (
                <div
                  key={topic.id}
                  onClick={() => {
                    sounds.playStarChime();
                    setSelectedTopic(topic);
                  }}
                  className="group bg-white rounded-3xl p-5 border-2 border-slate-200/90 hover:border-amber-400 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between transform hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5 text-xs">
                      <span className="font-bold text-slate-500">
                        {topic.phase} · {topic.subject}
                      </span>

                      {isDone ? (
                        <span className="flex items-center gap-1 font-extrabold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Tuntas
                        </span>
                      ) : (
                        <span className="font-bold text-amber-700">
                          +15 Bintang ⭐
                        </span>
                      )}
                    </div>

                    <h4 className="font-display font-bold text-lg text-slate-800 group-hover:text-amber-800 transition-colors leading-snug mb-2">
                      {topic.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed mb-4">
                      {topic.summary}
                    </p>

                    <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3 mb-4">
                      <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider block mb-0.5">
                        💡 Analogi Ceria
                      </span>
                      <p className="text-xs text-slate-700 font-medium italic line-clamp-2">
                        "{topic.visualAnalogy}"
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-rose-600 font-bold flex items-center gap-1 text-[11px]">
                      <Heart className="w-3.5 h-3.5" />
                      {topic.characterValue.split(' ')[0]}
                    </span>

                    <span className="font-extrabold text-teal-700 group-hover:translate-x-1 transition-transform flex items-center gap-1 text-xs">
                      <span>Buka Modul & LKPD</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modals */}
      <ScaffoldingTutorModal
        isOpen={isTutorOpen}
        onClose={() => setIsTutorOpen(false)}
        studentName={student.name}
        grade={student.grade}
      />

      <InteractiveQuiz
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        questions={getFreshQuizQuestions(4)}
        onCompleteQuiz={handleQuizComplete}
        studentName={student.name}
      />

      <MateriDetailModal
        topic={selectedTopic}
        onClose={() => setSelectedTopic(null)}
        isCompleted={selectedTopic ? student.completedTopicIds.includes(selectedTopic.id) : false}
        onComplete={handleTopicComplete}
      />

      <TryOutModal
        tryOutPackage={activeTryOut}
        onClose={() => setActiveTryOut(null)}
        studentName={student.nickname || student.name}
        onCompleteTryOut={onCompleteTryOut}
      />
    </div>
  );
};
