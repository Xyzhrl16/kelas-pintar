import React, { useState, useEffect } from 'react';
import {
  Role,
  GradeLevel,
  StudentProfile,
  ParentMessage,
  AuthUser,
  BimbelSession,
  TryOutResult,
  KlinikPRRequest,
  TutorReportNote,
  BimbelProgram
} from './types';
import { Navbar } from './components/Navbar';
import { SiswaDashboard } from './components/siswa/SiswaDashboard';
import { GuruDashboard } from './components/guru/GuruDashboard';
import { OrangTuaDashboard } from './components/orangtua/OrangTuaDashboard';
import { AuthModal } from './components/auth/AuthModal';
import { LockedRoleView } from './components/auth/LockedRoleView';
import { ProfileModal } from './components/profile/ProfileModal';
import { INITIAL_STUDENT } from './data/mockCurriculum';
import {
  INITIAL_BIMBEL_SESSIONS,
  INITIAL_KLINIK_REQUESTS,
  INITIAL_TUTOR_NOTES,
  INITIAL_TRYOUT_RESULTS
} from './data/bimbelData';
import { sounds } from './utils/soundEffects';
import { Sparkles, HeartHandshake, ShieldCheck, BookOpen } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<Role>('siswa');
  const [currentGrade, setCurrentGrade] = useState<GradeLevel>(4);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Authentication State for Guru/Tentor & Orang Tua
  const [authenticatedGuru, setAuthenticatedGuru] = useState<AuthUser | null>(null);
  const [authenticatedOrangTua, setAuthenticatedOrangTua] = useState<AuthUser | null>(null);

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

  // Student Profile State (with backward-compatible Matematika Bimbel defaults)
  const [student, setStudent] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem('kelas_pintar_student');
      if (saved) {
        const parsed = JSON.parse(saved);
        const filteredHistory = Array.isArray(parsed.tryOutHistory)
          ? parsed.tryOutHistory.filter((r: TryOutResult) => r.subject?.toLowerCase().includes('matematika'))
          : INITIAL_TRYOUT_RESULTS;
        return {
          ...INITIAL_STUDENT,
          ...parsed,
          favoriteSubject: 'Matematika Ceria',
          bimbelProgram: parsed.bimbelProgram || INITIAL_STUDENT.bimbelProgram,
          bimbelGroup: INITIAL_STUDENT.bimbelGroup,
          targetScore: parsed.targetScore || INITIAL_STUDENT.targetScore,
          tryOutHistory: filteredHistory.length > 0 ? filteredHistory : INITIAL_TRYOUT_RESULTS,
        };
      }
    } catch {
      // Ignore
    }
    return INITIAL_STUDENT;
  });

  // Bimbel Weekly Sessions (normalized to focused subject Matematika)
  const [bimbelSessions, setBimbelSessions] = useState<BimbelSession[]>(() => {
    try {
      const saved = localStorage.getItem('kelas_pintar_bimbel_sessions_mat_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_BIMBEL_SESSIONS;
  });

  // Klinik PR Requests
  const [klinikRequests, setKlinikRequests] = useState<KlinikPRRequest[]>(() => {
    try {
      const saved = localStorage.getItem('kelas_pintar_klinik_pr_mat_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_KLINIK_REQUESTS;
  });

  // Tutor Report Notes to Parents
  const [tutorNotes, setTutorNotes] = useState<TutorReportNote[]>(() => {
    try {
      const saved = localStorage.getItem('kelas_pintar_tutor_notes_mat_v1');
      if (saved) return JSON.parse(saved);
    } catch {}
    return INITIAL_TUTOR_NOTES;
  });

  useEffect(() => {
    try {
      localStorage.setItem('kelas_pintar_student', JSON.stringify(student));
    } catch {}
  }, [student]);

  useEffect(() => {
    try {
      localStorage.setItem('kelas_pintar_bimbel_sessions_mat_v1', JSON.stringify(bimbelSessions));
    } catch {}
  }, [bimbelSessions]);

  useEffect(() => {
    try {
      localStorage.setItem('kelas_pintar_klinik_pr_mat_v1', JSON.stringify(klinikRequests));
    } catch {}
  }, [klinikRequests]);

  useEffect(() => {
    try {
      localStorage.setItem('kelas_pintar_tutor_notes_mat_v1', JSON.stringify(tutorNotes));
    } catch {}
  }, [tutorNotes]);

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

  const handleCompleteTryOut = (result: TryOutResult, earnedStars: number) => {
    setStudent((prev) => ({
      ...prev,
      stars: prev.stars + earnedStars,
      tryOutHistory: [result, ...(prev.tryOutHistory || [])],
    }));
  };

  const handleUpdateBimbelPlan = (program: BimbelProgram, targetScore: number) => {
    setStudent((prev) => ({
      ...prev,
      bimbelProgram: program,
      targetScore,
    }));
  };

  const handleToggleSessionAttendance = (sessionId: string) => {
    setBimbelSessions((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, attended: !s.attended } : s))
    );
  };

  const handleAddBimbelSession = (newSession: BimbelSession) => {
    setBimbelSessions((prev) => [newSession, ...prev]);
  };

  const handleUpdateSessionStatus = (
    sessionId: string,
    status: BimbelSession['status'],
    tutorNote?: string
  ) => {
    setBimbelSessions((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              status,
              attended: status === 'Selesai' ? true : s.attended,
              tutorNote: tutorNote !== undefined ? tutorNote : s.tutorNote,
            }
          : s
      )
    );
  };

  const handleAddKlinikRequest = (req: KlinikPRRequest) => {
    setKlinikRequests((prev) => [req, ...prev]);
  };

  const handleRespondKlinikRequest = (
    requestId: string,
    status: KlinikPRRequest['status'],
    tutorResponse: string
  ) => {
    setKlinikRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status, tutorResponse } : r
      )
    );
  };

  const handleAddTutorNote = (note: TutorReportNote) => {
    setTutorNotes((prev) => [note, ...prev]);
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
        
        {/* Siswa Bimbel Dashboard */}
        {currentRole === 'siswa' && (
          <SiswaDashboard
            student={student}
            onUpdateStars={handleUpdateStars}
            onCompleteTopic={handleCompleteTopic}
            onOpenProfile={() => setIsProfileModalOpen(true)}
            bimbelSessions={bimbelSessions}
            onToggleAttendance={handleToggleSessionAttendance}
            onCompleteTryOut={handleCompleteTryOut}
            klinikRequests={klinikRequests}
            onAddKlinikRequest={handleAddKlinikRequest}
          />
        )}

        {/* Tentor / Guru Section: Protected */}
        {currentRole === 'guru' && (
          authenticatedGuru ? (
            <GuruDashboard
              currentGrade={currentGrade}
              onSelectGrade={handleSelectGrade}
              onLockPortal={handleLogout}
              student={student}
              bimbelSessions={bimbelSessions}
              onAddSession={handleAddBimbelSession}
              onUpdateSessionStatus={handleUpdateSessionStatus}
              klinikRequests={klinikRequests}
              onRespondKlinik={handleRespondKlinikRequest}
              tutorNotes={tutorNotes}
              onAddTutorNote={handleAddTutorNote}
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
              bimbelSessions={bimbelSessions}
              tutorNotes={tutorNotes}
              onUpdateBimbelPlan={handleUpdateBimbelPlan}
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
              Bimbel Spesialis Matematika MI & SD, Try Out Numerasi, dan LMS Ramah Anak
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Konten 100% Aman Anak
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-600" />
              Try Out & Modul Matematika Kurikulum Merdeka
            </span>
            <span className="flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-rose-500" />
              Nilai Karakter & Klinik PR Tentor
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
