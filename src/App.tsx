import React, { useState, useEffect } from 'react';
import { Role, GradeLevel, StudentProfile, ParentMessage, AuthUser } from './types';
import { Navbar } from './components/Navbar';
import { SiswaDashboard } from './components/siswa/SiswaDashboard';
import { GuruDashboard } from './components/guru/GuruDashboard';
import { OrangTuaDashboard } from './components/orangtua/OrangTuaDashboard';
import { AuthModal } from './components/auth/AuthModal';
import { LockedRoleView } from './components/auth/LockedRoleView';
import { ProfileModal } from './components/profile/ProfileModal';
import { INITIAL_STUDENT } from './data/mockCurriculum';
import { sounds } from './utils/soundEffects';
import { Sparkles, HeartHandshake, ShieldCheck, BookOpen } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>('siswa');
  const [currentGrade, setCurrentGrade] = useState<GradeLevel>(4);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Authentication State for Guru & Orang Tua (always locked by default to ensure password is required before entering)
  const [authenticatedGuru, setAuthenticatedGuru] = useState<AuthUser | null>(null);
  const [authenticatedOrangTua, setAuthenticatedOrangTua] = useState<AuthUser | null>(null);

  // Clean up any old persistent auth flags so password is required every time
  useEffect(() => {
    try {
      localStorage.removeItem('kelas_pintar_auth_guru');
      localStorage.removeItem('kelas_pintar_auth_orangtua');
    } catch {}
  }, []);

  // Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authTargetRole, setAuthTargetRole] = useState<'guru' | 'orang_tua'>('guru');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Student Profile State
  const [student, setStudent] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem('kelas_pintar_student');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return INITIAL_STUDENT;
  });

  useEffect(() => {
    try {
      localStorage.setItem('kelas_pintar_student', JSON.stringify(student));
    } catch {
      // Ignore
    }
  }, [student]);

  const handleToggleSound = () => {
    sounds.enabled = !soundEnabled;
    setSoundEnabled(!soundEnabled);
  };

  const handleUpdateStars = (amount: number) => {
    setStudent((prev) => ({
      ...prev,
      stars: prev.stars + amount,
    }));
  };

  const handleCompleteTopic = (topicId: string) => {
    setStudent((prev) => {
      if (prev.completedTopicIds.includes(topicId)) return prev;
      return {
        ...prev,
        completedTopicIds: [...prev.completedTopicIds, topicId],
      };
    });
  };

  const handleSendParentMessage = (newMsg: ParentMessage) => {
    setStudent((prev) => ({
      ...prev,
      parentMessages: [newMsg, ...prev.parentMessages],
    }));
  };

  const handleUpdateParentMessage = (updatedMsg: ParentMessage) => {
    setStudent((prev) => ({
      ...prev,
      parentMessages: prev.parentMessages.map((m) => (m.id === updatedMsg.id ? updatedMsg : m)),
    }));
  };

  const handleDeleteParentMessage = (messageId: string) => {
    setStudent((prev) => ({
      ...prev,
      parentMessages: prev.parentMessages.filter((m) => m.id !== messageId),
    }));
  };

  const handleUpdateStudent = (updated: Partial<StudentProfile>) => {
    setStudent((prev) => ({
      ...prev,
      ...updated,
    }));
  };

  const handleSelectRole = (role: Role) => {
    if (role === 'siswa') {
      // When returning to Siswa, lock adult portals so next entry requires password again
      setAuthenticatedGuru(null);
      setAuthenticatedOrangTua(null);
      setCurrentRole('siswa');
      return;
    }

    if (role === 'guru') {
      if (authenticatedGuru) {
        setCurrentRole('guru');
      } else {
        setAuthTargetRole('guru');
        setIsAuthModalOpen(true);
      }
      return;
    }

    if (role === 'orang_tua') {
      if (authenticatedOrangTua) {
        setCurrentRole('orang_tua');
      } else {
        setAuthTargetRole('orang_tua');
        setIsAuthModalOpen(true);
      }
      return;
    }
  };

  const handleSelectGrade = (grade: GradeLevel) => {
    setCurrentGrade(grade);
    setStudent((prev) => ({
      ...prev,
      grade,
    }));
  };

  const handleOpenAuthModal = (role: 'guru' | 'orang_tua') => {
    setAuthTargetRole(role);
    setIsAuthModalOpen(true);
  };

  const handleLoginSuccess = (user: AuthUser) => {
    if (user.role === 'guru') {
      setAuthenticatedGuru(user);
      setCurrentRole('guru');
    } else {
      setAuthenticatedOrangTua(user);
      setCurrentRole('orang_tua');
    }
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    sounds.playClueSound();
    setAuthenticatedGuru(null);
    setAuthenticatedOrangTua(null);
    setCurrentRole('siswa');
  };

  const currentAuthenticatedUser = currentRole === 'guru' ? authenticatedGuru : currentRole === 'orang_tua' ? authenticatedOrangTua : null;

  return (
    <div className="min-h-screen flex flex-col bg-linear-to-b from-amber-50/60 via-orange-50/30 to-amber-50/70 text-slate-800">
      
      {/* Global Navigation with Profil Menu Button */}
      <Navbar
        currentRole={currentRole}
        onSelectRole={handleSelectRole}
        stars={student.stars}
        streakDays={student.streakDays}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        isGuruAuthenticated={!!authenticatedGuru}
        isOrangTuaAuthenticated={!!authenticatedOrangTua}
        authenticatedUser={currentAuthenticatedUser}
        onLogout={handleLogout}
        onOpenAuthModal={handleOpenAuthModal}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        studentAvatar={student.avatar}
        studentNickname={student.nickname}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Siswa Dashboard: Always Accessible */}
        {currentRole === 'siswa' && (
          <SiswaDashboard
            student={student}
            onUpdateStars={handleUpdateStars}
            onCompleteTopic={handleCompleteTopic}
            onOpenProfile={() => setIsProfileModalOpen(true)}
          />
        )}

        {/* Guru Section: Protected */}
        {currentRole === 'guru' && (
          authenticatedGuru ? (
            <GuruDashboard
              currentGrade={currentGrade}
              onSelectGrade={handleSelectGrade}
              onLockPortal={handleLogout}
            />
          ) : (
            <LockedRoleView
              role="guru"
              onRequestLogin={() => handleOpenAuthModal('guru')}
              onBackToStudent={() => setCurrentRole('siswa')}
            />
          )
        )}

        {/* Orang Tua Section: Protected */}
        {currentRole === 'orang_tua' && (
          authenticatedOrangTua ? (
            <OrangTuaDashboard
              student={student}
              onSendMessage={handleSendParentMessage}
              onUpdateMessage={handleUpdateParentMessage}
              onDeleteMessage={handleDeleteParentMessage}
              onLockPortal={handleLogout}
            />
          ) : (
            <LockedRoleView
              role="orang_tua"
              onRequestLogin={() => handleOpenAuthModal('orang_tua')}
              onBackToStudent={() => setCurrentRole('siswa')}
            />
          )
        )}
      </main>

      {/* Auth Modal for Guru & Orang Tua */}
      <AuthModal
        isOpen={isAuthModalOpen}
        targetRole={authTargetRole}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Menu / Kartu Profil Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        currentRole={currentRole}
        student={student}
        onUpdateStudent={handleUpdateStudent}
        authenticatedGuru={authenticatedGuru}
        authenticatedOrangTua={authenticatedOrangTua}
        onLogout={handleLogout}
        onSwitchRole={handleSelectRole}
      />

      {/* Polite Child-Friendly Footer */}
      <footer className="mt-16 bg-white border-t border-amber-200/80 py-8 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="font-display font-bold text-lg bg-linear-to-r from-amber-600 via-orange-600 to-rose-600 bg-clip-text text-transparent">
              Kelas Pintar
            </span>
            <span className="text-xs text-slate-400">|</span>
            <span className="text-xs font-semibold text-slate-600">
              LMS MI & SD Cerdas, Interaktif, dan Ramah Anak
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Konten 100% Aman Anak
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-600" />
              Kurikulum Merdeka & K13
            </span>
            <span className="flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-rose-500" />
              Nilai Karakter & Budi Pekerti Mulia
            </span>
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-orange-500" />
              Bimbingan Bertahap (Scaffolding AI)
            </span>
          </div>

          <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100">
            Didedikasikan untuk memajukan pendidikan dasar Indonesia yang cerdas, menyenangkan, inklusif, dan berkarakter mulia.
          </p>
        </div>
      </footer>

    </div>
  );
}
