import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  BookOpen,
  ExternalLink,
  FileCode2,
  Globe,
  Play,
  Search,
  Sparkles,
  Youtube,
} from "lucide-react";
import { SubjectIcon } from "../components/SubjectIcon";
import { SUBJECTS, SUBJECT_MAP, TOPICS } from "../data/curriculumIndex";
import { CustomResourceAddition } from "../types/quizora";

interface ResourceGalleryPageProps {
  customResources: CustomResourceAddition[];
  onStartTopicQuiz: (subjectId: string, topicId: string) => void;
}

type ResourceFilter = "all" | "cheats" | "books" | "youtube" | "links";

export const ResourceGalleryPage: React.FC<ResourceGalleryPageProps> = ({
  customResources,
  onStartTopicQuiz,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [resourceTab, setResourceTab] = useState<ResourceFilter>("all");
  const [query, setQuery] = useState("");

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOPICS.filter((topic) => {
      if (selectedSubject !== "all" && topic.subjectId !== selectedSubject) return false;
      if (!q) return true;
      const subj = SUBJECT_MAP[topic.subjectId];
      const hay = [
        topic.name,
        subj?.name || "",
        ...topic.concepts,
        ...topic.resources.books.map((b) => `${b.title} ${b.author}`),
        ...topic.resources.youtube.map((y) => `${y.title} ${y.channel}`),
        ...topic.resources.offlineCheatSheet.map((c) => `${c.heading} ${c.summary}`),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedSubject, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
          Offline + Online Study Library • 10 Subjects • 20 Full Study Kits
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
          Expanded Resource Gallery &amp; Offline Cheat-Sheets
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
          Every topic includes curated engineering textbooks, free YouTube playlists, interactive study portals,
          AND built-in revision cheat-sheets that work even with zero internet.
        </p>
      </motion.div>

      {/* Search & Filter Bar */}
      <div className="glass-panel rounded-2xl p-4 space-y-3.5">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books, authors, YouTube channels, formulas, SQL, pointers, Nernst..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/40"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
            {(
              [
                { id: "all", label: "All Kits" },
                { id: "cheats", label: "Offline Notes" },
                { id: "books", label: "Books" },
                { id: "youtube", label: "YouTube" },
                { id: "links", label: "Web Portals" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setResourceTab(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  resourceTab === t.id
                    ? "bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Subject Filter Strip */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSubject("all")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
              selectedSubject === "all"
                ? "bg-teal-600 text-white"
                : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
            }`}
          >
            All 10 Subjects
          </button>
          {SUBJECTS.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => setSelectedSubject(subj.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                selectedSubject === subj.id
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {subj.name.replace("Engineering ", "")}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Study Kit Cards */}
      <div className="space-y-5">
        {filteredTopics.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No study kits matched "{query}". Try clearing the search box or switching to All Subjects.
          </div>
        ) : (
          filteredTopics.map((topic) => {
            const subj = SUBJECT_MAP[topic.subjectId];
            const extras = customResources.filter((r) => r.topicId === topic.id);
            return (
              <div key={topic.id} className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/70 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${subj.accentColor}20`, color: subj.accentColor }}
                    >
                      <SubjectIcon name={subj.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold" style={{ color: subj.accentColor }}>
                        {subj.name} ({subj.code})
                      </div>
                      <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                        {topic.name}
                      </h2>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartTopicQuiz(topic.subjectId, topic.id)}
                    className="btn-brand px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Quiz This Topic</span>
                  </button>
                </div>

                {/* Offline Cheat-Sheets */}
                {(resourceTab === "all" || resourceTab === "cheats") && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300 flex items-center gap-1.5">
                      <FileCode2 className="w-4 h-4" />
                      <span>Built-In Offline Cheat-Sheet &amp; Key Formulas</span>
                    </div>
                    <div className="grid md:grid-cols-3 gap-3 text-xs">
                      {topic.resources.offlineCheatSheet.map((c, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-teal-500/[0.06] border border-teal-500/20 space-y-1.5"
                        >
                          <div className="font-bold text-slate-900 dark:text-white">{c.heading}</div>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{c.summary}</p>
                          {c.snippet && (
                            <pre className="p-2 rounded-lg bg-slate-950 text-teal-200 font-mono text-[11px] overflow-x-auto">
                              <code>{c.snippet}</code>
                            </pre>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Books, YouTube, Portals Grid */}
                {resourceTab !== "cheats" && (
                  <div className="grid md:grid-cols-3 gap-4 text-xs">
                    {(resourceTab === "all" || resourceTab === "books") && (
                      <div className="p-4 rounded-xl bg-slate-100/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <BookOpen className="w-4 h-4 text-teal-500" />
                          <span>Textbooks &amp; Chapters</span>
                        </div>
                        {topic.resources.books.map((b, i) => (
                          <div key={i} className="pt-2 border-t border-slate-200/70 dark:border-slate-800 first:pt-0 first:border-0">
                            <div className="font-semibold text-slate-800 dark:text-slate-100">{b.title}</div>
                            <div className="text-slate-500 dark:text-slate-400">
                              {b.author} • <span className="text-teal-700 dark:text-teal-300">{b.chapter}</span>
                            </div>
                            <div className="text-slate-500 dark:text-slate-400 italic mt-0.5">{b.note}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {(resourceTab === "all" || resourceTab === "youtube") && (
                      <div className="p-4 rounded-xl bg-slate-100/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <Youtube className="w-4 h-4 text-rose-500" />
                          <span>YouTube Video Guides</span>
                        </div>
                        {topic.resources.youtube.map((yt, i) => (
                          <div key={i} className="pt-2 border-t border-slate-200/70 dark:border-slate-800 first:pt-0 first:border-0">
                            <a
                              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(yt.searchQuery)}`}
                              target="_blank"
                              rel="noreferrer"
                              className="font-semibold text-slate-800 dark:text-slate-100 hover:text-rose-500 inline-flex items-center gap-1"
                            >
                              <span>{yt.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                            <div className="text-slate-500 dark:text-slate-400">
                              {yt.channel} • {yt.durationHint}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {(resourceTab === "all" || resourceTab === "links") && (
                      <div className="p-4 rounded-xl bg-slate-100/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5">
                        <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                          <Globe className="w-4 h-4 text-indigo-500" />
                          <span>Interactive Free Portals</span>
                        </div>
                        {topic.resources.links.map((lk, i) => (
                          <div key={i} className="pt-2 border-t border-slate-200/70 dark:border-slate-800 first:pt-0 first:border-0">
                            <a
                              href={lk.url}
                              target="_blank"
                              rel="noreferrer"
                              className="font-semibold text-slate-800 dark:text-slate-100 hover:text-indigo-500 inline-flex items-center gap-1"
                            >
                              <span>{lk.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                            <div className="text-slate-500 dark:text-slate-400">{lk.note}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Owner Custom Resource Additions */}
                {extras.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25 text-xs space-y-2">
                    <div className="font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Added by Owner (Team PrompterX Custom Resources)</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {extras.map((ex) => (
                        <div key={ex.id} className="p-2.5 rounded-lg bg-white/80 dark:bg-slate-950/60">
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {ex.title} <span className="text-slate-500">({ex.type})</span>
                          </div>
                          <div className="text-slate-600 dark:text-slate-300">{ex.detail}</div>
                          {ex.urlOrQuery && ex.urlOrQuery.startsWith("http") && (
                            <a
                              href={ex.urlOrQuery}
                              target="_blank"
                              rel="noreferrer"
                              className="text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1 mt-0.5"
                            >
                              Open link <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
