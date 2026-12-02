import React, { useState } from 'react';
import { Sparkles, Volume2, Smile, Star, Heart } from 'lucide-react';
import { speakText, stopSpeaking } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';

interface MascotBannerProps {
  studentName: string;
  grade: number;
  streakDays: number;
  onOpenTutor: () => void;
  onOpenQuiz: () => void;
}

export const MascotBanner: React.FC<MascotBannerProps> = ({
  studentName,
  grade,
  streakDays,
  onOpenTutor,
  onOpenQuiz,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentMascotMood, setCurrentMascotMood] = useState<'happy' | 'cheer' | 'wink'>('happy');

  const greetingMessage = `Halo ${studentName}! Selamat datang kembali di Bimbel Matematika Kelas Pintar. Hebat sekali, kamu sudah berlatih selama ${streakDays} hari berturut-turut! Yuk, ikuti jadwal les Matematika, kerjakan Try Out Numerasi, dan pecahkan soal cerita hari ini!`;

  const handleSpeak = () => {
    sounds.playStarChime();
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      setCurrentMascotMood('cheer');
      speakText(greetingMessage, () => {
        setIsSpeaking(false);
        setCurrentMascotMood('happy');
      });
    }
  };

  return (
    <div className="relative overflow-hidden bg-linear-to-r from-amber-300 via-orange-300 to-amber-200 rounded-3xl p-6 sm:p-8 border border-amber-300/70 shadow-lg shadow-amber-200/40">
      {/* Decorative background shapes */}
      <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/20 rounded-full blur-xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-amber-400/20 rounded-full blur-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
        {/* Mascot & Greeting */}
        <div className="flex items-center gap-5 w-full md:w-auto">
          {/* Animated Mascot Character */}
          <div 
            onClick={() => {
              sounds.playStarChime();
              setCurrentMascotMood(currentMascotMood === 'happy' ? 'wink' : 'cheer');
            }}
            className="group relative cursor-pointer select-none"
            title="Klik Si Kiki Bintang Cerdik!"
          >
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-linear-to-b from-yellow-300 to-amber-400 border-4 border-white flex flex-col items-center justify-center shadow-md transform group-hover:scale-105 group-hover:-rotate-3 transition-all animate-bounce-slow">
              <div className="text-4xl sm:text-5xl drop-shadow-sm">
                {currentMascotMood === 'happy' ? '⭐' : currentMascotMood === 'cheer' ? '🌟' : '✨'}
              </div>
              <span className="font-display font-extrabold text-[11px] text-amber-950 mt-1">
                Kiki si Bintang
              </span>
            </div>
            <div className="absolute -top-2 -right-2 bg-emerald-500 text-white rounded-full p-1.5 shadow-md">
              <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
          </div>

          {/* Speech Bubble */}
          <div className="flex-1 bg-white/90 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/80 shadow-sm relative">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                <Smile className="w-4 h-4 text-amber-600" />
                Teman Belajar Ceria
              </span>
              <button
                onClick={handleSpeak}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  isSpeaking
                    ? 'bg-amber-500 text-white animate-pulse'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{isSpeaking ? 'Mendengarkan...' : 'Dengarkan Kiki'}</span>
              </button>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold text-slate-800">
              Assalamu'alaikum & Semangat Pagi, {studentName}! 🎒
            </h2>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              Hari ini di Bimbel Matematika MI & SD, ayo cek jadwal les, kerjakan Try Out Numerasi HOTS, dan berlatih soal cerita dengan ceria!
            </p>
          </div>
        </div>

        {/* Action Quick Launch Buttons */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full md:w-auto">
          <button
            onClick={() => {
              sounds.playClueSound();
              onOpenTutor();
            }}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-white hover:bg-amber-50 text-amber-900 border-2 border-amber-400 font-bold px-4 py-3 rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <span className="text-lg">🤖</span>
            <div className="text-left">
              <div className="text-xs text-amber-700 font-medium">Ada PR Sulit?</div>
              <div className="text-sm font-extrabold leading-tight">Tanya Sahabat Pintar</div>
            </div>
          </button>

          <button
            onClick={() => {
              sounds.playStarChime();
              onOpenQuiz();
            }}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-linear-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-5 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <Star className="w-5 h-5 fill-amber-200 text-amber-100" />
            <div className="text-left">
              <div className="text-xs text-orange-100 font-medium">Uji Pemahaman</div>
              <div className="text-sm font-extrabold leading-tight">Mulai Kuis Ceria</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
