import React from "react";
import { Download, Github, RotateCcw, Shield, Sparkles } from "lucide-react";
import { UserAccount } from "../types/quizora";

interface DemoBarProps {
  activeAccount: UserAccount | null;
  showOwnerDemoControls: boolean;
  onSelectDemo: (accountId: string) => void;
  onResetDemo: () => void;
  onOpenGitHubGuide: () => void;
}

const DEMO_BUTTONS = [
  { id: "demo_student1", label: "Student 1", hint: "Overconfident" },
  { id: "demo_student2", label: "Student 2", hint: "Mixed" },
  { id: "demo_student3", label: "Student 3", hint: "Underconfident" },
  { id: "demo_teacher1", label: "Teacher", hint: "Class View" },
  { id: "demo_owner", label: "Owner", hint: "Master" },
];

export const DemoBar: React.FC<DemoBarProps> = ({
  activeAccount,
  showOwnerDemoControls,
  onSelectDemo,
  onResetDemo,
  onOpenGitHubGuide,
}) => {
  return (
    <div className="relative z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/75 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        {showOwnerDemoControls ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-700 dark:text-indigo-300 mr-1">
              <Shield className="w-3.5 h-3.5" />
              Owner Demo Switch:
            </span>
            {DEMO_BUTTONS.map((btn) => {
              const isActive = activeAccount?.id === btn.id;
              const isOwner = btn.id === "demo_owner";
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => onSelectDemo(btn.id)}
                  title={`Switch to ${btn.label} (${btn.hint})`}
                  className={`px-2.5 py-1 rounded-lg font-medium transition-all cursor-pointer inline-flex items-center gap-1 ${
                    isActive
                      ? isOwner
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "bg-teal-600 text-white shadow-sm"
                      : "bg-slate-100/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-200/90 dark:hover:bg-slate-700/80"
                  }`}
                >
                  {isOwner && <Shield className="w-3 h-3" />}
                  <span>{btn.label}</span>
                  <span className="hidden lg:inline opacity-75">({btn.hint})</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={onResetDemo}
              title="Reset demo attempts while keeping personal accounts"
              className="px-2 py-1 rounded-lg font-medium text-slate-600 dark:text-slate-300 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400 transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <span>
              <strong className="text-slate-900 dark:text-white">Quizora</strong> by Team PrompterX • Free Online
              Studio &amp; Local Offline Executable
            </span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenGitHubGuide}
            className="px-2.5 py-1 rounded-lg font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GitHub Pages Guide</span>
          </button>
          <a
            href="./Quizora_Offline_Executable.html"
            download="Quizora_Offline_Executable.html"
            className="px-2.5 py-1 rounded-lg font-semibold bg-gradient-to-r from-teal-600 to-indigo-600 text-white hover:brightness-110 transition-all inline-flex items-center gap-1.5 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Offline Executable</span>
          </a>
        </div>
      </div>
    </div>
  );
};
