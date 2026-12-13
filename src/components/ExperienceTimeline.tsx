import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  ChevronDown,
  Cpu,
  Globe2,
  Layers,
  Sparkles,
} from "lucide-react";
import { EXPERIENCES } from "../data/portfolio";
import type { ExperienceDomain, Lang } from "../types";

interface ExperienceTimelineProps {
  lang: Lang;
}

const DOMAIN_FILTERS: {
  id: ExperienceDomain;
  label: { en: string; ko: string };
}[] = [
  {
    id: "all",
    label: { en: "All Journey (2018–Now)", ko: "전체 커리어 (2018–현재)" },
  },
  {
    id: "ax-llm",
    label: { en: "AX & Global Assistant", ko: "AX · 글로벌 챗봇" },
  },
  {
    id: "enterprise-ai",
    label: { en: "Enterprise LLM & RAG", ko: "엔터프라이즈 LLM · RAG" },
  },
  {
    id: "robotics",
    label: { en: "Robotics & Sim2Real", ko: "로보틱스 · 시뮬레이션" },
  },
];

export function ExperienceTimeline({ lang }: ExperienceTimelineProps) {
  const [domain, setDomain] = useState<ExperienceDomain>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "ax-dev-group": true,
    "samsung-research-llm": true,
  });

  const filtered =
    domain === "all"
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.domain === domain);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allExpanded = filtered.every((item) => expandedIds[item.id]);

  const toggleAll = () => {
    const nextState: Record<string, boolean> = { ...expandedIds };
    filtered.forEach((item) => {
      nextState[item.id] = !allExpanded;
    });
    setExpandedIds(nextState);
  };

  return (
    <section
      id="experience"
      className="border-y border-slate-200/70 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/70 dark:bg-slate-950/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Briefcase className="h-3.5 w-3.5" />
              <span>
                {lang === "en"
                  ? "Samsung Electronics · 2018 – Present"
                  : "삼성전자 · 2018 – 현재"}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {lang === "en"
                ? "Interactive Career Timeline"
                : "인터랙티브 커리어 타임라인"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-300">
              {lang === "en"
                ? "From physical robotics simulation and RL to enterprise LLMs and global AI Chatbot Assistants. Filter by domain or expand each card for engineering details."
                : "로보틱스 시뮬레이션·강화학습 연구에서 시작해 Samsung Gauss 기반 엔터프라이즈 AI 서비스, 글로벌 삼성닷컴·엔터프라이즈 챗봇 Assistant까지 이어진 8년의 여정입니다."}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:self-auto dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
          >
            {allExpanded
              ? lang === "en"
                ? "Collapse All"
                : "모두 접기"
              : lang === "en"
                ? "Expand All"
                : "모두 펼치기"}
          </button>
        </div>

        {/* Domain Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2">
          {DOMAIN_FILTERS.map((f) => {
            const active = domain === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setDomain(f.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="expFilterPill"
                    className="absolute inset-0 rounded-full bg-slate-900 dark:bg-blue-600"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Vertical Interactive Timeline */}
        <div className="relative mt-10 space-y-5 pl-6 sm:pl-10">
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-400/70 to-slate-300 sm:left-3.5 dark:to-slate-800"
          />

          <AnimatePresence mode="popLayout">
            {filtered.map((item) => {
              const isOpen = !!expandedIds[item.id];
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[33px] ${
                      item.featured
                        ? "border-blue-600 bg-blue-600 shadow-[0_0_0_5px_rgba(37,99,235,0.18)]"
                        : "border-slate-400 bg-white dark:border-slate-600 dark:bg-slate-950"
                    }`}
                  >
                    {item.featured && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </span>

                  <div
                    className={`overflow-hidden rounded-2xl border bg-white transition-all dark:bg-slate-900/90 ${
                      item.featured
                        ? "border-blue-200 shadow-md shadow-blue-500/5 dark:border-blue-500/35"
                        : "border-slate-200/90 shadow-xs hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                    }`}
                  >
                    {/* Card Header (clickable to expand/collapse) */}
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                            {item.period[lang]}
                          </span>
                          {item.durationBadge && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                              <Award className="h-3 w-3" />
                              {item.durationBadge[lang]}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2 text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                          {item.role[lang]}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                          {item.team[lang]} ·{" "}
                          <span className="text-slate-500 dark:text-slate-400">
                            {item.organization[lang]}
                          </span>
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.summary[lang]}
                        </p>

                        {item.metrics && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.metrics.map((metric, idx) => (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                              >
                                <Sparkles className="h-3 w-3" />
                                {metric[lang]}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-transform duration-200 dark:border-slate-800 dark:text-slate-400 ${
                          isOpen
                            ? "rotate-180 bg-slate-100 dark:bg-slate-800"
                            : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Expandable Deep-Dive Content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-5 sm:px-6 dark:border-slate-800/80 dark:bg-slate-950/40">
                            <div
                              className={`grid gap-3 ${
                                item.highlights.length === 4
                                  ? "md:grid-cols-2"
                                  : "md:grid-cols-3"
                              }`}
                            >
                              {item.highlights.map((hl, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-xl border border-slate-200/70 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/80"
                                >
                                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                                    {item.domain === "robotics" ? (
                                      <Cpu className="h-3.5 w-3.5 text-indigo-500" />
                                    ) : (
                                      <Layers className="h-3.5 w-3.5 text-blue-500" />
                                    )}
                                    <span>{hl.label[lang]}</span>
                                  </div>
                                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                                    {hl.detail[lang]}
                                  </p>
                                </div>
                              ))}
                            </div>

                            {item.regions && (
                              <div className="mt-4 rounded-xl border border-slate-200/70 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                                <div className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                  <Globe2 className="h-3.5 w-3.5 text-blue-500" />
                                  <span>
                                    {lang === "en"
                                      ? "Global Rollout & Campaign Coverage"
                                      : "글로벌 운영 · 확장 및 캠페인 커버리지"}
                                  </span>
                                </div>
                                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                                  {item.regions.map((region) => (
                                    <div
                                      key={region.code}
                                      className="rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950/70"
                                    >
                                      <div className="flex items-center gap-1.5">
                                        <span className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                                          {region.code}
                                        </span>
                                        <span className="text-xs font-semibold text-slate-900 dark:text-white">
                                          {region.name[lang]}
                                        </span>
                                      </div>
                                      <p className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                                        {region.note[lang]}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="mt-4 flex flex-wrap items-center gap-1.5">
                              {item.techStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
