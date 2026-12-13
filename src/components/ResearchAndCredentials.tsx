import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  FileText,
  GraduationCap,
  Newspaper,
  PenTool,
  PlayCircle,
  Wrench,
  X,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_ARTICLE,
  NEWS_ITEMS,
  PUBLICATIONS,
  SKILL_GROUPS,
} from "../data/portfolio";
import type { Lang } from "../types";

interface ResearchAndCredentialsProps {
  lang: Lang;
}

export function ResearchAndCredentials({ lang }: ResearchAndCredentialsProps) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [copiedBib, setCopiedBib] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState(SKILL_GROUPS[0].id);
  const [articleOpen, setArticleOpen] = useState(false);

  const activeSkillGroup =
    SKILL_GROUPS.find((g) => g.id === activeSkillTab) ?? SKILL_GROUPS[0];

  const handleCopyBibtex = async (bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedBib(true);
      setTimeout(() => setCopiedBib(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="research"
      className="border-t border-slate-200/70 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-slate-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left 7 columns: Publications & Interactive Skills */}
          <div className="space-y-10 lg:col-span-7">
            {/* Publication */}
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                <BookOpen className="h-3.5 w-3.5" />
                <span>
                  {lang === "en" ? "Selected Publication" : "대표 연구 논문"}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {lang === "en" ? "Research & Publications" : "연구 및 논문"}
              </h2>

              <div className="mt-5 space-y-4">
                {PUBLICATIONS.map((pub) => (
                  <article
                    key={pub.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-violet-50 px-2 py-0.5 font-mono font-semibold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                        arXiv:{pub.arxivId}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">
                        {pub.venue} ({pub.year})
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold leading-snug text-slate-900 dark:text-white">
                      {pub.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {pub.authors.map((a, idx) => (
                        <span key={a.name}>
                          {idx > 0 && ", "}
                          <span
                            className={
                              a.isSelf
                                ? "font-semibold text-blue-600 underline decoration-blue-400/50 underline-offset-2 dark:text-blue-400"
                                : ""
                            }
                          >
                            {a.name}
                          </span>
                        </span>
                      ))}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>PDF</span>
                      </a>

                      {pub.videoUrl && (
                        <a
                          href={pub.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          <PlayCircle className="h-3.5 w-3.5" />
                          <span>
                            {lang === "en" ? "Demo Video" : "데모 영상"}
                          </span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowAbstract((prev) => !prev)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <span>{lang === "en" ? "Abstract" : "초록 보기"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${showAbstract ? "rotate-180" : ""}`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyBibtex(pub.bibtex)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        {copiedBib ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>{copiedBib ? "BibTeX Copied!" : "BibTeX"}</span>
                      </button>
                    </div>

                    <AnimatePresence>
                      {showAbstract && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
                            {pub.abstract}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                ))}
              </div>
            </div>

            {/* Featured Writing / AX Essay */}
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
                <PenTool className="h-3.5 w-3.5" />
                <span>
                  {lang === "en" ? "Featured Writing" : "대표 기술 에세이"}
                </span>
              </div>
              <article className="mt-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-emerald-300/80 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-emerald-500/40">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-slate-400">
                    {FEATURED_ARTICLE.date}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    {lang === "en" ? "AX Essay · KR" : "AX 인사이트"}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 dark:text-white">
                  {FEATURED_ARTICLE.title[lang]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {FEATURED_ARTICLE.summary[lang]}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {FEATURED_ARTICLE.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setArticleOpen(true)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-400"
                  >
                    <span>{lang === "en" ? "Read Essay" : "전문 읽기"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            </div>

            {/* Interactive Skill Matrix */}
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
                <Wrench className="h-3.5 w-3.5" />
                <span>
                  {lang === "en" ? "Technical Capabilities" : "핵심 기술 스택"}
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {lang === "en" ? "Skills & Architecture" : "기술 스택 & 역량"}
              </h2>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
                <div className="flex flex-wrap gap-2">
                  {SKILL_GROUPS.map((group) => {
                    const active = group.id === activeSkillTab;
                    return (
                      <button
                        key={group.id}
                        type="button"
                        onClick={() => setActiveSkillTab(group.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? "bg-blue-600 text-white shadow-xs"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                        }`}
                      >
                        {group.title[lang]}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSkillGroup.id + lang}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mt-5"
                  >
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {activeSkillGroup.description[lang]}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeSkillGroup.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right 5 columns: Milestones News, Education & Certifications */}
          <div className="space-y-8 lg:col-span-5">
            {/* Milestones / News */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center gap-2">
                <Newspaper className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {lang === "en" ? "Recent Milestones" : "최근 주요 소식"}
                </h3>
              </div>

              <div className="mt-4 space-y-3.5">
                {NEWS_ITEMS.map((news) => (
                  <div
                    key={news.id}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 dark:border-slate-800/80 dark:bg-slate-950/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          news.accent === "emerald"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : news.accent === "violet"
                              ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300"
                              : "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300"
                        }`}
                      >
                        {news.badge[lang]}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {news.date[lang]}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {news.text[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {lang === "en" ? "Education" : "학력"}
                </h3>
              </div>
              <div className="mt-3">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {EDUCATION.institution[lang]}
                </p>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {EDUCATION.degree[lang]}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {EDUCATION.period[lang]} · {EDUCATION.location[lang]}
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-500" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {lang === "en"
                    ? "Certifications & Awards"
                    : "자격 · 인증 및 수상"}
                </h3>
              </div>
              <ul className="mt-3 grid gap-2">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-950/60"
                  >
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-slate-200">
                        {cert.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {cert.issuer}
                      </p>
                    </div>
                    {cert.year && (
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">
                        {cert.year}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Interactive Essay Reader Modal */}
      <AnimatePresence>
        {articleOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setArticleOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    {FEATURED_ARTICLE.date} · AX Engineering Essay
                  </span>
                  <h3 className="mt-1.5 text-xl font-extrabold leading-snug text-slate-900 dark:text-white">
                    {FEATURED_ARTICLE.title.ko}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setArticleOpen(false)}
                  aria-label="Close essay reader"
                  className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                {FEATURED_ARTICLE.sections.map((section) => (
                  <div key={section.heading}>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {section.heading}
                    </h4>
                    <div className="mt-2 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {section.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                    {section.bullets && (
                      <ul className="mt-3 space-y-2">
                        {section.bullets.map((b) => (
                          <li
                            key={b.title}
                            className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/70 dark:text-slate-300"
                          >
                            <span className="font-bold text-slate-900 dark:text-white">
                              {b.title}:{" "}
                            </span>
                            {b.body}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
