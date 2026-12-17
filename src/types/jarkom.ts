export type ChapterId = 'ch4' | 'ch5' | 'ch6';

export type DifficultyTier = 'easy' | 'medium' | 'hard' | 'hots';

export type CalcToolType = 'cidr' | 'fragment' | 'crc' | 'formula' | 'none';

export type QuestionFormat = 'mcq' | 'fill';

export type NavTab = 'beranda' | 'materiUas' | 'uas' | 'dashboard' | 'quiz' | 'calc' | 'reference';

export interface FillAnswerSpec {
  kind: 'number' | 'text' | 'binary' | 'ip';
  expected: string;
  numericValue?: number;
  tolerance?: number;
  accepted?: string[];
  unit?: string;
  placeholder: string;
}

export interface JarkomQuestion {
  id: string;
  chapter: ChapterId;
  subtopic: string;
  difficulty: DifficultyTier;
  format: QuestionFormat;
  calcTool: CalcToolType;
  slideRef: string;
  question: string;
  contextBlock?: string;
  options?: [string, string, string, string];
  correctIndex?: 0 | 1 | 2 | 3;
  answerSpec?: FillAnswerSpec;
  workedSteps?: string[];
  explanation: string;
  keyTakeaway: string;
}

export interface AnswerRecord {
  format: QuestionFormat;
  selectedIndex?: number;
  userInput?: string;
  correct: boolean;
}

export interface ExamRecord {
  id: string;
  timestamp: string;
  totalCorrect: number;
  totalQuestions: number;
  byChapter: Record<ChapterId, { correct: number; total: number }>;
  byTier: Record<DifficultyTier, { correct: number; total: number }>;
  scorePercent: number;
  durationSeconds: number;
}

export interface StudyProgress {
  answers: Record<string, AnswerRecord>;
  examHistory: ExamRecord[];
}

export interface LessonSection {
  id: string;
  chapter: ChapterId;
  title: string;
  subtitle: string;
  cards: {
    id: string;
    title: string;
    tag: string;
    summary: string;
    formula?: string;
    table?: {
      headers: string[];
      rows: string[][];
    };
    pitfalls: string[];
  }[];
}
