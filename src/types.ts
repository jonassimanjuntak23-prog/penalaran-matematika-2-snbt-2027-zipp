export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type AppMode = 'cover' | 'latihan' | 'tryout' | 'hasil';

export type QuestionFormat = 'pg' | 'ya_tidak_table_pg';

export type StimulusVisualType = 'none' | 'grid_board' | 'lamp_shadow' | 'supply_sales_chart';

export interface QuestionOption {
  key: OptionKey;
  label: string; // Supports inline LaTeX ($...$)
  spoken: string; // Natural Indonesian spoken text
}

export interface YesNoStatement {
  id: string;
  text: string; // Supports inline LaTeX ($...$)
  correct: boolean; // true = Ya, false = Tidak
}

export interface IrtParams {
  a: number; // Daya pembeda (discrimination), typically 0.8 - 2.0
  b: number; // Tingkat kesulitan (difficulty), typically -2.0 to +2.0
}

export interface ExplanationContent {
  summary: string;
  steps: string[]; // Supports inline & display LaTeX
  spoken: string; // Natural speech text without raw LaTeX
}

export interface Question {
  number: number; // 1..20 exact PDF numbering
  groupId: string;
  topic: string;
  format: QuestionFormat;
  prompt: string; // Supports inline LaTeX ($...$)
  spokenPrompt: string;
  tableStatements?: YesNoStatement[]; // Only for Q6 & Q14 (PDF exact table format)
  tableChoicePatterns?: Record<OptionKey, [boolean, boolean, boolean]>; // Bidirectional sync table <-> A-E
  options: QuestionOption[];
  correctKey: OptionKey;
  irt: IrtParams;
  formal: ExplanationContent;
  kilat: ExplanationContent;
  difficultyLabel: 'Dasar' | 'Menengah' | 'Menantang';
}

export interface DailyRiceRecord {
  day: string;
  pasokan: number;
  terjual: number;
}

export interface StimulusGroup {
  id: string;
  code: string; // e.g., "TEKS 1"
  title: string;
  topic: string;
  questionRangeLabel: string; // e.g., "Soal 1–4"
  paragraphs: string[]; // Supports inline LaTeX
  spokenText: string;
  visualType: StimulusVisualType;
  visualCaption?: string;
  chartData?: DailyRiceRecord[]; // For TEKS 4
  questions: Question[];
}

export interface SlideQuote {
  header: string;
  footer: string;
}

export interface SavedProgress {
  version: number;
  activeMode: AppMode;
  currentSlideIndex: number; // 0..4 for TEKS 1..5
  answers: Record<number, OptionKey>;
  flagged: Record<number, boolean>;
  tryoutRemainingSec: number;
  tryoutSubmitted: boolean;
  tryoutStarted: boolean;
  lastUpdated: number;
  // Optional per-row table draft before all 3 match an option
  tableDrafts: Record<number, (boolean | null)[]>;
}

export interface TopicMastery {
  topic: string;
  correct: number;
  total: number;
  accuracy: number; // 0..100
  status: 'Kuat' | 'Cukup' | 'Perlu Penguatan';
}

export interface IrtScoreResult {
  scaledScore: number; // 200..800
  theta: number; // -3..+3 ability estimate
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  levelLabel: string;
  topicBreakdown: TopicMastery[];
  recommendations: string[];
  disclaimer: string;
}
