import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  BookOpen,
  Brain,
  CheckCircle2,
  ExternalLink,
  Globe,
  PlayCircle,
  RotateCcw,
  Sparkles,
  XCircle,
  Youtube,
} from "lucide-react";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { SUBJECT_MAP, TOPIC_MAP } from "../data/curriculumIndex";
import { CustomResourceAddition, QuizAttempt } from "../types/quizora";
import { launchCelebrationConfetti } from "../utils/confetti";
import { buildStudyRecommendationFromAttempt, formatDuration } from "../utils/quizEngine";
import { askAiExplain, fetchWikipediaSummary, WikiSummaryResult } from "../utils/wikiAndAi";

interface ResultReviewPageProps {
  attempt: QuizAttempt;
  customResources: CustomResourceAddition[];
  celebrate?: boolean;
  onRetakeSimilar: () => void;
  onBackToDashboard: () => void;
}

export const ResultReviewPage: React.FC<ResultReviewPageProps> = ({
  attempt,
  customResources,
  celebrate = false,
  onRetakeSimilar,
  onBackToDashboard,
}) => {
  const [filter, setFilter] = useState<"all" | "missed" | "correct">("all");
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);
  const [aiErrorMap, setAiErrorMap] = useState<Record<string, string>>({});
  const [wikiCache, setWikiCache] = useState<Record<string, WikiSummaryResult>>({});
  const [wikiLoadingId, setWikiLoadingId] = useState<string | null>(null);
  const [wikiErrorMap, setWikiErrorMap] = useState<Record<string, string>>({});

  useEffect(() => {
    if (celebrate && attempt.scorePercent >= 75) {
      launchCelebrationConfetti();
    }
  }, [celebrate, attempt.id, attempt.scorePercent]);

  const recommendations = buildStudyRecommendationFromAttempt(attempt, customResources);
  const filteredResponses = attempt.responses.filter((r) =>
    filter === "missed" ? !r.isCorrect : filter === "correct" ? r.isCorrect : true,
  );

  const handleAskAi = async (respIndex: number) => {
    const r = attempt.responses[respIndex];
    const key = `${attempt.id}_${respIndex}`;
    if (aiExplanations[key]) return;
    setAiLoadingId(key);
    setAiErrorMap((prev) => ({ ...prev, [key]: "" }));
    try {
      const topic = TOPIC_MAP[r.topicId];
      const subj = SUBJECT_MAP[r.subjectId];
      const answer = await askAiExplain({
        question: r.questionText,
        chosenOption: r.options[r.chosenIndex],
        correctOption: r.options[r.correctIndex],
        concept: r.concept,
        topicName: topic?.name,
        subjectName: subj?.name,
      });
      setAiExplanations((prev) => ({ ...prev, [key]: answer }));
    } catch (err) {
      setAiErrorMap((prev) => ({
        ...prev,
        [key]: err instanceof Error ? err.message : "Could not load AI explanation.",
      }));
    } finally {
      setAiLoadingId(null);
    }
  };

  const handleWikiLookup = async (key: string, query: string) => {
    if (wikiCache[key]) return;
    setWikiLoadingId(key);
    setWikiErrorMap((prev) => ({ ...prev, [key]: "" }));
    try {
      const res = await fetchWikipediaSummary(query);
      setWikiCache((prev) => ({ ...prev, [key]: res }));
    } catch (err) {
      setWikiErrorMap((prev) => ({
        ...prev,
        [key]: err instanceof Error ? err.message : "Wikipedia lookup failed.",
      }));
    } finally {
      setWikiLoadingId(null);
    }
  };

  const verdictTone =
    attempt.calibrationVerdict === "Well-Calibrated"
      ? "bg-emerald-500/12 border-emerald-500/35 text-emerald-700 dark:text-emerald-300"
      : attempt.calibrationVerdict.includes("Overconfident")
        ? "bg-rose-500/12 border-rose-500/35 text-rose-700 dark:text-rose-300"
        : "bg-amber-500/12 border-amber-500/35 text-amber-700 dark:text-amber-300";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Score & Reality Check Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
              Reality Check Complete • {attempt.quizTitle}
            </div>
            <div className="flex flex-wrap items-baseline gap-4">
              <div className="font-display font-bold text-5xl sm:text-6xl text-slate-900 dark:text-white">
                <AnimatedCounter value={attempt.scorePercent} suffix="%" />
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                <strong>
                  {attempt.correctCount} / {attempt.questionCount}
                </strong>{" "}
                correct • Time: <span className="font-mono">{formatDuration(attempt.durationSeconds)}</span>
              </div>
            </div>
            <div className="pt-1">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${verdictTone}`}
              >
                {attempt.calibrationVerdict === "Well-Calibrated" ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <AlertTriangle className="w-4 h-4" />
                )}
                <span>Calibration Verdict: {attempt.calibrationVerdict}</span>
              </span>
            </div>
          </div>

          {/* Dual Comparison Meters */}
          <div className="lg:w-96 space-y-3.5 bg-slate-100/80 dark:bg-slate-900/70 p-4 rounded-2xl border border-slate-200/70 dark:border-slate-800">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-teal-700 dark:text-teal-300">Actual Quiz Score</span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-white">
                  {attempt.scorePercent}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-700"
                  style={{ width: `${attempt.scorePercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-indigo-700 dark:text-indigo-300">
                  Your Blind Confidence ({attempt.confidenceRating}/5)
                </span>
                <span className="font-mono tabular-nums text-slate-900 dark:text-white">
                  {attempt.expectedPercent}%
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
                  style={{ width: `${attempt.expectedPercent}%` }}
                />
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={onRetakeSimilar}
                className="flex-1 btn-brand py-2 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Shuffled</span>
              </button>
              <button
                type="button"
                onClick={onBackToDashboard}
                className="flex-1 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Post-Test Personalized Study Plan (Books, YouTube, Links, Offline Cheat-Sheets) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-teal-500" />
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
            What to Study Next — Tailored Books, Videos &amp; Offline Notes
          </h2>
        </div>

        <div className="grid gap-5">
          {recommendations.map((rec) => {
            const wikiKey = `rec_${rec.topic.id}`;
            const wikiData = wikiCache[wikiKey];
            return (
              <div key={rec.topic.id} className="glass-panel rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold" style={{ color: rec.accentColor }}>
                      {rec.subjectName}
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                      {rec.topic.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                      {rec.priorityReason}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleWikiLookup(wikiKey, rec.topic.wikiQuery)}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-sky-500/10 border border-sky-500/30 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>
                      {wikiLoadingId === wikiKey ? "Loading Wikipedia..." : "Live Wikipedia Brief"}
                    </span>
                  </button>
                </div>

                {/* Live Wikipedia inline card */}
                {wikiData && (
                  <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-500/25 flex flex-col sm:flex-row gap-4">
                    {wikiData.thumbnailUrl && (
                      <img
                        src={wikiData.thumbnailUrl}
                        alt={wikiData.title}
                        className="w-20 h-20 rounded-lg object-cover shrink-0"
                      />
                    )}
                    <div className="space-y-1 text-xs">
                      <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                        <span>Wikipedia: {wikiData.title}</span>
                        <a
                          href={wikiData.pageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sky-600 dark:text-sky-400 inline-flex items-center gap-0.5 hover:underline"
                        >
                          Read full <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{wikiData.extract}</p>
                    </div>
                  </div>
                )}
                {wikiErrorMap[wikiKey] && (
                  <div className="text-xs text-amber-600 dark:text-amber-400">{wikiErrorMap[wikiKey]}</div>
                )}

                {/* 3 Columns: Books, YouTube, Web + Offline Cheat-Sheet */}
                <div className="grid md:grid-cols-3 gap-4 text-xs">
                  {/* Books */}
                  <div className="p-4 rounded-xl bg-slate-100/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-teal-500" />
                      <span>Recommended Books</span>
                    </div>
                    {rec.topic.resources.books.map((b, i) => (
                      <div key={i} className="space-y-0.5 border-t border-slate-200/70 dark:border-slate-800 pt-2 first:border-0 first:pt-0">
                        <div className="font-semibold text-slate-800 dark:text-slate-100">{b.title}</div>
                        <div className="text-slate-500 dark:text-slate-400">
                          {b.author} • <span className="text-teal-700 dark:text-teal-300">{b.chapter}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* YouTube */}
                  <div className="p-4 rounded-xl bg-slate-100/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <Youtube className="w-4 h-4 text-rose-500" />
                      <span>YouTube Lectures</span>
                    </div>
                    {rec.topic.resources.youtube.map((yt, i) => (
                      <div key={i} className="space-y-0.5 border-t border-slate-200/70 dark:border-slate-800 pt-2 first:border-0 first:pt-0">
                        <a
                          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(yt.searchQuery)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-slate-800 dark:text-slate-100 hover:text-teal-600 dark:hover:text-teal-400 inline-flex items-center gap-1"
                        >
                          <span>{yt.title}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                        <div className="text-slate-500 dark:text-slate-400">
                          {yt.channel} • {yt.durationHint}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Free Portals */}
                  <div className="p-4 rounded-xl bg-slate-100/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
                    <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      <PlayCircle className="w-4 h-4 text-indigo-500" />
                      <span>Free Study Portals</span>
                    </div>
                    {rec.topic.resources.links.map((lk, i) => (
                      <div key={i} className="space-y-0.5 border-t border-slate-200/70 dark:border-slate-800 pt-2 first:border-0 first:pt-0">
                        <a
                          href={lk.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-slate-800 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 inline-flex items-center gap-1"
                        >
                          <span>{lk.title}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                        <div className="text-slate-500 dark:text-slate-400">{lk.note}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Built-In Offline Cheat-Sheet */}
                <div className="p-4 rounded-xl bg-teal-500/[0.07] border border-teal-500/20 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                    Offline Quick Revision Cheat-Sheet (Always Available Without Internet)
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3 text-xs">
                    {rec.topic.resources.offlineCheatSheet.map((item, i) => (
                      <div key={i} className="p-3 rounded-xl bg-white/75 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 space-y-1">
                        <div className="font-bold text-slate-900 dark:text-white">{item.heading}</div>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{item.summary}</p>
                        {item.snippet && (
                          <pre className="p-2 mt-1.5 rounded-lg bg-slate-950 text-teal-200 font-mono text-[11px] overflow-x-auto">
                            <code>{item.snippet}</code>
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Question-by-Question Review */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
            Question-by-Question Review ({attempt.responses.length})
          </h2>
          <div className="flex gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs">
            {(
              [
                { id: "all", label: `All (${attempt.responses.length})` },
                { id: "missed", label: `Missed (${attempt.questionCount - attempt.correctCount})` },
                { id: "correct", label: `Correct (${attempt.correctCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
                  filter === f.id
                    ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredResponses.map((r, idx) => {
            const origIdx = attempt.responses.indexOf(r);
            const aiKey = `${attempt.id}_${origIdx}`;
            return (
              <div
                key={`${r.questionId}_${idx}`}
                className={`glass-panel rounded-2xl p-5 border-l-4 ${
                  r.isCorrect ? "border-l-emerald-500" : "border-l-rose-500"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    {r.isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" /> Q{origIdx + 1} Correct
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-300">
                        <XCircle className="w-4 h-4" /> Q{origIdx + 1} Missed
                      </span>
                    )}
                    <span className="text-slate-400">•</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{r.concept}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAskAi(origIdx)}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Brain className="w-3.5 h-3.5" />
                    <span>{aiLoadingId === aiKey ? "AI Explaining..." : "Ask AI Tutor"}</span>
                  </button>
                </div>

                <p className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white mb-2.5">
                  {r.questionText}
                </p>

                {r.codeSnippet && (
                  <pre className="p-3 mb-3 rounded-xl bg-slate-950 text-teal-200 font-mono text-xs overflow-x-auto">
                    <code>{r.codeSnippet}</code>
                  </pre>
                )}

                <div className="grid sm:grid-cols-2 gap-2 text-xs mb-3">
                  <div
                    className={`p-2.5 rounded-xl border ${
                      r.isCorrect
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200"
                    }`}
                  >
                    <span className="font-bold">Your Answer: </span>
                    {r.options[r.chosenIndex] ?? "Not answered"}
                  </div>
                  <div className="p-2.5 rounded-xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200">
                    <span className="font-bold">Correct Answer: </span>
                    {r.options[r.correctIndex]}
                  </div>
                </div>

                <div className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100/75 dark:bg-slate-900/60 p-3 rounded-xl">
                  <strong className="text-slate-800 dark:text-slate-100">Explanation: </strong>
                  {r.explanation}
                </div>

                {aiExplanations[aiKey] && (
                  <div className="mt-3 p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-xs text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                    <div className="font-bold text-indigo-700 dark:text-indigo-300 mb-1 flex items-center gap-1.5">
                      <Brain className="w-3.5 h-3.5" />
                      <span>Quizora AI Tutor Breakdown</span>
                    </div>
                    {aiExplanations[aiKey]}
                  </div>
                )}
                {aiErrorMap[aiKey] && (
                  <div className="mt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
                    {aiErrorMap[aiKey]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
