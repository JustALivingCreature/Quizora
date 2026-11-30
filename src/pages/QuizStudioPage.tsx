import React, { useState } from "react";
import { motion } from "motion/react";
import { Layers, Play, Shuffle, SlidersHorizontal, Sparkles } from "lucide-react";
import { SubjectIcon } from "../components/SubjectIcon";
import { TiltCard } from "../components/TiltCard";
import { SUBJECTS, getTopicsBySubject } from "../data/curriculumIndex";
import { Question, QuizLaunchConfig } from "../types/quizora";

interface QuizStudioPageProps {
  allQuestions: Question[];
  initialSubjectId?: string;
  initialTopicId?: string;
  onLaunchQuiz: (config: QuizLaunchConfig) => void;
}

const COUNT_PRESETS = [5, 10, 15, 20];

export const QuizStudioPage: React.FC<QuizStudioPageProps> = ({
  allQuestions,
  initialSubjectId,
  initialTopicId,
  onLaunchQuiz,
}) => {
  const [mode, setMode] = useState<"topic" | "subject_mix" | "grand_mix">("topic");
  const [selectedSubjectId, setSelectedSubjectId] = useState(initialSubjectId || SUBJECTS[0].id);
  const topicsForSelected = getTopicsBySubject(selectedSubjectId);
  const [selectedTopicId, setSelectedTopicId] = useState(
    initialTopicId && topicsForSelected.some((t) => t.id === initialTopicId)
      ? initialTopicId
      : topicsForSelected[0].id,
  );
  const [questionCount, setQuestionCount] = useState(10);

  const handleSelectSubject = (subjId: string) => {
    setSelectedSubjectId(subjId);
    const topics = getTopicsBySubject(subjId);
    if (topics.length > 0) {
      setSelectedTopicId(topics[0].id);
    }
    if (mode === "grand_mix") {
      setMode("topic");
    }
  };

  const availablePoolSize =
    mode === "grand_mix"
      ? allQuestions.length
      : mode === "subject_mix"
        ? allQuestions.filter((q) => q.subjectId === selectedSubjectId).length
        : allQuestions.filter((q) => q.topicId === selectedTopicId).length;

  const effectiveCount = Math.min(questionCount, Math.max(5, availablePoolSize));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            Customizable Shuffled Assessment Engine
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-0.5">
            Configure Your Quiz (5 to 20 Questions)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Questions and answer options are Fisher-Yates shuffled every single run from{" "}
            <strong className="text-slate-900 dark:text-white">{allQuestions.length} MCQs</strong> across 10
            B.Tech subjects.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
          {[
            { id: "topic" as const, label: "Single Topic" },
            { id: "subject_mix" as const, label: "Subject Mix" },
            { id: "grand_mix" as const, label: "Grand 10-Subject Mix" },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                mode === m.id
                  ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Step 1: 10 Subject Cards */}
      {mode !== "grand_mix" ? (
        <div>
          <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            1. Choose Subject (10 B.Tech 1st-Year Courses)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {SUBJECTS.map((subj) => {
              const isSelected = subj.id === selectedSubjectId;
              const qCount = allQuestions.filter((q) => q.subjectId === subj.id).length;
              return (
                <TiltCard
                  key={subj.id}
                  accentColor={isSelected ? subj.accentColor : undefined}
                  onClick={() => handleSelectSubject(subj.id)}
                  className={`p-4 text-left ${
                    isSelected
                      ? "ring-2 ring-teal-500/80 bg-teal-500/[0.06] dark:bg-teal-500/[0.12]"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${subj.accentColor}20`, color: subj.accentColor }}
                    >
                      <SubjectIcon name={subj.icon} className="w-4.5 h-4.5" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {subj.code}
                    </span>
                  </div>
                  <div className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug">
                    {subj.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                    {subj.description}
                  </div>
                  <div className="mt-2.5 text-[11px] font-mono font-semibold text-teal-700 dark:text-teal-300">
                    {qCount} MCQs ready
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-indigo-500 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Grand B.Tech 10-Subject Mix Activated
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Draws randomly from all <strong>{allQuestions.length} questions</strong> spanning Web Dev,
              Design Thinking, CS Fundamentals, Maths, Physics, Chemistry, Biology, Python, C, and SQL.
            </p>
          </div>
        </div>
      )}

      {/* Step 2 & 3: Topic Selection + 5-20 Question Count Control */}
      <div className="grid lg:grid-cols-12 gap-5">
        {mode === "topic" && (
          <div className="lg:col-span-6 glass-panel rounded-2xl p-5 space-y-3">
            <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
              2. Choose Specific Topic
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {topicsForSelected.map((topic) => {
                const active = topic.id === selectedTopicId;
                const topicQCount = allQuestions.filter((q) => q.topicId === topic.id).length;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? "border-teal-500 bg-teal-500/10 shadow-sm"
                        : "border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700"
                    }`}
                  >
                    <div className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {topic.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {topic.concepts.slice(0, 3).join(" • ")}
                    </div>
                    <div className="mt-2.5 text-[11px] font-mono font-semibold text-teal-700 dark:text-teal-300">
                      Pool: {topicQCount} MCQs
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Question Count Slider (5 to 20) */}
        <div
          className={`${mode === "topic" ? "lg:col-span-6" : "lg:col-span-12"} glass-panel rounded-2xl p-5 flex flex-col justify-between gap-4`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <h2 className="font-display font-semibold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {mode === "topic" ? "3." : "2."} Select Question Count (Min 5 – Max 20)
                </h2>
              </div>
              <div className="font-display font-bold text-2xl tabular-nums text-teal-700 dark:text-teal-300">
                {effectiveCount} <span className="text-xs font-medium text-slate-500">Questions</span>
              </div>
            </div>

            <input
              type="range"
              min={5}
              max={20}
              step={1}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              aria-label="Number of quiz questions"
              className="w-full quizora-slider cursor-pointer"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {COUNT_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setQuestionCount(n)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                      questionCount === n
                        ? "bg-teal-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    {n} Qs
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                <Shuffle className="w-3.5 h-3.5 text-indigo-500" />
                <span>Questions &amp; options auto-shuffled</span>
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Includes Blind Reality Check confidence calibration &amp; instant study plan.</span>
            </div>
            <button
              type="button"
              onClick={() =>
                onLaunchQuiz({
                  mode,
                  subjectId: selectedSubjectId,
                  topicId: selectedTopicId,
                  questionCount: effectiveCount,
                })
              }
              className="btn-brand px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch {effectiveCount}-Question Quiz</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
