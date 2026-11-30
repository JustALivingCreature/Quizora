import React, { useState } from "react";
import { Check, Copy, Download, Github, Globe, X } from "lucide-react";

interface GitHubGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const GIT_COMMANDS = `git init
git add .
git commit -m "Launch Quizora by Team PrompterX (Web + Offline Executable)"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/quizora-team-prompterx.git
git push -u origin main`;

export const GitHubGuideModal: React.FC<GitHubGuideModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(GIT_COMMANDS).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                Publish Quizora Free on GitHub Pages
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Share the live website AND direct Offline Executable download link with teachers &amp; friends
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
          <div className="p-4 rounded-xl bg-teal-500/10 border border-teal-500/25">
            <div className="font-semibold text-teal-800 dark:text-teal-300 mb-1 flex items-center gap-1.5">
              <Globe className="w-4 h-4" />
              What works 100% free on GitHub Pages?
            </div>
            <p className="text-xs leading-relaxed">
              Your entire <strong>Quizora by Team PrompterX</strong> online website, 400 shuffled MCQs, 10
              subjects, private <strong>User ID + Password</strong> personal accounts, 6 interactive charts,
              Resource Gallery, AND <strong>Live Wikipedia Explorer</strong> run completely free on GitHub
              Pages — while <code className="font-mono">Quizora_Offline_Executable.html</code> sits right on
              your repo front page for 1-click local download (with strictly personal accounts only and zero
              sample student, teacher, or owner accounts).
            </p>
          </div>

          <ol className="space-y-2.5 list-decimal list-inside text-xs sm:text-sm">
            <li>
              Download or export your project folder (already includes <code className="font-mono text-teal-600 dark:text-teal-400">README.md</code>,{" "}
              <code className="font-mono text-teal-600 dark:text-teal-400">Quizora_Offline_Executable.html</code>, and{" "}
              <code className="font-mono text-teal-600 dark:text-teal-400">.github/workflows/deploy-pages.yml</code>).
            </li>
            <li>
              Create a new public repository on <strong>github.com</strong> (e.g., <code className="font-mono">quizora-team-prompterx</code>).
            </li>
            <li>Run these commands inside your project folder:</li>
          </ol>

          <div className="relative rounded-xl bg-slate-950 text-slate-100 p-4 font-mono text-xs overflow-x-auto border border-slate-800">
            <button
              type="button"
              onClick={handleCopy}
              className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] inline-flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied!" : "Copy"}</span>
            </button>
            <pre className="pr-16 leading-relaxed">{GIT_COMMANDS}</pre>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            <strong>4. Activate GitHub Pages:</strong> Open your repo → <strong>Settings → Pages</strong> → under{" "}
            <em>Build and deployment</em> select <strong>GitHub Actions</strong>. GitHub automatically builds
            and publishes your separate free online website at{" "}
            <code className="font-mono">https://&lt;username&gt;.github.io/quizora-team-prompterx/</code>!
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 dark:border-slate-800">
            <a
              href="./Quizora_Offline_Executable.html"
              download="Quizora_Offline_Executable.html"
              className="btn-brand px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download Quizora_Offline_Executable.html</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
