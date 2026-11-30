import { SUBJECTS, SUBJECT_MAP, TOPICS, TOPIC_MAP } from "../data/curriculumIndex";
import {
  AttemptResponse,
  CalibrationVerdict,
  CustomResourceAddition,
  Question,
  QuizAttempt,
  QuizLaunchConfig,
  ShuffledQuestion,
  Topic,
} from "../types/quizora";

/** Fisher-Yates unbiased in-place shuffle (returns a fresh copy). */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Shuffle options inside each MCQ and remap correctIndex cleanly. */
export function shuffleQuestionOptions(q: Question): ShuffledQuestion {
  const indexed = q.options.map((text, origIdx) => ({ text, origIdx }));
  const mixed = fisherYatesShuffle(indexed);
  const newOptions = mixed.map((item) => item.text) as [string, string, string, string];
  const newCorrectIndex = mixed.findIndex((item) => item.origIdx === q.correctIndex);
  return {
    ...q,
    options: newOptions,
    correctIndex: newCorrectIndex,
    originalIndexMap: mixed.map((item) => item.origIdx),
  };
}

/** Build a freshly jumbled quiz of 5–20 questions from topic, subject, or grand semester pool. */
export function buildShuffledQuiz(
  allQuestions: Question[],
  config: QuizLaunchConfig,
): { title: string; questions: ShuffledQuestion[] } {
  const clampedCount = Math.max(5, Math.min(20, Math.round(config.questionCount)));
  let pool: Question[] = [];
  let title = "Grand B.Tech Semester Mix";

  if (config.mode === "topic") {
    pool = allQuestions.filter((q) => q.topicId === config.topicId);
    const topic = TOPIC_MAP[config.topicId];
    title = topic ? topic.name : "Topic Quiz";
  } else if (config.mode === "subject_mix") {
    pool = allQuestions.filter((q) => q.subjectId === config.subjectId);
    const subject = SUBJECT_MAP[config.subjectId];
    title = subject ? `${subject.name} — Full Subject Mix` : "Subject Mix";
  } else {
    pool = [...allQuestions];
    title = "Grand B.Tech 10-Subject Mix";
  }

  const picked = fisherYatesShuffle(pool).slice(0, Math.min(clampedCount, pool.length));
  return {
    title,
    questions: picked.map(shuffleQuestionOptions),
  };
}

export function computeCalibration(scorePercent: number, confidenceRating: number): {
  expectedPercent: number;
  calibrationGap: number;
  verdict: CalibrationVerdict;
  summary: string;
} {
  const clampedConf = Math.max(1, Math.min(5, Math.round(confidenceRating)));
  const expectedPercent = clampedConf * 20;
  const calibrationGap = Math.round(expectedPercent - scorePercent);

  let verdict: CalibrationVerdict = "Well-Calibrated";
  let summary =
    "Your self-awareness closely matches your actual performance — keep testing at increasing difficulty!";

  if (calibrationGap >= 20) {
    verdict = "Overconfident";
    summary =
      "You expected significantly higher marks than you scored. Slow down on tricky wording and verify definitions before submitting.";
  } else if (calibrationGap >= 10) {
    verdict = "Slightly Overconfident";
    summary =
      "A few hidden concept gaps pulled your score below expectation. Review the missed explanations below to lock them in.";
  } else if (calibrationGap <= -20) {
    verdict = "Underconfident";
    summary =
      "You scored much higher than you expected! Trust your preparation — your conceptual intuition is stronger than you think.";
  } else if (calibrationGap <= -10) {
    verdict = "Slightly Underconfident";
    summary =
      "You outperformed your own estimate. Keep building momentum with 15–20 question mixed sets.";
  }

  return { expectedPercent, calibrationGap, verdict, summary };
}

export interface TopicMasteryStat {
  topic: Topic;
  subjectName: string;
  accentColor: string;
  attemptCount: number;
  avgScore: number;
  avgConfidencePct: number;
  avgGap: number;
  latestScore: number | null;
}

export interface SubjectMasteryStat {
  subjectId: string;
  subjectName: string;
  shortCode: string;
  accentColor: string;
  attemptCount: number;
  avgScore: number;
  avgConfidencePct: number;
}

export function computeTopicMastery(attempts: QuizAttempt[]): TopicMasteryStat[] {
  const buckets: Record<string, { scoreSum: number; confSum: number; count: number; latest: number | null }> = {};
  for (const t of TOPICS) {
    buckets[t.id] = { scoreSum: 0, confSum: 0, count: 0, latest: null };
  }

  // Sort chronological so latest gets overwritten properly
  const sorted = [...attempts].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );

  for (const att of sorted) {
    if (buckets[att.topicId]) {
      buckets[att.topicId].scoreSum += att.scorePercent;
      buckets[att.topicId].confSum += att.expectedPercent;
      buckets[att.topicId].count += 1;
      buckets[att.topicId].latest = att.scorePercent;
    } else if (att.responses.length > 0) {
      // Attribute mixed-quiz per-topic accuracy smoothly
      const byTopic: Record<string, { right: number; total: number }> = {};
      for (const r of att.responses) {
        if (!byTopic[r.topicId]) byTopic[r.topicId] = { right: 0, total: 0 };
        byTopic[r.topicId].total += 1;
        if (r.isCorrect) byTopic[r.topicId].right += 1;
      }
      for (const [tid, counts] of Object.entries(byTopic)) {
        if (!buckets[tid]) continue;
        const pct = Math.round((counts.right / counts.total) * 100);
        buckets[tid].scoreSum += pct;
        buckets[tid].confSum += att.expectedPercent;
        buckets[tid].count += 1;
        buckets[tid].latest = pct;
      }
    }
  }

  return TOPICS.map((topic) => {
    const subj = SUBJECT_MAP[topic.subjectId];
    const b = buckets[topic.id];
    const avgScore = b.count > 0 ? Math.round(b.scoreSum / b.count) : 0;
    const avgConfidencePct = b.count > 0 ? Math.round(b.confSum / b.count) : 0;
    return {
      topic,
      subjectName: subj?.name ?? topic.subjectId,
      accentColor: subj?.accentColor ?? "#14B8A6",
      attemptCount: b.count,
      avgScore,
      avgConfidencePct,
      avgGap: b.count > 0 ? avgConfidencePct - avgScore : 0,
      latestScore: b.latest,
    };
  });
}

export function computeSubjectMastery(attempts: QuizAttempt[]): SubjectMasteryStat[] {
  const topicStats = computeTopicMastery(attempts);
  return SUBJECTS.map((subj) => {
    const matching = topicStats.filter((t) => t.topic.subjectId === subj.id && t.attemptCount > 0);
    const totalAttempts = matching.reduce((sum, m) => sum + m.attemptCount, 0);
    const avgScore =
      matching.length > 0
        ? Math.round(matching.reduce((sum, m) => sum + m.avgScore, 0) / matching.length)
        : 0;
    const avgConfidencePct =
      matching.length > 0
        ? Math.round(matching.reduce((sum, m) => sum + m.avgConfidencePct, 0) / matching.length)
        : 0;

    return {
      subjectId: subj.id,
      subjectName: subj.name,
      shortCode: subj.code,
      accentColor: subj.accentColor,
      attemptCount: totalAttempts,
      avgScore,
      avgConfidencePct,
    };
  });
}

export interface StudyRecommendation {
  topic: Topic;
  subjectName: string;
  accentColor: string;
  missedConcepts: string[];
  priorityReason: string;
  customAdditions: CustomResourceAddition[];
}

export function buildStudyRecommendationFromAttempt(
  attempt: QuizAttempt,
  customResources: CustomResourceAddition[],
): StudyRecommendation[] {
  const missedResponses = attempt.responses.filter((r) => !r.isCorrect);
  const topicBuckets: Record<string, AttemptResponse[]> = {};

  if (missedResponses.length > 0) {
    for (const r of missedResponses) {
      if (!topicBuckets[r.topicId]) topicBuckets[r.topicId] = [];
      topicBuckets[r.topicId].push(r);
    }
  } else if (TOPIC_MAP[attempt.topicId]) {
    topicBuckets[attempt.topicId] = [];
  } else if (attempt.responses[0]) {
    topicBuckets[attempt.responses[0].topicId] = [];
  }

  return Object.entries(topicBuckets)
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 3)
    .map(([topicId, misses]) => {
      const topic = TOPIC_MAP[topicId] ?? TOPICS[0];
      const subj = SUBJECT_MAP[topic.subjectId];
      const missedConcepts = Array.from(new Set(misses.map((m) => m.concept)));
      const priorityReason =
        misses.length > 0
          ? `Missed ${misses.length} question${misses.length > 1 ? "s" : ""} here (${missedConcepts.slice(0, 3).join(", ")}). Focus on the cheat-sheet and videos below before re-testing.`
          : "Strong score! Use these enrichment books and challenges to push toward 100% mastery.";

      return {
        topic,
        subjectName: subj?.name ?? topic.subjectId,
        accentColor: subj?.accentColor ?? "#14B8A6",
        missedConcepts: missedConcepts.length > 0 ? missedConcepts : topic.concepts.slice(0, 3),
        priorityReason,
        customAdditions: customResources.filter((r) => r.topicId === topic.id),
      };
    });
}

export function pickNextUpTopic(attempts: QuizAttempt[]): {
  topic: Topic;
  subjectName: string;
  reason: string;
  avgScore: number;
} {
  const stats = computeTopicMastery(attempts);
  const attempted = stats.filter((s) => s.attemptCount > 0);
  if (attempted.length === 0) {
    return {
      topic: TOPICS[0],
      subjectName: SUBJECT_MAP[TOPICS[0].subjectId].name,
      reason: "Start your first calibration check with HTML5 & CSS Layout (or pick any of 10 subjects!).",
      avgScore: 0,
    };
  }

  // Prioritize lowest mastery among attempted topics, or suggest an unexplored new subject if all attempted are >= 80
  const weakest = [...attempted].sort((a, b) => a.avgScore - b.avgScore)[0];
  if (weakest.avgScore < 75) {
    return {
      topic: weakest.topic,
      subjectName: weakest.subjectName,
      reason: `Lowest mastery right now (${weakest.avgScore}%). ${weakest.avgGap >= 15 ? "Also showing overconfidence — great candidate for a Reality Check." : "Review its offline cheat-sheet and retake a 10-question shuffled set."}`,
      avgScore: weakest.avgScore,
    };
  }

  const unattempted = stats.find((s) => s.attemptCount === 0);
  if (unattempted) {
    return {
      topic: unattempted.topic,
      subjectName: unattempted.subjectName,
      reason: `You're cruising on practiced topics! Expand coverage by trying ${unattempted.subjectName}: ${unattempted.topic.name}.`,
      avgScore: 0,
    };
  }

  return {
    topic: weakest.topic,
    subjectName: weakest.subjectName,
    reason: `Keep sharpening your lowest score (${weakest.avgScore}%) with a 15–20 question shuffled drill.`,
    avgScore: weakest.avgScore,
  };
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${String(rem).padStart(2, "0")}`;
}
