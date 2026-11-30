import React, { useEffect, useRef, useState } from "react";
import Chart, { ChartConfiguration } from "chart.js/auto";
import { QuizAttempt } from "../types/quizora";
import { computeSubjectMastery, computeTopicMastery } from "../utils/quizEngine";

type ChartTab = "subject" | "topic" | "radar" | "calibration" | "doughnut" | "trend";

interface AnalyticsChartsProps {
  attempts: QuizAttempt[];
  theme: "dark" | "light";
  title?: string;
}

const CHART_TABS: Array<{ id: ChartTab; label: string }> = [
  { id: "subject", label: "By Subject (10)" },
  { id: "topic", label: "By Topic (20)" },
  { id: "radar", label: "Skill Radar" },
  { id: "calibration", label: "Confidence vs Score" },
  { id: "doughnut", label: "Mastery Split" },
  { id: "trend", label: "Score Trend" },
];

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({
  attempts,
  theme,
  title = "Interactive Performance Studio",
}) => {
  const [activeTab, setActiveTab] = useState<ChartTab>("subject");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
      chartInstanceRef.current = null;
    }

    const isDark = theme === "dark";
    const textColor = isDark ? "#CBD5E1" : "#334155";
    const gridColor = isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(15, 23, 42, 0.08)";

    const subjectStats = computeSubjectMastery(attempts);
    const topicStats = computeTopicMastery(attempts);

    let config: ChartConfiguration;

    if (activeTab === "subject") {
      config = {
        type: "bar",
        data: {
          labels: subjectStats.map((s) => s.subjectName.replace("Engineering ", "")),
          datasets: [
            {
              label: "Avg Score (%)",
              data: subjectStats.map((s) => s.avgScore),
              backgroundColor: subjectStats.map((s) => `${s.accentColor}CC`),
              borderColor: subjectStats.map((s) => s.accentColor),
              borderWidth: 1.5,
              borderRadius: 8,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { labels: { color: textColor } },
          },
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: textColor }, grid: { color: gridColor } },
            x: { ticks: { color: textColor, maxRotation: 35 }, grid: { display: false } },
          },
        },
      };
    } else if (activeTab === "topic") {
      config = {
        type: "bar",
        data: {
          labels: topicStats.map((t) => t.topic.shortName),
          datasets: [
            {
              label: "Topic Mastery (%)",
              data: topicStats.map((t) => t.avgScore),
              backgroundColor: topicStats.map((t) =>
                t.attemptCount === 0
                  ? isDark
                    ? "rgba(100,116,139,0.28)"
                    : "rgba(148,163,184,0.35)"
                  : t.avgScore >= 75
                    ? "rgba(16, 185, 129, 0.8)"
                    : t.avgScore >= 50
                      ? "rgba(245, 158, 11, 0.8)"
                      : "rgba(244, 63, 94, 0.82)",
              ),
              borderRadius: 6,
            },
          ],
        },
        options: {
          indexAxis: "y",
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            x: { beginAtZero: true, max: 100, ticks: { color: textColor }, grid: { color: gridColor } },
            y: { ticks: { color: textColor, font: { size: 11 } }, grid: { display: false } },
          },
        },
      };
    } else if (activeTab === "radar") {
      config = {
        type: "radar",
        data: {
          labels: subjectStats.map((s) => s.subjectName.replace("Engineering ", "")),
          datasets: [
            {
              label: "Actual Mastery (%)",
              data: subjectStats.map((s) => s.avgScore),
              backgroundColor: "rgba(20, 184, 166, 0.24)",
              borderColor: "#14B8A6",
              pointBackgroundColor: "#14B8A6",
              borderWidth: 2,
            },
            {
              label: "Expected Confidence (%)",
              data: subjectStats.map((s) => s.avgConfidencePct),
              backgroundColor: "rgba(99, 102, 241, 0.16)",
              borderColor: "#6366F1",
              pointBackgroundColor: "#6366F1",
              borderDash: [5, 5],
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            r: {
              min: 0,
              max: 100,
              ticks: { color: textColor, backdropColor: "transparent", stepSize: 25 },
              grid: { color: gridColor },
              angleLines: { color: gridColor },
              pointLabels: { color: textColor, font: { size: 11 } },
            },
          },
        },
      };
    } else if (activeTab === "calibration") {
      config = {
        type: "bar",
        data: {
          labels: subjectStats.map((s) => s.subjectName.replace("Engineering ", "")),
          datasets: [
            {
              label: "Actual Score (%)",
              data: subjectStats.map((s) => s.avgScore),
              backgroundColor: "rgba(20, 184, 166, 0.85)",
              borderRadius: 6,
            },
            {
              label: "Expected Confidence (%)",
              data: subjectStats.map((s) => s.avgConfidencePct),
              backgroundColor: "rgba(99, 102, 241, 0.72)",
              borderRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: textColor }, grid: { color: gridColor } },
            x: { ticks: { color: textColor, maxRotation: 35 }, grid: { display: false } },
          },
        },
      };
    } else if (activeTab === "doughnut") {
      const strong = topicStats.filter((t) => t.attemptCount > 0 && t.avgScore >= 75).length;
      const mid = topicStats.filter((t) => t.attemptCount > 0 && t.avgScore >= 50 && t.avgScore < 75).length;
      const weak = topicStats.filter((t) => t.attemptCount > 0 && t.avgScore < 50).length;
      const unseen = topicStats.filter((t) => t.attemptCount === 0).length;

      const doughnutCfg: ChartConfiguration<"doughnut"> = {
        type: "doughnut",
        data: {
          labels: [
            `Strong ≥75% (${strong})`,
            `Developing 50–74% (${mid})`,
            `Needs Focus <50% (${weak})`,
            `Not Attempted (${unseen})`,
          ],
          datasets: [
            {
              data: [strong, mid, weak, unseen],
              backgroundColor: ["#10B981", "#F59E0B", "#F43F5E", isDark ? "#334155" : "#CBD5E1"],
              borderWidth: 2,
              borderColor: isDark ? "#0F172A" : "#FFFFFF",
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          plugins: {
            legend: { position: "bottom", labels: { color: textColor, padding: 16 } },
          },
        },
      };
      config = doughnutCfg as ChartConfiguration;
    } else {
      const chrono = [...attempts]
        .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
        .slice(-14);
      config = {
        type: "line",
        data: {
          labels: chrono.map((a, idx) => `#${idx + 1} ${a.quizTitle.slice(0, 12)}`),
          datasets: [
            {
              label: "Actual Score (%)",
              data: chrono.map((a) => a.scorePercent),
              borderColor: "#14B8A6",
              backgroundColor: "rgba(20, 184, 166, 0.16)",
              fill: true,
              tension: 0.35,
              borderWidth: 2.5,
              pointRadius: 4,
            },
            {
              label: "Self-Rated Confidence (%)",
              data: chrono.map((a) => a.expectedPercent),
              borderColor: "#6366F1",
              borderDash: [6, 4],
              tension: 0.35,
              borderWidth: 2,
              pointRadius: 3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { labels: { color: textColor } } },
          scales: {
            y: { beginAtZero: true, max: 100, ticks: { color: textColor }, grid: { color: gridColor } },
            x: { ticks: { color: textColor, maxRotation: 30 }, grid: { display: false } },
          },
        },
      };
    }

    chartInstanceRef.current = new Chart(canvas, config);
    return () => {
      chartInstanceRef.current?.destroy();
      chartInstanceRef.current = null;
    };
  }, [activeTab, attempts, theme]);

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">{title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Switch views to inspect 10 subjects, 20 topics, confidence reality gaps, and score progression.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 bg-slate-100/90 dark:bg-slate-900/90 p-1 rounded-xl border border-slate-200/70 dark:border-slate-800">
          {CHART_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className={activeTab === "topic" ? "h-[460px] w-full" : "h-[330px] w-full"}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};
