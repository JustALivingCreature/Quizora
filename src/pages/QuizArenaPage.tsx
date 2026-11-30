import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { ShuffledQuestion } from "../types/quizora";
import { formatDuration } from "../utils/quizEngine";

interface QuizArenaPageProps {
  quizTitle: string;
  questions: ShuffledQuestion[];
  onCancel: () => void;
  onComplete: (answers: number[], confidenceRating: number, durationSeconds: number) => void;
}

const CONFIDENCE_OPTIONS = [
  { level: 1, label: "1 — Mostly Guessing", expected: "20%" },
  { level: 2, label: "2 — Shaky / Unsure", expected: "40%" },
  { level: 3, label: "3 — Half Confident", expected: "60%" },
  { level: 4, label: "4 — Pretty Solid", expected: "80%" },
  { level: 5, label: "5 — Nailed It!", expected: "100%" },
];

export const QuizArenaPage: React.FC<QuizArenaPageProps> = ({
  quizTitle,
  questions,
  onCancel,
  onComplete,
}) => {
  const [step, setStep] = useState<"questions" | "confidence">("questions");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(() => questions.map(() => -1));
  const [confidence, setConfidence] = useState<number>(3);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (step !== "questions") return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step]);

  const currentQ = questions[currentIndex];
  const answeredCount = answers.filter((a) => a >= 0).length;
  const allAnswered = answeredCount === questions.length;
  const progressPct = Math.round((answeredCount / Math.max(1, questions.length)) * 100);

  const selectOption = (optIdx: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optIdx;
      return next;
    });
  };

  // Keyboard shortcuts (1-4 to pick, Enter/ArrowRight for next)
  useEffect(() => {
    if (step !== "questions") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key >= "1" && e.key <= "4") {
        selectOption(Number(e.key) - 1);
      } else if (e.key === "ArrowRight") {
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, currentIndex, questions.length]);

  if (step === "confidence") {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel rounded-3xl p-7 sm:p-9 space-y-6 text-center"
        >
          <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Step 2 • Blind Self-Assessment (Reality Check)
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              Your Marks Are Locked!
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Before Quizora reveals your score on <strong>{quizTitle}</strong>, honestly rate how confident you
              feel about your {questions.length} answers.
            </p>
          </div>

          <div className="space-y-2.5 text-left">
            {CONFIDENCE_OPTIONS.map((opt) => {
              const active = confidence === opt.level;
              return (
                <button
                  key={opt.level}
                  type="button"
                  onClick={() => setConfidence(opt.level)}
                  className={`w-full p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                    active
                      ? "border-teal-500 bg-teal-500/12 text-slate-900 dark:text-white shadow-sm"
                      : "border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <span className="font-semibold text-sm">{opt.label}</span>
                  <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                    Expect ~{opt.expected}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep("questions")}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Back to Questions
            </button>
            <button
              type="button"
              onClick={() => onComplete(answers, confidence, elapsedSeconds)}
              className="btn-brand px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Unlock Score &amp; Reality Check</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-5">
      {/* Top Arena Header */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-teal-600 dark:text-teal-400">
            Active Quiz • Question {currentIndex + 1} of {questions.length}
          </div>
          <h1 className="font-display font-bold text-lg text-slate-900 dark:text-white">{quizTitle}</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs font-semibold tabular-nums inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <Clock className="w-3.5 h-3.5 text-teal-500" />
            <span>{formatDuration(elapsedSeconds)}</span>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-rose-500/10 hover:text-rose-600 cursor-pointer"
          >
            Exit
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-slate-200/90 dark:bg-slate-800 overflow-hidden mt-1">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-indigo-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Navigator Strip */}
      <div className="flex flex-wrap gap-1.5">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[idx] >= 0;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`w-8 h-8 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                isCurrent
                  ? "bg-indigo-600 text-white ring-2 ring-indigo-400/50"
                  : isAnswered
                    ? "bg-teal-500/20 text-teal-800 dark:text-teal-200 border border-teal-500/40"
                    : "bg-white/70 dark:bg-slate-900/70 text-slate-500 border border-slate-200 dark:border-slate-800"
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -16 }}
          transition={{ duration: 0.22 }}
          className="glass-panel rounded-2xl p-6 sm:p-7 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">
              Concept: {currentQ.concept}
            </span>
            <span className="font-mono font-semibold text-slate-500 dark:text-slate-400">
              Difficulty: {currentQ.difficulty}
            </span>
          </div>

          <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white leading-snug">
            {currentQ.question}
          </h2>

          {currentQ.codeSnippet && (
            <pre className="p-4 rounded-xl bg-slate-950 text-teal-200 font-mono text-xs sm:text-sm overflow-x-auto border border-slate-800">
              <code>{currentQ.codeSnippet}</code>
            </pre>
          )}

          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const selected = answers[currentIndex] === idx;
              const letter = ["A", "B", "C", "D"][idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectOption(idx)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3 cursor-pointer ${
                    selected
                      ? "border-teal-500 bg-teal-500/12 text-slate-900 dark:text-white shadow-sm"
                      : "border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40 text-slate-700 dark:text-slate-200 hover:border-teal-500/40"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      selected
                        ? "bg-teal-600 text-white"
                        : "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base leading-relaxed pt-0.5">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <div className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Tip: Press keys <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">1</kbd>–
              <kbd className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">4</kbd> to answer
            </div>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="btn-brand px-5 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => setStep("confidence")}
                className="btn-brand px-5 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {allAnswered
                    ? "Submit & Rate Confidence"
                    : `Answer ${questions.length - answeredCount} More`}
                </span>
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {!allAnswered && currentIndex === questions.length - 1 && (
        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-200 text-xs flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 shrink-0" />
          <span>
            You have {questions.length - answeredCount} unanswered question(s). Click any unshaded number above
            to finish them before submitting.
          </span>
        </div>
      )}
    </div>
  );
};
