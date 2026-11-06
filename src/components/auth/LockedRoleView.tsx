import React from 'react';
import { Lock, Unlock, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface LockedRoleViewProps {
  role: 'guru' | 'orang_tua';
  onRequestLogin: () => void;
  onBackToStudent: () => void;
}

export const LockedRoleView: React.FC<LockedRoleViewProps> = ({
  role,
  onRequestLogin,
  onBackToStudent,
}) => {
  const isGuru = role === 'guru';

  return (
    <div className="max-w-2xl mx-auto my-8 bg-white border-4 border-slate-200 rounded-3xl p-8 sm:p-12 text-center shadow-xl animate-in fade-in duration-300">
      
      {/* Lock Icon */}
      <div className={`w-20 h-20 rounded-3xl mx-auto flex items-center justify-center text-4xl mb-6 shadow-md border-2 ${
        isGuru 
          ? 'bg-teal-50 border-teal-200 text-teal-700' 
          : 'bg-rose-50 border-rose-200 text-rose-600'
      }`}>
        <Lock className="w-10 h-10 animate-bounce-slow" />
      </div>

      <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
        <ShieldCheck className="w-4 h-4 text-emerald-600" />
        <span>Zona Terproteksi Khusus Dewasa</span>
      </div>

      <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-800 mb-3">
        {isGuru ? 'Ruang Pendidik & Asisten Guru Terkunci' : 'Ruang Mitra Orang Tua Terkunci'}
      </h2>

      <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed mb-8 font-medium">
        {isGuru
          ? 'Halaman ini khusus memuat penyusunan Modul Ajar (RPP), kisi-kisi soal evaluasi HOTS, kunci jawaban, dan rekap penilaian kelas agar tidak dapat diakses oleh siswa.'
          : 'Halaman ini khusus bagi orang tua / wali murid untuk memantau catatan perkembangan ananda, panduan pendampingan belajar, dan konsultasi privat.'}
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={() => {
            sounds.playClueSound();
            onBackToStudent();
          }}
          className="w-full sm:w-auto px-5 py-3 rounded-2xl border-2 border-slate-200 hover:bg-slate-100 font-bold text-xs sm:text-sm text-slate-700 transition-colors flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Belajar Siswa 🎒</span>
        </button>

        <button
          onClick={() => {
            sounds.playStarChime();
            onRequestLogin();
          }}
          className={`w-full sm:w-auto px-6 py-3 rounded-2xl text-white font-extrabold text-xs sm:text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 ${
            isGuru
              ? 'bg-linear-to-r from-teal-700 to-slate-800 hover:from-teal-800 hover:to-slate-900'
              : 'bg-linear-to-r from-rose-600 to-pink-700 hover:from-rose-700 hover:to-pink-800'
          }`}
        >
          <Unlock className="w-4 h-4" />
          <span>🔑 Masukkan Kata Sandi {isGuru ? 'Guru' : 'Orang Tua'}</span>
        </button>
      </div>

    </div>
  );
};
