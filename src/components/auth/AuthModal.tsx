import React, { useState, useEffect } from 'react';
import { AuthUser } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { 
  Lock, 
  Unlock, 
  GraduationCap, 
  Users, 
  X, 
  ShieldCheck, 
  KeyRound, 
  AlertCircle,
  Eye,
  EyeOff,
  Info,
  ArrowLeft
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  targetRole: 'guru' | 'orang_tua';
  onClose: () => void;
  onLoginSuccess: (user: AuthUser) => void;
}

// Default initial passwords
export const DEFAULT_PASSWORDS = {
  guru: 'guru123',
  guruPinAlt: '2026',
  orang_tua: 'ortu123',
  orangTuaPinAlt: '5678'
};

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  targetRole,
  onClose,
  onLoginSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'guru' | 'orang_tua'>(targetRole);
  
  // Password inputs start completely EMPTY
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync state when modal opens or target role changes
  useEffect(() => {
    setActiveTab(targetRole);
    setPasswordInput('');
    setErrorMessage('');
    setShowPassword(false);
  }, [targetRole, isOpen]);

  if (!isOpen) return null;

  // Retrieve custom password or use default
  const getStoredPassword = (role: 'guru' | 'orang_tua') => {
    try {
      const stored = localStorage.getItem(`kelas_pintar_pass_${role}`);
      if (stored) return stored;
    } catch {}
    return role === 'guru' ? DEFAULT_PASSWORDS.guru : DEFAULT_PASSWORDS.orang_tua;
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmed = passwordInput.trim();
    if (!trimmed) {
      sounds.playClueSound();
      setErrorMessage(`Silakan ketik kata sandi / PIN ${activeTab === 'guru' ? 'Guru' : 'Orang Tua'} terlebih dahulu.`);
      return;
    }

    const currentCorrectPass = getStoredPassword(activeTab);
    const altPin = activeTab === 'guru' ? DEFAULT_PASSWORDS.guruPinAlt : DEFAULT_PASSWORDS.orangTuaPinAlt;

    // Strict validation against actual stored password or default PIN
    if (trimmed !== currentCorrectPass && trimmed !== altPin) {
      sounds.playClueSound();
      setErrorMessage(
        `❌ Kata sandi salah! Akses ditolak. Halaman ini diproteksi khusus ${
          activeTab === 'guru' ? 'Bapak/Ibu Guru' : 'Ayah/Bunda Orang Tua'
        } agar tidak dapat dibuka oleh siswa.`
      );
      return;
    }

    // Success: unlock portal!
    sounds.playSuccessSound();

    if (activeTab === 'guru') {
      const user: AuthUser = {
        role: 'guru',
        name: 'Ibu Siti Rahma, S.Pd.',
        identifier: '198507232010012015',
        avatar: '👩‍🏫',
        title: 'Wali Kelas & Guru Tematik',
        institution: 'MI Al-Falah / SD Ceria Bangsa',
      };
      onLoginSuccess(user);
    } else {
      const user: AuthUser = {
        role: 'orang_tua',
        name: 'Ibu Nur & Pak Budi',
        identifier: '0812-3456-7890',
        avatar: '👨‍👩‍👧',
        title: 'Orang Tua / Wali Salsa Ramadhani',
      };
      onLoginSuccess(user);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border-4 border-slate-300 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className={`p-5 text-white flex items-center justify-between ${
          activeTab === 'guru' 
            ? 'bg-linear-to-r from-teal-700 via-teal-800 to-slate-900' 
            : 'bg-linear-to-r from-rose-600 via-rose-700 to-pink-800'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-2xl shadow-inner">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-lg sm:text-xl">
                  {activeTab === 'guru' ? 'Masukkan Kata Sandi Guru' : 'Masukkan Kata Sandi Orang Tua'}
                </h3>
              </div>
              <p className="text-xs text-white/90 font-medium">
                {activeTab === 'guru' 
                  ? 'Ketik sandi pendidik sebelum masuk ke Ruang Guru'
                  : 'Ketik sandi orang tua sebelum masuk ke Ruang Mitra'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
            title="Tutup & Tetap di Ruang Siswa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Security Alert Banner */}
        <div className="bg-amber-50 px-4 py-2.5 border-b border-amber-200 flex items-start gap-2.5 text-xs text-amber-900">
          <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Proteksi Akses Dewasa:</strong> Halaman ini memuat perangkat evaluasi, modul ajar, dan catatan rahasia kelas. Siswa wajib didampingi dan dilarang masuk tanpa izin.
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-2 bg-slate-100 border-b border-slate-200 gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('guru');
              setPasswordInput('');
              setErrorMessage('');
              sounds.playClueSound();
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'guru'
                ? 'bg-white text-teal-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-teal-600" />
            <span>Kunci Sandi Guru 👩‍🏫</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('orang_tua');
              setPasswordInput('');
              setErrorMessage('');
              sounds.playClueSound();
            }}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'orang_tua'
                ? 'bg-white text-rose-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4 text-rose-600" />
            <span>Kunci Sandi Ortu 👨‍👩‍👧</span>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {errorMessage && (
            <div className="mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-300 text-xs text-rose-900 font-bold flex items-start gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="leading-relaxed">{errorMessage}</div>
            </div>
          )}

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5 flex items-center justify-between">
                <span>Ketik Kata Sandi / PIN {activeTab === 'guru' ? 'Guru' : 'Orang Tua'}:</span>
                <span className="text-[10px] text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">Wajib Diisi</span>
              </label>
              
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={activeTab === 'guru' ? 'Masukkan kata sandi guru (contoh: guru123)...' : 'Masukkan kata sandi ortu (contoh: ortu123)...'}
                  className="w-full pl-4 pr-11 py-3 bg-slate-50 border-2 border-slate-300 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-hidden focus:border-amber-500 focus:bg-white transition-all tracking-wider placeholder-slate-400 placeholder:tracking-normal placeholder:font-normal"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="p-2 text-slate-400 hover:text-slate-600 absolute right-2.5 top-2.5 transition-colors cursor-pointer"
                  title={showPassword ? 'Sembunyikan Sandi' : 'Lihat Sandi'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Unlock Button */}
            <button
              type="submit"
              className={`w-full py-3.5 text-white font-extrabold text-sm rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'guru'
                  ? 'bg-linear-to-r from-teal-700 to-slate-800 hover:from-teal-800 hover:to-slate-900'
                  : 'bg-linear-to-r from-rose-600 to-pink-700 hover:from-rose-700 hover:to-pink-800'
              }`}
            >
              <Unlock className="w-4 h-4" />
              <span>Buka & Masuk ke {activeTab === 'guru' ? 'Ruang Guru' : 'Ruang Orang Tua'}</span>
            </button>

            {/* Cancel Button */}
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 text-slate-600 hover:text-slate-800 font-bold text-xs rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Batal & Kembali ke Halaman Belajar Siswa</span>
            </button>
          </form>

          {/* Default Passwords Box */}
          <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 text-xs leading-relaxed">
            <p className="font-bold text-slate-800 mb-1 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-amber-600" />
              <span>Kata Sandi / PIN Bawaan Sistem:</span>
            </p>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="bg-white p-2 rounded-xl border border-slate-200 text-[11px]">
                <span className="text-teal-800 font-bold block">👩‍🏫 Guru:</span>
                <code className="text-slate-800 font-mono font-bold">guru123</code> atau PIN <code className="text-slate-800 font-mono font-bold">2026</code>
              </div>
              <div className="bg-white p-2 rounded-xl border border-slate-200 text-[11px]">
                <span className="text-rose-800 font-bold block">👨‍👩‍👧 Orang Tua:</span>
                <code className="text-slate-800 font-mono font-bold">ortu123</code> atau PIN <code className="text-slate-800 font-mono font-bold">5678</code>
              </div>
            </div>
            <p className="mt-2 text-[10px] text-slate-400">
              *Catatan: Guru dan Orang Tua juga dapat menggunakan kata sandi baru jika sudah diubah di menu pengaturan.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
