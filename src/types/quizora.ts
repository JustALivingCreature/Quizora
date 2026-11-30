export type UserRole = "student" | "teacher" | "owner";

export type DifficultyLevel = "Easy" | "Medium" | "Hard";

export type CalibrationVerdict =
  | "Overconfident"
  | "Slightly Overconfident"
  | "Well-Calibrated"
  | "Slightly Underconfident"
  | "Underconfident";

export interface BookResource {
  title: string;
  author: string;
  chapter: string;
  note: string;
}

export interface YoutubeResource {
  title: string;
  channel: string;
  searchQuery: string;
  durationHint: string;
}

export interface WebLinkResource {
  title: string;
  url: string;
  provider: string;
  note: string;
}

export interface OfflineCheatItem {
  heading: string;
  summary: string;
  snippet?: string;
}

export interface TopicResourceKit {
  books: BookResource[];
  youtube: YoutubeResource[];
  links: WebLinkResource[];
  practiceSteps: string[];
  offlineCheatSheet: OfflineCheatItem[];
}

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  shortName: string;
  wikiQuery: string;
  concepts: string[];
  resources: TopicResourceKit;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  accentColor: string;
  icon: string;
  description: string;
  semesterTag: string;
}

export interface Question {
  id: string;
  subjectId: string;
  topicId: string;
  question: string;
  codeSnippet?: string;
  options: [string, string, string, string];
  correctIndex: number;
  difficulty: DifficultyLevel;
  concept: string;
  explanation: string;
  isCustom?: boolean;
}

export interface ShuffledQuestion extends Question {
  originalIndexMap: number[];
}

export interface UserAccount {
  id: string;
  userId: string;
  displayName: string;
  passwordHash: string;
  salt: string;
  role: UserRole;
  isDemo: boolean;
  personaTag?: string;
  createdAt: string;
}

export interface AttemptResponse {
  questionId: string;
  topicId: string;
  subjectId: string;
  questionText: string;
  codeSnippet?: string;
  concept: string;
  options: [string, string, string, string];
  chosenIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  subjectId: string;
  topicId: string; // specific topicId OR "subject_mix" OR "grand_mix"
  quizTitle: string;
  questionCount: number;
  correctCount: number;
  scorePercent: number;
  confidenceRating: number; // 1..5
  expectedPercent: number; // 20..100
  calibrationGap: number; // expectedPercent - scorePercent
  calibrationVerdict: CalibrationVerdict;
  durationSeconds: number;
  timestamp: string;
  responses: AttemptResponse[];
}

export interface CustomResourceAddition {
  id: string;
  topicId: string;
  type: "book" | "youtube" | "link" | "cheat";
  title: string;
  subtitle: string;
  detail: string;
  urlOrQuery?: string;
  createdAt: string;
}

export interface QuizoraPersistentState {
  version: number;
  accounts: UserAccount[];
  attempts: QuizAttempt[];
  customQuestions: Question[];
  customResources: CustomResourceAddition[];
  activeAccountId: string | null;
}

export interface QuizLaunchConfig {
  mode: "topic" | "subject_mix" | "grand_mix";
  subjectId: string;
  topicId: string;
  questionCount: number; // 5..20
}

export type AppView =
  | "auth"
  | "dashboard"
  | "quiz_studio"
  | "quiz_arena"
  | "result_review"
  | "resources"
  | "knowledge_lab"
  | "teacher"
  | "owner";
