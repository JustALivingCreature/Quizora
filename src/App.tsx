import React, { useEffect, useMemo, useState } from "react";
import { DemoBar } from "./components/DemoBar";
import { GitHubGuideModal } from "./components/GitHubGuideModal";
import { Navbar } from "./components/Navbar";
import { BASE_QUESTIONS } from "./data/curriculumIndex";
import { loadQuizoraState, resetDemoDataOnly, saveQuizoraState } from "./data/seedStore";
import { AuthPage } from "./pages/AuthPage";
import { DashboardPage } from "./pages/DashboardPage";
import { KnowledgeLabPage } from "./pages/KnowledgeLabPage";
import { OwnerPage } from "./pages/OwnerPage";
import { QuizArenaPage } from "./pages/QuizArenaPage";
import { QuizStudioPage } from "./pages/QuizStudioPage";
import { ResourceGalleryPage } from "./pages/ResourceGalleryPage";
import { ResultReviewPage } from "./pages/ResultReviewPage";
import { TeacherPage } from "./pages/TeacherPage";
import {
  AppView,
  AttemptResponse,
  CustomResourceAddition,
  Question,
  QuizAttempt,
  QuizLaunchConfig,
  QuizoraPersistentState,
  ShuffledQuestion,
} from "./types/quizora";
import { createPersonalAccount, verifyAccountCredentials } from "./utils/auth";
import { buildShuffledQuiz, computeCalibration } from "./utils/quizEngine";

interface ActiveQuizSession {
  config: QuizLaunchConfig;
  title: string;
  questions: ShuffledQuestion[];
}

export default function App() {
  const [state, setState] = useState<QuizoraPersistentState>(() => loadQuizoraState());
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("quizora_theme_v3") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  const activeAccount = useMemo(
    () => state.accounts.find((a) => a.id === state.activeAccountId) ?? null,
    [state.accounts, state.activeAccountId],
  );

  const [currentView, setCurrentView] = useState<AppView>(() => {
    const initial = loadQuizoraState();
    const acc = initial.accounts.find((a) => a.id === initial.activeAccountId);
    if (!acc) return "auth";
    if (acc.role === "owner") return "owner";
    if (acc.role === "teacher") return "teacher";
    return "dashboard";
  });

  const [ownerSessionUnlocked, setOwnerSessionUnlocked] = useState<boolean>(() => {
    const initial = loadQuizoraState();
    const acc = initial.accounts.find((a) => a.id === initial.activeAccountId);
    return acc?.role === "owner";
  });
  const [studioPreset, setStudioPreset] = useState<{ subjectId?: string; topicId?: string }>({});
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizSession | null>(null);
  const [inspectedAttempt, setInspectedAttempt] = useState<{
    attempt: QuizAttempt;
    celebrate: boolean;
  } | null>(null);
  const [githubModalOpen, setGithubModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  useEffect(() => {
    saveQuizoraState(state);
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("quizora_theme_v3", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const allQuestions = useMemo(
    () => [...BASE_QUESTIONS, ...state.customQuestions],
    [state.customQuestions],
  );

  const navigateForRole = (role: "student" | "teacher" | "owner") => {
    if (role === "owner") setCurrentView("owner");
    else if (role === "teacher") setCurrentView("teacher");
    else setCurrentView("dashboard");
  };

  const handleSelectAccount = (accountId: string) => {
    if (!ownerSessionUnlocked) return;
    const found = state.accounts.find((a) => a.id === accountId);
    if (!found) return;
    setState((prev) => ({ ...prev, activeAccountId: found.id }));
    setActiveQuiz(null);
    setInspectedAttempt(null);
    navigateForRole(found.role);
    showToast(`Switched to ${found.displayName}`);
  };

  const handleSignIn = (userId: string, password: string) => {
    const res = verifyAccountCredentials(state.accounts, userId, password);
    if (!res.ok) return res;
    setOwnerSessionUnlocked(res.account.role === "owner");
    setState((prev) => ({ ...prev, activeAccountId: res.account.id }));
    navigateForRole(res.account.role);
    showToast(`Welcome back, ${res.account.displayName}!`);
    return { ok: true as const };
  };

  const handleRegister = (params: {
    displayName: string;
    userId: string;
    password: string;
    role: "student";
  }) => {
    const res = createPersonalAccount(state.accounts, params);
    if (!res.ok) return res;
    setOwnerSessionUnlocked(false);
    setState((prev) => ({
      ...prev,
      accounts: [...prev.accounts, res.account],
      activeAccountId: res.account.id,
    }));
    navigateForRole(res.account.role);
    showToast(`Personal account @${res.account.userId} created!`);
    return { ok: true as const };
  };

  const handleLogout = () => {
    setOwnerSessionUnlocked(false);
    setState((prev) => ({ ...prev, activeAccountId: null }));
    setActiveQuiz(null);
    setInspectedAttempt(null);
    setCurrentView("auth");
  };

  const handleResetDemo = () => {
    if (!ownerSessionUnlocked) return;
    setState((prev) => resetDemoDataOnly(prev));
    showToast("Demo data reset! Your personal accounts were preserved.");
  };

  const handleLaunchQuiz = (config: QuizLaunchConfig) => {
    const built = buildShuffledQuiz(allQuestions, config);
    setActiveQuiz({ config, title: built.title, questions: built.questions });
    setCurrentView("quiz_arena");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompleteQuiz = (
    answers: number[],
    confidenceRating: number,
    durationSeconds: number,
  ) => {
    if (!activeQuiz || !activeAccount) return;

    const responses: AttemptResponse[] = activeQuiz.questions.map((q, idx) => {
      const chosen = answers[idx] ?? -1;
      return {
        questionId: q.id,
        topicId: q.topicId,
        subjectId: q.subjectId,
        questionText: q.question,
        codeSnippet: q.codeSnippet,
        concept: q.concept,
        options: q.options,
        chosenIndex: chosen,
        correctIndex: q.correctIndex,
        isCorrect: chosen === q.correctIndex,
        explanation: q.explanation,
      };
    });

    const correctCount = responses.filter((r) => r.isCorrect).length;
    const scorePercent = Math.round((correctCount / Math.max(1, responses.length)) * 100);
    const cal = computeCalibration(scorePercent, confidenceRating);

    const newAttempt: QuizAttempt = {
      id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      userId: activeAccount.id,
      subjectId: activeQuiz.config.mode === "grand_mix" ? "grand_mix" : activeQuiz.config.subjectId,
      topicId:
        activeQuiz.config.mode === "topic"
          ? activeQuiz.config.topicId
          : activeQuiz.config.mode,
      quizTitle: activeQuiz.title,
      questionCount: responses.length,
      correctCount,
      scorePercent,
      confidenceRating,
      expectedPercent: cal.expectedPercent,
      calibrationGap: cal.calibrationGap,
      calibrationVerdict: cal.verdict,
      durationSeconds,
      timestamp: new Date().toISOString(),
      responses,
    };

    setState((prev) => ({
      ...prev,
      attempts: [...prev.attempts, newAttempt],
    }));
    setInspectedAttempt({ attempt: newAttempt, celebrate: true });
    setCurrentView("result_review");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleImportStateJson = (jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<QuizoraPersistentState>;
      if (!Array.isArray(parsed.accounts) || !Array.isArray(parsed.attempts)) {
        return { ok: false as const, error: "Invalid Quizora JSON format." };
      }
      setState((prev) => ({
        version: 3,
        accounts: parsed.accounts as QuizoraPersistentState["accounts"],
        attempts: parsed.attempts as QuizoraPersistentState["attempts"],
        customQuestions: Array.isArray(parsed.customQuestions)
          ? (parsed.customQuestions as Question[])
          : prev.customQuestions,
        customResources: Array.isArray(parsed.customResources)
          ? (parsed.customResources as CustomResourceAddition[])
          : prev.customResources,
        activeAccountId: prev.activeAccountId,
      }));
      return { ok: true as const };
    } catch {
      return { ok: false as const, error: "Could not parse JSON file." };
    }
  };

  const activeUserAttempts = useMemo(() => {
    if (!activeAccount) return [];
    // If Owner visits Student View directly, show all attempts or owner's own attempts
    if (activeAccount.role === "owner") {
      const own = state.attempts.filter((a) => a.userId === activeAccount.id);
      return own.length > 0 ? own : state.attempts;
    }
    return state.attempts.filter((a) => a.userId === activeAccount.id);
  }, [activeAccount, state.attempts]);

  const studentAccountCount = state.accounts.filter((a) => a.role === "student").length;
  const personalAccountCount = state.accounts.filter((a) => !a.isDemo).length;

  return (
    <div className="min-h-screen relative flex flex-col">
      <div className="quizora-aurora" aria-hidden="true" />

      <DemoBar
        activeAccount={activeAccount}
        showOwnerDemoControls={ownerSessionUnlocked}
        onSelectDemo={handleSelectAccount}
        onResetDemo={handleResetDemo}
        onOpenGitHubGuide={() => setGithubModalOpen(true)}
      />

      <Navbar
        activeAccount={activeAccount}
        currentView={currentView}
        onNavigate={(v) => {
          setCurrentView(v);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        onLogout={handleLogout}
      />

      <main className="relative z-10 flex-1">
        {(!activeAccount || currentView === "auth") && (
          <AuthPage
            totalQuestions={allQuestions.length}
            personalAccountCount={personalAccountCount}
            onSignIn={handleSignIn}
            onRegister={handleRegister}
          />
        )}

        {activeAccount && currentView === "dashboard" && (
          <DashboardPage
            account={activeAccount}
            attempts={activeUserAttempts}
            theme={theme}
            onStartQuizQuick={(subjectId, topicId) => {
              setStudioPreset({ subjectId, topicId });
              setCurrentView("quiz_studio");
            }}
            onGoToQuizStudio={() => setCurrentView("quiz_studio")}
            onInspectAttempt={(attempt) => {
              setInspectedAttempt({ attempt, celebrate: false });
              setCurrentView("result_review");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeAccount && currentView === "quiz_studio" && (
          <QuizStudioPage
            allQuestions={allQuestions}
            initialSubjectId={studioPreset.subjectId}
            initialTopicId={studioPreset.topicId}
            onLaunchQuiz={handleLaunchQuiz}
          />
        )}

        {activeAccount && currentView === "quiz_arena" && activeQuiz && (
          <QuizArenaPage
            quizTitle={activeQuiz.title}
            questions={activeQuiz.questions}
            onCancel={() => {
              setActiveQuiz(null);
              setCurrentView("quiz_studio");
            }}
            onComplete={handleCompleteQuiz}
          />
        )}

        {activeAccount && currentView === "result_review" && inspectedAttempt && (
          <ResultReviewPage
            attempt={inspectedAttempt.attempt}
            customResources={state.customResources}
            celebrate={inspectedAttempt.celebrate}
            onRetakeSimilar={() => {
              if (activeQuiz) {
                handleLaunchQuiz(activeQuiz.config);
              } else {
                setCurrentView("quiz_studio");
              }
            }}
            onBackToDashboard={() => {
              navigateForRole(activeAccount.role);
            }}
          />
        )}

        {activeAccount && currentView === "resources" && (
          <ResourceGalleryPage
            customResources={state.customResources}
            onStartTopicQuiz={(subjectId, topicId) => {
              setStudioPreset({ subjectId, topicId });
              setCurrentView("quiz_studio");
            }}
          />
        )}

        {activeAccount && currentView === "knowledge_lab" && (
          <KnowledgeLabPage account={activeAccount} attempts={activeUserAttempts} />
        )}

        {activeAccount &&
          (activeAccount.role === "teacher" || activeAccount.role === "owner") &&
          currentView === "teacher" && (
            <TeacherPage
              allAttempts={state.attempts}
              studentCount={studentAccountCount}
              theme={theme}
            />
          )}

        {activeAccount && activeAccount.role === "owner" && currentView === "owner" && (
          <OwnerPage
            state={state}
            allQuestionsCount={allQuestions.length}
            onImpersonate={handleSelectAccount}
            onInspectAttempt={(attempt) => {
              setInspectedAttempt({ attempt, celebrate: false });
              setCurrentView("result_review");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            onAddCustomQuestion={(q) =>
              setState((prev) => ({ ...prev, customQuestions: [...prev.customQuestions, q] }))
            }
            onAddCustomResource={(r) =>
              setState((prev) => ({ ...prev, customResources: [...prev.customResources, r] }))
            }
            onDeletePersonalAccount={(id) => {
              setState((prev) => ({
                ...prev,
                accounts: prev.accounts.filter((a) => a.id !== id),
                attempts: prev.attempts.filter((att) => att.userId !== id),
              }));
              showToast("Removed personal account.");
            }}
            onImportStateJson={handleImportStateJson}
            onResetDemo={handleResetDemo}
            onOpenGitHubGuide={() => setGithubModalOpen(true)}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-slate-200/70 dark:border-slate-800/70 py-5 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <strong className="text-slate-800 dark:text-slate-200">Quizora</strong> by{" "}
            <strong className="text-teal-700 dark:text-teal-300">Team PrompterX</strong> • B.Tech 1st-Year CSE
            Learning &amp; Calibration Platform
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setGithubModalOpen(true)}
              className="hover:text-teal-600 dark:hover:text-teal-400 cursor-pointer"
            >
              GitHub Pages Guide
            </button>
            <a
              href="./Quizora_Offline_Executable.html"
              download="Quizora_Offline_Executable.html"
              className="hover:text-teal-600 dark:hover:text-teal-400 font-semibold"
            >
              Download Offline HTML
            </a>
          </div>
        </div>
      </footer>

      <GitHubGuideModal open={githubModalOpen} onClose={() => setGithubModalOpen(false)} />

      {/* Subtle Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold shadow-xl border border-slate-700/60 dark:border-slate-200">
          {toast}
        </div>
      )}
    </div>
  );
}
