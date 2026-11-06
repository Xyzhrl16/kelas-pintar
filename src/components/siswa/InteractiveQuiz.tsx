import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { QuizQuestion } from '../../types';
import { getFreshQuizQuestions } from '../../data/mockCurriculum';
import { sounds } from '../../utils/soundEffects';
import { 
  Star, 
  Award, 
  Sparkles, 
  HelpCircle, 
  ArrowRight, 
  RotateCcw, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  BarChart3, 
  Shuffle,
  RefreshCw
} from 'lucide-react';

interface InteractiveQuizProps {
  isOpen: boolean;
  onClose: () => void;
  questions?: QuizQuestion[];
  onCompleteQuiz: (earnedStars: number) => void;
  studentName: string;
}

export const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({
  isOpen,
  onClose,
  onCompleteQuiz,
  studentName,
}) => {
  // Always load a fresh set of questions on mount or open
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(() => getFreshQuizQuestions(4));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [honestyPledged, setHonestyPledged] = useState(true);

  // Auto-reset countdown state after quiz is finished
  const [autoResetTimer, setAutoResetTimer] = useState<number>(4);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto reset timer handler
  useEffect(() => {
    if (quizFinished && autoResetTimer > 0) {
      timerRef.current = setTimeout(() => {
        setAutoResetTimer((prev) => prev - 1);
      }, 1000);
    } else if (quizFinished && autoResetTimer === 0) {
      // Countdown reached 0: automatically reset to fresh questions
      resetWithFreshQuestions();
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [quizFinished, autoResetTimer]);

  if (!isOpen) return null;

  const currentQ = activeQuestions[currentIndex] || activeQuestions[0];

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);

    if (idx === currentQ.correctIndex) {
      sounds.playSuccessSound();
      setScore((prev) => prev + 1);
    } else {
      sounds.playClueSound();
    }
  };

  // Reset quiz and generate a completely fresh batch of questions
  const resetWithFreshQuestions = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    const fresh = getFreshQuizQuestions(4);
    setActiveQuestions(fresh);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setScore(0);
    setQuizFinished(false);
    setAutoResetTimer(4);
    sounds.playStarChime();
  };

  const handleNext = () => {
    setShowHint(false);
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Quiz completed!
      const earnedStars = score * 10 + 10;
      onCompleteQuiz(earnedStars); // Automatically award stars immediately!
      setQuizFinished(true);
      setAutoResetTimer(4);

      // Joyful celebratory confetti & sound
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.6 },
      });
      sounds.playSuccessSound();
    }
  };

  const handleFinishAndClose = () => {
    // Automatically reset with fresh questions so next session is brand new
    resetWithFreshQuestions();
    onClose();
  };

  const handleSafeClose = () => {
    resetWithFreshQuestions();
    onClose();
  };

  // Learning analysis
  const totalQuestions = activeQuestions.length || 1;
  const accuracyPercentage = Math.round((score / totalQuestions) * 100);

  let analysisCategory = 'Sangat Mahir';
  let analysisPraise = `Luar biasa, ${studentName}! Kamu memahami seluruh konsep dengan sangat teliti dan mandiri.`;
  if (accuracyPercentage < 60) {
    analysisCategory = 'Perlu Bimbingan Konsep';
    analysisPraise = `Bagus sekali usahamu! Materi kuis otomatis direset agar kamu bisa berlatih kembali dengan soal baru.`;
  } else if (accuracyPercentage < 100) {
    analysisCategory = 'Mahir & Berkembang';
    analysisPraise = `Hebat, ${studentName}! Sebagian besar soal terjawab dengan benar. Pertahankan semangatmu!`;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[94vh]">
        
        {/* Header */}
        <div className="bg-linear-to-r from-amber-400 via-orange-400 to-amber-300 p-4 sm:p-5 flex items-center justify-between text-amber-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white shadow-md flex items-center justify-center text-xl">
              🎯
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-lg sm:text-xl">
                  Petualangan Kuis Cerdas
                </h3>
                <span className="text-[10px] bg-emerald-100 text-emerald-900 font-bold px-2 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                  <RefreshCw className="w-2.5 h-2.5 animate-spin" style={{ animationDuration: '6s' }} />
                  Reset Otomatis
                </span>
              </div>
              <p className="text-xs text-amber-900/80 font-medium">
                Materi kuis otomatis ter-reset setelah selesai dikerjakan!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!quizFinished && (
              <span className="bg-white/80 px-3 py-1 rounded-xl text-xs font-bold text-amber-900">
                Soal {currentIndex + 1} / {activeQuestions.length}
              </span>
            )}
            <button
              onClick={handleSafeClose}
              className="p-1.5 rounded-xl bg-white/40 hover:bg-white/70 text-amber-950 transition-colors"
              title="Tutup & Reset Kuis"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {!quizFinished ? (
            <div>
              {/* Question card */}
              <div className="bg-amber-50/70 border-2 border-amber-200 rounded-2xl p-5 mb-5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block">
                    Pertanyaan #{currentIndex + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    Sisa {activeQuestions.length - (currentIndex + 1)} Soal
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
                  {currentQ.question}
                </h4>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-5">
                {currentQ.options.map((option, optIdx) => {
                  let btnStyle = 'border-slate-200 bg-white hover:border-amber-400 hover:bg-amber-50/40 text-slate-700';

                  if (isAnswered) {
                    if (optIdx === currentQ.correctIndex) {
                      btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                    } else if (selectedOption === optIdx) {
                      btnStyle = 'border-rose-400 bg-rose-50 text-rose-900 font-bold';
                    } else {
                      btnStyle = 'border-slate-100 bg-slate-50 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between text-sm sm:text-base ${btnStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-xs shrink-0">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{option}</span>
                      </div>
                      {isAnswered && optIdx === currentQ.correctIndex && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {isAnswered && selectedOption === optIdx && optIdx !== currentQ.correctIndex && (
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Hint Bar */}
              {!isAnswered && (
                <div className="mb-4">
                  {showHint ? (
                    <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs sm:text-sm text-blue-900 flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-bold">Petunjuk Kiki:</strong> {currentQ.hint}
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        sounds.playClueSound();
                        setShowHint(true);
                      }}
                      className="text-xs text-amber-800 hover:text-amber-900 font-bold flex items-center gap-1.5 px-3 py-1.5 bg-amber-100/70 hover:bg-amber-100 rounded-xl transition-colors"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
                      Ragu? Buka Petunjuk Ceria
                    </button>
                  )}
                </div>
              )}

              {/* Explanation after answered */}
              {isAnswered && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 mb-4 animate-in fade-in">
                  <div className="text-xs font-bold text-amber-800 flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    Penjelasan Sahabat Pintar:
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {currentQ.explanation}
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* ================= QUIZ COMPLETED & AUTO-RESET SCREEN ================= */
            <div className="text-center py-4 space-y-5 animate-in fade-in duration-300">
              
              {/* Auto-Reset Announcement Banner */}
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3.5 flex items-center justify-between text-xs text-emerald-950 shadow-2xs">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 text-emerald-700 animate-spin" style={{ animationDuration: '3s' }} />
                  <span className="font-bold">
                    Materi kuis baru otomatis direset dalam <span className="text-emerald-800 text-sm font-extrabold">{autoResetTimer}</span> detik...
                  </span>
                </div>

                <button
                  onClick={resetWithFreshQuestions}
                  className="px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] shadow-2xs transition-colors flex items-center gap-1"
                >
                  <Shuffle className="w-3 h-3" />
                  <span>Reset Sekarang</span>
                </button>
              </div>

              {/* Celebration Trophy */}
              <div className="w-20 h-20 bg-amber-100 rounded-3xl mx-auto flex items-center justify-center text-4xl border-2 border-amber-300 shadow-md">
                🏆
              </div>

              <div>
                <h3 className="font-display font-extrabold text-2xl text-slate-800">
                  Kuis Selesai Dikerjakan!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1">
                  Bintang telah berhasil dikreditkan ke profilmu! Materi kuis siap diulang dengan paket soal baru.
                </p>
              </div>

              {/* Score & Stars card */}
              <div className="inline-flex items-center gap-6 bg-amber-50 border-2 border-amber-200 px-6 py-3.5 rounded-2xl">
                <div>
                  <div className="text-[11px] text-slate-500 font-bold uppercase">Skor Benar</div>
                  <div className="font-display font-bold text-2xl text-emerald-600">
                    {score} / {activeQuestions.length}
                  </div>
                </div>
                <div className="w-px h-8 bg-amber-200" />
                <div>
                  <div className="text-[11px] text-slate-500 font-bold uppercase">Bintang Diperoleh</div>
                  <div className="font-display font-bold text-2xl text-amber-600 flex items-center gap-1 justify-center">
                    <Star className="w-5 h-5 fill-amber-500 text-amber-500" />
                    <span>+{score * 10 + 10}</span>
                  </div>
                </div>
              </div>

              {/* Riset & Analisis Evaluasi Belajar Cerdas */}
              <div className="max-w-lg mx-auto bg-white border-2 border-slate-200 rounded-2xl p-4 text-left shadow-2xs">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-teal-600" />
                    <span className="font-display font-bold text-xs sm:text-sm text-slate-800">
                      Riset & Analisis Pemahaman Belajar
                    </span>
                  </div>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                    {analysisCategory} ({accuracyPercentage}%)
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  "{analysisPraise}"
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={resetWithFreshQuestions}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Mulai Kuis Baru Sekarang (Reset)</span>
                </button>

                <button
                  onClick={handleFinishAndClose}
                  className="px-5 py-2.5 rounded-xl border-2 border-slate-300 font-bold text-xs text-slate-700 hover:bg-slate-100 transition-colors shadow-2xs"
                >
                  Tutup & Selesai
                </button>
              </div>

            </div>
          )}
        </div>

        {/* Footer controls during question navigation */}
        {!quizFinished && isAnswered && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
            <button
              onClick={handleNext}
              className="flex items-center gap-2 bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 text-sm"
            >
              <span>{currentIndex + 1 < activeQuestions.length ? 'Soal Berikutnya' : 'Selesaikan & Lihat Hasil'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
