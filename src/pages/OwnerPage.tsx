import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import {
  BookPlus,
  Crown,
  Download,
  Eye,
  FileJson,
  Github,
  PlusCircle,
  RotateCcw,
  Trash2,
  Upload,
  UserCheck,
  Users,
} from "lucide-react";
import { SUBJECT_MAP, TOPICS } from "../data/curriculumIndex";
import {
  CustomResourceAddition,
  DifficultyLevel,
  Question,
  QuizAttempt,
  QuizoraPersistentState,
  UserAccount,
} from "../types/quizora";

interface OwnerPageProps {
  state: QuizoraPersistentState;
  allQuestionsCount: number;
  onImpersonate: (accountId: string) => void;
  onInspectAttempt: (attempt: QuizAttempt) => void;
  onAddCustomQuestion: (q: Question) => void;
  onAddCustomResource: (r: CustomResourceAddition) => void;
  onDeletePersonalAccount: (accountId: string) => void;
  onImportStateJson: (jsonText: string) => { ok: true } | { ok: false; error: string };
  onResetDemo: () => void;
  onOpenGitHubGuide: () => void;
}

export const OwnerPage: React.FC<OwnerPageProps> = ({
  state,
  allQuestionsCount,
  onImpersonate,
  onInspectAttempt,
  onAddCustomQuestion,
  onAddCustomResource,
  onDeletePersonalAccount,
  onImportStateJson,
  onResetDemo,
  onOpenGitHubGuide,
}) => {
  const [tab, setTab] = useState<"users" | "attempts" | "add_q" | "add_res">("users");
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Add Custom Question form
  const [qTopicId, setQTopicId] = useState(TOPICS[0].id);
  const [qText, setQText] = useState("");
  const [qOpt0, setQOpt0] = useState("");
  const [qOpt1, setQOpt1] = useState("");
  const [qOpt2, setQOpt2] = useState("");
  const [qOpt3, setQOpt3] = useState("");
  const [qCorrect, setQCorrect] = useState(0);
  const [qDiff, setQDiff] = useState<DifficultyLevel>("Medium");
  const [qConcept, setQConcept] = useState("");
  const [qExplain, setQExplain] = useState("");

  // Add Custom Resource form
  const [rTopicId, setRTopicId] = useState(TOPICS[0].id);
  const [rType, setRType] = useState<CustomResourceAddition["type"]>("link");
  const [rTitle, setRTitle] = useState("");
  const [rSubtitle, setRSubtitle] = useState("");
  const [rDetail, setRDetail] = useState("");
  const [rUrl, setRUrl] = useState("");

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quizora_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback("Exported full Quizora JSON backup (accounts, attempts, custom MCQs & resources).");
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportStateJson(String(reader.result || ""));
      if (res.ok) setFeedback("Backup imported cleanly!");
      else setFeedback(`Import error: ${res.error}`);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const submitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim() || !qOpt0.trim() || !qOpt1.trim() || !qOpt2.trim() || !qOpt3.trim()) {
      setFeedback("Please fill in the question stem and all 4 options.");
      return;
    }
    const topic = TOPICS.find((t) => t.id === qTopicId) || TOPICS[0];
    const newQ: Question = {
      id: `custom_${Date.now()}`,
      subjectId: topic.subjectId,
      topicId: topic.id,
      question: qText.trim(),
      options: [qOpt0.trim(), qOpt1.trim(), qOpt2.trim(), qOpt3.trim()],
      correctIndex: qCorrect,
      difficulty: qDiff,
      concept: qConcept.trim() || topic.shortName,
      explanation: qExplain.trim() || "Custom question added via Team PrompterX Owner Center.",
      isCustom: true,
    };
    onAddCustomQuestion(newQ);
    setQText("");
    setQOpt0("");
    setQOpt1("");
    setQOpt2("");
    setQOpt3("");
    setQConcept("");
    setQExplain("");
    setFeedback(`Added new MCQ into ${topic.name}! Total question bank is now ${allQuestionsCount + 1}.`);
  };

  const submitResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rTitle.trim() || !rDetail.trim()) {
      setFeedback("Please provide both a resource title and short study note.");
      return;
    }
    const newR: CustomResourceAddition = {
      id: `res_${Date.now()}`,
      topicId: rTopicId,
      type: rType,
      title: rTitle.trim(),
      subtitle: rSubtitle.trim(),
      detail: rDetail.trim(),
      urlOrQuery: rUrl.trim() || undefined,
      createdAt: new Date().toISOString(),
    };
    onAddCustomResource(newR);
    setRTitle("");
    setRSubtitle("");
    setRDetail("");
    setRUrl("");
    setFeedback("Custom study resource added to the Resource Gallery!");
  };

  const accountLookup: Record<string, UserAccount> = Object.fromEntries(
    state.accounts.map((a) => [a.id, a]),
  );

  const sortedAttempts = [...state.attempts].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
            <Crown className="w-4 h-4" />
            <span>Ultimate Owner Access • Team PrompterX Command Center</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-0.5">
            Master Platform Control
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
            Full visibility across Demo &amp; Personal Accounts, every quiz attempt, live question/resource
            authoring, backups, and offline distribution.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href="./Quizora_Offline_Executable.html"
            download="Quizora_Offline_Executable.html"
            className="btn-brand px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Download Offline File</span>
          </a>
          <button
            type="button"
            onClick={onOpenGitHubGuide}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Guide</span>
          </button>
          <button
            type="button"
            onClick={handleExportBackup}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <FileJson className="w-4 h-4 text-teal-500" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-4 h-4 text-indigo-500" />
            <span>Import JSON</span>
          </button>
          <input ref={fileInputRef} type="file" accept="application/json" onChange={handleImportFile} className="hidden" />
          <button
            type="button"
            onClick={onResetDemo}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Demo</span>
          </button>
        </div>
      </motion.div>

      {feedback && (
        <div className="p-3.5 rounded-xl bg-teal-500/12 border border-teal-500/30 text-xs font-semibold text-teal-800 dark:text-teal-200 flex items-center justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback(null)} className="underline ml-3 cursor-pointer">
            Dismiss
          </button>
        </div>
      )}

      {/* Owner Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Accounts</div>
          <div className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-white mt-1">
            {state.accounts.length}
          </div>
          <div className="text-[11px] text-teal-600 dark:text-teal-400">
            5 Demo + {state.accounts.filter((a) => !a.isDemo).length} Personal
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Question Bank Size</div>
          <div className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-white mt-1">
            {allQuestionsCount}
          </div>
          <div className="text-[11px] text-indigo-600 dark:text-indigo-400">
            400 Core + {state.customQuestions.length} Custom
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Logged Attempts</div>
          <div className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-white mt-1">
            {state.attempts.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Full response history stored</div>
        </div>
        <div className="glass-panel rounded-2xl p-4">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Custom Study Kits</div>
          <div className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-white mt-1">
            {state.customResources.length}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Merged into Gallery</div>
        </div>
      </div>

      {/* Owner Sub-Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 w-fit">
        {(
          [
            { id: "users", label: "All Accounts & Portals", icon: <Users className="w-3.5 h-3.5" /> },
            { id: "attempts", label: "All Student Attempts", icon: <Eye className="w-3.5 h-3.5" /> },
            { id: "add_q", label: "Add Custom Question", icon: <PlusCircle className="w-3.5 h-3.5" /> },
            { id: "add_res", label: "Add Study Resource", icon: <BookPlus className="w-3.5 h-3.5" /> },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
              tab === t.id
                ? "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm"
                : "text-slate-600 dark:text-slate-400"
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: All Accounts */}
      {tab === "users" && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4">Account</th>
                <th className="py-2.5 px-3">User ID</th>
                <th className="py-2.5 px-3">Role / Type</th>
                <th className="py-2.5 px-3">Attempts</th>
                <th className="py-2.5 px-3">Avg Score</th>
                <th className="py-2.5 pl-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
              {state.accounts.map((acc) => {
                const userAttempts = state.attempts.filter((a) => a.userId === acc.id);
                const avg =
                  userAttempts.length > 0
                    ? Math.round(userAttempts.reduce((s, a) => s + a.scorePercent, 0) / userAttempts.length)
                    : null;
                return (
                  <tr key={acc.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/35">
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-slate-900 dark:text-white">{acc.displayName}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {acc.isDemo ? `Demo Profile • ${acc.personaTag}` : "Registered Personal Account"}
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono text-xs text-teal-700 dark:text-teal-300">
                      @{acc.userId}
                    </td>
                    <td className="py-3 px-3 capitalize text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {acc.role}
                    </td>
                    <td className="py-3 px-3 font-mono tabular-nums">{userAttempts.length}</td>
                    <td className="py-3 px-3 font-mono font-bold tabular-nums">
                      {avg !== null ? `${avg}%` : "—"}
                    </td>
                    <td className="py-3 pl-3 text-right space-x-2">
                      <button
                        type="button"
                        onClick={() => onImpersonate(acc.id)}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Open Portal</span>
                      </button>
                      {!acc.isDemo && (
                        <button
                          type="button"
                          onClick={() => onDeletePersonalAccount(acc.id)}
                          title="Remove personal account"
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10 cursor-pointer align-middle"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: All Attempts Log */}
      {tab === "attempts" && (
        <div className="glass-panel rounded-2xl p-5 sm:p-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200/80 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4">Learner</th>
                <th className="py-2.5 px-3">Quiz</th>
                <th className="py-2.5 px-3">Score</th>
                <th className="py-2.5 px-3">Calibration</th>
                <th className="py-2.5 pl-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
              {sortedAttempts.slice(0, 40).map((att) => {
                const who = accountLookup[att.userId];
                return (
                  <tr key={att.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/35">
                    <td className="py-3 pr-4">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {who?.displayName || "Student"}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">@{who?.userId || att.userId}</div>
                    </td>
                    <td className="py-3 px-3 text-xs">
                      <div className="font-semibold text-slate-800 dark:text-slate-100">{att.quizTitle}</div>
                      <div className="text-slate-500">{att.questionCount} Qs</div>
                    </td>
                    <td className="py-3 px-3 font-mono font-bold tabular-nums">{att.scorePercent}%</td>
                    <td className="py-3 px-3 text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {att.calibrationVerdict}
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => onInspectAttempt(att)}
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-500/12 text-teal-700 dark:text-teal-300 hover:bg-teal-500/20 cursor-pointer"
                      >
                        Full Review
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 3: Add Custom Question */}
      {tab === "add_q" && (
        <form onSubmit={submitQuestion} className="glass-panel rounded-2xl p-6 space-y-4 max-w-3xl">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
            Expand Question Bank — Add Custom MCQ
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Subject &amp; Topic
              </label>
              <select
                value={qTopicId}
                onChange={(e) => setQTopicId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
              >
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {SUBJECT_MAP[t.subjectId].name} — {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Difficulty &amp; Concept Tag
              </label>
              <div className="flex gap-2">
                <select
                  value={qDiff}
                  onChange={(e) => setQDiff(e.target.value as DifficultyLevel)}
                  className="px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <input
                  type="text"
                  value={qConcept}
                  onChange={(e) => setQConcept(e.target.value)}
                  placeholder="Concept (e.g., Pointers)"
                  className="flex-1 px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
              Question Text
            </label>
            <textarea
              rows={2}
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder="Write a clear B.Tech question..."
              className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { val: qOpt0, set: setQOpt0, label: "Option A" },
              { val: qOpt1, set: setQOpt1, label: "Option B" },
              { val: qOpt2, set: setQOpt2, label: "Option C" },
              { val: qOpt3, set: setQOpt3, label: "Option D" },
            ].map((o, idx) => (
              <div key={idx}>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  {o.label} {qCorrect === idx && <span className="text-emerald-500">(Correct)</span>}
                </label>
                <input
                  type="text"
                  value={o.val}
                  onChange={(e) => o.set(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Correct Option
              </label>
              <select
                value={qCorrect}
                onChange={(e) => setQCorrect(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
                <option value={3}>Option D</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Explanation (shown during post-quiz review)
              </label>
              <input
                type="text"
                value={qExplain}
                onChange={(e) => setQExplain(e.target.value)}
                placeholder="Explain why the correct answer works..."
                className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>
          </div>

          <button type="submit" className="btn-brand px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer">
            Save Question to Quizora Bank
          </button>
        </form>
      )}

      {/* TAB 4: Add Study Resource */}
      {tab === "add_res" && (
        <form onSubmit={submitResource} className="glass-panel rounded-2xl p-6 space-y-4 max-w-2xl">
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
            Add Custom Book, Video, Link or Note to Gallery
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Topic</label>
              <select
                value={rTopicId}
                onChange={(e) => setRTopicId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
              >
                {TOPICS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {SUBJECT_MAP[t.subjectId].name} — {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">Type</label>
              <select
                value={rType}
                onChange={(e) => setRType(e.target.value as CustomResourceAddition["type"])}
                className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
              >
                <option value="book">Textbook / PDF</option>
                <option value="youtube">YouTube Lecture</option>
                <option value="link">Web Portal</option>
                <option value="cheat">Offline Note</option>
              </select>
            </div>
          </div>
          <input
            type="text"
            value={rTitle}
            onChange={(e) => setRTitle(e.target.value)}
            placeholder="Resource title (e.g., Gate Smashers SQL Joins)"
            className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            value={rSubtitle}
            onChange={(e) => setRSubtitle(e.target.value)}
            placeholder="Author / Channel (optional)"
            className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
          />
          <input
            type="text"
            value={rUrl}
            onChange={(e) => setRUrl(e.target.value)}
            placeholder="Optional URL (https://...)"
            className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
          />
          <textarea
            rows={2}
            value={rDetail}
            onChange={(e) => setRDetail(e.target.value)}
            placeholder="Short note explaining why this helps B.Tech students..."
            className="w-full px-3 py-2 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-sm"
          />
          <button type="submit" className="btn-brand px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer">
            Add to Resource Gallery
          </button>
        </form>
      )}
    </div>
  );
};
