export type Lang = "en" | "ko";

export interface LocalizedText {
  en: string;
  ko: string;
}

export type ExperienceDomain = "all" | "ax-llm" | "enterprise-ai" | "robotics";

export interface ExperienceHighlight {
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  team: LocalizedText;
  organization: LocalizedText;
  period: LocalizedText;
  durationBadge?: LocalizedText;
  domain: Exclude<ExperienceDomain, "all">;
  featured?: boolean;
  summary: LocalizedText;
  highlights: ExperienceHighlight[];
  metrics?: LocalizedText[];
  regions?: {
    code: string;
    name: LocalizedText;
    note: LocalizedText;
  }[];
  techStack: string[];
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: "ax-llm" | "open-source" | "vision-rl";
  period: string;
  featured?: boolean;
  description: LocalizedText;
  longDescription: LocalizedText;
  highlights: LocalizedText[];
  techStack: string[];
  links: {
    label: LocalizedText;
    url: string;
    type: "live" | "github" | "video";
  }[];
  image?: string;
}

export interface PublicationItem {
  id: string;
  title: string;
  authors: { name: string; isSelf?: boolean }[];
  venue: string;
  year: string;
  arxivId: string;
  pdfUrl: string;
  videoUrl?: string;
  abstract: string;
  bibtex: string;
  tags: string[];
}

export interface NewsItem {
  id: string;
  date: LocalizedText;
  badge: LocalizedText;
  text: LocalizedText;
  accent: "blue" | "emerald" | "violet";
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year?: string;
  category: "samsung" | "ai";
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: string[];
}
