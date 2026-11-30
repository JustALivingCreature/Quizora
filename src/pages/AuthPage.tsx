import React, { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Download,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";

interface AuthPageProps {
  totalQuestions: number;
  personalAccountCount: number;
  onSignIn: (userId: string, password: string) => { ok: true } | { ok: false; error: string };
  onRegister: (params: {
    displayName: string;
    userId: string;
    password: string;
    role: "student";
  }) => { ok: true } | { ok: false; error: string };
}

export const AuthPage: React.FC<AuthPageProps> = ({
  totalQuestions,
  personalAccountCount,
  onSignIn,
  onRegister,
}) => {
  const [tab, setTab] = useState<"signin" | "register">("signin");
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [regName, setRegName] = useState("");
  const [regId, setRegId] = useState("");
  const [regPass, setRegPass] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = onSignIn(loginId, loginPass);
    if (!res.ok) setError(res.error);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = onRegister({
      displayName: regName,
      userId: regId,
      password: regPass,
      role: "student",
    });
    if (!res.ok) setError(res.error);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        {/* Left Hero Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-teal-500/10 border border-teal-500/25 text-teal-700 dark:text-teal-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>B.Tech 1st-Year CSE Learning &amp; Calibration Studio</span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.1] text-slate-900 dark:text-white">
            Master all 10 semester subjects with{" "}
            <span className="text-brand-gradient">Quizora</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            Built by <strong className="text-slate-900 dark:text-white">Team PrompterX</strong>. Create your
            own free personal account to take freshly shuffled{" "}
            <strong className="text-slate-900 dark:text-white">5 to 20 question</strong> quizzes, test your
            honest confidence before marks unlock, study built-in books/YouTube/offline cheat-sheets, and
            explore live Wikipedia &amp; free AI coaching.
          </p>

          {/* Compact Stat Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {[
              { label: "Subjects", value: "10", sub: "20 core topics" },
              { label: "Question Bank", value: `${totalQuestions}+`, sub: "Shuffled MCQs" },
              { label: "Quiz Length", value: "5–20", sub: "Your choice" },
              { label: "Personal Accts", value: `${personalAccountCount}`, sub: "Private progress" },
            ].map((item) => (
              <div key={item.label} className="glass-panel rounded-xl p-3.5">
                <div className="font-display font-bold text-2xl tabular-nums text-slate-900 dark:text-white">
                  {item.value}
                </div>
                <div className="text-xs font-semibold text-teal-700 dark:text-teal-300">{item.label}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.sub}</div>
              </div>
            ))}
          </div>

          {/* Standalone Offline Download CTA */}
          <div className="glass-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-display font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Run Quizora locally on any laptop (Zero Internet)</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Download the self-contained single HTML executable — includes all 400 shuffled MCQs, 10
                subjects, offline cheat-sheets, 6 charts, and private personal account storage.
              </p>
            </div>
            <a
              href="./Quizora_Offline_Executable.html"
              download="Quizora_Offline_Executable.html"
              className="btn-brand px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download Offline File</span>
            </a>
          </div>
        </motion.div>

        {/* Right Glass Authentication Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-5"
        >
          <div className="glass-panel rounded-2xl p-6 sm:p-7">
            {/* Tabs */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 mb-6">
              <button
                type="button"
                onClick={() => {
                  setTab("signin");
                  setError(null);
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  tab === "signin"
                    ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <KeyRound className="w-4 h-4" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab("register");
                  setError(null);
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                  tab === "register"
                    ? "bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Account</span>
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            {tab === "signin" ? (
              <form onSubmit={handleSignInSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    User ID
                  </label>
                  <input
                    type="text"
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="Enter your User ID"
                    autoComplete="username"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-sm font-semibold btn-brand inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Sign In to Quizora</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="pt-4 mt-2 border-t border-slate-200/80 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
                  New to Quizora?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setTab("register");
                      setError(null);
                    }}
                    className="font-semibold text-teal-700 dark:text-teal-300 hover:underline cursor-pointer"
                  >
                    Create your free personal account
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-800 dark:text-indigo-200 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-indigo-600 dark:text-indigo-400" />
                  <span>
                    Create your own private student account with salted SHA-256 password hashing. All your
                    quizzes, charts, and study progress stay private to your account.
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g., Aryan Rai"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Choose User ID
                  </label>
                  <input
                    type="text"
                    value={regId}
                    onChange={(e) => setRegId(e.target.value)}
                    placeholder="e.g., aryan_cse2026"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Create Password (min 4 chars)
                  </label>
                  <input
                    type="password"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    placeholder="Enter a secure password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-sm font-semibold btn-brand inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>Create Personal Account &amp; Start</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
