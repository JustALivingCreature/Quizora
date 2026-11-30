import React from "react";
import {
  BarChart3,
  BookOpen,
  Brain,
  Crown,
  GraduationCap,
  LogOut,
  Moon,
  PlayCircle,
  Sparkles,
  Sun,
  UserCheck,
} from "lucide-react";
import { AppView, UserAccount } from "../types/quizora";

interface NavbarProps {
  activeAccount: UserAccount | null;
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeAccount,
  currentView,
  onNavigate,
  theme,
  onToggleTheme,
  onLogout,
}) => {
  const navItems: Array<{ id: AppView; label: string; icon: React.ReactNode }> = [];

  if (activeAccount?.role === "student") {
    navItems.push(
      { id: "dashboard", label: "Dashboard", icon: <BarChart3 className="w-4 h-4" /> },
      { id: "quiz_studio", label: "Take Quiz", icon: <PlayCircle className="w-4 h-4" /> },
      { id: "resources", label: "Resource Gallery", icon: <BookOpen className="w-4 h-4" /> },
      { id: "knowledge_lab", label: "AI & Wiki Lab", icon: <Brain className="w-4 h-4" /> },
    );
  } else if (activeAccount?.role === "teacher") {
    navItems.push(
      { id: "teacher", label: "Class Insights", icon: <GraduationCap className="w-4 h-4" /> },
      { id: "resources", label: "Resource Gallery", icon: <BookOpen className="w-4 h-4" /> },
      { id: "knowledge_lab", label: "AI & Wiki Lab", icon: <Brain className="w-4 h-4" /> },
    );
  } else if (activeAccount?.role === "owner") {
    navItems.push(
      { id: "owner", label: "Owner Center", icon: <Crown className="w-4 h-4" /> },
      { id: "dashboard", label: "Student View", icon: <BarChart3 className="w-4 h-4" /> },
      { id: "quiz_studio", label: "Quiz Studio", icon: <PlayCircle className="w-4 h-4" /> },
      { id: "teacher", label: "Teacher View", icon: <GraduationCap className="w-4 h-4" /> },
      { id: "resources", label: "Resources", icon: <BookOpen className="w-4 h-4" /> },
      { id: "knowledge_lab", label: "AI & Wiki", icon: <Brain className="w-4 h-4" /> },
    );
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <button
          type="button"
          onClick={() => {
            if (!activeAccount) onNavigate("auth");
            else if (activeAccount.role === "owner") onNavigate("owner");
            else if (activeAccount.role === "teacher") onNavigate("teacher");
            else onNavigate("dashboard");
          }}
          className="flex items-center gap-3 group cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 via-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display font-bold text-lg leading-tight tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
              <span>Quizora</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              by Team PrompterX
            </div>
          </div>
        </button>

        {/* Center Navigation */}
        {navItems.length > 0 && (
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/80 p-1 rounded-xl border border-slate-200/70 dark:border-slate-800/80">
            {navItems.map((item) => {
              const active =
                currentView === item.id ||
                (item.id === "quiz_studio" && (currentView === "quiz_arena" || currentView === "result_review"));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:border-teal-500/50 transition-colors cursor-pointer"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {activeAccount ? (
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/70 dark:border-slate-800">
                <UserCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <div className="leading-tight">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 max-w-[140px] truncate">
                    {activeAccount.displayName}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    @{activeAccount.userId}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-500/40 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate("auth")}
              className="px-3.5 py-1.5 rounded-xl text-sm font-semibold btn-brand cursor-pointer"
            >
              Sign In / Join
            </button>
          )}
        </div>
      </div>

      {/* Mobile Nav Strip */}
      {navItems.length > 0 && (
        <div className="md:hidden border-t border-slate-200/70 dark:border-slate-800/70 px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? "bg-teal-600 text-white"
                    : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
