export type Role = 'siswa' | 'guru' | 'orang_tua';

export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface ModulPembelajaran {
  capaianPembelajaran: string;
  tujuanPembelajaran: string[];
  materiPokok: {
    subJudul: string;
    uraian: string;
    contohKasus?: string;
  }[];
  aktivitasLKPD: {
    judulAktivitas: string;
    alatBahan: string;
    langkahKerja: string[];
    pertanyaanRefleksi: string;
  };
  rangkumanInti: string[];
  refleksiKarakter: string;
}

export interface CurriculumTopic {
  id: string;
  title: string;
  grade: GradeLevel;
  subject: string;
  phase: 'Fase A (Kls 1-2)' | 'Fase B (Kls 3-4)' | 'Fase C (Kls 5-6)';
  icon: string;
  color: string;
  summary: string;
  visualAnalogy: string;
  realWorldExample: string;
  characterValue: string;
  learningSteps: string[];
  funFact: string;
  modulPembelajaran?: ModulPembelajaran;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedDate?: string;
  category: 'Karakter' | 'Akademik' | 'Kreativitas';
}

export interface ParentMessage {
  id: string;
  from: string;
  sticker: string;
  message: string;
  date: string;
  read: boolean;
}

export interface StudentProfile {
  name: string;
  nickname: string;
  school: string;
  grade: GradeLevel;
  avatar: string;
  stars: number;
  streakDays: number;
  completedTopicIds: string[];
  badges: Badge[];
  parentMessages: ParentMessage[];
  hobby?: string;
  favoriteSubject?: string;
  bio?: string;
}

export interface TeacherModulAjar {
  id: string;
  curriculum: 'merdeka' | 'k13';
  title: string;
  grade: GradeLevel;
  subject: string;
  learningModel: string;
  duration: string;
  content: string;
  createdAt: string;
}

export interface AuthUser {
  role: 'guru' | 'orang_tua';
  name: string;
  identifier: string;
  avatar: string;
  title?: string;
  institution?: string;
}

