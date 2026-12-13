import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, User, X } from "lucide-react";
import { ASSISTANT_PROMPTS } from "../data/portfolio";
import type { Lang } from "../types";

interface PortfolioAssistantProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
}

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
}

function generateGroundedResponse(query: string, lang: Lang): string {
  const q = query.toLowerCase();

  if (
    q.includes("2026") ||
    q.includes("올해") ||
    q.includes("chatbot") ||
    q.includes("챗봇") ||
    q.includes("삼성닷컴") ||
    q.includes("unpacked") ||
    q.includes("언팩") ||
    q.includes("azure") ||
    q.includes("multi") ||
    q.includes("멀티") ||
    q.includes("에이전트")
  ) {
    return lang === "en"
      ? "In 2026 at Samsung's AX Development Group (promoted to Staff Engineer in April), Jae-cheol architected a production Multi-Agent Service on Microsoft Azure infrastructure, operated and expanded the Samsung.com AI Chatbot Assistant into enterprise AX workflows, delivered peak-traffic readiness for flagship launches (Galaxy Unpacked, UK/US/CA Black Friday, and major domestic seasonal & brand campaigns), and launched the US & Canada expansion in November 2026."
      : "2026년 삼성전자 AX개발그룹(4월 Staff Engineer 승진)에서 심재철 엔지니어는 ① Microsoft Azure 인프라 기반 Multi-Agent Service 아키텍처 구축, ② 삼성닷컴 AI 챗봇 Assistant 운영·개발 및 엔터프라이즈 도메인 확장, ③ 글로벌 갤럭시 언팩, 영국·미국·캐나다 블랙 프라이데이 및 국내 주요 시즌·브랜드 제휴 이벤트 대응, ④ 2026년 11월 미국·캐나다 북미 국가 확장을 주도했습니다.";
  }

  if (
    q.includes("us") ||
    q.includes("canada") ||
    q.includes("미국") ||
    q.includes("캐나다") ||
    q.includes("글로벌") ||
    q.includes("expansion") ||
    q.includes("black friday") ||
    q.includes("블프") ||
    q.includes("블랙")
  ) {
    return lang === "en"
      ? "In November 2026, Jae-cheol delivered the North America market expansion of Samsung.com's AI Chatbot Assistant to both the United States and Canada—immediately supporting high-concurrency Black Friday campaigns across the UK, US, and Canada."
      : "2026년 11월 삼성닷컴 챗봇 Assistant의 미국 및 캐나다 국가 확장을 완료했습니다. 또한 영국·미국·캐나다 3개국의 연중 최대 쇼핑 이벤트인 블랙 프라이데이 피크 트래픽과 프로모션 시나리오 대응을 안정적으로 수행했습니다.";
  }

  if (
    q.includes("career") ||
    q.includes("journey") ||
    q.includes("robotics") ||
    q.includes("로봇") ||
    q.includes("커리어") ||
    q.includes("경력") ||
    q.includes("gauss")
  ) {
    return lang === "en"
      ? "Jae-cheol has spent 8+ years at Samsung Electronics bridging physical AI and cognitive AI: starting in Robotics Simulation & RL (2018–2021, BotHandy Sim2Real), leading OpenBotHandy & 3D GenAI simulation (2022–2023), scaling Samsung Gauss enterprise productivity AI with RAG & Agents from PoC to launch (2024–2025), and now driving Global AI Chatbot Assistants & AX as a Staff Engineer (Dec 2025–Present)."
      : "심재철 엔지니어는 삼성전자에서 8년 이상 물리 AI와 인지 AI를 잇는 커리어를 쌓아왔습니다: 로봇센터 강화학습·Sim2Real(2018~2021) → 글로벌AI센터 OpenBotHandy·3D 시뮬레이션 리딩(2022~2023) → 삼성리서치 Samsung Gauss 기반 사내 생산성 AI PoC~전사 런칭(2024~2025) → 현재 AX개발그룹 Staff Engineer로 글로벌 AI 챗봇 Assistant를 개발·운영하고 있습니다.";
  }

  if (
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("paper") ||
    q.includes("publication") ||
    q.includes("논문") ||
    q.includes("기술") ||
    q.includes("스택") ||
    q.includes("자격")
  ) {
    return lang === "en"
      ? "Core stack: Microsoft Azure, Multi-Agent Systems, LLM Assistants, Samsung Gauss, vLLM, RAG, LangChain, Python/TypeScript Full-Stack, and RL/Sim2Real. He co-authored AP-NPQL (arXiv:2206.05671) for vision-based robotic manipulation, maintains 'All About LLM', and holds Samsung Electronics recognitions including Best Reviewer (2026), AI Application Specialist (2025), Associate Architecture (2022), Data Science Lv 2, and SW Certificate Pro."
      : "주요 기술 스택은 Microsoft Azure, Multi-Agent Service, LLM Assistant, Samsung Gauss, vLLM, RAG, LangChain, Python/TypeScript 풀스택, 그리고 강화학습·시뮬레이션입니다. 비전 기반 로봇 매니퓰레이션 논문(arXiv:2206.05671) 공동 저자이자 'All About LLM' 운영자이며, 삼성전자 Best Reviewer(2026), AI Application Specialist(2025), Associate Architecture(2022), SW Certificate Pro 등을 보유하고 있습니다.";
  }

  return lang === "en"
    ? "I'm Jae-cheol's interactive portfolio assistant! Ask me about his 2026 Samsung.com & Enterprise Chatbot work, US & Canada rollout, Galaxy Unpacked & Black Friday operations, his 8-year journey from Robotics to LLMs, or his tech stack and publications."
    : "안녕하세요! 심재철 엔지니어의 포트폴리오 AI 어시스턴트입니다. 2026년 삼성닷컴·엔터프라이즈 챗봇 Assistant 확장, 미국·캐나다 국가 확장, 글로벌 언팩·블랙 프라이데이 대응, 로보틱스에서 LLM/AX로 이어진 커리어, 논문 및 기술 스택에 대해 무엇이든 물어보세요!";
}

export function PortfolioAssistant({
  lang,
  open,
  onClose,
  onOpen,
}: PortfolioAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text:
        lang === "en"
          ? "Hi! I'm Jae-cheol's portfolio assistant. Ask me about his 2026 global AI Chatbot Assistant work, North America rollout, or 8-year journey across Robotics & LLMs."
          : "안녕하세요! 심재철 엔지니어의 포트폴리오 AI 어시스턴트입니다. 2026년 글로벌·엔터프라이즈 챗봇 확장, 북미 오픈, 또는 8년간의 AI·로보틱스 커리어에 대해 편하게 물어보세요.",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === "welcome"
        ? [
            {
              id: "welcome",
              role: "assistant",
              text:
                lang === "en"
                  ? "Hi! I'm Jae-cheol's portfolio assistant. Ask me about his 2026 global AI Chatbot Assistant work, North America rollout, or 8-year journey across Robotics & LLMs."
                  : "안녕하세요! 심재철 엔지니어의 포트폴리오 AI 어시스턴트입니다. 2026년 글로벌·엔터프라이즈 챗봇 확장, 북미 오픈, 또는 8년간의 AI·로보틱스 커리어에 대해 편하게 물어보세요.",
            },
          ]
        : prev,
    );
  }, [lang]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const replyMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      text: generateGroundedResponse(trimmed, lang),
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating launcher button */}
      {!open && (
        <motion.button
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={onOpen}
          aria-label="Open Portfolio AI Assistant"
          className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:shadow-xl"
        >
          <Sparkles className="h-4 w-4" />
          <span>{lang === "en" ? "Ask Portfolio AI" : "포트폴리오 AI"}</span>
        </motion.button>
      )}

      {/* Drawer / Modal Panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="fixed right-4 bottom-4 z-50 flex h-[520px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3.5 text-white dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    {lang === "en"
                      ? "Jae-cheol's AI Assistant"
                      : "심재철 포트폴리오 AI"}
                  </p>
                  <p className="text-[11px] text-blue-100">
                    {lang === "en"
                      ? "Interactive Career & 2026 Impact Guide"
                      : "커리어 · 2026 성과 인터랙티브 안내"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AI Assistant"
                className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${
                    msg.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      msg.role === "assistant"
                        ? "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300"
                        : "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <Bot className="h-3.5 w-3.5" />
                    ) : (
                      <User className="h-3.5 w-3.5" />
                    )}
                  </span>
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === "assistant"
                        ? "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                        : "bg-blue-600 text-white"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Suggested Prompt Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-slate-100 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950/60">
              {ASSISTANT_PROMPTS[lang].map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Ask about 2026 impact, global rollout..."
                    : "2026 성과, 북미 확장, 커리어 등을 물어보세요..."
                }
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-500 disabled:opacity-40"
                disabled={!input.trim()}
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
