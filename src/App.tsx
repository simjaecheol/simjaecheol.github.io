import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { PortfolioAssistant } from "./components/PortfolioAssistant";
import { ProjectsSection } from "./components/ProjectsSection";
import { ResearchAndCredentials } from "./components/ResearchAndCredentials";
import { PROFILE } from "./data/portfolio";
import type { Lang } from "./types";

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    const saved = window.localStorage.getItem("theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      window.localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      window.localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 transition-colors dark:bg-[#070b14] dark:text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ko" : "en"))}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
        onOpenAssistant={() => setAssistantOpen(true)}
      />

      <main>
        <HeroSection
          lang={lang}
          onOpenAssistant={() => setAssistantOpen(true)}
        />
        <ExperienceTimeline lang={lang} />
        <ProjectsSection lang={lang} />
        <ResearchAndCredentials lang={lang} />
      </main>

      <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.name[lang]} ·{" "}
            {lang === "en"
              ? "Built with React, TypeScript & Tailwind CSS. Hosted on GitHub Pages."
              : "React · TypeScript · Tailwind CSS 기반 · GitHub Pages 배포"}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-slate-900 dark:hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-blue-600 dark:hover:text-blue-400"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 transition hover:text-slate-900 dark:hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </footer>

      <PortfolioAssistant
        lang={lang}
        open={assistantOpen}
        onOpen={() => setAssistantOpen(true)}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
}

export default App;
