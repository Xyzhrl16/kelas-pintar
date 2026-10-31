import React, { useState } from 'react';
import { AuthUser, Role } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { 
  Lock, 
  Unlock, 
  GraduationCap, 
  Users, 
  X, 
  ShieldCheck, 
  KeyRound, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  targetRole: 'guru' | 'orang_tua';
  onClose: () => void;
  onLoginSuccess: (user: AuthUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  targetRole,
  onClose,
  onLoginSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<'guru' | 'orang_tua'>(targetRole);
  
  // Guru form state
  const [guruIdentifier, setGuruIdentifier] = useState('siti.rahma@madrasah.sch.id');
  const [guruPin, setGuruPin] = useState('1234');

  // Orang tua form state
  const [parentIdentifier, setParentIdentifier] = useState('0812-3456-7890');
  const [parentPin, setParentPin] = useState('5678');

  // Security captcha for adults (prevents kids from clicking through)
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaNum1] = useState(25);
  const [captchaNum2] = useState(17);
  const expectedCaptcha = captchaNum1 + captchaNum2; // 42

  const [errorMessage, setErrorMessage] = useState('');

  // Sync activeTab when targetRole prop changes
  React.useEffect(() => {
    setActiveTab(targetRole);
    setErrorMessage('');
    setCaptchaAnswer('');
  }, [targetRole, isOpen]);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Verify adult math captcha
    if (parseInt(captchaAnswer.trim(), 10) !== expectedCaptcha) {
      sounds.playClueSound();
      setErrorMessage(`Verifikasi pelindung salah: ${captchaNum1} + ${captchaNum2} = ${expectedCaptcha}. Masukkan jawaban yang benar.`);
      return;
    }

    if (activeTab === 'guru') {
      if (!guruPin.trim()) {
        setErrorMessage('Silakan masukkan PIN atau Kata Sandi Guru.');
        return;
      }

      sounds.playSuccessSound();
      const user: AuthUser = {
        role: 'guru',
        name: 'Ibu Siti Rahma, S.Pd.',
        identifier: guruIdentifier || '198507232010012015',
        avatar: '👩‍🏫',
        title: 'Wali Kelas & Guru Tematik',
        institution: 'MI Al-Falah / SD Ceria Bangsa',
      };
      onLoginSuccess(user);
    } else {
      if (!parentPin.trim()) {
        setErrorMessage('Silakan masukkan PIN atau Kata Sandi Orang Tua.');
        return;
      }

      sounds.playSuccessSound();
      const user: AuthUser = {
        role: 'orang_tua',
        name: 'Ibu Nur & Pak Budi',
        identifier: parentIdentifier || '0812-3456-7890',
        avatar: '👨‍👩‍👧',
        title: 'Orang Tua / Wali Salsa Ramadhani',
      };
      onLoginSuccess(user);
    }
  };

  const handleQuickDemoLogin = (role: 'guru' | 'orang_tua') => {
    sounds.playSuccessSound();
    if (role === 'guru') {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border-4 border-slate-300/80 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className={`p-5 text-white flex items-center justify-between ${
          activeTab === 'guru' 
            ? 'bg-linear-to-r from-teal-700 to-slate-800' 
            : 'bg-linear-to-r from-rose-600 to-pink-700'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-2xl shadow-inner">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-lg sm:text-xl">
                  {activeTab === 'guru' ? 'Masuk Ruang Guru' : 'Masuk Mitra Orang Tua'}
                </h3>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30">
                  Akses Terkunci
                </span>
              </div>
              <p className="text-xs text-white/80 font-medium">
                Khusus pendidik & orang tua (tidak dapat diakses oleh siswa)
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Child Safety Badge */}
        <div className="bg-amber-50 px-4 py-2.5 border-b border-amber-200/80 flex items-start gap-2.5 text-xs text-amber-900">
          <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">Keamanan Pembelajaran:</strong> Halaman ini memuat kisi-kisi soal evaluasi, kunci jawaban, dan catatan pribadi. Harap login untuk memastikan akses terpisah dari siswa.
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex p-2 bg-slate-100 border-b border-slate-200 gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('guru');
              setErrorMessage('');
              sounds.playClueSound();
            }}
            className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'guru'
                ? 'bg-white text-teal-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-teal-600" />
            <span>Guru / Pendidik</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('orang_tua');
              setErrorMessage('');
              sounds.playClueSound();
            }}
            className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
              activeTab === 'orang_tua'
                ? 'bg-white text-rose-800 shadow-sm border border-slate-200'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4 text-rose-600" />
            <span>Orang Tua / Wali Murid</span>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto">
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {activeTab === 'guru' ? (
              <>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    NIP / NUPTK / Email Guru
                  </label>
                  <input
                    type="text"
                    value={guruIdentifier}
                    onChange={(e) => setGuruIdentifier(e.target.value)}
                    placeholder="Contoh: 19850723... atau siti.rahma@madrasah.sch.id"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-hidden focus:border-teal-500 focus:bg-white"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-700">
                      PIN / Kata Sandi Guru
                    </label>
                    <span className="text-[10px] text-slate-400 font-semibold">Demo PIN: 1234</span>
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      value={guruPin}
                      onChange={(e) => setGuruPin(e.target.value)}
                      placeholder="Masukkan PIN 4 digit..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-hidden focus:border-teal-500 focus:bg-white"
                    />
                    <KeyRound className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nomor WhatsApp / Email Wali Murid
                  </label>
                  <input
                    type="text"
                    value={parentIdentifier}
                    onChange={(e) => setParentIdentifier(e.target.value)}
                    placeholder="Contoh: 0812-3456-7890 atau orangtua@kelaspintar.sch.id"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-700">
                      PIN Keamanan Wali Murid
                    </label>
                    <span className="text-[10px] text-slate-400 font-semibold">Demo PIN: 5678</span>
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      value={parentPin}
                      onChange={(e) => setParentPin(e.target.value)}
                      placeholder="Masukkan PIN 4 digit..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium text-slate-800 focus:outline-hidden focus:border-rose-500 focus:bg-white"
                    />
                    <KeyRound className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  </div>
                </div>
              </>
            )}

            {/* Adult Gate Captcha */}
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                <span>Pelindung Akses Dewasa (Hitung untuk verifikasi):</span>
              </label>
              <div className="flex items-center gap-3">
                <span className="font-display font-extrabold text-sm text-slate-800 bg-white px-3 py-1.5 rounded-xl border border-slate-200 tracking-wider">
                  {captchaNum1} + {captchaNum2} = ?
                </span>
                <input
                  type="number"
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value)}
                  placeholder="Hasil hitung"
                  className="w-28 px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm font-bold text-slate-800 focus:outline-hidden"
                />
                <button
                  type="button"
                  onClick={() => setCaptchaAnswer(String(expectedCaptcha))}
                  className="text-[11px] text-slate-500 hover:text-slate-800 underline font-medium"
                  title="Isi otomatis untuk pengujian"
                >
                  (Isi: {expectedCaptcha})
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`w-full py-3 text-white font-extrabold rounded-2xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 ${
                activeTab === 'guru'
                  ? 'bg-linear-to-r from-teal-700 to-slate-800 hover:from-teal-800 hover:to-slate-900'
                  : 'bg-linear-to-r from-rose-600 to-pink-700 hover:from-rose-700 hover:to-pink-800'
              }`}
            >
              <Unlock className="w-4 h-4" />
              <span>Buka Akses {activeTab === 'guru' ? 'Guru' : 'Orang Tua'}</span>
            </button>
          </form>

          {/* Quick Demo Access Divider */}
          <div className="mt-5 pt-4 border-t border-slate-200 text-center">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
              Pilihan Cepat Pengujian (1-Klik)
            </span>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin(activeTab)}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>
                Masuk Langsung sebagai {activeTab === 'guru' ? 'Ibu Siti Rahma, S.Pd. (Guru)' : 'Bunda Nur (Orang Tua)'}
              </span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
