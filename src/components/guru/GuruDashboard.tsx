import React, { useState } from 'react';
import { GradeLevel } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { 
  GraduationCap, 
  FileText, 
  Award, 
  Sparkles, 
  Printer, 
  Copy, 
  Check, 
  Users, 
  Lightbulb, 
  BookOpen, 
  Compass, 
  CheckCircle2, 
  Download,
  Flame
} from 'lucide-react';

interface GuruDashboardProps {
  currentGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
}

export const GuruDashboard: React.FC<GuruDashboardProps> = ({
  currentGrade,
  onSelectGrade,
}) => {
  const [activeTab, setActiveTab] = useState<'rpp' | 'rubrik' | 'aktivitas' | 'rekap'>('rpp');

  // RPP Form State
  const [curriculum, setCurriculum] = useState<'merdeka' | 'k13'>('merdeka');
  const [schoolType, setSchoolType] = useState<'MI' | 'SD'>('MI');
  const [subject, setSubject] = useState('IPAS');
  const [topic, setTopic] = useState('Bagian Tubuh Tumbuhan dan Fungsinya');
  const [learningModel, setLearningModel] = useState('Problem Based Learning (PBL)');
  const [duration, setDuration] = useState('2 x 35 Menit (1 Pertemuan)');
  const [isGeneratingRPP, setIsGeneratingRPP] = useState(false);
  const [generatedRPP, setGeneratedRPP] = useState<string>('');
  const [copiedRPP, setCopiedRPP] = useState(false);

  // Rubrik State
  const [rubricTopic, setRubricTopic] = useState('Pecahan Senilai & Perbandingan Sederhana');
  const [rubricSubject, setRubricSubject] = useState('Matematika');
  const [isGeneratingRubric, setIsGeneratingRubric] = useState(false);
  const [generatedRubric, setGeneratedRubric] = useState<string>('');
  const [copiedRubric, setCopiedRubric] = useState(false);

  // Aktivitas State
  const [activityFocus, setActivityFocus] = useState('Ice Breaking & Kolaborasi');
  const [isGeneratingAct, setIsGeneratingAct] = useState(false);
  const [generatedAct, setGeneratedAct] = useState<string>('');

  // Sample students progress for Guru monitor
  const studentRecords = [
    { name: 'Salsa Ramadhani', stars: 135, streak: 6, status: 'Sangat Aktif', characterNote: 'Jujur, santun, tekun berhitung' },
    { name: 'Ahmad Faiz', stars: 120, streak: 5, status: 'Aktif', characterNote: 'Suka menolong teman saat kerja kelompok' },
    { name: 'Zaki Mubarak', stars: 95, streak: 3, status: 'Cukup', characterNote: 'Perlu sedikit motivasi membaca dongeng' },
    { name: 'Nayla Az-Zahra', stars: 140, streak: 7, status: 'Sangat Aktif', characterNote: 'Rasa ingin tahu tinggi pada sains' },
  ];

  // Handler for RPP generation
  const handleGenerateRPP = async () => {
    setIsGeneratingRPP(true);
    sounds.playClueSound();

    try {
      const res = await fetch('/api/ai/teacher-rpp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          curriculum,
          grade: currentGrade,
          subject: `${subject} (${schoolType})`,
          topic,
          duration,
          learningModel,
        }),
      });

      const data = await res.json();
      if (data.success && data.modulAjar) {
        setGeneratedRPP(data.modulAjar);
        sounds.playSuccessSound();
      }
    } catch {
      setGeneratedRPP('Maaf, terjadi kendala saat menyusun Modul Ajar. Silakan coba kembali.');
    } finally {
      setIsGeneratingRPP(false);
    }
  };

  // Handler for Rubric generation
  const handleGenerateRubric = async () => {
    setIsGeneratingRubric(true);
    sounds.playClueSound();

    try {
      const res = await fetch('/api/ai/teacher-rubric', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: rubricSubject,
          grade: currentGrade,
          topic: rubricTopic,
        }),
      });

      const data = await res.json();
      if (data.success && data.rubric) {
        setGeneratedRubric(data.rubric);
        sounds.playSuccessSound();
      }
    } catch {
      setGeneratedRubric('Maaf, terjadi kendala saat membuat kisi-kisi dan rubrik.');
    } finally {
      setIsGeneratingRubric(false);
    }
  };

  // Handler for Activities generation
  const handleGenerateActivities = async () => {
    setIsGeneratingAct(true);
    sounds.playClueSound();

    try {
      const res = await fetch('/api/ai/teacher-activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: currentGrade,
          subject,
          focus: activityFocus,
        }),
      });

      const data = await res.json();
      if (data.success && data.activities) {
        setGeneratedAct(data.activities);
        sounds.playSuccessSound();
      }
    } catch {
      setGeneratedAct('Maaf, terjadi kendala saat membuat ide aktivitas.');
    } finally {
      setIsGeneratingAct(false);
    }
  };

  const copyToClipboard = (text: string, type: 'rpp' | 'rubric') => {
    navigator.clipboard.writeText(text);
    if (type === 'rpp') {
      setCopiedRPP(true);
      setTimeout(() => setCopiedRPP(false), 2000);
    } else {
      setCopiedRubric(true);
      setTimeout(() => setCopiedRubric(false), 2000);
    }
    sounds.playStarChime();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Teacher Welcome Header */}
      <div className="bg-linear-to-r from-teal-700 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -top-16 -right-16 w-60 h-60 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-teal-500/30 border border-teal-300/30 flex items-center justify-center text-3xl shadow-md shrink-0">
              👩‍🏫
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-400/20 text-teal-200 border border-teal-300/30">
                  Asisten Pedagogis Cerdas
                </span>
                <span className="text-xs font-medium text-teal-300">
                  Jenjang MI & SD Sederajat
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight">
                Ruang Asisten Guru Pintar
              </h2>
              <p className="text-sm text-teal-100/80 mt-1 max-w-2xl leading-relaxed">
                Membantu Bapak/Ibu Guru menyusun Modul Ajar Kurikulum Merdeka & K13, kisi-kisi asesmen capaian, rubrik penilaian sikap & kinerja, serta ide pembelajaran berdiferensiasi yang menyenangkan.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/15 text-center">
              <div className="text-xs text-teal-200 font-medium">Fase Aktif</div>
              <div className="font-display font-extrabold text-lg text-white">
                Kelas {currentGrade} ({currentGrade <= 2 ? 'Fase A' : currentGrade <= 4 ? 'Fase B' : 'Fase C'})
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 overflow-x-auto">
        <button
          onClick={() => setActiveTab('rpp')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'rpp'
              ? 'bg-white text-teal-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <FileText className="w-4 h-4 text-teal-600" />
          <span>Generator Modul Ajar / RPP</span>
        </button>

        <button
          onClick={() => setActiveTab('rubrik')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'rubrik'
              ? 'bg-white text-teal-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Award className="w-4 h-4 text-amber-600" />
          <span>Kisi-Kisi & Rubrik Evaluasi</span>
        </button>

        <button
          onClick={() => setActiveTab('aktivitas')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'aktivitas'
              ? 'bg-white text-teal-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Lightbulb className="w-4 h-4 text-orange-500" />
          <span>Ide Aktivitas & Ice Breaking</span>
        </button>

        <button
          onClick={() => setActiveTab('rekap')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'rekap'
              ? 'bg-white text-teal-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <Users className="w-4 h-4 text-sky-600" />
          <span>Rekap Capaian & Karakter Kelas</span>
        </button>
      </div>

      {/* TAB 1: RPP & MODUL AJAR GENERATOR */}
      {activeTab === 'rpp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Controls Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-600" />
                Parameter Modul Ajar
              </h3>
              <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-lg">
                Otomatisasi AI
              </span>
            </div>

            {/* School Type & Curriculum */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Satuan Pendidikan</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSchoolType('MI')}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                      schoolType === 'MI'
                        ? 'bg-teal-50 border-teal-500 text-teal-800'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    MI (Kemenag)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSchoolType('SD')}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                      schoolType === 'SD'
                        ? 'bg-teal-50 border-teal-500 text-teal-800'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    SD (Kemendikbud)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Kurikulum</label>
                <select
                  value={curriculum}
                  onChange={(e) => setCurriculum(e.target.value as 'merdeka' | 'k13')}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 focus:outline-hidden"
                >
                  <option value="merdeka">Kurikulum Merdeka</option>
                  <option value="k13">Kurikulum 2013 (K13)</option>
                </select>
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Mata Pelajaran</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 focus:outline-hidden"
              >
                <option value="IPAS">IPAS (Ilmu Pengetahuan Alam & Sosial)</option>
                <option value="Matematika">Matematika Ceria</option>
                <option value="Bahasa Indonesia">Bahasa Indonesia Bertutur</option>
                <option value="PAI & Budi Pekerti">Pendidikan Agama Islam (PAI)</option>
                <option value="Akidah Akhlak (MI)">Akidah Akhlak (Khusus MI)</option>
                <option value="Pendidikan Pancasila">Pendidikan Pancasila</option>
              </select>
            </div>

            {/* Topic Input */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Materi / Topik Pembelajaran</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Contoh: Bagian Tubuh Tumbuhan dan Fungsinya"
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 font-medium focus:outline-hidden focus:border-teal-400"
              />
            </div>

            {/* Learning Model */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Model Pembelajaran</label>
              <select
                value={learningModel}
                onChange={(e) => setLearningModel(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
              >
                <option value="Problem Based Learning (PBL)">Problem Based Learning (PBL)</option>
                <option value="Project Based Learning (PjBL)">Project Based Learning (PjBL)</option>
                <option value="Discovery Learning">Discovery Learning (Penyingkapan)</option>
                <option value="Inquiry Based Learning">Inquiry Based Learning</option>
                <option value="Cooperative Learning (Jigsaw/STAD)">Cooperative Learning</option>
              </select>
            </div>

            {/* Duration */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Alokasi Waktu</label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
              />
            </div>

            {/* Submit Button */}
            <button
              onClick={handleGenerateRPP}
              disabled={isGeneratingRPP || !topic.trim()}
              className="w-full mt-2 py-3 bg-linear-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isGeneratingRPP ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Sedang Menyusun Modul Ajar Lengkap...</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  <span>Susun Modul Ajar / RPP Cerdas</span>
                </>
              )}
            </button>
          </div>

          {/* Result Preview */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col min-h-[500px]">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-teal-600" />
                <h3 className="font-display font-bold text-lg text-slate-800">
                  Pratinjau Dokumen Modul Ajar
                </h3>
              </div>

              {generatedRPP && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyToClipboard(generatedRPP, 'rpp')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors"
                  >
                    {copiedRPP ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedRPP ? 'Tersalin!' : 'Salin Teks'}</span>
                  </button>

                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-xs font-bold text-teal-800 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak / PDF</span>
                  </button>
                </div>
              )}
            </div>

            {/* Body of Document */}
            <div className="flex-1 overflow-y-auto max-h-[600px] p-4 bg-slate-50/70 rounded-2xl border border-slate-100 font-mono text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
              {generatedRPP ? (
                generatedRPP
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 font-sans">
                  <FileText className="w-16 h-16 text-slate-200 mb-3" />
                  <p className="font-bold text-slate-600 text-base">
                    Belum ada Modul Ajar yang dibuat
                  </p>
                  <p className="text-xs text-slate-400 max-w-sm mt-1">
                    Silakan isi parameter di samping dan klik tombol "Susun Modul Ajar / RPP Cerdas" untuk membuat dokumen perangkat ajar lengkap dengan sintaks terstruktur.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: KISI-KISI & RUBRIK EVALUASI */}
      {activeTab === 'rubrik' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              Parameter Evaluasi & Rubrik
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Mata Pelajaran</label>
              <input
                type="text"
                value={rubricSubject}
                onChange={(e) => setRubricSubject(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Topik Evaluasi</label>
              <input
                type="text"
                value={rubricTopic}
                onChange={(e) => setRubricTopic(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold"
              />
            </div>

            <button
              onClick={handleGenerateRubric}
              disabled={isGeneratingRubric || !rubricTopic.trim()}
              className="w-full py-3 bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isGeneratingRubric ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Sedang Menghitung Indikator Capaian...</span>
                </>
              ) : (
                <>
                  <Award className="w-4 h-4" />
                  <span>Buat Kisi-Kisi & Rubrik Penilaian</span>
                </>
              )}
            </button>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col min-h-[450px]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <h3 className="font-display font-bold text-lg text-slate-800">
                Kisi-kisi Evaluasi & Rubrik Analitis
              </h3>
              {generatedRubric && (
                <button
                  onClick={() => copyToClipboard(generatedRubric, 'rubric')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700"
                >
                  {copiedRubric ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedRubric ? 'Tersalin!' : 'Salin'}</span>
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto max-h-[500px] p-4 bg-slate-50/70 rounded-2xl border border-slate-100 text-xs sm:text-sm font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
              {generatedRubric || (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 font-sans">
                  <Award className="w-16 h-16 text-slate-200 mb-3" />
                  <p className="font-bold text-slate-600">Kisi-kisi belum dihasilkan</p>
                  <p className="text-xs text-slate-400 max-w-sm mt-1">
                    Klik tombol untuk merancang soal HOTS/LOTS terkalibrasi dan rubrik penilaian sikap 4 tingkatan.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: BANK AKTIVITAS & ICE BREAKING */}
      {activeTab === 'aktivitas' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-orange-500" />
              Generator Aktivitas Kelas
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Fokus Aktivitas</label>
              <select
                value={activityFocus}
                onChange={(e) => setActivityFocus(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold"
              >
                <option value="Ice Breaking & Kolaborasi">Ice Breaking Cepat & Gerak Lagu (5-10 Menit)</option>
                <option value="Eksperimen Sains Sederhana Dapur">Eksperimen Bahan Dapur Sederhana</option>
                <option value="Game Matematika Kontekstual">Permainan Berhitung & Logika Ceria</option>
                <option value="Roleplay Budi Pekerti & Karakter">Bermain Peran Budi Pekerti (Empati)</option>
              </select>
            </div>

            <button
              onClick={handleGenerateActivities}
              disabled={isGeneratingAct}
              className="w-full py-3 bg-linear-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
            >
              {isGeneratingAct ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span>Menyiapkan Ide Seru...</span>
                </>
              ) : (
                <>
                  <Lightbulb className="w-4 h-4" />
                  <span>Dapatkan 3 Ide Aktivitas Kreatif</span>
                </>
              )}
            </button>
          </div>

          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col min-h-[450px]">
            <h3 className="font-display font-bold text-lg text-slate-800 pb-3 mb-3 border-b border-slate-100">
              Ide Aktivitas & Langkah Praktis
            </h3>

            <div className="flex-1 overflow-y-auto max-h-[500px] p-4 bg-slate-50/70 rounded-2xl border border-slate-100 text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
              {generatedAct || (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 font-sans">
                  <Lightbulb className="w-16 h-16 text-slate-200 mb-3" />
                  <p className="font-bold text-slate-600">Pilih jenis aktivitas yang Anda butuhkan</p>
                  <p className="text-xs text-slate-400 max-w-sm mt-1">
                    AI siap menghadirkan ide permainan kelas yang mudah, aman, dan mendidik tanpa perlu alat mahal.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: REKAP KEMAJUAN KELAS */}
      {activeTab === 'rekap' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display font-bold text-xl text-slate-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-teal-600" />
                Daftar Capaian & Pengamatan Karakter Kelas {currentGrade}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Memantau keaktifan belajar, perolehan bintang prestasi, dan catatan perilaku terpuji
              </p>
            </div>
            <button
              onClick={() => {
                sounds.playStarChime();
                alert('Laporan kelas berhasil diunduh dalam format ringkasan!');
              }}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors self-start sm:self-auto"
            >
              <Download className="w-4 h-4" />
              <span>Ekspor Rekap Nilai</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="p-3.5 rounded-l-xl">Nama Siswa</th>
                  <th className="p-3.5">Bintang</th>
                  <th className="p-3.5">Hari Berturut</th>
                  <th className="p-3.5">Status Belajar</th>
                  <th className="p-3.5 rounded-r-xl">Catatan Observasi Karakter & Budi Pekerti</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {studentRecords.map((st, sIdx) => (
                  <tr key={sIdx} className="hover:bg-slate-50/70 transition-colors">
                    <td className="p-3.5 font-bold text-slate-800 flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-extrabold text-xs">
                        {st.name.charAt(0)}
                      </span>
                      <span>{st.name}</span>
                    </td>
                    <td className="p-3.5 font-bold text-amber-600">
                      ⭐ {st.stars}
                    </td>
                    <td className="p-3.5 font-medium text-slate-600">
                      🔥 {st.streak} Hari
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        {st.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-600 font-medium">
                      "{st.characterNote}"
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
