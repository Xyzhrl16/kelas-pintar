import React, { useState } from 'react';
import { CurriculumTopic } from '../../types';
import { X, Volume2, Sparkles, CheckCircle2, Heart, Lightbulb, BookOpen } from 'lucide-react';
import { speakText, stopSpeaking } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';

interface MateriDetailModalProps {
  topic: CurriculumTopic | null;
  onClose: () => void;
  isCompleted: boolean;
  onComplete: (topicId: string) => void;
}

export const MateriDetailModal: React.FC<MateriDetailModalProps> = ({
  topic,
  onClose,
  isCompleted,
  onComplete,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!topic) return null;

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const textToRead = `${topic.title}. ${topic.summary}. Analogi ceria: ${topic.visualAnalogy}. Contoh nyata di kehidupan kita: ${topic.realWorldExample}. Nilai karakter terpuji: ${topic.characterValue}.`;
      speakText(textToRead, () => setIsSpeaking(false));
    }
  };

  const handleMarkComplete = () => {
    sounds.playStarChime();
    onComplete(topic.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className={`p-5 sm:p-6 bg-linear-to-r ${topic.color} text-white flex items-start justify-between`}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/20 backdrop-blur-xs text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                {topic.subject}
              </span>
              <span className="bg-white/20 backdrop-blur-xs text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                {topic.phase}
              </span>
            </div>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl leading-tight">
              {topic.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSpeak}
              className={`p-2 rounded-xl transition-colors ${
                isSpeaking
                  ? 'bg-white text-amber-600 animate-pulse'
                  : 'bg-white/20 hover:bg-white/30 text-white'
              }`}
              title={isSpeaking ? 'Hentikan Suara' : 'Bacakan Materi'}
            >
              <Volume2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-amber-50/10">
          
          {/* Summary Box */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Ringkasan Materi Ceria
            </span>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              {topic.summary}
            </p>
          </div>

          {/* Visual Analogy */}
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 sm:p-5">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-2">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              <span>Analogi Seru & Mudah Dipahami:</span>
            </div>
            <p className="text-sm text-amber-950 font-medium leading-relaxed">
              "{topic.visualAnalogy}"
            </p>
          </div>

          {/* Real World Example */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm mb-1.5">
              <BookOpen className="w-4 h-4 text-emerald-600" />
              <span>Contoh di Kehidupan Sehari-hari:</span>
            </div>
            <p className="text-sm text-emerald-800 leading-relaxed font-medium">
              {topic.realWorldExample}
            </p>
          </div>

          {/* Learning Steps */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
              Langkah Penyelidikan Pintar:
            </span>
            <div className="space-y-2">
              {topic.learningSteps.map((step, sIdx) => (
                <div key={sIdx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {sIdx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Character Value & Fun Fact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl">
              <div className="flex items-center gap-1.5 text-rose-900 font-bold text-xs mb-1">
                <Heart className="w-4 h-4 text-rose-600" />
                <span>Nilai Karakter Mulia</span>
              </div>
              <p className="text-xs text-rose-800 font-medium">
                {topic.characterValue}
              </p>
            </div>

            <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-2xl">
              <div className="flex items-center gap-1.5 text-sky-900 font-bold text-xs mb-1">
                <Sparkles className="w-4 h-4 text-sky-600" />
                <span>Tahukah Kamu? (Fakta Seru)</span>
              </div>
              <p className="text-xs text-sky-800 font-medium">
                {topic.funFact}
              </p>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 transition-colors"
          >
            Tutup
          </button>

          <button
            onClick={handleMarkComplete}
            disabled={isCompleted}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-sm shadow-md transition-all active:scale-95 ${
              isCompleted
                ? 'bg-emerald-600 text-white cursor-default'
                : 'bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Sudah Dipelajari ⭐' : 'Tandai Selesai (+15 Bintang) ⭐'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
