import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { TryOutPackage, TryOutResult } from '../../types';
import { sounds } from '../../utils/soundEffects';
import {
  X,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Award,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  BookOpenCheck,
  Send
} from 'lucide-react';

interface TryOutModalProps {
  tryOutPackage: TryOutPackage | null;
  onClose: () => void;
  studentName: string;
  onCompleteTryOut: (result: TryOutResult, earnedStars: number) => void;
}

export const TryOutModal: React.FC<TryOutModalProps> = ({
  tryOutPackage,
  onClose,
  studentName,
  onCompleteTryOut,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showHintMap, setShowHintMap] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [honestyChecked, setHonestyChecked] = useState(true);
  const [confirmExit, setConfirmExit] = useState(false);
  const startTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    if (tryOutPackage) {
      setCurrentIndex(0);
      setAnswers({});
      setShowHintMap({});
      setSecondsLeft(tryOutPackage.durationMinutes * 60);
      setIsSubmitted(false);
      setConfirmExit(false);
      startTimeRef.current = Date.now();
    }
  }, [tryOutPackage]);

  useEffect(() => {
    if (!tryOutPackage || isSubmitted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [tryOutPackage, isSubmitted]);

  if (!tryOutPackage) return null;

  const questions = tryOutPackage.questions;
  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIdx: number) => {
    if (isSubmitted) return;
    sounds.playPop();
    setAnswers((prev) => ({ ...prev, [currentIndex]: optionIdx }));
  };

  const handleToggleHint = () => {
    sounds.playClueSound();
    setShowHintMap((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  const handleSubmit = (autoTimeout = false) => {
    if (isSubmitted) return;
    const elapsedSeconds = Math.max(
      15,
      Math.round((Date.now() - startTimeRef.current) / 1000)
    );

    let correctCount = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) {
        correctCount += 1;
      }
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const earnedStars = score >= 80 ? 25 : score >= 50 ? 15 : 10;

    setIsSubmitted(true);
    if (score >= 75) {
      sounds.playSuccessSound();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } else {
      sounds.playStarChime();
    }

    const result: TryOutResult = {
      id: `to-res-${Date.now()}`,
      packageId: tryOutPackage.id,
      packageTitle: tryOutPackage.title,
      subject: tryOutPackage.subject,
      score,
      correctCount,
      totalCount: questions.length,
      date: autoTimeout ? 'Baru saja (Waktu Habis)' : 'Baru saja',
      durationSeconds: elapsedSeconds,
    };

    onCompleteTryOut(result, earnedStars);
  };

  const computeFinalStats = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) correct += 1;
    });
    const score = Math.round((correct / questions.length) * 100);
    const stars = score >= 80 ? 25 : score >= 50 ? 15 : 10;
    return { correct, score, stars };
  };

  const { correct, score, stars } = computeFinalStats();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-xs p-3 sm:p-5 animate-in fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border-2 border-amber-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-linear-to-r from-teal-700 via-teal-800 to-emerald-800 px-5 sm:px-7 py-4 text-white flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-semibold text-teal-200 flex items-center gap-2">
              <span>{tryOutPackage.category}</span>
              <span aria-hidden="true">·</span>
              <span>{tryOutPackage.subject}</span>
            </div>
            <h3 className="font-display font-bold text-base sm:text-xl truncate">
              {tryOutPackage.title}
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {!isSubmitted && (
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-bold text-sm border ${
                  secondsLeft < 60
                    ? 'bg-rose-500/30 border-rose-300 text-rose-100 animate-pulse'
                    : 'bg-white/15 border-white/25 text-white'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTime(secondsLeft)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                if (isSubmitted) {
                  onClose();
                } else {
                  setConfirmExit(true);
                }
              }}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
              aria-label="Tutup Try Out"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Exit confirmation bar */}
        {confirmExit && !isSubmitted && (
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-bold text-amber-900">
              Try Out belum dikumpulkan, {studentName}. Yakin ingin keluar sekarang?
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                Lanjutkan Try Out
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Keluar
              </button>
            </div>
          </div>
        )}

        {/* Body */}
        {!isSubmitted ? (
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* Honesty Pact & Progress */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <label className="flex items-center gap-2 text-xs font-semibold text-emerald-800 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={honestyChecked}
                  onChange={(e) => setHonestyChecked(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Janji Kejujuran Bimbel: Aku mengerjakan soal ini dengan kemampuanku sendiri.</span>
              </label>
              <span className="text-xs font-bold text-slate-500">
                Terjawab {answeredCount} dari {questions.length} soal
              </span>
            </div>

            {/* Number Navigator */}
            <div className="flex flex-wrap items-center gap-2">
              {questions.map((q, idx) => {
                const isSelected = idx === currentIndex;
                const isDone = answers[idx] !== undefined;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-9 h-9 rounded-xl font-bold text-xs transition-all border ${
                      isSelected
                        ? 'bg-teal-700 text-white border-teal-800 shadow-sm scale-105'
                        : isDone
                        ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Question Card */}
            <div className="bg-amber-50/40 border-2 border-amber-200/80 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-teal-800">
                  Soal Nomor {currentIndex + 1} dari {questions.length}
                </span>
                <button
                  type="button"
                  onClick={handleToggleHint}
                  className="flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-xl transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showHintMap[currentIndex] ? 'Tutup Petunjuk' : 'Petunjuk Kakak Tentor'}</span>
                </button>
              </div>

              <p className="text-base sm:text-lg font-display font-bold text-slate-800 leading-relaxed">
                {currentQ.question}
              </p>

              {showHintMap[currentIndex] && (
                <div className="p-3.5 bg-white border border-amber-300 rounded-xl text-xs sm:text-sm text-amber-900 font-medium animate-in fade-in">
                  <strong className="block text-amber-700 mb-0.5">💡 Petunjuk Bertahap (Bukan Jawaban Langsung):</strong>
                  {currentQ.hint}
                </div>
              )}

              {/* Options */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt, oIdx) => {
                  const isPicked = answers[currentIndex] === oIdx;
                  const letter = String.fromCharCode(65 + oIdx);
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelectOption(oIdx)}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex items-center gap-3 ${
                        isPicked
                          ? 'bg-teal-50 border-teal-600 text-teal-950 shadow-xs'
                          : 'bg-white border-slate-200 hover:border-amber-300 text-slate-700'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                          isPicked
                            ? 'bg-teal-700 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="text-sm sm:text-base font-semibold leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentIndex((p) => Math.max(0, p - 1))}
                  disabled={currentIndex === 0}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 disabled:opacity-40 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentIndex((p) => Math.min(questions.length - 1, p + 1))}
                  disabled={currentIndex === questions.length - 1}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 disabled:opacity-40 flex items-center gap-1.5"
                >
                  <span>Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleSubmit(false)}
                disabled={!honestyChecked}
                className="px-6 py-3 rounded-2xl bg-linear-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>Kumpulkan & Lihat Pembahasan ({answeredCount}/{questions.length})</span>
              </button>
            </div>
          </div>
        ) : (
          /* Result & Pembahasan View */
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* Score Summary Card */}
            <div className="bg-linear-to-r from-amber-50 via-orange-50 to-emerald-50 border-2 border-amber-300 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-center md:text-left">
                <div className="w-20 h-20 rounded-3xl bg-amber-400 text-amber-950 flex flex-col items-center justify-center shadow-md shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Nilai</span>
                  <span className="font-display font-extrabold text-3xl leading-none">{score}</span>
                </div>
                <div>
                  <h4 className="font-display font-extrabold text-xl text-slate-800">
                    {score >= 80
                      ? `MasyaAllah, Nilai Try Out ${studentName} Sangat Memuaskan!`
                      : score >= 60
                      ? `Hebat ${studentName}! Sedikit Lagi Menuju Nilai Sempurna!`
                      : `Terima Kasih Sudah Berusaha Jujur, ${studentName}!`}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                    Kamu menjawab benar <strong>{correct}</strong> dari <strong>{questions.length}</strong> soal · Nilai otomatis tersimpan di Rapor Bimbel & Ruang Orang Tua.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-2xl border border-amber-300 shadow-xs shrink-0">
                <Award className="w-6 h-6 text-amber-500" />
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Hadiah Usaha</div>
                  <div className="font-display font-extrabold text-base text-amber-800">
                    +{stars} Bintang ⭐
                  </div>
                </div>
              </div>
            </div>

            {/* Pembahasan Lengkap Kakak Tentor */}
            <div className="space-y-4">
              <h5 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                <BookOpenCheck className="w-5 h-5 text-teal-600" />
                <span>Pembahasan Lengkap dari Kakak Tentor</span>
              </h5>

              {questions.map((q, idx) => {
                const userAns = answers[idx];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`p-4 sm:p-5 rounded-2xl border-2 space-y-2.5 ${
                      isCorrect
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : 'bg-rose-50/40 border-rose-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-xs font-extrabold text-slate-700">
                        Soal {idx + 1}
                      </span>
                      {isCorrect ? (
                        <span className="flex items-center gap-1 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          Jawaban Tepat
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs font-bold text-rose-700">
                          <XCircle className="w-4 h-4" />
                          Perlu Diperbaiki
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-bold text-slate-800">{q.question}</p>

                    <div className="text-xs space-y-1">
                      <p className="text-slate-600">
                        Jawaban Kamu:{' '}
                        <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                          {userAns !== undefined ? q.options[userAns] : 'Belum dijawab'}
                        </strong>
                      </p>
                      {!isCorrect && (
                        <p className="text-emerald-800">
                          Jawaban Tepat: <strong>{q.options[q.correctIndex]}</strong>
                        </p>
                      )}
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 text-xs text-slate-700 leading-relaxed font-medium">
                      <strong className="text-teal-800">Pembahasan Kakak Tentor: </strong>
                      {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm transition-colors"
              >
                Kembali ke Ruang Bimbel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
