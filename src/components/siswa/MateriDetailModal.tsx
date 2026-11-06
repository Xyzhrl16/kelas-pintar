import React, { useState } from 'react';
import { CurriculumTopic } from '../../types';
import { 
  X, 
  Volume2, 
  Sparkles, 
  CheckCircle2, 
  Heart, 
  Lightbulb, 
  BookOpen, 
  Printer, 
  FileText, 
  ClipboardList, 
  CheckSquare,
  Compass,
  Smile,
  Download
} from 'lucide-react';
import { speakText, stopSpeaking } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';
import { getModulPembelajaran } from '../../data/mockCurriculum';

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
  const [activeTab, setActiveTab] = useState<'modul' | 'lkpd' | 'ringkasan' | 'refleksi'>('modul');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lkpdDone, setLkpdDone] = useState(false);

  if (!topic) return null;

  const modul = getModulPembelajaran(topic);

  const handleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      let textToRead = '';
      if (activeTab === 'modul') {
        textToRead = `Modul Pembelajaran: ${topic.title}. Capaian Pembelajaran: ${modul.capaianPembelajaran}. ${modul.materiPokok.map((m) => `${m.subJudul}. ${m.uraian}`).join('. ')}`;
      } else if (activeTab === 'lkpd') {
        textToRead = `Lembar Kerja Peserta Didik: ${modul.aktivitasLKPD.judulAktivitas}. Alat dan bahan: ${modul.aktivitasLKPD.alatBahan}. Langkah kerja: ${modul.aktivitasLKPD.langkahKerja.join('. ')}.`;
      } else {
        textToRead = `${topic.title}. ${topic.summary}. Analogi ceria: ${topic.visualAnalogy}. Contoh nyata di kehidupan kita: ${topic.realWorldExample}. Nilai karakter terpuji: ${topic.characterValue}.`;
      }
      speakText(textToRead, () => setIsSpeaking(false));
    }
  };

  const handlePrint = () => {
    sounds.playStarChime();
    window.print();
  };

  const handleMarkComplete = () => {
    sounds.playStarChime();
    onComplete(topic.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className={`p-5 sm:p-6 bg-linear-to-r ${topic.color} text-white flex items-start justify-between shrink-0`}>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="bg-white/20 backdrop-blur-xs text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                {topic.subject}
              </span>
              <span className="bg-white/20 backdrop-blur-xs text-white text-xs px-2.5 py-0.5 rounded-full font-bold">
                {topic.phase} (Kelas {topic.grade})
              </span>
              <span className="bg-amber-300 text-amber-950 text-[10px] uppercase px-2 py-0.5 rounded-md font-extrabold shadow-2xs">
                Modul Ajar Terpadu
              </span>
            </div>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl leading-tight">
              {topic.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Audio Voice Narration */}
            <button
              onClick={handleSpeak}
              className={`p-2.5 rounded-2xl transition-all cursor-pointer ${
                isSpeaking
                  ? 'bg-white text-amber-600 animate-pulse shadow-md scale-105'
                  : 'bg-white/20 hover:bg-white/30 text-white'
              }`}
              title={isSpeaking ? 'Hentikan Suara' : 'Dengarkan Modul dengan Suara Ramah Anak'}
            >
              <Volume2 className="w-5 h-5" />
            </button>

            {/* Print / Download PDF */}
            <button
              onClick={handlePrint}
              className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer"
              title="Cetak Lembar Modul Pembelajaran / Simpan PDF"
            >
              <Printer className="w-5 h-5" />
            </button>

            {/* Close */}
            <button
              onClick={() => {
                stopSpeaking();
                onClose();
              }}
              className="p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white transition-all cursor-pointer"
              title="Tutup Jendela"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher for Modul Sections */}
        <div className="flex items-center gap-1 bg-slate-100 p-2 border-b border-slate-200 overflow-x-auto shrink-0">
          <button
            onClick={() => {
              setActiveTab('modul');
              sounds.playClueSound();
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'modul'
                ? 'bg-white text-teal-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <BookOpen className="w-4 h-4 text-teal-600" />
            <span>📖 Modul Pembelajaran</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('lkpd');
              sounds.playClueSound();
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'lkpd'
                ? 'bg-white text-amber-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <ClipboardList className="w-4 h-4 text-amber-600" />
            <span>📝 Lembar Kerja (LKPD)</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('ringkasan');
              sounds.playClueSound();
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'ringkasan'
                ? 'bg-white text-orange-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span>🌟 Ringkasan Ceria</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('refleksi');
              sounds.playClueSound();
            }}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'refleksi'
                ? 'bg-white text-rose-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
            }`}
          >
            <Heart className="w-4 h-4 text-rose-500" />
            <span>💡 Rangkuman & Karakter</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          
          {/* ================= TAB 1: MODUL PEMBELAJARAN LENGKAP ================= */}
          {activeTab === 'modul' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              
              {/* Capaian & Tujuan Pembelajaran Card */}
              <div className="bg-teal-50 border-2 border-teal-200/80 rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2 text-teal-900 font-display font-extrabold text-sm sm:text-base">
                  <span className="text-xl">🎯</span>
                  <h4>Capaian & Tujuan Pembelajaran (Kurikulum Merdeka)</h4>
                </div>
                
                <p className="text-xs sm:text-sm text-teal-950 font-medium leading-relaxed mb-3">
                  <strong>Capaian Pembelajaran (CP):</strong> {modul.capaianPembelajaran}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-teal-200/60">
                  <span className="text-xs font-bold text-teal-800 uppercase tracking-wider block">
                    Tujuan Pembelajaran Khusus:
                  </span>
                  {modul.tujuanPembelajaran.map((tp, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-teal-900 font-medium">
                      <span className="w-4 h-4 rounded-full bg-teal-200 text-teal-800 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{tp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-Bab Materi Pokok */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-slate-800 font-display font-bold text-base sm:text-lg">
                  <FileText className="w-5 h-5 text-teal-600" />
                  <h4>Uraian Materi Pembelajaran Pokok</h4>
                </div>

                {modul.materiPokok.map((bab, bIdx) => (
                  <div key={bIdx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                    <h5 className="font-display font-bold text-base text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-2 text-teal-800">
                      <span>{bab.subJudul}</span>
                    </h5>
                    
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                      {bab.uraian}
                    </p>

                    {bab.contohKasus && (
                      <div className="p-3 bg-amber-50/80 border border-amber-200 rounded-xl text-xs text-amber-950 font-medium leading-relaxed">
                        <strong className="text-amber-800 font-bold block mb-1">🔍 Contoh Kasus Konkret:</strong>
                        {bab.contohKasus}
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* ================= TAB 2: LEMBAR KERJA (LKPD) ================= */}
          {activeTab === 'lkpd' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              
              <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                    Aktivitas Praktik Mandiri / Kelompok
                  </span>
                  <span className="text-xs font-semibold text-amber-700">
                    Fase Belajar Interaktif
                  </span>
                </div>

                <h4 className="font-display font-extrabold text-lg sm:text-xl text-amber-950 mb-2">
                  {modul.aktivitasLKPD.judulAktivitas}
                </h4>

                <div className="p-3 bg-white/80 rounded-xl border border-amber-200/80 text-xs sm:text-sm text-slate-700 font-medium mb-4">
                  <strong className="text-amber-900 block mb-0.5">🛠️ Alat & Bahan yang Dibutuhkan:</strong>
                  {modul.aktivitasLKPD.alatBahan}
                </div>

                <div className="space-y-2 mb-4">
                  <strong className="text-xs font-bold text-amber-900 uppercase tracking-wider block">
                    📋 Petunjuk Langkah Kerja:
                  </strong>
                  {modul.aktivitasLKPD.langkahKerja.map((langkah, lIdx) => (
                    <div key={lIdx} className="flex items-start gap-3 bg-white p-3 rounded-xl border border-amber-100 text-xs sm:text-sm text-slate-700 font-medium">
                      <span className="w-6 h-6 rounded-lg bg-amber-200 text-amber-900 flex items-center justify-center font-bold text-xs shrink-0">
                        {lIdx + 1}
                      </span>
                      <span>{langkah}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-white rounded-xl border-2 border-amber-300">
                  <strong className="text-xs sm:text-sm font-bold text-slate-800 block mb-1">
                    ❓ Pertanyaan Refleksi & Penyelidikan:
                  </strong>
                  <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed mb-3">
                    "{modul.aktivitasLKPD.pertanyaanRefleksi}"
                  </p>

                  <button
                    onClick={() => {
                      sounds.playStarChime();
                      setLkpdDone(true);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                      lkpdDone
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 hover:bg-amber-600 text-white shadow-xs'
                    }`}
                  >
                    <CheckSquare className="w-4 h-4" />
                    <span>{lkpdDone ? 'Tuntas Melakukan Aktivitas LKPD! ⭐' : 'Tandai Telah Mencoba Aktivitas Ini'}</span>
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* ================= TAB 3: RINGKASAN CERIA ================= */}
          {activeTab === 'ringkasan' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Summary Box */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Intisari Materi Ceria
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

              {/* Fun Fact */}
              <div className="p-4 bg-sky-50 border border-sky-200 rounded-2xl flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-sky-900 uppercase tracking-wider mb-0.5">
                    Tahukah Kamu? (Fakta Sains/Bahasa Ajaib)
                  </div>
                  <p className="text-xs sm:text-sm text-sky-800 font-medium">
                    {topic.funFact}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 4: RANGKUMAN & KARAKTER ================= */}
          {activeTab === 'refleksi' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                <h4 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  <span>Poin-Poin Rangkuman Inti</span>
                </h4>
                
                <div className="space-y-2">
                  {modul.rangkumanInti.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                      <span className="text-teal-600 font-bold">✓</span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Character Value */}
              <div className="p-5 bg-rose-50 border-2 border-rose-200 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-rose-950 font-display font-bold text-base">
                  <Heart className="w-5 h-5 text-rose-600" />
                  <span>Penanaman Budi Pekerti & Akhlak Mulia</span>
                </div>
                <p className="text-xs sm:text-sm text-rose-900 font-medium leading-relaxed">
                  "{modul.refleksiKarakter}"
                </p>
              </div>

            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <button
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="w-full sm:w-auto px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-800 transition-colors cursor-pointer"
          >
            Tutup Modul
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={handlePrint}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Modul</span>
            </button>

            <button
              onClick={handleMarkComplete}
              disabled={isCompleted}
              className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? 'Modul Tuntas Dipelajari ⭐' : 'Tandai Selesai (+15 Bintang) ⭐'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

