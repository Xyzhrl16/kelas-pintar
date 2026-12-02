import React, { useState } from 'react';
import { StudentProfile, AuthUser, Role, GradeLevel } from '../../types';
import { sounds } from '../../utils/soundEffects';
import { 
  X, 
  User, 
  Award, 
  Sparkles, 
  School, 
  Heart, 
  Flame, 
  Check, 
  Edit3, 
  BookOpen, 
  ShieldCheck, 
  LogOut, 
  Star, 
  Save, 
  Smile,
  QrCode,
  Calendar,
  GraduationCap
} from 'lucide-react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: Role;
  student: StudentProfile;
  onUpdateStudent: (updated: Partial<StudentProfile>) => void;
  authenticatedGuru: AuthUser | null;
  authenticatedOrangTua: AuthUser | null;
  onLogout: () => void;
  onSwitchRole: (role: Role) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  student,
  onUpdateStudent,
  authenticatedGuru,
  authenticatedOrangTua,
  onLogout,
  onSwitchRole,
}) => {
  const [isEditingSiswa, setIsEditingSiswa] = useState(false);
  const [editedName, setEditedName] = useState(student.name);
  const [editedNickname, setEditedNickname] = useState(student.nickname);
  const [editedSchool, setEditedSchool] = useState(student.school);
  const [editedAvatar, setEditedAvatar] = useState(student.avatar);
  const [editedHobby, setEditedHobby] = useState(student.hobby || 'Membaca Dongeng');
  const [editedFavSubject, setEditedFavSubject] = useState(student.favoriteSubject || 'IPAS Petualang Alam');
  const [editedBio, setEditedBio] = useState(student.bio || 'Semangat belajar setiap hari!');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const studentAvatars = ['👧', '👦', '🧕', '🧑‍🚀', '🦁', '🐼', '🦊', '🦉', '⭐', '🚀', '🎨', '⚽'];

  if (!isOpen) return null;

  const handleSaveStudent = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStudent({
      name: editedName.trim() || student.name,
      nickname: editedNickname.trim() || student.nickname,
      school: editedSchool.trim() || student.school,
      avatar: editedAvatar,
      hobby: editedHobby.trim(),
      favoriteSubject: editedFavSubject.trim(),
      bio: editedBio.trim(),
    });
    sounds.playSuccessSound();
    setIsEditingSiswa(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const currentGradePhase = student.grade <= 2 ? 'Fase A (Kelas 1-2)' : student.grade <= 4 ? 'Fase B (Kelas 3-4)' : 'Fase C (Kelas 5-6)';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border-4 border-amber-300 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header with Role Color Theme */}
        <div className={`p-5 sm:p-6 text-white flex items-center justify-between ${
          currentRole === 'siswa'
            ? 'bg-linear-to-r from-amber-400 via-orange-400 to-amber-500 text-amber-950'
            : currentRole === 'guru'
            ? 'bg-linear-to-r from-teal-700 to-slate-900 text-white'
            : 'bg-linear-to-r from-rose-600 to-pink-700 text-white'
        }`}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/25 border-2 border-white/40 flex items-center justify-center text-3xl shadow-inner">
              {currentRole === 'siswa' ? student.avatar : currentRole === 'guru' ? (authenticatedGuru?.avatar || '👩‍🏫') : (authenticatedOrangTua?.avatar || '👨‍👩‍👧')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-extrabold text-xl sm:text-2xl">
                  {currentRole === 'siswa' ? 'Kartu Anggota Bimbel Siswa' : currentRole === 'guru' ? 'Profil Tentor & Guru Bimbel' : 'Profil Mitra Orang Tua'}
                </h3>
                <span className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full border ${
                  currentRole === 'siswa'
                    ? 'bg-white/40 text-amber-950 border-amber-600/30'
                    : 'bg-white/20 text-white border-white/30'
                }`}>
                  {currentRole === 'siswa' ? 'Siswa Bimbel' : currentRole === 'guru' ? 'Tentor / Guru' : 'Wali Murid'}
                </span>
              </div>
              <p className="text-xs opacity-90 font-medium">
                Bimbel Spesialis Matematika MI & SD · Kurikulum Merdeka
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/20 hover:bg-white/30 transition-colors"
            title="Tutup Menu Profil"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-slate-50/50">
          
          {/* ===================== SISWA PROFILE ===================== */}
          {currentRole === 'siswa' && (
            <div className="space-y-6">
              
              {savedSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-bold flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Profil belajarmu berhasil diperbarui! Tetap semangat ya! ⭐</span>
                </div>
              )}

              {/* Digital Student Card (Kartu Pelajar Ceria) */}
              <div className="relative overflow-hidden bg-linear-to-tr from-amber-400 via-orange-400 to-amber-300 rounded-3xl p-6 text-amber-950 shadow-md border-2 border-amber-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-xl pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 relative z-10">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
                    {/* Big Avatar */}
                    <div 
                      onClick={() => {
                        sounds.playStarChime();
                        setIsEditingSiswa(true);
                      }}
                      className="w-20 h-20 rounded-3xl bg-white shadow-md border-4 border-amber-200 flex items-center justify-center text-4xl cursor-pointer hover:scale-105 transition-transform"
                      title="Klik untuk ganti avatar"
                    >
                      {student.avatar}
                    </div>

                    <div>
                      <div className="inline-block bg-white/40 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1">
                        KARTU ANGGOTA BIMBEL MATEMATIKA MI / SD
                      </div>
                      <h4 className="font-display font-extrabold text-xl sm:text-2xl leading-tight">
                        {student.name}
                      </h4>
                      <p className="text-xs font-bold opacity-80 mt-0.5">
                        {student.bimbelProgram || 'Reguler MI & SD'} · {student.bimbelGroup || 'Grup Bintang 4A'}
                      </p>
                      <p className="text-xs font-semibold text-amber-900 mt-1 flex items-center justify-center sm:justify-start gap-1">
                        <School className="w-3.5 h-3.5 text-amber-800" />
                        <span>{student.school}</span>
                      </p>
                    </div>
                  </div>

                  {/* QR Hologram Badge */}
                  <div className="flex flex-col items-center justify-center bg-white/40 backdrop-blur-xs p-3 rounded-2xl border border-white/60">
                    <QrCode className="w-10 h-10 text-amber-950" />
                    <span className="text-[9px] font-mono font-bold mt-1">BIMBEL-2026</span>
                  </div>
                </div>

                {/* Bio / Motto */}
                <div className="mt-4 pt-3 border-t border-amber-900/15 text-xs text-amber-950 font-medium italic">
                  "{student.bio || 'Belajar dengan riang gembira dan berakhlak mulia.'}"
                </div>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center shadow-2xs">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Total Bintang</div>
                  <div className="font-display font-bold text-lg text-slate-800">{student.stars} ⭐</div>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center shadow-2xs">
                  <Flame className="w-5 h-5 text-orange-500 fill-orange-500 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Hari Berturut</div>
                  <div className="font-display font-bold text-lg text-slate-800">{student.streakDays} Hari</div>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center shadow-2xs">
                  <BookOpen className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Modul Tuntas</div>
                  <div className="font-display font-bold text-lg text-slate-800">{student.completedTopicIds.length} Modul</div>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center shadow-2xs">
                  <Award className="w-5 h-5 text-teal-500 mx-auto mb-1" />
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Medali Karakter</div>
                  <div className="font-display font-bold text-lg text-slate-800">
                    {student.badges.filter((b) => b.unlocked).length} Medali
                  </div>
                </div>
              </div>

              {/* Edit Student Profile Form or View Details */}
              {!isEditingSiswa ? (
                <div className="bg-white p-5 rounded-3xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Informasi Tambahan Belajar
                    </span>
                    <button
                      onClick={() => {
                        sounds.playClueSound();
                        setIsEditingSiswa(true);
                      }}
                      className="text-xs font-bold text-amber-700 hover:text-amber-900 flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 rounded-xl transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Ubah Profil Siswa</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 font-semibold block">Program Bimbel:</span>
                      <span className="text-amber-800 font-bold text-sm mt-0.5 block">{student.bimbelProgram || 'Reguler MI & SD'}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-semibold block">Target Skor Try Out:</span>
                      <span className="text-emerald-700 font-bold text-sm mt-0.5 block">Minimal {student.targetScore || 85} ({student.tryOutHistory?.length || 0} Try Out Selesai)</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-semibold block">Mapel Favorit & Hobi:</span>
                      <span className="text-slate-800 font-bold text-sm mt-0.5 block">{student.favoriteSubject || 'IPAS'} · {student.hobby || 'Membaca'}</span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Edit Form */
                <form onSubmit={handleSaveStudent} className="bg-white p-5 rounded-3xl border-2 border-amber-300 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h5 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
                      <Edit3 className="w-4 h-4 text-amber-600" />
                      Edit Data Pelajar
                    </h5>
                    <button
                      type="button"
                      onClick={() => setIsEditingSiswa(false)}
                      className="text-xs text-slate-400 hover:text-slate-600 font-bold"
                    >
                      Batal
                    </button>
                  </div>

                  {/* Avatar Picker */}
                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-2">Pilih Avatar Ceria:</label>
                    <div className="flex flex-wrap gap-2">
                      {studentAvatars.map((av) => (
                        <button
                          key={av}
                          type="button"
                          onClick={() => {
                            setEditedAvatar(av);
                            sounds.playStarChime();
                          }}
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xl transition-all ${
                            editedAvatar === av
                              ? 'bg-amber-300 border-2 border-amber-600 scale-110 shadow-xs'
                              : 'bg-slate-100 hover:bg-slate-200'
                          }`}
                        >
                          {av}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-600 block mb-1">Nama Lengkap</label>
                      <input
                        type="text"
                        value={editedName}
                        onChange={(e) => setEditedName(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-600 block mb-1">Nama Panggilan</label>
                      <input
                        type="text"
                        value={editedNickname}
                        onChange={(e) => setEditedNickname(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">Madrasah / Sekolah Asal</label>
                    <input
                      type="text"
                      value={editedSchool}
                      onChange={(e) => setEditedSchool(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-semibold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-600 block mb-1">Pelajaran Favorit</label>
                      <input
                        type="text"
                        value={editedFavSubject}
                        onChange={(e) => setEditedFavSubject(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-600 block mb-1">Hobi Belajar</label>
                      <input
                        type="text"
                        value={editedHobby}
                        onChange={(e) => setEditedHobby(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-600 block mb-1">Cita-cita / Motto Belajar</label>
                    <textarea
                      rows={2}
                      value={editedBio}
                      onChange={(e) => setEditedBio(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-linear-to-r from-amber-500 to-orange-500 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Simpan Perubahan Profil</span>
                  </button>
                </form>
              )}

            </div>
          )}

          {/* ===================== GURU PROFILE ===================== */}
          {currentRole === 'guru' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border-2 border-teal-200 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div className="w-20 h-20 rounded-3xl bg-teal-100 border-2 border-teal-300 flex items-center justify-center text-4xl shrink-0">
                  {authenticatedGuru?.avatar || '👩‍🏫'}
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-block bg-teal-100 text-teal-800 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1">
                    Profil Pendidik Profesional
                  </div>
                  <h4 className="font-display font-extrabold text-xl text-slate-800">
                    {authenticatedGuru?.name || 'Ibu Siti Rahma, S.Pd.'}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    NIP: {authenticatedGuru?.identifier || '198507232010012015'}
                  </p>
                  <p className="text-xs text-teal-700 font-bold mt-1">
                    {authenticatedGuru?.institution || 'MI Al-Falah / SD Ceria Bangsa'}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {authenticatedGuru?.title || 'Wali Kelas & Guru Tematik Kurikulum Merdeka'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-1">Peran Pedagogis</div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                    Menyusun Modul Ajar Kurikulum Merdeka & K13, kisi-kisi asesmen HOTS, rubrik analitis, dan pemantau capaian kelas.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-1">Keamanan & Hak Akses</div>
                  <p className="text-xs sm:text-sm text-emerald-800 font-medium leading-relaxed flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Terotentikasi & Dilindungi PIN Pendidik</span>
                  </p>
                </div>
              </div>

              {/* Logout Option for Guru */}
              <div className="pt-3 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Kunci Akses Guru & Logout</span>
                </button>
              </div>
            </div>
          )}

          {/* ===================== ORANG TUA PROFILE ===================== */}
          {currentRole === 'orang_tua' && (
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border-2 border-rose-200 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <div className="w-20 h-20 rounded-3xl bg-rose-100 border-2 border-rose-300 flex items-center justify-center text-4xl shrink-0">
                  {authenticatedOrangTua?.avatar || '👨‍👩‍👧'}
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-block bg-rose-100 text-rose-800 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1">
                    Profil Mitra Wali Murid
                  </div>
                  <h4 className="font-display font-extrabold text-xl text-slate-800">
                    {authenticatedOrangTua?.name || 'Ibu Nur & Pak Budi'}
                  </h4>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    Kontak WhatsApp: {authenticatedOrangTua?.identifier || '0812-3456-7890'}
                  </p>
                  <p className="text-xs text-rose-700 font-bold mt-1">
                    Pendamping Resmi Ananda: {student.name} (Kelas {student.grade})
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-2xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-1">Misi Pendampingan Rumah</div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                    Mendampingi belajar kontekstual tanpa gadget, memberikan motivasi positif harian, dan berkonsultasi seputar kendala belajar.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-1">Pesan Cinta Aktif</div>
                  <p className="text-xs sm:text-sm text-rose-800 font-medium leading-relaxed">
                    {student.parentMessages.length} Pesan motivasi telah dikirimkan ke beranda ananda.
                  </p>
                </div>
              </div>

              {/* Logout Option for Orang Tua */}
              <div className="pt-3 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Kunci Akses Orang Tua & Logout</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 font-medium">
            Kelas Pintar © 2026 — Ekosistem Belajar MI/SD Ramah Anak
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-300 transition-colors"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );
};
