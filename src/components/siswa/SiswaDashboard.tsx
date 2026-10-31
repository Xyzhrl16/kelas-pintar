import React, { useState } from 'react';
import { StudentProfile, CurriculumTopic, QuizQuestion } from '../../types';
import { MascotBanner } from './MascotBanner';
import { ScaffoldingTutorModal } from './ScaffoldingTutorModal';
import { InteractiveQuiz } from './InteractiveQuiz';
import { MateriDetailModal } from './MateriDetailModal';
import { INITIAL_TOPICS, GRADE_QUIZZES, DEFAULT_QUIZ_QUESTIONS } from '../../data/mockCurriculum';
import { sounds } from '../../utils/soundEffects';
import { 
  BookOpen, 
  Sparkles, 
  Award, 
  Star, 
  Heart, 
  CheckCircle2, 
  ArrowRight, 
  MessageSquareHeart, 
  ShieldCheck,
  Layers,
  GraduationCap,
  Compass,
  Filter
} from 'lucide-react';

interface SiswaDashboardProps {
  student: StudentProfile;
  onUpdateStars: (amount: number) => void;
  onCompleteTopic: (topicId: string) => void;
  onOpenProfile?: () => void;
}

export const SiswaDashboard: React.FC<SiswaDashboardProps> = ({
  student,
  onUpdateStars,
  onCompleteTopic,
  onOpenProfile,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>('Semua');
  const [gradeFilterMode, setGradeFilterMode] = useState<'current' | 'all'>('current');
  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<CurriculumTopic | null>(null);

  const subjects = ['Semua', 'Matematika Ceria', 'IPAS Petualang Alam', 'Bahasa Indonesia Bertutur', 'Pendidikan Agama Islam (PAI)', 'Pendidikan Pancasila'];

  // Filter topics based on student's current grade (or all grades if toggled)
  const baseTopics = gradeFilterMode === 'current'
    ? INITIAL_TOPICS.filter((t) => t.grade === student.grade)
    : INITIAL_TOPICS;

  const filteredTopics = selectedSubject === 'Semua'
    ? baseTopics
    : baseTopics.filter((t) => t.subject === selectedSubject);

  // Active quiz tailored to the current grade
  const currentGradeQuizQuestions: QuizQuestion[] = GRADE_QUIZZES[student.grade] || DEFAULT_QUIZ_QUESTIONS;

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

  // Phase metadata according to Kurikulum Merdeka
  const phaseInfo = student.grade <= 2
    ? {
        name: 'Fase A (Kelas 1 & 2)',
        badge: '🐣 Tahap Fondasi Awal',
        color: 'from-amber-500 to-yellow-600',
        bg: 'bg-amber-50 border-amber-200 text-amber-900',
        desc: 'Membangun pemahaman konkret lewat benda nyata, membilang angka 1-100, panca indra, membaca suku kata, dan adab santun.'
      }
    : student.grade <= 4
    ? {
        name: 'Fase B (Kelas 3 & 4)',
        badge: '🌿 Tahap Eksplorasi Alam & Logika',
        color: 'from-emerald-600 to-teal-700',
        bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
        desc: 'Menyelidiki rahasia fotosintesis tumbuhan, pecahan makanan, wujud zat benda, membaca dongeng nusantara, dan gotong royong.'
      }
    : {
        name: 'Fase C (Kelas 5 & 6)',
        badge: '🚀 Tahap Penalaran Kritis & Kolaborasi',
        color: 'from-blue-600 to-indigo-700',
        bg: 'bg-sky-50 border-sky-200 text-sky-900',
        desc: 'Menganalisis sistem organ pernapasan, tata surya & planet, bangun ruang balok/kubus, skala perbandingan, dan kepemimpinan.'
      };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Cheerful Mascot Header */}
      <MascotBanner
        studentName={student.name}
        grade={student.grade}
        streakDays={student.streakDays}
        onOpenTutor={() => setIsTutorOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
      />

      {/* Quick Student Identity Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-amber-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div 
            onClick={() => {
              sounds.playStarChime();
              onOpenProfile?.();
            }}
            className="w-14 h-14 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 flex items-center justify-center text-3xl cursor-pointer transition-transform hover:scale-105 shadow-2xs"
            title="Klik untuk membuka Kartu Pelajar"
          >
            {student.avatar}
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h4 className="font-display font-extrabold text-base sm:text-lg text-slate-800">
                {student.name}
              </h4>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                Kelas {student.grade} ({phaseInfo.name})
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {student.school} • Hobi: {student.hobby || 'Membaca'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onOpenProfile && (
            <button
              onClick={() => {
                sounds.playStarChime();
                onOpenProfile();
              }}
              className="px-4 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs rounded-xl border border-amber-300 transition-colors flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <span>💳</span>
              <span>Kartu Pelajar & Profil</span>
            </button>
          )}
        </div>
      </div>

      {/* Distinctive Grade & Curriculum Phase Banner */}
      <div className={`rounded-3xl p-5 border-2 shadow-xs ${phaseInfo.bg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white shadow-xs flex items-center justify-center text-xl shrink-0 mt-0.5">
              {student.grade <= 2 ? '🐣' : student.grade <= 4 ? '🌿' : '🚀'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-sm sm:text-base">
                  Kurikulum Merdeka Kelas {student.grade} MI/SD
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white shadow-2xs">
                  {phaseInfo.badge}
                </span>
              </div>
              <p className="text-xs mt-1 leading-relaxed opacity-90 font-medium">
                {phaseInfo.desc}
              </p>
            </div>
          </div>

          {/* Grade filter switch */}
          <div className="flex items-center gap-1 bg-white/80 p-1 rounded-xl border border-slate-200/60 self-start sm:self-auto shrink-0 text-xs">
            <button
              onClick={() => {
                sounds.playClueSound();
                setGradeFilterMode('current');
              }}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                gradeFilterMode === 'current'
                  ? 'bg-amber-400 text-amber-950 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Hanya Kelas {student.grade} ({INITIAL_TOPICS.filter((t) => t.grade === student.grade).length} Modul)
            </button>
            <button
              onClick={() => {
                sounds.playClueSound();
                setGradeFilterMode('all');
              }}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                gradeFilterMode === 'all'
                  ? 'bg-amber-400 text-amber-950 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua Kelas (1-6)
            </button>
          </div>
        </div>
      </div>

      {/* 2. Parent Notes / Pesan Kasih Sayang */}
      {student.parentMessages.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-200/80 rounded-3xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">💌</span>
              <h3 className="font-display font-bold text-base sm:text-lg text-rose-950">
                Pojok Kasih Sayang dari Ayah & Bunda
              </h3>
            </div>
            <span className="text-xs font-semibold text-rose-700 bg-rose-100 px-3 py-1 rounded-full">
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
                    <span className="text-[10px] text-slate-400 font-medium">{msg.date}</span>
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

      {/* 3. Main Subject Explorations */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <h3 className="font-display font-bold text-2xl text-slate-800">
                {gradeFilterMode === 'current'
                  ? `Petualangan Materi Kelas ${student.grade} MI/SD`
                  : 'Seluruh Modul Pembelajaran Kelas 1 s/d 6'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Materi disesuaikan dengan tingkat perkembangan kognitif usia anak
            </p>
          </div>

          {/* Subject Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {subjects.map((subj) => (
              <button
                key={subj}
                onClick={() => {
                  setSelectedSubject(subj);
                  sounds.playClueSound();
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedSubject === subj
                    ? 'bg-amber-400 text-amber-950 shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        {filteredTopics.length > 0 ? (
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
                    {/* Top Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-amber-100 text-amber-900 border border-amber-200">
                          Kelas {topic.grade}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700">
                          {topic.subject}
                        </span>
                      </div>

                      {isDone ? (
                        <span className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Tuntas
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                          +15 Bintang ⭐
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h4 className="font-display font-bold text-lg text-slate-800 group-hover:text-amber-800 transition-colors leading-snug mb-2">
                      {topic.title}
                    </h4>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-slate-500 font-medium line-clamp-2 leading-relaxed mb-4">
                      {topic.summary}
                    </p>

                    {/* Analogy snippet */}
                    <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-3 mb-4">
                      <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider block mb-0.5">
                        💡 Analogi Ceria
                      </span>
                      <p className="text-xs text-slate-700 font-medium italic line-clamp-2">
                        "{topic.visualAnalogy}"
                      </p>
                    </div>
                  </div>

                  {/* Footer of card */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-rose-600 font-bold flex items-center gap-1 text-[11px]">
                      <Heart className="w-3.5 h-3.5" />
                      {topic.characterValue.split(' ')[0]}
                    </span>

                    <span className="font-bold text-amber-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Buka Petualangan
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-8 border-2 border-slate-200 text-center">
            <p className="text-sm font-bold text-slate-600">
              Belum ada materi untuk mata pelajaran "{selectedSubject}" di Kelas {student.grade}.
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Pilih "Semua" atau klik "Semua Kelas (1-6)" untuk menjelajahi modul lainnya.
            </p>
          </div>
        )}
      </div>

      {/* 4. Badges & Karakter Pelajar Pancasila / MI */}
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
              Apresiasi untuk ketekunan, kejujuran, dan budi pekerti luhur
            </p>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3.5 py-1.5 rounded-2xl text-xs font-bold text-amber-900">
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
              <p className="text-[10px] text-slate-500 font-medium line-clamp-2 leading-relaxed">
                {badge.description}
              </p>
              {badge.unlocked && badge.unlockedDate && (
                <span className="inline-block mt-2 text-[9px] font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                  Diraih {badge.unlockedDate}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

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
        questions={currentGradeQuizQuestions}
        onCompleteQuiz={handleQuizComplete}
        studentName={student.name}
      />

      <MateriDetailModal
        topic={selectedTopic}
        onClose={() => setSelectedTopic(null)}
        isCompleted={selectedTopic ? student.completedTopicIds.includes(selectedTopic.id) : false}
        onComplete={handleTopicComplete}
      />

    </div>
  );
};
