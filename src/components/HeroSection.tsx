import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  BookOpen,
  Check,
  Copy,
  FileDown,
  Github,
  Globe2,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "../data/portfolio";
import type { Lang } from "../types";

interface HeroSectionProps {
  lang: Lang;
  onOpenAssistant: () => void;
}

export function HeroSection({ lang, onOpenAssistant }: HeroSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-slate-200/70 bg-dot-grid pt-12 pb-16 sm:pt-16 sm:pb-24 dark:border-slate-800/70"
    >
      {/* Subtle atmospheric light gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/15 via-cyan-400/10 to-indigo-500/15 blur-3xl dark:from-blue-600/20 dark:via-cyan-500/10 dark:to-indigo-600/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-xs backdrop-blur dark:border-blue-500/30 dark:bg-slate-900/80 dark:text-blue-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.roleBadge[lang]}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12] dark:text-white">
              {PROFILE.headline[lang]}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {PROFILE.subheadline[lang]}
            </p>

            {/* Primary CTA buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Globe2 className="h-4 w-4" />
                <span>
                  {lang === "en"
                    ? "Explore Career Timeline"
                    : "커리어 타임라인 보기"}
                </span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.allAboutLlmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-500/50 dark:hover:text-blue-300"
              >
                <BookOpen className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>All About LLM</span>
              </a>

              <a
                href={PROFILE.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700"
              >
                <FileDown className="h-4 w-4" />
                <span>{lang === "en" ? "CV PDF" : "이력서 PDF"}</span>
              </a>
            </div>

            {/* Social / Quick Connect row */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 font-medium transition hover:border-slate-200 hover:bg-white hover:text-slate-900 dark:hover:border-slate-800 dark:hover:bg-slate-900 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 font-medium transition hover:border-slate-200 hover:bg-white hover:text-blue-600 dark:hover:border-slate-800 dark:hover:bg-slate-900 dark:hover:text-blue-400"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 font-medium transition hover:border-slate-200 hover:bg-white hover:text-slate-900 dark:hover:border-slate-800 dark:hover:bg-slate-900 dark:hover:text-white"
              >
                {copiedEmail ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Mail className="h-4 w-4" />
                )}
                <span>
                  {copiedEmail
                    ? lang === "en"
                      ? "Email Copied!"
                      : "이메일 복사됨!"
                    : PROFILE.email}
                </span>
                {!copiedEmail && <Copy className="h-3 w-3 opacity-60" />}
              </button>
            </div>
          </motion.div>

          {/* Right profile card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/85 dark:shadow-black/30">
              <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                <img
                  src={PROFILE.avatarUrl}
                  alt="Jae-cheol Sim"
                  className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent p-4 text-white">
                  <p className="text-lg font-bold tracking-tight">
                    {PROFILE.name[lang]}
                    <span className="ml-2 text-xs font-normal text-slate-300">
                      {lang === "en" ? "심재철" : "Jae-cheol Sim"}
                    </span>
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                    <span>{PROFILE.location[lang]}</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {lang === "en" ? "Current Focus" : "현재 주력 영역"}
                  </p>
                  <p className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
                    {PROFILE.statusPill[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="shrink-0 rounded-lg bg-blue-600 p-2 text-white transition hover:bg-blue-500"
                  title={
                    lang === "en"
                      ? "Chat with AI Portfolio Assistant"
                      : "AI 포트폴리오 어시스턴트 열기"
                  }
                >
                  <Sparkles className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* KPI strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
        >
          {PROFILE.stats.map((stat, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-slate-200/80 bg-white/85 p-4 shadow-xs backdrop-blur transition hover:-translate-y-0.5 hover:border-blue-300/80 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/75 dark:hover:border-blue-500/40"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-blue-600 sm:text-3xl dark:text-blue-400">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {stat.label[lang]}
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {stat.sub[lang]}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
