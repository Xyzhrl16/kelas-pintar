import React from 'react';
import { Role, GradeLevel, AuthUser } from '../types';
import { Sparkles, GraduationCap, Users, Volume2, VolumeX, School, Award, Flame, Lock, Unlock, LogOut } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface NavbarProps {
  currentRole: Role;
  onSelectRole: (role: Role) => void;
  currentGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  stars: number;
  streakDays: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isGuruAuthenticated: boolean;
  isOrangTuaAuthenticated: boolean;
  authenticatedUser: AuthUser | null;
  onLogout: () => void;
  onOpenAuthModal: (role: 'guru' | 'orang_tua') => void;
  onOpenProfile: () => void;
  studentAvatar?: string;
  studentNickname?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onSelectRole,
  currentGrade,
  onSelectGrade,
  stars,
  streakDays,
  soundEnabled,
  onToggleSound,
  isGuruAuthenticated,
  isOrangTuaAuthenticated,
  authenticatedUser,
  onLogout,
  onOpenAuthModal,
  onOpenProfile,
  studentAvatar = '👧',
  studentNickname = 'Salsa',
}) => {
  const handleRoleClick = (target: Role) => {
    if (target === 'siswa') {
      sounds.playStarChime();
      onSelectRole('siswa');
      return;
    }

    if (target === 'guru') {
      if (isGuruAuthenticated) {
        sounds.playClueSound();
        onSelectRole('guru');
      } else {
        onOpenAuthModal('guru');
      }
      return;
    }

    if (target === 'orang_tua') {
      if (isOrangTuaAuthenticated) {
        sounds.playClueSound();
        onSelectRole('orang_tua');
      } else {
        onOpenAuthModal('orang_tua');
      }
      return;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-3">
          
          {/* Brand Logo & Tagline */}
          <div 
            onClick={() => handleRoleClick('siswa')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-linear-to-tr from-amber-400 via-orange-400 to-amber-300 flex items-center justify-center shadow-md shadow-amber-200/50 text-white transform hover:scale-105 transition-transform">
              <Sparkles className="w-7 h-7 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-2xl tracking-tight bg-linear-to-r from-amber-600 via-orange-600 to-rose-600 bg-clip-text text-transparent">
                  Kelas Pintar
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  MI & SD Cerdas
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium hidden sm:block">
                LMS Ramah Anak & Kurikulum Merdeka
              </p>
            </div>
          </div>

          {/* Role Switcher Tabs */}
          <nav className="flex items-center bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80">
            {/* Siswa: Always open for children */}
            <button
              onClick={() => handleRoleClick('siswa')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentRole === 'siswa'
                  ? 'bg-amber-400 text-amber-950 shadow-sm scale-102'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <span className="text-base">🎒</span>
              <span>Siswa</span>
            </button>

            {/* Guru: Protected by Login */}
            <button
              onClick={() => handleRoleClick('guru')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentRole === 'guru'
                  ? 'bg-teal-600 text-white shadow-sm scale-102'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
              title={isGuruAuthenticated ? 'Ruang Guru (Terbuka)' : 'Ruang Guru (Terkunci - Perlu Login)'}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Guru</span>
              {!isGuruAuthenticated ? (
                <Lock className="w-3 h-3 text-slate-400 opacity-80 shrink-0" />
              ) : (
                <Unlock className="w-3 h-3 text-emerald-300 shrink-0" />
              )}
            </button>

            {/* Orang Tua: Protected by Login */}
            <button
              onClick={() => handleRoleClick('orang_tua')}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                currentRole === 'orang_tua'
                  ? 'bg-rose-500 text-white shadow-sm scale-102'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
              title={isOrangTuaAuthenticated ? 'Mitra Orang Tua (Terbuka)' : 'Mitra Orang Tua (Terkunci - Perlu Login)'}
            >
              <Users className="w-4 h-4" />
              <span>Orang Tua</span>
              {!isOrangTuaAuthenticated ? (
                <Lock className="w-3 h-3 text-slate-400 opacity-80 shrink-0" />
              ) : (
                <Unlock className="w-3 h-3 text-pink-200 shrink-0" />
              )}
            </button>
          </nav>

          {/* Right Action Widgets */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Logged in Teacher or Parent Pill & Logout */}
            {authenticatedUser && currentRole !== 'siswa' && (
              <div className="hidden lg:flex items-center gap-2 bg-slate-100 border border-slate-200 px-2.5 py-1.5 rounded-xl">
                <span className="text-sm">{authenticatedUser.avatar}</span>
                <span className="text-xs font-bold text-slate-700 truncate max-w-[120px]">
                  {authenticatedUser.name.split(' ')[0]}
                </span>
                <button
                  onClick={onLogout}
                  className="text-rose-600 hover:text-rose-800 p-1 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Kunci Akses / Logout"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Grade Selector */}
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200/80 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-amber-900">
              <School className="w-3.5 h-3.5 text-amber-600 hidden sm:inline" />
              <span className="hidden md:inline">Kelas:</span>
              <select
                value={currentGrade}
                onChange={(e) => onSelectGrade(Number(e.target.value) as GradeLevel)}
                className="bg-transparent font-bold text-amber-800 focus:outline-hidden cursor-pointer"
              >
                <option value={1}>Kelas 1 (Fase A)</option>
                <option value={2}>Kelas 2 (Fase A)</option>
                <option value={3}>Kelas 3 (Fase B)</option>
                <option value={4}>Kelas 4 (Fase B)</option>
                <option value={5}>Kelas 5 (Fase C)</option>
                <option value={6}>Kelas 6 (Fase C)</option>
              </select>
            </div>

            {/* Stars & Streak Counter for Siswa */}
            {currentRole === 'siswa' && (
              <div className="flex items-center gap-2">
                <div 
                  onClick={() => sounds.playStarChime()}
                  className="flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 border border-amber-300/80 px-3 py-1.5 rounded-xl cursor-pointer transition-colors shadow-2xs"
                  title="Total Bintang Terkumpul"
                >
                  <Award className="w-4 h-4 text-amber-600 fill-amber-500" />
                  <span className="font-display font-bold text-sm text-amber-900">{stars}</span>
                </div>

                <div 
                  className="hidden sm:flex items-center gap-1 bg-orange-100 border border-orange-200 px-2.5 py-1.5 rounded-xl text-xs font-bold text-orange-800"
                  title="Hari Belajar Berturut-turut"
                >
                  <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                  <span>{streakDays} Hari</span>
                </div>
              </div>
            )}

            {/* Profile Menu Button */}
            <button
              onClick={() => {
                sounds.playStarChime();
                onOpenProfile();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-2xs cursor-pointer active:scale-95 ${
                currentRole === 'siswa'
                  ? 'bg-amber-100 hover:bg-amber-200/80 text-amber-950 border-amber-300'
                  : currentRole === 'guru'
                  ? 'bg-teal-50 hover:bg-teal-100 text-teal-900 border-teal-300'
                  : 'bg-rose-50 hover:bg-rose-100 text-rose-900 border-rose-300'
              }`}
              title="Buka Menu & Kartu Profil"
            >
              <span className="text-base leading-none">
                {currentRole === 'siswa'
                  ? studentAvatar
                  : currentRole === 'guru'
                  ? (authenticatedUser?.avatar || '👩‍🏫')
                  : (authenticatedUser?.avatar || '👨‍👩‍👧')}
              </span>
              <span className="hidden sm:inline">
                {currentRole === 'siswa'
                  ? studentNickname
                  : currentRole === 'guru'
                  ? (authenticatedUser ? authenticatedUser.name.split(' ')[0] : 'Profil Guru')
                  : (authenticatedUser ? 'Wali Murid' : 'Profil Orang Tua')}
              </span>
              <span className="text-[10px] bg-white/70 px-1.5 py-0.5 rounded-md font-semibold text-slate-600">
                Profil
              </span>
            </button>

            {/* Logout button for mobile when logged in as teacher/parent */}
            {authenticatedUser && currentRole !== 'siswa' && (
              <button
                onClick={onLogout}
                className="lg:hidden p-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors"
                title="Keluar / Kunci Akses"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}

            {/* Sound Toggle */}
            <button
              onClick={onToggleSound}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              title={soundEnabled ? 'Matikan Suara Efek' : 'Nyalakan Suara Efek'}
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-emerald-600" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-400" />
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
