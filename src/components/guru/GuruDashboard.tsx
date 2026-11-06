import React, { useState } from 'react';
import { GradeLevel } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { INITIAL_TOPICS, getModulPembelajaran } from '../../data/mockCurriculum';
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
  Flame,
  Lock,
  Unlock,
  KeyRound,
  ShieldCheck,
  AlertCircle,
  Zap,
  Clock,
  Edit3,
  Save,
  FileDown,
  RotateCcw
} from 'lucide-react';

interface GuruDashboardProps {
  currentGrade?: GradeLevel;
  onSelectGrade?: (grade: GradeLevel) => void;
  onLockPortal?: () => void;
}

export const GuruDashboard: React.FC<GuruDashboardProps> = ({
  currentGrade = 4,
  onSelectGrade,
  onLockPortal,
}) => {
  const [activeTab, setActiveTab] = useState<'rpp' | 'rubrik' | 'aktivitas' | 'rekap' | 'sandi'>('rpp');

  // Password setting state
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // RPP Form State & Fast Speed Controls
  const [curriculum, setCurriculum] = useState<'merdeka' | 'k13'>('merdeka');
  const [schoolType, setSchoolType] = useState<'MI' | 'SD'>('MI');
  const [subject, setSubject] = useState('IPAS');
  const [topic, setTopic] = useState('Bagian Tubuh Tumbuhan dan Fungsinya');
  const [learningModel, setLearningModel] = useState('Problem Based Learning (PBL)');
  const [duration, setDuration] = useState('2 x 35 Menit (1 Pertemuan)');
  const [formatMode, setFormatMode] = useState<'kilat' | 'komprehensif'>('kilat');
  const [isGeneratingRPP, setIsGeneratingRPP] = useState(false);
  const [generatedRPP, setGeneratedRPP] = useState<string>('');
  const [copiedRPP, setCopiedRPP] = useState(false);
  const [isEditingOutput, setIsEditingOutput] = useState(false);
  const [quickNotice, setQuickNotice] = useState<string | null>(null);
  const [generationStep, setGenerationStep] = useState<string>('');

  // Quick Preset Bank for MI/SD Teachers
  const QUICK_PRESETS = [
    {
      label: '🌿 Organ Tumbuhan',
      subject: 'IPAS',
      schoolType: 'SD' as const,
      topic: 'Bagian Tubuh Tumbuhan dan Fungsinya',
      model: 'Problem Based Learning (PBL)',
    },
    {
      label: '🍕 Pecahan Senilai',
      subject: 'Matematika',
      schoolType: 'SD' as const,
      topic: 'Pecahan Senilai & Perbandingan Sederhana',
      model: 'Project Based Learning (PjBL)',
    },
    {
      label: '🕌 Asmaul Husna (MI)',
      subject: 'Akidah Akhlak (MI)',
      schoolType: 'MI' as const,
      topic: 'Mengenal Sifat-Sifat Allah Melalui Asmaul Husna Al-Malik & Al-Quddus',
      model: 'Problem Based Learning (PBL)',
    },
    {
      label: '🇮🇩 Gotong Royong',
      subject: 'Pendidikan Pancasila',
      schoolType: 'SD' as const,
      topic: 'Norma Kebersamaan & Gotong Royong di Lingkungan Sekolah',
      model: 'Cooperative Learning (Jigsaw/STAD)',
    },
    {
      label: '📖 Narasi & Cerita',
      subject: 'Bahasa Indonesia',
      schoolType: 'SD' as const,
      topic: 'Menyimak Teks Narasi & Menemukan Pesan Budi Pekerti',
      model: 'Discovery Learning',
    },
    {
      label: '🧪 Daur Air & Lingkungan',
      subject: 'IPAS',
      schoolType: 'MI' as const,
      topic: 'Siklus Air dan Menjaga Kelestarian Lingkungan Sekitar',
      model: 'Inquiry Based Learning',
    },
  ];

  const handleApplyPreset = (preset: typeof QUICK_PRESETS[0]) => {
    sounds.playPop();
    setSubject(preset.subject);
    setSchoolType(preset.schoolType);
    setTopic(preset.topic);
    setLearningModel(preset.model);
    setQuickNotice(`⚡ Parameter terisi otomatis: ${preset.label}`);
    setTimeout(() => setQuickNotice(null), 3000);
  };

  // Instant 0-second module from verified curriculum bank
  const handleLoadInstantModule = () => {
    sounds.playSuccessSound();
    const matched =
      INITIAL_TOPICS.find(
        (t) =>
          t.title.toLowerCase().includes(topic.toLowerCase()) ||
          topic.toLowerCase().includes(t.title.toLowerCase()) ||
          t.subject.toLowerCase().includes(subject.toLowerCase())
      ) || INITIAL_TOPICS[0];

    const modul = getModulPembelajaran(matched);
    const isKilat = formatMode === 'kilat';

    const doc = `# MODUL AJAR KURIKULUM MERDEKA: ${topic.toUpperCase()}
**Format Dokumen:** ${isKilat ? 'Modul Ajar Ringkas (SE No. 14 / Kurikulum Merdeka Cepat)' : 'Modul Ajar Komprehensif Lengkap'}
**Satuan Pendidikan:** ${schoolType === 'MI' ? 'Madrasah Ibtidaiyah (MI) Cerdas Ceria' : 'Sekolah Dasar (SD) Cerdas Ceria'}
**Fase / Kelas:** Fase B / Kelas ${currentGrade}
**Mata Pelajaran:** ${subject} (${schoolType})
**Alokasi Waktu:** ${duration}
**Model Pembelajaran:** ${learningModel}

---

### A. IDENTITAS & CAPAIAN PEMBELAJARAN (CP)
- **Capaian Pembelajaran:** ${modul.capaianPembelajaran}
- **Dimensi Profil Pelajar Pancasila / Rahmatan Lil 'Alamin:**
  • Beriman, Bertakwa kepada Tuhan YME, dan Berakhlak Mulia
  • Bernalar Kritis (mampu memecahkan masalah kontekstual)
  • Bergotong Royong & Kerja Sama Tim

### B. TUJUAN PEMBELAJARAN (TP)
${modul.tujuanPembelajaran.map((tp, i) => `${i + 1}. ${tp}`).join('\n')}

### C. LANGKAH-LANGKAH PEMBELAJARAN BERDIFERENSIASI (${duration})
1. **Kegiatan Awal (10 Menit):**
   - Guru membuka kelas dengan salam hangat, membaca doa belajar, dan sapa presensi ceria.
   - **Apersepsi & Pemantik:** Guru menampilkan analogi konkret: "${matched.visualAnalogy}".
   - Guru menyampaikan tujuan pembelajaran dan kesepakatan belajar hari ini.

2. **Kegiatan Inti (50 Menit - Model ${learningModel}):**
   - **Fase 1 (Orientasi Konsep):** Siswa mengamati contoh konkret: "${matched.realWorldExample}".
   - **Fase 2 (Eksplorasi Berkelompok):** Siswa berdiskusi dalam kelompok kecil heterogen (4-5 siswa).
   - **Fase 3 (Pengerjaan Aktivitas & LKPD):** Masing-masing kelompok mempraktikkan penyelidikan: "${modul.aktivitasLKPD.judulAktivitas}".
   - **Fase 4 (Presentasi & Berbagi Gagasan):** Perwakilan kelompok mempresentasikan simpulan dengan bimbingan apresiatif guru.
   - **Fase 5 (Konfirmasi & Penguatan):** Guru meluruskan miskonsepsi dan memberikan reward stiker apresiasi.

3. **Kegiatan Penutup (10 Menit):**
   - Siswa dan guru bersama-sama merangkum poin penting:
${modul.rangkumanInti.map((r) => `     • ${r}`).join('\n')}
   - **Refleksi Karakter Mulia:** "${modul.refleksiKarakter}"
   - Doa penutup dan salam motivasi.

### D. ASESMEN & EVALUASI
- **Asesmen Diagnostik Awal:** Tanya jawab lisan pemantik di awal pelajaran.
- **Asesmen Formatif:** Observasi rubrik keaktifan diskusi kelompok dan hasil LKPD.
- **Refleksi Sikap:** Jurnal pembiasaan budi pekerti (${matched.characterValue}).`;

    setGeneratedRPP(doc);
    setIsEditingOutput(false);
    setQuickNotice('⚡ Modul Ajar berhasil dimuat INSTAN dari Bank Kurikulum Merdeka (0 Detik)!');
    setTimeout(() => setQuickNotice(null), 3500);
  };

  // Handler for Fast AI RPP generation
  const handleGenerateRPP = async () => {
    setIsGeneratingRPP(true);
    setGenerationStep('Menghubungkan ke Mesin AI Cepat...');
    sounds.playClueSound();

    const stepTimer = setTimeout(() => {
      setGenerationStep('Merumuskan Sintaks Pembelajaran & Asesmen...');
    }, 900);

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
          formatMode,
        }),
      });

      const data = await res.json();
      if (data.success && data.modulAjar) {
        setGeneratedRPP(data.modulAjar);
        setIsEditingOutput(false);
        sounds.playSuccessSound();
        if (data.fromCache) {
          setQuickNotice('⚡ Dokumen dimuat super kilat dari Cache Cerdas!');
        } else {
          setQuickNotice(
            formatMode === 'kilat'
              ? '⚡ Modul Ajar Ringkas berhasil disusun super cepat! (Sesuai SE No. 14)'
              : '✨ Modul Ajar Lengkap berhasil disusun!'
          );
        }
        setTimeout(() => setQuickNotice(null), 4000);
      }
    } catch {
      setGeneratedRPP(
        'Maaf, terjadi kendala koneksi AI. Anda dapat menggunakan tombol "⚡ Buka Instan dari Bank Modul (0 Detik)" untuk hasil langsung tanpa jeda.'
      );
    } finally {
      clearTimeout(stepTimer);
      setIsGeneratingRPP(false);
      setGenerationStep('');
    }
  };

  // Handler for downloading text file
  const handleDownloadDoc = () => {
    if (!generatedRPP) return;
    sounds.playPop();
    const cleanTopic = topic.replace(/[^a-zA-Z0-9]/g, '_').slice(0, 30);
    const blob = new Blob([generatedRPP], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Modul_Ajar_${cleanTopic}_Kelas${currentGrade}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setQuickNotice('📄 Dokumen teks Modul Ajar berhasil diunduh ke perangkat Anda!');
    setTimeout(() => setQuickNotice(null), 3000);
  };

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

  // Handler for Password Update
  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');
    if (newPassword.length < 4) {
      setPasswordError('Kata sandi minimal 4 karakter (misal: guru123 atau PIN 4 angka).');
      sounds.playWrong();
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Konfirmasi kata sandi tidak cocok.');
      sounds.playWrong();
      return;
    }
    try {
      localStorage.setItem('kelas_pintar_pass_guru', newPassword);
      setPasswordSuccess('Kata sandi Ruang Guru berhasil diperbarui! Siswa tidak akan bisa membukanya tanpa sandi ini.');
      sounds.playSuccessSound();
      setNewPassword('');
      setConfirmPassword('');
    } catch {
      setPasswordError('Gagal menyimpan sandi ke penyimpanan browser.');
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

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/15 text-center">
              <div className="text-xs text-teal-200 font-medium">Fase Aktif</div>
              <div className="font-display font-extrabold text-lg text-white">
                Kelas {currentGrade} ({currentGrade <= 2 ? 'Fase A' : currentGrade <= 4 ? 'Fase B' : 'Fase C'})
              </div>
            </div>

            {onLockPortal && (
              <button
                type="button"
                onClick={() => {
                  sounds.playPop();
                  onLockPortal();
                }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-rose-500/25 hover:bg-rose-500/40 text-rose-100 border border-rose-400/40 font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer active:scale-95"
                title="Kunci Ruang Guru segera agar siswa tidak bisa mengakses"
              >
                <Lock className="w-4 h-4 text-rose-300" />
                <span>Kunci Ruang Guru</span>
              </button>
            )}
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

        <button
          onClick={() => setActiveTab('sandi')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all ${
            activeTab === 'sandi'
              ? 'bg-white text-teal-800 shadow-sm'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
          }`}
        >
          <KeyRound className="w-4 h-4 text-rose-500" />
          <span>Pengaturan Kunci Sandi Guru</span>
        </button>
      </div>

      {/* TAB 1: RPP & MODUL AJAR GENERATOR */}
      {activeTab === 'rpp' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Controls Form */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                  Penyusunan Modul Ajar Cepat
                </h3>
                <p className="text-[11px] text-slate-500 font-medium">
                  Dilengkapi Mode Kilat 1 Lembar & Muat Instan 0 Detik
                </p>
              </div>
              <span className="text-xs font-bold text-teal-800 bg-teal-100/70 px-2.5 py-1 rounded-xl flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                AI Turbo
              </span>
            </div>

            {/* Quick Presets Bank */}
            <div>
              <label className="text-[11px] font-bold text-slate-600 block mb-1.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Pilihan Cepat Topik (1-Klik Siap Susun)</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => handleApplyPreset(p)}
                    className="px-2.5 py-1 text-[11px] font-bold rounded-xl border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 text-slate-700 hover:text-teal-800 transition-all active:scale-95"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Format Mode: Kilat vs Komprehensif */}
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1.5">
                Kecepatan & Format Modul Ajar
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormatMode('kilat')}
                  className={`p-2.5 text-xs font-extrabold rounded-2xl border flex flex-col items-center gap-1 text-center transition-all ${
                    formatMode === 'kilat'
                      ? 'bg-amber-50 border-amber-500 text-amber-900 shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-1 text-amber-600">
                    <Zap className="w-4 h-4 fill-amber-500" />
                    Mode Kilat (1-2 Detik)
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Ringkas SE No. 14 / Padat
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormatMode('komprehensif')}
                  className={`p-2.5 text-xs font-extrabold rounded-2xl border flex flex-col items-center gap-1 text-center transition-all ${
                    formatMode === 'komprehensif'
                      ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-xs'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-1 text-teal-700">
                    <BookOpen className="w-4 h-4" />
                    Mode Lengkap
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Plus Sintaks & LKPD Detil
                  </span>
                </button>
              </div>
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

            {/* Learning Model & Duration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Model Pembelajaran</label>
                <select
                  value={learningModel}
                  onChange={(e) => setLearningModel(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-hidden"
                >
                  <option value="Problem Based Learning (PBL)">Problem Based Learning (PBL)</option>
                  <option value="Project Based Learning (PjBL)">Project Based Learning (PjBL)</option>
                  <option value="Discovery Learning">Discovery Learning</option>
                  <option value="Inquiry Based Learning">Inquiry Based Learning</option>
                  <option value="Cooperative Learning (Jigsaw/STAD)">Cooperative Learning</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Alokasi Waktu</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
                />
              </div>
            </div>

            {/* Dual Action Buttons: Fast AI + Instant 0-Second Loader */}
            <div className="pt-2 space-y-2">
              <button
                onClick={handleGenerateRPP}
                disabled={isGeneratingRPP || !topic.trim()}
                className="w-full py-3 bg-linear-to-r from-amber-500 via-teal-600 to-emerald-600 hover:from-amber-600 hover:via-teal-700 hover:to-emerald-700 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isGeneratingRPP ? (
                  <>
                    <Zap className="w-4 h-4 animate-bounce text-amber-200" />
                    <span>{generationStep || 'Menyusun Modul Ajar Cepat...'}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-white" />
                    <span>
                      {formatMode === 'kilat'
                        ? '⚡ Susun Cepat (AI Turbo ~1-2 Detik)'
                        : '✨ Susun Modul Lengkap dengan AI'}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleLoadInstantModule}
                className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 font-extrabold rounded-2xl transition-all active:scale-98 flex items-center justify-center gap-2 text-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>⚡ Muat Instan dari Bank Kurikulum Merdeka (0 Detik)</span>
              </button>
            </div>
          </div>

          {/* Result Preview */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border-2 border-slate-200 shadow-xs flex flex-col min-h-[500px]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-teal-600" />
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-800">
                    Pratinjau Dokumen Modul Ajar
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {isEditingOutput ? '✏️ Mode Edit Langsung aktif (Anda dapat mengedit teks)' : '📄 Dokumen siap disalin, dicetak, atau diunduh'}
                  </p>
                </div>
              </div>

              {generatedRPP && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => setIsEditingOutput(!isEditingOutput)}
                    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
                      isEditingOutput
                        ? 'bg-amber-100 border-amber-300 text-amber-900'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                    title="Edit isi teks secara langsung"
                  >
                    {isEditingOutput ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Selesai Edit</span>
                      </>
                    ) : (
                      <>
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Teks</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => copyToClipboard(generatedRPP, 'rpp')}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors"
                  >
                    {copiedRPP ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedRPP ? 'Tersalin!' : 'Salin'}</span>
                  </button>

                  <button
                    onClick={handleDownloadDoc}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors"
                    title="Unduh file dokumen teks"
                  >
                    <FileDown className="w-3.5 h-3.5 text-teal-700" />
                    <span>Unduh .txt</span>
                  </button>

                  <button
                    onClick={handlePrint}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-xs font-bold text-white transition-colors shadow-xs"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak / PDF</span>
                  </button>
                </div>
              )}
            </div>

            {/* Quick Notice Banner */}
            {quickNotice && (
              <div className="mb-3 p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-bold text-emerald-900 flex items-center justify-between animate-in fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{quickNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setQuickNotice(null)}
                  className="text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Body of Document */}
            <div className="flex-1 overflow-y-auto max-h-[600px] flex flex-col">
              {generatedRPP ? (
                isEditingOutput ? (
                  <div className="flex-1 flex flex-col">
                    <div className="text-[11px] font-bold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-t-xl border border-amber-200 border-b-0 flex items-center justify-between">
                      <span>Ketik atau sesuaikan bagian yang ingin Anda ubah:</span>
                      <span className="text-[10px] text-amber-600 font-semibold">Perubahan tersimpan otomatis di tampilan ini</span>
                    </div>
                    <textarea
                      value={generatedRPP}
                      onChange={(e) => setGeneratedRPP(e.target.value)}
                      rows={20}
                      className="w-full flex-1 p-4 bg-white border border-amber-200 rounded-b-2xl font-mono text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:border-amber-400 leading-relaxed"
                    />
                  </div>
                ) : (
                  <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200 font-mono text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed shadow-inner">
                    {generatedRPP}
                  </div>
                )
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 font-sans my-auto">
                  <div className="w-16 h-16 rounded-3xl bg-amber-50 text-amber-500 border border-amber-200 flex items-center justify-center text-3xl mb-3 shadow-xs">
                    ⚡
                  </div>
                  <p className="font-bold text-slate-700 text-base">
                    Penyusunan Modul Ajar Super Cepat
                  </p>
                  <p className="text-xs text-slate-500 max-w-sm mt-1 leading-relaxed">
                    Pilih salah satu <b>Topik Cepat</b> di atas lalu klik <b>"⚡ Susun Cepat (AI Turbo)"</b> atau klik <b>"⚡ Muat Instan (0 Detik)"</b> untuk langsung mendapatkan Modul Ajar tanpa menunggu!
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        handleApplyPreset(QUICK_PRESETS[0]);
                        setTimeout(() => handleLoadInstantModule(), 50);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-bold border border-teal-200 transition-colors"
                    >
                      Contoh: IPAS Organ Tumbuhan (0s)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleApplyPreset(QUICK_PRESETS[1]);
                        setTimeout(() => handleLoadInstantModule(), 50);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200 transition-colors"
                    >
                      Contoh: Matematika Pecahan (0s)
                    </button>
                  </div>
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

      {/* TAB 5: PENGATURAN KUNCI SANDI GURU */}
      {activeTab === 'sandi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs space-y-5">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-800">
                  Ubah Kata Sandi Ruang Guru
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Pastikan kata sandi hanya diketahui oleh Bapak/Ibu Guru agar siswa tidak bisa mengakses.
                </p>
              </div>
            </div>

            <form onSubmit={handleSavePassword} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Kata Sandi Baru / PIN Guru
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Ketik kata sandi baru (contoh: guru2026)"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-teal-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Ulangi Kata Sandi Baru
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang kata sandi baru"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-teal-500"
                />
              </div>

              {passwordError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              {passwordSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                  <span>{passwordSuccess}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Simpan Kata Sandi Guru Baru</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border-2 border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                <h3 className="font-display font-bold text-base text-slate-800">
                  Status Keamanan Portal Guru
                </h3>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-bold">Status Kunci:</span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1.5">
                    <Lock className="w-3 h-3" /> Dilindungi Kata Sandi
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-bold">Akses Siswa:</span>
                  <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                    Ditolak Tanpa Sandi
                  </span>
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-900 leading-relaxed font-medium">
                💡 <strong>Catatan untuk Guru:</strong> Sandi awal standar adalah <code>guru123</code> atau PIN <code>2026</code>. Anda disarankan menggantinya bila perangkat dipakai bergantian bersama murid.
              </div>
            </div>

            {onLockPortal && (
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-2">
                  Ingin segera meninggalkan komputer kelas? Klik tombol di bawah untuk langsung mengunci kembali portal ini:
                </p>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playPop();
                    onLockPortal();
                  }}
                  className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>Kunci Ruang Guru Sekarang</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
