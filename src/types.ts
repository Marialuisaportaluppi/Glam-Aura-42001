export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  isCompleted?: boolean;
  videoDurationSeconds: number;
  pdfContent?: string;
}

export interface GlossaryEntry {
  term: string;
  clause: string;
  definition: string;
  notes?: string[];
}

export interface Course {
  id: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Master";
  duration: string;
  lessonsCount: number;
  instructor: string;
  instructorBio: string;
  rating: number;
  reviewCount: number;
  description: string;
  image: string;
  lessons: Lesson[];
  learningObjectives: string[];
}

export interface CosmeticProduct {
  id: string;
  category: "complexion" | "eyes" | "lips" | "cheeks" | "brushes";
  name: string;
  brand: string;
  description: string;
  shade: string;
  hexColor: string;
  inKit?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudentProgress {
  enrolledCourseId: string | null;
  completedLessonIds: string[];
  currentLessonId: string | null;
  quizAnswers: { [questionId: string]: number };
  quizCompleted: boolean;
  scorePercent: number;
  hasCertificate: boolean;
  studentName: string;
  graduationDate: string;
}

export interface LookPreset {
  id: string;
  name: string;
  vibe: string;
  lookImage: string;
  skinTone: string;
  eyeSelection: string;
  shadowColor: string;
  lipColor: string;
  blushColor: string;
  eyelinerStyle: 'Minimal' | 'Classic Wing' | 'Dramatic Cat' | 'Soft Smudged';
  description: string;
}

export interface StudyNote {
  id: string;
  lessonId: string;
  highlightedText: string;
  noteText?: string;
  color: "golden" | "rose" | "emerald";
  createdAt: number;
}

