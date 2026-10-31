import React, { useState } from 'react';
import { X, Send, Sparkles, Volume2, ShieldCheck, HelpCircle, Lightbulb, CheckCircle2, RotateCcw } from 'lucide-react';
import { speakText, stopSpeaking } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';

interface ScaffoldingTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  grade: number;
}

interface ChatMessage {
  sender: 'student' | 'tutor';
  text: string;
  hintStage?: number;
}

export const ScaffoldingTutorModal: React.FC<ScaffoldingTutorModalProps> = ({
  isOpen,
  onClose,
  studentName,
  grade,
}) => {
  const [question, setQuestion] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Matematika Ceria');
  const [hintStage, setHintStage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'tutor',
      text: `Assalamu'alaikum ${studentName}! ⭐ Aku Kiki, Sahabat Pintar belajarmu! Kalau ada soal latihan atau PR yang membuatmu bingung, ceritakan padaku ya. Ingat, aku tidak akan memberi contekan jawaban langsung, tapi aku akan menemanimu mencari petunjuk langkah demi langkah sampai kamu bisa sendiri! Kamu pasti bisa! 🚀`,
      hintStage: 0,
    },
  ]);

  if (!isOpen) return null;

  const quickPrompts = [
    'Bagaimana cara menjumlahkan pecahan 1/2 + 1/4?',
    'Kenapa tumbuhan butuh cahaya matahari untuk hidup?',
    'Bagaimana menemukan ide pokok dalam cerita dongeng?',
    'Apa contoh gotong royong yang bisa kulakukan di sekolah?'
  ];

  const handleAsk = async (textToAsk?: string, customHintStage?: number) => {
    const query = textToAsk || question;
    if (!query.trim() || loading) return;

    sounds.playClueSound();
    const stage = customHintStage !== undefined ? customHintStage : hintStage;

    // Add student message if new
    if (!textToAsk || textToAsk === question) {
      setMessages((prev) => [...prev, { sender: 'student', text: query }]);
      setQuestion('');
    }

    setLoading(true);

    try {
      const response = await fetch('/api/ai/scaffolding-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: query,
          subject: selectedSubject,
          gradeLevel: grade,
          studentName,
          hintCount: stage,
        }),
      });

      const data = await response.json();
      if (data.success && data.response) {
        sounds.playStarChime();
        setMessages((prev) => [
          ...prev,
          {
            sender: 'tutor',
            text: data.response,
            hintStage: stage,
          },
        ]);
        setHintStage((prev) => Math.min(prev + 1, 3));
      } else {
        throw new Error('Gagal');
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'tutor',
          text: `Wah, ada sedikit gelombang di angkasa! Tapi tenang ya ${studentName}, coba bayangkan konsep dasarnya: jika kamu membagi kue menjadi potongan-potongan kecil yang sama rata, apa langkah pertamamu? Coba diskusikan dengan guru atau orang tua juga ya! 🌟`,
          hintStage: stage,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = (text: string, index: number) => {
    if (speakingIndex === index) {
      stopSpeaking();
      setSpeakingIndex(null);
    } else {
      setSpeakingIndex(index);
      speakText(text, () => setSpeakingIndex(null));
    }
  };

  const resetChat = () => {
    stopSpeaking();
    setSpeakingIndex(null);
    setHintStage(1);
    setMessages([
      {
        sender: 'tutor',
        text: `Siap memulai petualangan baru, ${studentName}! Tuliskan topik atau soal latihan yang ingin kita bedah bersama ya! ✨`,
        hintStage: 0,
      },
    ]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border-4 border-amber-300 flex flex-col max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="bg-linear-to-r from-amber-400 via-orange-400 to-amber-300 p-4 sm:p-5 flex items-center justify-between text-amber-950">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-2xl">
              ⭐
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-xl text-amber-950">
                  Tanya Sahabat Pintar
                </h3>
                <span className="bg-amber-100 text-amber-900 text-xs px-2.5 py-0.5 rounded-full font-bold border border-amber-300">
                  Bimbingan Bertahap (Scaffolding)
                </span>
              </div>
              <p className="text-xs text-amber-900/80 font-medium">
                Teman belajar suportif untuk siswa MI & SD Kelas {grade}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={resetChat}
              className="p-2 rounded-xl bg-white/40 hover:bg-white/70 text-amber-950 transition-colors"
              title="Mulai Ulang Percakapan"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              className="p-2 rounded-xl bg-white/40 hover:bg-white/70 text-amber-950 transition-colors"
              title="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Safety & Honor Pledge Banner */}
        <div className="bg-emerald-50 px-4 py-2 border-b border-emerald-100 flex items-center justify-between text-xs text-emerald-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">
              Prinsip Belajar Cerdas: Teman Belajar tidak memberikan jawaban instan, tetapi menuntun dengan petunjuk agar kamu paham seutuhnya!
            </span>
          </div>
          <span className="hidden sm:inline font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-md">
            Nilai Kejujuran 🌟
          </span>
        </div>

        {/* Subject Filter Bar */}
        <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center gap-2 overflow-x-auto text-xs">
          <span className="text-slate-500 font-bold shrink-0">Mata Pelajaran:</span>
          {['Matematika Ceria', 'IPAS Petualang Alam', 'Bahasa Indonesia', 'PAI & Budi Pekerti', 'Pendidikan Pancasila'].map((subj) => (
            <button
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={`px-3 py-1 rounded-xl font-bold whitespace-nowrap transition-colors ${
                selectedSubject === subj
                  ? 'bg-amber-400 text-amber-950 shadow-2xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-amber-50/20">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                msg.sender === 'student' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 text-xl shadow-xs ${
                  msg.sender === 'student'
                    ? 'bg-amber-400 text-amber-950'
                    : 'bg-linear-to-b from-yellow-300 to-amber-400 text-white border-2 border-white'
                }`}
              >
                {msg.sender === 'student' ? '👧' : '⭐'}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-[85%] rounded-3xl p-4 sm:p-5 shadow-xs relative ${
                  msg.sender === 'student'
                    ? 'bg-amber-500 text-white rounded-tr-none'
                    : 'bg-white border-2 border-amber-200/70 text-slate-800 rounded-tl-none'
                }`}
              >
                {/* Header for tutor hints */}
                {msg.sender === 'tutor' && msg.hintStage && msg.hintStage > 0 ? (
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-amber-100 text-xs font-bold text-amber-800">
                    <span className="flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                      Petunjuk Bertahap {msg.hintStage} dari 3
                    </span>
                    <button
                      onClick={() => handleSpeak(msg.text, idx)}
                      className={`flex items-center gap-1 px-2 py-0.5 rounded-md font-semibold transition-colors ${
                        speakingIndex === idx
                          ? 'bg-amber-500 text-white'
                          : 'bg-amber-50 hover:bg-amber-100 text-amber-900'
                      }`}
                      title="Bacakan dengan suara"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span className="text-[10px]">{speakingIndex === idx ? 'Hentikan' : 'Bacakan'}</span>
                    </button>
                  </div>
                ) : null}

                <div className="text-sm sm:text-base leading-relaxed whitespace-pre-line font-medium">
                  {msg.text}
                </div>

                {/* Scaffolding Next Step Prompt Buttons */}
                {msg.sender === 'tutor' && msg.hintStage && msg.hintStage < 3 && idx === messages.length - 1 && (
                  <div className="mt-4 pt-3 border-t border-amber-100 flex flex-wrap gap-2">
                    <button
                      onClick={() => handleAsk('Aku masih sedikit bingung, boleh beri petunjuk berikutnya?', msg.hintStage! + 1)}
                      className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
                      Beri Petunjuk Tahap {msg.hintStage + 1}
                    </button>
                    <button
                      onClick={() => {
                        sounds.playSuccessSound();
                        setMessages((prev) => [
                          ...prev,
                          {
                            sender: 'student',
                            text: 'Alhamdulillah, aku sudah mulai paham konsepnya!',
                          },
                          {
                            sender: 'tutor',
                            text: `Luar biasa, ${studentName}! 🎉 Rasa ingin tahu dan ketekunanmu patut diacungi jempol. Kamu anak yang pantang menyerah! Coba selesaikan langkah akhirnya ya! 🌟`,
                            hintStage: 3,
                          },
                        ]);
                      }}
                      className="text-xs bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      Aku Sudah Paham!
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-200 flex items-center justify-center text-xl animate-bounce">
                ⭐
              </div>
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-4 shadow-xs flex items-center gap-2 text-xs font-bold text-amber-900">
                <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
                <span>Kiki sedang meracik petunjuk ceria untukmu...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick prompt suggestions */}
        {messages.length <= 2 && (
          <div className="px-4 py-2 bg-slate-50 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-500 mb-1.5">Contoh pertanyaan yang bisa kamu tanyakan:</p>
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((prompt, pIdx) => (
                <button
                  key={pIdx}
                  onClick={() => {
                    setQuestion(prompt);
                    handleAsk(prompt, 1);
                  }}
                  className="text-xs bg-white hover:bg-amber-50 text-slate-700 border border-slate-200 hover:border-amber-300 px-2.5 py-1 rounded-xl transition-all text-left"
                >
                  "{prompt}"
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={`Tanyakan soal atau konsep yang ingin kamu pahami (${selectedSubject})...`}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-2xl text-sm focus:outline-hidden focus:border-amber-400 focus:bg-white transition-all text-slate-800 placeholder-slate-400"
            />
            <button
              type="submit"
              disabled={!question.trim() || loading}
              className="bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold p-3 rounded-2xl shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          <p className="text-[11px] text-center text-slate-400 mt-2">
            Disusun untuk menumbuhkan kemandirian, penalaran kritis, dan kejujuran siswa MI/SD.
          </p>
        </div>

      </div>
    </div>
  );
};
