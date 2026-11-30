import { BASE_QUESTIONS, TOPIC_MAP } from "./curriculumIndex";
import {
  AttemptResponse,
  QuizAttempt,
  QuizoraPersistentState,
  UserAccount,
} from "../types/quizora";
import { computeCalibration } from "../utils/quizEngine";

export const STORAGE_KEY = "quizora_prompterx_state_v3";

export function buildDemoAccounts(): UserAccount[] {
  const specs: Array<{
    id: string;
    userId: string;
    displayName: string;
    passwordHash: string;
    salt: string;
    role: UserAccount["role"];
    personaTag: string;
  }> = [
    {
      id: "demo_student1",
      userId: "student1",
      displayName: "Aarav Sharma (Student 1)",
      passwordHash: "a986b0953c2accbcc418760daf4a38a4fcc941bf4b17118dd86a8927eaafa61d",
      salt: "qdemo_s1",
      role: "student",
      personaTag: "Overconfident",
    },
    {
      id: "demo_student2",
      userId: "student2",
      displayName: "Priya Verma (Student 2)",
      passwordHash: "abae66a7acaf15bf57d3314f0b008f97b5a57efa41c05b97d767501129e54e86",
      salt: "qdemo_s2",
      role: "student",
      personaTag: "Balanced / Mixed",
    },
    {
      id: "demo_student3",
      userId: "student3",
      displayName: "Rohan Nair (Student 3)",
      passwordHash: "67997e2784ab43e01bb0ca7e1f1aa3cc8df57345a08b4c6b2592b1e3e2fbb388",
      salt: "qdemo_s3",
      role: "student",
      personaTag: "Underconfident",
    },
    {
      id: "demo_teacher1",
      userId: "teacher1",
      displayName: "Prof. Meera Iyer (Teacher)",
      passwordHash: "02fb266155e01329c00413bebfecc921c9b115db80696a1ec1e11143c622d128",
      salt: "qdemo_t1",
      role: "teacher",
      personaTag: "Faculty Analytics",
    },
    {
      id: "demo_owner",
      userId: "owner",
      displayName: "Team PrompterX (Owner)",
      passwordHash: "f5b3994ebc9e4480e16abfe753f500460da4523ce34ea53b221da07d9d0f4b8c",
      salt: "qdemo_ow",
      role: "owner",
      personaTag: "Ultimate Master Access",
    },
  ];

  return specs.map((s) => ({
    id: s.id,
    userId: s.userId,
    displayName: s.displayName,
    passwordHash: s.passwordHash,
    salt: s.salt,
    role: s.role,
    isDemo: true,
    personaTag: s.personaTag,
    createdAt: "2026-09-01T08:00:00.000Z",
  }));
}

function makeSeededAttempt(
  id: string,
  userId: string,
  topicId: string,
  questionCount: number,
  targetCorrect: number,
  confidenceRating: number,
  daysAgo: number,
  durationSeconds: number,
): QuizAttempt {
  const topic = TOPIC_MAP[topicId];
  const topicQuestions = BASE_QUESTIONS.filter((q) => q.topicId === topicId).slice(0, questionCount);
  const clampedCorrect = Math.max(0, Math.min(topicQuestions.length, targetCorrect));

  const responses: AttemptResponse[] = topicQuestions.map((q, idx) => {
    const isCorrect = idx < clampedCorrect;
    const chosenIndex = isCorrect ? q.correctIndex : (q.correctIndex + 1) % 4;
    return {
      questionId: q.id,
      topicId: q.topicId,
      subjectId: q.subjectId,
      questionText: q.question,
      codeSnippet: q.codeSnippet,
      concept: q.concept,
      options: q.options,
      chosenIndex,
      correctIndex: q.correctIndex,
      isCorrect,
      explanation: q.explanation,
    };
  });

  const scorePercent = Math.round((clampedCorrect / Math.max(1, topicQuestions.length)) * 100);
  const cal = computeCalibration(scorePercent, confidenceRating);
  const ts = new Date(Date.now() - daysAgo * 86400000).toISOString();

  return {
    id,
    userId,
    subjectId: topic.subjectId,
    topicId,
    quizTitle: topic.name,
    questionCount: topicQuestions.length,
    correctCount: clampedCorrect,
    scorePercent,
    confidenceRating,
    expectedPercent: cal.expectedPercent,
    calibrationGap: cal.calibrationGap,
    calibrationVerdict: cal.verdict,
    durationSeconds,
    timestamp: ts,
    responses,
  };
}

export function buildDemoAttempts(): QuizAttempt[] {
  const s1 = "demo_student1"; // Overconfident: high confidence (4-5), mid/low scores
  const s2 = "demo_student2"; // Mixed: varied scores & well-calibrated across all 10 subjects
  const s3 = "demo_student3"; // Underconfident: low confidence (2-3), high actual scores

  return [
    // Student 1 (Overconfident across 10 subjects)
    makeSeededAttempt("seed_s1_1", s1, "web_html_css", 10, 6, 5, 11, 215),
    makeSeededAttempt("seed_s1_2", s1, "web_js_dom", 10, 4, 5, 10, 260),
    makeSeededAttempt("seed_s1_3", s1, "dt_empathize_define", 8, 5, 4, 9, 170),
    makeSeededAttempt("seed_s1_4", s1, "cs_binary_logic", 10, 5, 5, 8, 240),
    makeSeededAttempt("seed_s1_5", s1, "math_matrices_calc", 10, 4, 4, 7, 290),
    makeSeededAttempt("seed_s1_6", s1, "phy_semi_waves", 10, 5, 5, 6, 250),
    makeSeededAttempt("seed_s1_7", s1, "chm_electro_poly", 8, 4, 4, 5, 200),
    makeSeededAttempt("seed_s1_8", s1, "bio_cell_genetics", 8, 6, 5, 4, 185),
    makeSeededAttempt("seed_s1_9", s1, "py_core_ds", 10, 6, 5, 3, 210),
    makeSeededAttempt("seed_s1_10", s1, "c_pointers_mem", 10, 3, 4, 2, 310),
    makeSeededAttempt("seed_s1_11", s1, "db_sql_queries", 10, 5, 5, 1, 225),

    // Student 2 (Mixed / Balanced across all 10 subjects)
    makeSeededAttempt("seed_s2_1", s2, "web_html_css", 10, 9, 4, 12, 190),
    makeSeededAttempt("seed_s2_2", s2, "dt_ideate_proto", 10, 8, 4, 11, 180),
    makeSeededAttempt("seed_s2_3", s2, "cs_os_cpu", 10, 7, 4, 9, 230),
    makeSeededAttempt("seed_s2_4", s2, "math_discrete_prob", 10, 6, 3, 8, 260),
    makeSeededAttempt("seed_s2_5", s2, "phy_mech_optics", 10, 7, 3, 7, 240),
    makeSeededAttempt("seed_s2_6", s2, "chm_atomic_bond", 10, 8, 4, 6, 205),
    makeSeededAttempt("seed_s2_7", s2, "bio_physio_biotech", 10, 8, 4, 5, 195),
    makeSeededAttempt("seed_s2_8", s2, "py_func_oop", 10, 9, 4, 4, 215),
    makeSeededAttempt("seed_s2_9", s2, "c_basics_ctrl", 10, 7, 3, 3, 250),
    makeSeededAttempt("seed_s2_10", s2, "db_design_norm", 10, 6, 3, 2, 245),
    makeSeededAttempt("seed_s2_11", s2, "py_core_ds", 12, 10, 4, 1, 265),

    // Student 3 (Underconfident — strong actual mastery, humble self-rating)
    makeSeededAttempt("seed_s3_1", s3, "web_js_dom", 10, 9, 3, 10, 220),
    makeSeededAttempt("seed_s3_2", s3, "cs_binary_logic", 10, 9, 2, 9, 210),
    makeSeededAttempt("seed_s3_3", s3, "math_matrices_calc", 10, 8, 2, 8, 270),
    makeSeededAttempt("seed_s3_4", s3, "phy_semi_waves", 10, 9, 3, 7, 235),
    makeSeededAttempt("seed_s3_5", s3, "chm_atomic_bond", 10, 8, 2, 6, 215),
    makeSeededAttempt("seed_s3_6", s3, "bio_cell_genetics", 10, 9, 3, 5, 190),
    makeSeededAttempt("seed_s3_7", s3, "py_core_ds", 10, 10, 3, 4, 185),
    makeSeededAttempt("seed_s3_8", s3, "c_pointers_mem", 10, 8, 2, 3, 290),
    makeSeededAttempt("seed_s3_9", s3, "db_sql_queries", 10, 9, 3, 2, 200),
    makeSeededAttempt("seed_s3_10", s3, "dt_empathize_define", 8, 7, 2, 1, 160),
  ];
}

export function createInitialState(): QuizoraPersistentState {
  return {
    version: 3,
    accounts: buildDemoAccounts(),
    attempts: buildDemoAttempts(),
    customQuestions: [],
    customResources: [],
    activeAccountId: null,
  };
}

export function loadQuizoraState(): QuizoraPersistentState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = createInitialState();
      saveQuizoraState(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw) as Partial<QuizoraPersistentState>;
    const demoAccounts = buildDemoAccounts();
    const existingAccounts = Array.isArray(parsed.accounts) ? parsed.accounts : [];
    // Ensure all 5 demo accounts always exist while keeping any user-registered personal accounts
    const personalAccounts = existingAccounts.filter((a) => !a.isDemo);
    const mergedAccounts = [...demoAccounts, ...personalAccounts];

    return {
      version: 3,
      accounts: mergedAccounts,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : buildDemoAttempts(),
      customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
      customResources: Array.isArray(parsed.customResources) ? parsed.customResources : [],
      activeAccountId: typeof parsed.activeAccountId === "string" ? parsed.activeAccountId : null,
    };
  } catch {
    return createInitialState();
  }
}

export function saveQuizoraState(state: QuizoraPersistentState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors safely
  }
}

/** Reset only demo accounts & demo attempts, preserving user-created personal accounts! */
export function resetDemoDataOnly(current: QuizoraPersistentState): QuizoraPersistentState {
  const demoIds = new Set(buildDemoAccounts().map((a) => a.id));
  const personalAccounts = current.accounts.filter((a) => !a.isDemo);
  const personalAttempts = current.attempts.filter((att) => !demoIds.has(att.userId));
  const next: QuizoraPersistentState = {
    version: 3,
    accounts: [...buildDemoAccounts(), ...personalAccounts],
    attempts: [...buildDemoAttempts(), ...personalAttempts],
    customQuestions: current.customQuestions,
    customResources: current.customResources,
    activeAccountId: current.activeAccountId,
  };
  saveQuizoraState(next);
  return next;
}
