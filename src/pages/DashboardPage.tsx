import React from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  Play,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { AnalyticsCharts } from "../components/AnalyticsCharts";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { SUBJECT_MAP, TOPICS } from "../data/curriculumIndex";
import { QuizAttempt, UserAccount } from "../types/quizora";
import { computeTopicMastery, formatDuration, pickNextUpTopic } from "../utils/quizEngine";

interface DashboardPageProps {
  account: UserAccount;
  attempts: QuizAttempt[];
  theme: "dark" | "light";
  onStartQuizQuick: (subjectId: string, topicId: string) => void;
  onGoToQuizStudio: () => void;
  onInspectAttempt: (attempt: QuizAttempt) => void;
}

function verdictStyle(verdict: QuizAttempt["calibrationVerdict"]): string {
  if (verdict === "Well-Calibrated") {
    return "text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 border-emerald-500/30";
  }
  if (verdict.includes("Overconfident")) {
    return "text-rose-700 dark:text-rose-300 bg-rose-500/12 border-rose-500/30";
  }
  return "text-amber-700 dark:text-amber-300 bg-amber-500/12 border-amber-500/30";
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  account,
  attempts,
  theme,
  onStartQuizQuick,
  onGoToQuizStudio,
  onInspectAttempt,
}) => {
  const avgScore =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.scorePercent, 0) / attempts.length)
      : 0;
  const avgConf =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.expectedPercent, 0) / attempts.length)
      : 0;
  const avgGap = attempts.length > 0 ? avgConf - avgScore : 0;
  const topicStats = computeTopicMastery(attempts);
  const practicedTopics = topicStats.filter((t) => t.attemptCount > 0).length;
  const nextUp = pickNextUpTopic(attempts);

  const recentAttempts = [...attempts]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 12);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Greeting & Quick Action */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Student Learning Studio • @{account.userId}
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-0.5">
            Welcome back, {account.displayName}
          </h1>
        </div>
        <button
          type="button"
          onClick={onGoToQuizStudio}
          className="btn-brand px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start New Quiz (5–20 Qs)</span>
        </button>
      </motion.div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel glass-panel-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Average Mastery</span>
            <Award className="w-4 h-4 text-teal-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter value={avgScore} suffix="%" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Across {attempts.length} recorded quiz{attempts.length === 1 ? "" : "zes"}
          </div>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Reality Check Gap</span>
            <Target className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter
              value={Math.abs(avgGap)}
              prefix={avgGap > 0 ? "+" : avgGap < 0 ? "-" : ""}
              suffix="%"
            />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {attempts.length === 0
              ? "Take a quiz to calibrate"
              : avgGap >= 12
                ? "Tends Overconfident"
                : avgGap <= -12
                  ? "Tends Underconfident"
                  : "Well-Calibrated!"}
          </div>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Topics Covered</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter value={practicedTopics} suffix={`/${TOPICS.length}`} />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            10 B.Tech 1st-year subjects
          </div>
        </div>

        <div className="glass-panel glass-panel-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Confidence Avg</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter value={avgConf} suffix="%" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Blind pre-reveal self-rating
          </div>
        </div>
      </div>

      {/* Next Up Personalized Recommendation Banner */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6 border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Recommended Next Up</span>
          </div>
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
            {nextUp.subjectName}: {nextUp.topic.name}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">{nextUp.reason}</p>
        </div>
        <button
          type="button"
          onClick={() => onStartQuizQuick(nextUp.topic.subjectId, nextUp.topic.id)}
          className="btn-brand px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <span>Practice This Topic</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 6-Mode Interactive Analytics Charts */}
      <AnalyticsCharts attempts={attempts} theme={theme} />

      {/* Recent Attempts Table with Full Replay Review */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Recent Quiz Attempts &amp; Detailed Reviews
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any attempt to reopen the full question-by-question breakdown and study recommendations.
            </p>
          </div>
        </div>

        {recentAttempts.length === 0 ? (
          <div className="text-center py-10 space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No attempts recorded on this account yet. Launch your first 5–20 question quiz to populate your
              charts!
            </p>
            <button
              type="button"
              onClick={onGoToQuizStudio}
              className="btn-brand px-4 py-2 rounded-xl text-sm font-semibold cursor-pointer"
            >
              Launch First Quiz
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 pr-4">Quiz / Subject</th>
                  <th className="py-2.5 px-3">Score</th>
                  <th className="py-2.5 px-3">Confidence</th>
                  <th className="py-2.5 px-3">Calibration</th>
                  <th className="py-2.5 px-3 hidden sm:table-cell">Time</th>
                  <th className="py-2.5 pl-3 text-right">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                {recentAttempts.map((att) => {
                  const subj = SUBJECT_MAP[att.subjectId];
                  return (
                    <tr
                      key={att.id}
                      onClick={() => onInspectAttempt(att)}
                      className="hover:bg-slate-100/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                    >
                      <td className="py-3 pr-4">
                        <div className="font-semibold text-slate-900 dark:text-white">{att.quizTitle}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {subj ? subj.name : "Grand Semester Mix"} • {att.questionCount} Qs
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                        {att.scorePercent}%{" "}
                        <span className="text-xs font-normal text-slate-500">
                          ({att.correctCount}/{att.questionCount})
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                        {att.confidenceRating}/5 ({att.expectedPercent}%)
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold ${verdictStyle(att.calibrationVerdict)}`}
                        >
                          {att.calibrationVerdict === "Well-Calibrated" ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5" />
                          )}
                          <span>{att.calibrationVerdict}</span>
                        </span>
                      </td>
                      <td className="py-3 px-3 hidden sm:table-cell text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDuration(att.durationSeconds)}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectAttempt(att);
                          }}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-500/10 hover:bg-teal-500/20 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Review</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
