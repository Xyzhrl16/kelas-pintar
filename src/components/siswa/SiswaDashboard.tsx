import React, { useState } from 'react';
import { StudentProfile, CurriculumTopic, QuizQuestion } from '../../types';
import { MascotBanner } from './MascotBanner';
import { ScaffoldingTutorModal } from './ScaffoldingTutorModal';
import { InteractiveQuiz } from './InteractiveQuiz';
import { MateriDetailModal } from './MateriDetailModal';
import { INITIAL_TOPICS, getFreshQuizQuestions } from '../../data/mockCurriculum';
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
  ShieldCheck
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
  const [isTutorOpen, setIsTutorOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<CurriculumTopic | null>(null);

  const subjects = [
    'Semua', 
    'Matematika Ceria', 
    'IPAS Petualang Alam', 
    'Bahasa Indonesia Bertutur', 
    'Pendidikan Agama Islam (PAI)', 
    'Akidah Akhlak (Khusus MI)', 
    'Pendidikan Pancasila'
  ];

  // All curated topics filtered by subject
  const filteredTopics = selectedSubject === 'Semua'
    ? INITIAL_TOPICS
    : INITIAL_TOPICS.filter((t) => t.subject === selectedSubject);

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
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                Pelajar Cerdas MI & SD
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {student.school} • Hobi: {student.hobby || 'Membaca Dongeng & Mengamati Alam'}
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

      {/* 3. Main Subject Explorations & Modul Pembelajaran */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <h3 className="font-display font-bold text-2xl text-slate-800">
                Petualangan Materi & Modul Pembelajaran MI / SD
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Dilengkapi Modul Ajar Resmi, Capaian Pembelajaran, LKPD, Rangkuman, dan Refleksi Karakter Mulia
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
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-amber-400 text-amber-950 shadow-xs scale-102'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        {/* Modul Pembelajaran Feature Banner */}
        <div className="bg-linear-to-r from-teal-500/10 via-emerald-500/10 to-teal-500/10 border-2 border-teal-300/80 rounded-3xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center text-2xl shrink-0 shadow-2xs">
              📑
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-display font-extrabold text-base sm:text-lg text-teal-950">
                  Modul Pembelajaran Lengkap & Siap Cetak
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-200 text-teal-900 border border-teal-300">
                  Kurikulum Merdeka & K13
                </span>
              </div>
              <p className="text-xs text-teal-900/80 font-medium">
                Setiap topik materi di setiap mata pelajaran telah dilengkapi Modul Pembelajaran lengkap: Capaian Pembelajaran (CP), Tujuan Pembelajaran, Uraian Konsep, Lembar Kerja (LKPD), Rangkuman, dan Penanaman Budi Pekerti.
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-teal-800 bg-white px-3 py-1.5 rounded-xl border border-teal-200 shadow-2xs whitespace-nowrap">
            {filteredTopics.length} Modul Tersedia
          </span>
        </div>

        {/* Cards Grid */}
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
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700">
                        {topic.subject}
                      </span>
                      <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                        📑 Modul Ajar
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

    </div>
  );
};
