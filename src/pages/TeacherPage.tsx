import React, { useState } from "react";
import { motion } from "motion/react";
import { AlertTriangle, BarChart3, Lock, ShieldCheck, TrendingDown, Users } from "lucide-react";
import { AnalyticsCharts } from "../components/AnalyticsCharts";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { QuizAttempt } from "../types/quizora";
import { computeTopicMastery } from "../utils/quizEngine";

interface TeacherPageProps {
  allAttempts: QuizAttempt[];
  studentCount: number;
  theme: "dark" | "light";
}

export const TeacherPage: React.FC<TeacherPageProps> = ({ allAttempts, studentCount, theme }) => {
  const [sortBy, setSortBy] = useState<"lowest" | "highest" | "attempts">("lowest");

  const topicStats = computeTopicMastery(allAttempts);
  const attemptedTopics = topicStats.filter((t) => t.attemptCount > 0);
  const classAvg =
    allAttempts.length > 0
      ? Math.round(allAttempts.reduce((s, a) => s + a.scorePercent, 0) / allAttempts.length)
      : 0;
  const overconfidentCount = allAttempts.filter((a) => a.calibrationVerdict.includes("Overconfident")).length;
  const overconfidentPct =
    allAttempts.length > 0 ? Math.round((overconfidentCount / allAttempts.length) * 100) : 0;

  const weakestThree = [...attemptedTopics].sort((a, b) => a.avgScore - b.avgScore).slice(0, 3);

  const sortedTopics = [...topicStats].sort((a, b) => {
    if (sortBy === "lowest") {
      if (a.attemptCount === 0 && b.attemptCount > 0) return 1;
      if (b.attemptCount === 0 && a.attemptCount > 0) return -1;
      return a.avgScore - b.avgScore;
    }
    if (sortBy === "highest") return b.avgScore - a.avgScore;
    return b.attemptCount - a.attemptCount;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Privacy-First Faculty Dashboard
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-0.5">
            Class Mastery &amp; Calibration Insights
          </h1>
        </div>
        <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-200 text-xs font-semibold inline-flex items-center gap-2">
          <Lock className="w-4 h-4 shrink-0" />
          <span>Privacy Shield Active: Zero Student Names Shown</span>
        </div>
      </motion.div>

      {/* 4 Aggregate KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Class Average Score</span>
            <BarChart3 className="w-4 h-4 text-teal-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter value={classAvg} suffix="%" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">All 10 B.Tech subjects</div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Active Learners</span>
            <Users className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter value={studentCount} />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Aggregated anonymously</div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Total Quiz Attempts</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter value={allAttempts.length} />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Across 20 curriculum topics</div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Overconfidence Rate</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="font-display font-bold text-3xl mt-2 text-slate-900 dark:text-white">
            <AnimatedCounter value={overconfidentPct} suffix="%" />
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Expected ≥10% above actual
          </div>
        </div>
      </div>

      {/* Weakest 3 Topics Priority Alert */}
      {weakestThree.length > 0 && (
        <div className="space-y-3">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-rose-500" />
            <span>Weakest 3 Topics Requiring Class Revision</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {weakestThree.map((item, idx) => (
              <div
                key={item.topic.id}
                className="glass-panel rounded-2xl p-5 border-l-4 border-l-rose-500 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-rose-600 dark:text-rose-400">Priority #{idx + 1}</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
                    {item.avgScore}% avg
                  </span>
                </div>
                <div className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {item.topic.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {item.subjectName} • {item.attemptCount} attempts • Confidence Gap:{" "}
                  <strong className="font-mono">
                    {item.avgGap > 0 ? `+${item.avgGap}%` : `${item.avgGap}%`}
                  </strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Class Analytics Charts */}
      <AnalyticsCharts
        attempts={allAttempts}
        theme={theme}
        title="Aggregate Class Mastery & Calibration Charts"
      />

      {/* 20-Topic Matrix */}
      <div className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              20-Topic Performance Matrix
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Identify curriculum bottlenecks across all 10 B.Tech first-year subjects.
            </p>
          </div>
          <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            {(
              [
                { id: "lowest", label: "Weakest First" },
                { id: "highest", label: "Strongest First" },
                { id: "attempts", label: "Most Practiced" },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSortBy(s.id)}
                className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                  sortBy === s.id
                    ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4">Topic</th>
                <th className="py-2.5 px-3">Subject</th>
                <th className="py-2.5 px-3">Attempts</th>
                <th className="py-2.5 px-3">Class Mastery</th>
                <th className="py-2.5 pl-3">Confidence Gap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
              {sortedTopics.map((row) => (
                <tr key={row.topic.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/35">
                  <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                    {row.topic.name}
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-600 dark:text-slate-300">{row.subjectName}</td>
                  <td className="py-3 px-3 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                    {row.attemptCount}
                  </td>
                  <td className="py-3 px-3">
                    {row.attemptCount === 0 ? (
                      <span className="text-xs text-slate-400">No data</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full ${
                              row.avgScore >= 75
                                ? "bg-emerald-500"
                                : row.avgScore >= 50
                                  ? "bg-amber-500"
                                  : "bg-rose-500"
                            }`}
                            style={{ width: `${row.avgScore}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-white">
                          {row.avgScore}%
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="py-3 pl-3 font-mono text-xs tabular-nums">
                    {row.attemptCount === 0 ? (
                      <span className="text-slate-400">—</span>
                    ) : (
                      <span
                        className={
                          row.avgGap >= 12
                            ? "text-rose-600 dark:text-rose-400 font-semibold"
                            : row.avgGap <= -12
                              ? "text-amber-600 dark:text-amber-400 font-semibold"
                              : "text-emerald-600 dark:text-emerald-400 font-semibold"
                        }
                      >
                        {row.avgGap > 0 ? `+${row.avgGap}%` : `${row.avgGap}%`}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
