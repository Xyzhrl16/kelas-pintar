import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { QuizQuestion } from '../../types';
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
  Pause,
  Play
} from 'lucide-react';

interface InteractiveQuizProps {
  isOpen: boolean;
  onClose: () => void;
  questions: QuizQuestion[];
  onCompleteQuiz: (earnedStars: number) => void;
  studentName: string;
}

export const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({
  isOpen,
  onClose,
  questions: initialQuestions,
  onCompleteQuiz,
  studentName,
}) => {
  // Question bank state with shuffling
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(() => [...initialQuestions]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [honestyPledged, setHonestyPledged] = useState(false);

  // Auto-reset countdown state
  const [autoResetTimer, setAutoResetTimer] = useState<number>(8); // 8 seconds countdown
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync questions when modal opens or initial questions change
  useEffect(() => {
    if (isOpen && activeQuestions.length === 0) {
      setActiveQuestions([...initialQuestions]);
    }
  }, [isOpen, initialQuestions]);

  // Handle auto-reset countdown when quiz is finished
  useEffect(() => {
    if (quizFinished && !isTimerPaused && autoResetTimer > 0) {
      timerRef.current = setTimeout(() => {
        setAutoResetTimer((prev) => prev - 1);
      }, 1000);
    } else if (quizFinished && autoResetTimer === 0) {
      // Countdown expired: Auto-reset quiz!
      handleAutoResetTrigger();
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [quizFinished, autoResetTimer, isTimerPaused]);

  if (!isOpen) return null;

  const currentQ = activeQuestions[currentIndex] || activeQuestions[0] || initialQuestions[0];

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

  const handleNext = () => {
    setShowHint(false);
    setSelectedOption(null);
    setIsAnswered(false);

    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      setAutoResetTimer(8); // Start 8-second countdown to auto-reset
      setIsTimerPaused(false);
      // Trigger joyful celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      sounds.playSuccessSound();
    }
  };

  // Reset quiz state to fresh start (with optional question shuffling)
  const restartQuiz = (shuffle = true) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (shuffle) {
      // Shuffle question order so each attempt feels fresh
      const shuffled = [...initialQuestions].sort(() => Math.random() - 0.5);
      setActiveQuestions(shuffled);
    }

    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowHint(false);
    setScore(0);
    setQuizFinished(false);
    setHonestyPledged(false);
    setAutoResetTimer(8);
    setIsTimerPaused(false);
  };

  // Called when auto-reset countdown hits 0
  const handleAutoResetTrigger = () => {
    // Award stars automatically if not claimed yet
    const earnedStars = score * 10 + 10;
    onCompleteQuiz(earnedStars);
    sounds.playStarChime();
    
    // Automatically reset state for the next run
    restartQuiz(true);
  };

  // Called when student clicks "Klaim Bintang & Selesai"
  const handleFinishAndClaim = () => {
    const earnedStars = score * 10 + 10;
    onCompleteQuiz(earnedStars);
    sounds.playStarChime();

    // Automatically reset the quiz so the next time it opens, it's 100% fresh!
    restartQuiz(true);
    onClose();
  };

  // When user clicks the 'X' button, reset so it doesn't stay stuck on finished screen
  const handleSafeClose = () => {
    if (quizFinished) {
      restartQuiz(true);
    }
    onClose();
  };

  // Calculate learning analysis / riset hasil
  const totalQuestions = activeQuestions.length || 1;
  const accuracyPercentage = Math.round((score / totalQuestions) * 100);

  let analysisCategory = 'Sangat Mahir';
  let analysisPraise = `Luar biasa, ${studentName}! Kamu memahami seluruh konsep dengan sangat teliti dan mandiri.`;
  if (accuracyPercentage < 60) {
    analysisCategory = 'Perlu Bimbingan Konsep';
    analysisPraise = `Bagus sekali usahamu! Coba ulangi kuis ini untuk memperdalam pemahaman materi ya.`;
  } else if (accuracyPercentage < 100) {
    analysisCategory = 'Mahir & Berkembang';
    analysisPraise = `Hebat, ${studentName}! Hampir semua soal terjawab dengan benar. Pertahankan semangatmu!`;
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
                <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded-full border border-amber-300 hidden sm:inline">
                  Reset Otomatis Aktif ⚡
                </span>
              </div>
              <p className="text-xs text-amber-900/80 font-medium">
                Asah pemahaman dengan riang gembira & jujur!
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
              
              {/* Auto-Reset Countdown Banner */}
              <div className="bg-amber-100/80 border-2 border-amber-300 rounded-2xl p-3.5 flex items-center justify-between text-xs text-amber-950 shadow-2xs">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-700 animate-spin" style={{ animationDuration: '4s' }} />
                  <span className="font-bold">
                    🔄 Reset Otomatis: Kuis akan direset dalam <span className="text-amber-800 text-sm font-extrabold">{autoResetTimer}</span> detik
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsTimerPaused(!isTimerPaused)}
                    className="p-1 px-2 rounded-lg bg-white/70 hover:bg-white text-slate-700 font-bold flex items-center gap-1 transition-colors"
                    title={isTimerPaused ? 'Lanjutkan Timer' : 'Jeda Timer'}
                  >
                    {isTimerPaused ? <Play className="w-3 h-3 text-emerald-600" /> : <Pause className="w-3 h-3 text-slate-600" />}
                    <span className="text-[10px]">{isTimerPaused ? 'Lanjut' : 'Jeda'}</span>
                  </button>

                  <button
                    onClick={() => handleAutoResetTrigger()}
                    className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-[10px] shadow-2xs transition-colors"
                  >
                    Reset Sekarang
                  </button>
                </div>
              </div>

              {/* Celebration Trophy */}
              <div className="w-20 h-20 bg-amber-100 rounded-3xl mx-auto flex items-center justify-center text-4xl border-2 border-amber-300 shadow-md">
                🏆
              </div>

              <div>
                <h3 className="font-display font-extrabold text-2xl text-slate-800">
                  Luar Biasa, {studentName}!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1">
                  Kamu telah menuntaskan petualangan kuis ceria dengan penuh semangat!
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

              {/* Character Value & Honesty Pledge */}
              <div className="max-w-lg mx-auto bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-left">
                <div className="flex items-center gap-2 mb-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-xs text-emerald-900">
                    Refleksi Karakter Pelajar Mulia
                  </span>
                </div>
                <label className="flex items-center gap-2.5 cursor-pointer bg-white p-2.5 rounded-xl border border-emerald-200">
                  <input
                    type="checkbox"
                    checked={honestyPledged}
                    onChange={(e) => {
                      setHonestyPledged(e.target.checked);
                      if (e.target.checked) sounds.playStarChime();
                    }}
                    className="w-4 h-4 text-emerald-600 rounded-sm focus:ring-emerald-500"
                  />
                  <span className="text-xs font-bold text-slate-700">
                    Saya berjanji menjawab dengan jujur dan berpikir mandiri! 🌟
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => restartQuiz(true)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-slate-300 font-bold text-xs text-slate-700 hover:bg-slate-100 transition-colors shadow-2xs"
                  title="Acak soal baru & reset sekarang"
                >
                  <Shuffle className="w-3.5 h-3.5 text-slate-500" />
                  <span>Reset & Soal Baru</span>
                </button>

                <button
                  onClick={handleFinishAndClaim}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95"
                >
                  <Award className="w-4 h-4" />
                  <span>Klaim Bintang & Selesai (Reset)</span>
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
              <span>{currentIndex + 1 < activeQuestions.length ? 'Soal Berikutnya' : 'Lihat Hasil & Riset Kuis'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
