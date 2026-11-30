import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  BookMarked,
  Brain,
  ExternalLink,
  Globe,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import { SUBJECT_MAP, TOPICS } from "../data/curriculumIndex";
import { QuizAttempt, UserAccount } from "../types/quizora";
import { computeTopicMastery } from "../utils/quizEngine";
import {
  askAiCoach,
  askAiRecommend,
  checkAiServerHealth,
  fetchWikipediaSummary,
  WikiSummaryResult,
} from "../utils/wikiAndAi";

interface KnowledgeLabPageProps {
  account: UserAccount;
  attempts: QuizAttempt[];
}

const WIKI_PRESETS = [
  "Von Neumann architecture",
  "Eigenvalues and eigenvectors",
  "Nernst equation",
  "CRISPR",
  "Database normalization",
  "Pointer (computer programming)",
  "Python (programming language)",
  "Semiconductor",
];

export const KnowledgeLabPage: React.FC<KnowledgeLabPageProps> = ({ account, attempts }) => {
  // Live Wikipedia State
  const [wikiQuery, setWikiQuery] = useState("Database normalization");
  const [wikiResult, setWikiResult] = useState<WikiSummaryResult | null>(null);
  const [wikiLoading, setWikiLoading] = useState(false);
  const [wikiError, setWikiError] = useState<string | null>(null);

  // Free AI Study Coach State
  const [aiStatus, setAiStatus] = useState<{ checked: boolean; available: boolean }>({
    checked: false,
    available: false,
  });
  const [coachInput, setCoachInput] = useState("");
  const [coachAnswer, setCoachAnswer] = useState<string | null>(null);
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);

  // AI Resource Recommender State
  const [recTopicId, setRecTopicId] = useState(TOPICS[0].id);
  const [recAnswer, setRecAnswer] = useState<string | null>(null);
  const [recLoading, setRecLoading] = useState(false);
  const [recError, setRecError] = useState<string | null>(null);

  useEffect(() => {
    checkAiServerHealth().then((res) => {
      setAiStatus({ checked: true, available: res.online && res.aiAvailable });
    });
    runWikiSearch("Database normalization");
  }, []);

  const weakTopics = computeTopicMastery(attempts)
    .filter((t) => t.attemptCount > 0)
    .sort((a, b) => a.avgScore - b.avgScore)
    .slice(0, 4)
    .map((t) => `${t.topic.name} (${t.avgScore}%)`);

  async function runWikiSearch(q: string) {
    setWikiLoading(true);
    setWikiError(null);
    try {
      const res = await fetchWikipediaSummary(q);
      setWikiResult(res);
    } catch (err) {
      setWikiError(err instanceof Error ? err.message : "Could not load Wikipedia summary.");
      setWikiResult(null);
    } finally {
      setWikiLoading(false);
    }
  }

  const handleCoachSubmit = async (e: React.FormEvent, presetPrompt?: string) => {
    e.preventDefault();
    const prompt = (presetPrompt ?? coachInput).trim();
    if (!prompt) return;
    setCoachLoading(true);
    setCoachError(null);
    try {
      const ans = await askAiCoach({
        prompt,
        weakTopics,
        studentName: account.displayName,
      });
      setCoachAnswer(ans);
    } catch (err) {
      setCoachError(err instanceof Error ? err.message : "AI Study Coach failed.");
    } finally {
      setCoachLoading(false);
    }
  };

  const handleRecommend = async () => {
    const topic = TOPICS.find((t) => t.id === recTopicId) || TOPICS[0];
    const subj = SUBJECT_MAP[topic.subjectId];
    setRecLoading(true);
    setRecError(null);
    try {
      const ans = await askAiRecommend({
        subjectName: subj.name,
        topicName: topic.name,
        missedConcepts: topic.concepts.slice(0, 4),
      });
      setRecAnswer(ans);
    } catch (err) {
      setRecError(err instanceof Error ? err.message : "Could not fetch AI resource roadmap.");
    } finally {
      setRecLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          Free Online Knowledge Integration
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-0.5">
          Live Wikipedia Explorer &amp; AI Study Coach
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-3xl">
          Wikipedia runs 100% free directly in your browser (including static GitHub Pages). The AI Study
          Coach and Resource Recommender run safely through the free-tier server proxy when online.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left: Live Wikipedia Explorer */}
        <div className="lg:col-span-6 glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  Live Wikipedia Explorer
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Direct Wikipedia REST API • Works free on GitHub Pages
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runWikiSearch(wikiQuery);
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={wikiQuery}
                onChange={(e) => setWikiQuery(e.target.value)}
                placeholder="Search any CS, Maths, Physics, Python, C, or SQL concept..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 hover:bg-sky-700 text-white cursor-pointer"
            >
              Lookup
            </button>
          </form>

          {/* Topic Preset Chips */}
          <div className="flex flex-wrap gap-1.5">
            {WIKI_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setWikiQuery(preset);
                  runWikiSearch(preset);
                }}
                className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-sky-500/15 hover:text-sky-700 dark:hover:text-sky-300 transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>

          {wikiLoading && (
            <div className="space-y-2.5 p-4 rounded-xl border border-slate-200/70 dark:border-slate-800">
              <div className="h-5 w-1/2 rounded quizora-shimmer" />
              <div className="h-3.5 w-full rounded quizora-shimmer" />
              <div className="h-3.5 w-5/6 rounded quizora-shimmer" />
            </div>
          )}

          {wikiError && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
              {wikiError}
            </div>
          )}

          {wikiResult && !wikiLoading && (
            <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 space-y-3">
              <div className="flex items-start gap-4">
                {wikiResult.thumbnailUrl && (
                  <img
                    src={wikiResult.thumbnailUrl}
                    alt={wikiResult.title}
                    className="w-24 h-24 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                  />
                )}
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                    {wikiResult.title}
                  </h3>
                  {wikiResult.description && (
                    <div className="text-xs font-medium text-sky-700 dark:text-sky-300">
                      {wikiResult.description}
                    </div>
                  )}
                </div>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {wikiResult.extract}
              </p>
              <a
                href={wikiResult.pageUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
              >
                <span>Open full Wikipedia article</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Right: Free AI Study Coach + AI Resource Recommender */}
        <div className="lg:col-span-6 space-y-6">
          {/* AI Coach Card */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                    AI Study Coach &amp; Concept Explainer
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Tailored to your B.Tech CSE 1st-year level (HTML/JS/Python/C)
                  </p>
                </div>
              </div>
              {aiStatus.checked && (
                <span
                  className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg ${
                    aiStatus.available
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {aiStatus.available ? "Live AI Ready" : "Static / Offline Mode"}
                </span>
              )}
            </div>

            <form onSubmit={handleCoachSubmit} className="space-y-3">
              <textarea
                rows={3}
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                placeholder="Ask anything... e.g., Explain pointers vs arrays in C simply, or build a 3-day revision plan for my weakest topics!"
                className="w-full p-3.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Build a 3-day study plan for my weakest topics",
                    "Explain malloc vs calloc in C simply",
                    "Explain 1NF, 2NF, 3NF with a student table",
                  ].map((quick) => (
                    <button
                      key={quick}
                      type="button"
                      onClick={(e) => {
                        setCoachInput(quick);
                        handleCoachSubmit(e, quick);
                      }}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 cursor-pointer"
                    >
                      {quick}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={coachLoading || !coachInput.trim()}
                  className="btn-brand px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{coachLoading ? "Thinking..." : "Ask AI Coach"}</span>
                </button>
              </div>
            </form>

            {coachError && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
                {coachError}
              </div>
            )}

            {coachAnswer && (
              <div className="p-4 rounded-xl bg-indigo-500/[0.08] border border-indigo-500/25 text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                {coachAnswer}
              </div>
            )}
          </div>

          {/* AI Free Resource Recommender Card */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-teal-500/15 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <BookMarked className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  AI Free Resource Recommender
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Generate a fresh free-only book, YouTube &amp; practice roadmap for any topic
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <select
                value={recTopicId}
                onChange={(e) => setRecTopicId(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              >
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {SUBJECT_MAP[t.subjectId].name} — {t.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={recLoading}
                onClick={handleRecommend}
                className="btn-brand px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{recLoading ? "Generating..." : "Recommend Resources"}</span>
              </button>
            </div>

            {recError && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
                {recError}
              </div>
            )}

            {recAnswer && (
              <div className="p-4 rounded-xl bg-teal-500/[0.08] border border-teal-500/25 text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                {recAnswer}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
