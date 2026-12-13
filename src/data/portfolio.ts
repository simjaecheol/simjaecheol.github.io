import type {
  CertificationItem,
  ExperienceItem,
  NewsItem,
  ProjectItem,
  PublicationItem,
  SkillGroup,
} from "../types";

export const PROFILE = {
  name: {
    en: "Jae-cheol Sim",
    ko: "심재철",
  },
  roleBadge: {
    en: "Staff Engineer · AX Development Group · Samsung Electronics",
    ko: "Staff Engineer · 삼성전자 AX개발그룹",
  },
  headline: {
    en: "Building Global AI Assistants & Enterprise AX at Scale",
    ko: "글로벌 AI 챗봇 Assistant와 엔터프라이즈 AX를 설계하고 확장합니다",
  },
  subheadline: {
    en: "Senior AI Engineer with 8+ years at Samsung Electronics, bridging physical robotics simulation with production-scale LLM assistants, RAG architectures, and autonomous agents.",
    ko: "삼성전자에서 8년 이상 로보틱스 시뮬레이션부터 대규모 프로덕션 LLM 챗봇 Assistant, RAG·에이전트 기반 엔터프라이즈 AI 전환(AX)까지 아우르는 AI 엔지니어입니다.",
  },
  location: {
    en: "Seoul, South Korea",
    ko: "대한민국 서울",
  },
  statusPill: {
    en: "Operating Global E-Commerce & Enterprise AI Assistants",
    ko: "삼성닷컴 & 엔터프라이즈 글로벌 AI 챗봇 Assistant 운영·확장 중",
  },
  email: "simjaecheol@naver.com",
  github: "https://github.com/simjaecheol",
  linkedin: "https://www.linkedin.com/in/jae-cheol-sim-800b18135",
  allAboutLlmUrl: "https://simjaecheol.github.io/all-about-llm/",
  cvPdfUrl: "/Jaecheol_Sim_CV.pdf",
  avatarUrl: "/prof_pic_color.png",
  stats: [
    {
      value: "8+",
      label: { en: "Years at Samsung", ko: "삼성전자 경력" },
      sub: { en: "2018 – Present", ko: "2018 – 현재" },
    },
    {
      value: "4",
      label: { en: "Global Markets", ko: "글로벌 운영·확장 국가" },
      sub: { en: "KR · UK · US · CA", ko: "한국 · 영국 · 미국 · 캐나다" },
    },
    {
      value: "2x",
      label: { en: "Platform Domains", ko: "서비스 도메인 확장" },
      sub: {
        en: "B2C Commerce + Enterprise AX",
        ko: "글로벌 커머스 + 엔터프라이즈 AX",
      },
    },
    {
      value: "E2E",
      label: { en: "Research to Production", ko: "연구에서 글로벌 운영까지" },
      sub: {
        en: "RL · Sim2Real · RAG · LLM",
        ko: "RL · 시뮬레이션 · RAG · LLM",
      },
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "ax-dev-group",
    role: {
      en: "Staff Engineer · AX Engineer",
      ko: "Staff Engineer · AX 엔지니어",
    },
    team: {
      en: "AX Development Group (formerly Samsung Gauss Development Group)",
      ko: "AX개발그룹 (구 삼성 가우스 개발그룹)",
    },
    organization: {
      en: "Samsung Electronics HQ · Seoul",
      ko: "삼성전자 · 서울",
    },
    period: {
      en: "Dec 2025 – Present",
      ko: "2025.12 – 현재",
    },
    durationBadge: {
      en: "Promoted to Staff Engineer · Apr 2026",
      ko: "2026.04 Staff Engineer 승진",
    },
    domain: "ax-llm",
    featured: true,
    summary: {
      en: "Architecting an Azure-based Multi-Agent Service and operating global-scale AI Chatbot Assistants across Samsung.com and enterprise AX environments, driving North America expansion and peak flagship launch readiness.",
      ko: "Azure 인프라 기반 Multi-Agent Service를 구축하고 삼성닷컴 및 엔터프라이즈 AX 환경의 글로벌 AI 챗봇 Assistant 개발·운영을 주도하며, 북미 국가 확장(미국·캐나다)과 글로벌 언팩·블랙 프라이데이 등 대형 이벤트를 안정적으로 대응하고 있습니다.",
    },
    highlights: [
      {
        label: {
          en: "Azure-Based Multi-Agent Service Architecture",
          ko: "Azure 인프라 기반 Multi-Agent Service 구축",
        },
        detail: {
          en: "Designed and built a production Multi-Agent Service on Microsoft Azure infrastructure, orchestrating specialized agents, RAG pipelines, and resilient cloud scaling for enterprise and global commerce workloads.",
          ko: "Microsoft Azure 클라우드 인프라 위에서 도메인별 전문 에이전트와 RAG 파이프라인을 오케스트레이션하는 프로덕션 Multi-Agent Service 아키텍처를 설계·구축했습니다.",
        },
      },
      {
        label: {
          en: "Samsung.com & Multi-Domain Enterprise Expansion",
          ko: "삼성닷컴 챗봇 Assistant 운영·개발 및 엔터프라이즈 확장",
        },
        detail: {
          en: "Operated and evolved the production Samsung.com AI Chatbot Assistant while extending the core architecture beyond B2C commerce into enterprise-wide AI assistant workflows.",
          ko: "삼성닷컴 AI 챗봇 Assistant의 상시 운영 및 기능 고도화를 수행하고, 대고객 닷컴 서비스를 넘어 엔터프라이즈 AI 어시스턴트 도메인으로 플랫폼을 확장 구축했습니다.",
        },
      },
      {
        label: {
          en: "Flagship Launch & High-Traffic Campaign Operations",
          ko: "글로벌 언팩 및 국내외 대형 프로모션 대응",
        },
        detail: {
          en: "Executed high-concurrency operations and rapid scenario delivery for Galaxy Unpacked flagship launches, UK/US/CA Black Friday peak seasons, and major domestic seasonal & brand partnership campaigns.",
          ko: "글로벌 갤럭시 언팩, 영국·미국·캐나다 블랙 프라이데이, 그리고 국내 주요 대형 시즌·브랜드 제휴 이벤트 등 대규모 트래픽과 시나리오 변화가 집중되는 핵심 행사를 안정적으로 대응했습니다.",
        },
      },
      {
        label: {
          en: "North America Market Expansion (Nov 2026)",
          ko: "글로벌 국가 확장 (미국 · 캐나다, 2026년 11월)",
        },
        detail: {
          en: "Delivered the November 2026 rollout of the AI Chatbot Assistant into the United States and Canada, establishing localized pipelines and global operational reliability.",
          ko: "2026년 11월 미국·캐나다 시장으로 챗봇 Assistant 서비스를 확장 오픈하며 현지화 파이프라인 및 글로벌 운영 안정성을 확보했습니다.",
        },
      },
    ],
    metrics: [
      { en: "Azure Multi-Agent Service", ko: "Azure 기반 Multi-Agent 구축" },
      { en: "US & CA Expansion (Nov 2026)", ko: "미국·캐나다 확장 (2026.11)" },
      { en: "B2C Commerce → Enterprise AX", ko: "닷컴 → 엔터프라이즈 확장" },
      {
        en: "Unpacked & UK/US/CA Black Friday",
        ko: "글로벌 언팩 & 블프 피크 대응",
      },
    ],
    regions: [
      {
        code: "KR",
        name: { en: "South Korea (HQ)", ko: "대한민국 (HQ)" },
        note: {
          en: "Samsung.com core ops, Enterprise AX expansion & domestic campaigns",
          ko: "삼성닷컴 코어 운영, 엔터프라이즈 확장, 국내 대형 프로모션",
        },
      },
      {
        code: "UK",
        name: { en: "United Kingdom", ko: "영국" },
        note: {
          en: "Black Friday peak traffic & Galaxy Unpacked readiness",
          ko: "블랙 프라이데이 피크 트래픽 & 갤럭시 언팩 대응",
        },
      },
      {
        code: "US",
        name: { en: "United States", ko: "미국" },
        note: {
          en: "Market rollout (Nov 2026) & Black Friday operations",
          ko: "2026년 11월 국가 확장 오픈 & 블랙 프라이데이 대응",
        },
      },
      {
        code: "CA",
        name: { en: "Canada", ko: "캐나다" },
        note: {
          en: "Market rollout (Nov 2026) & Black Friday operations",
          ko: "2026년 11월 국가 확장 오픈 & 블랙 프라이데이 대응",
        },
      },
    ],
    techStack: [
      "Microsoft Azure",
      "Multi-Agent Service",
      "LLM Assistants",
      "RAG",
      "Enterprise AX",
      "Global Operations",
    ],
  },
  {
    id: "samsung-research-llm",
    role: {
      en: "AI Research Engineer (Productivity & LLM)",
      ko: "AI 리서치 엔지니어 (Productivity & LLM)",
    },
    team: {
      en: "AI Productivity Team / Language Intelligence Team",
      ko: "AI Productivity Team / Language Intelligence Team",
    },
    organization: {
      en: "Samsung Research · Seoul",
      ko: "삼성리서치 · 서울",
    },
    period: {
      en: "Jan 2024 – Dec 2025",
      ko: "2024.01 – 2025.12",
    },
    domain: "enterprise-ai",
    summary: {
      en: "Scaled internal productivity AI services powered by Samsung Gauss from early PoC to enterprise-wide production launch, owning both core AI architecture and full-stack delivery.",
      ko: "삼성 자체 LLM(Samsung Gauss) 기반 사내 생산성 AI 서비스를 2024년 PoC 단계에서 2025년 전사 공식 런칭까지 스케일업하며 RAG·에이전트 핵심 설계와 풀스택 개발을 이끌었습니다.",
    },
    highlights: [
      {
        label: {
          en: "PoC to Enterprise Production",
          ko: "PoC에서 전사 프로덕션 런칭까지",
        },
        detail: {
          en: "Scaled internal productivity AI services from PoC (2024) to enterprise-wide launch (2025) using Samsung Gauss (Proprietary LLM).",
          ko: "Samsung Gauss(자체 LLM) 기반 사내 생산성 AI 서비스를 PoC(2024)에서 전사 공식 서비스 런칭(2025)까지 확장했습니다.",
        },
      },
      {
        label: {
          en: "End-to-End Full-Stack Engineering",
          ko: "FE/BE 풀스택 엔지니어링 주도",
        },
        detail: {
          en: "Led end-to-end engineering (FE/BE) to deliver a responsive, reliable user experience across internal AI workflows.",
          ko: "프론트엔드와 백엔드 전반의 엔드투엔드 개발을 주도하여 완성도 높은 AI 서비스 사용자 경험을 구현했습니다.",
        },
      },
      {
        label: {
          en: "RAG & Autonomous Agents Design",
          ko: "RAG 및 자율 에이전트 핵심 설계",
        },
        detail: {
          en: "Designed and implemented core AI components focusing on Retrieval-Augmented Generation (RAG) architectures and Autonomous Agents to improve accuracy and workflow automation.",
          ko: "정확도와 업무 자동화 수준을 높이기 위해 RAG 아키텍처와 자율 에이전트(Autonomous Agents) 핵심 컴포넌트를 설계·구현했습니다.",
        },
      },
    ],
    metrics: [
      {
        en: "PoC (2024) → Enterprise Launch (2025)",
        ko: "PoC(2024) → 전사 런칭(2025)",
      },
      {
        en: "Samsung Gauss · RAG · Agents",
        ko: "Samsung Gauss · RAG · Agents",
      },
    ],
    techStack: [
      "Samsung Gauss",
      "vLLM",
      "LangChain",
      "RAG",
      "Autonomous Agents",
      "TypeScript",
      "Python",
    ],
  },
  {
    id: "global-ai-center",
    role: {
      en: "AI Research Engineer (Simulation & Generative Methods)",
      ko: "AI 리서치 엔지니어 (Simulation & Generative Methods)",
    },
    team: {
      en: "AI Methods Team",
      ko: "AI Methods Team",
    },
    organization: {
      en: "Global AI Center, Samsung Research · Seoul",
      ko: "삼성리서치 글로벌AI센터 · 서울",
    },
    period: {
      en: "Jan 2022 – Dec 2023",
      ko: "2022.01 – 2023.12",
    },
    domain: "robotics",
    summary: {
      en: "Led robotic manipulation simulation benchmarks and built generative 3D environment pipelines translating real sensor data and floor plans into interactive virtual interiors.",
      ko: "로봇 매니퓰레이션 시뮬레이션 벤치마크(OpenBotHandy)를 리딩하고, 센서 데이터와 평면도를 인터랙티브 3D 실내 환경으로 자동 생성하는 파이프라인을 구축했습니다.",
    },
    highlights: [
      {
        label: {
          en: "OpenBotHandy Project Lead",
          ko: "OpenBotHandy 프로젝트 리드",
        },
        detail: {
          en: "Established standardized simulation benchmarks for robotic manipulation to accelerate community and internal research.",
          ko: "로봇 매니퓰레이션 연구를 가속화하기 위한 표준화된 시뮬레이션 벤치마크를 수립·리딩했습니다.",
        },
      },
      {
        label: {
          en: "GenAI for 3D Simulation",
          ko: "시뮬레이션을 위한 3D 환경 자동 생성",
        },
        detail: {
          en: "Engineered automated 3D environment generation pipelines converting sensor data and floor plans into interactive indoor scenes.",
          ko: "센서 데이터와 도면(floor plan)을 인터랙티브 3D 실내 공간으로 변환하는 자동 생성 파이프라인을 개발했습니다.",
        },
      },
      {
        label: { en: "Virtual Benchmarking", ko: "고정밀 가상 벤치마킹" },
        detail: {
          en: "Conducted high-fidelity physics simulations to validate next-generation robotic manipulation technologies.",
          ko: "차세대 로봇 매니퓰레이션 기술 검증을 위한 고정밀 물리 시뮬레이션 벤치마킹을 수행했습니다.",
        },
      },
    ],
    techStack: [
      "3D Simulation",
      "Generative Pipelines",
      "Robotic Manipulation",
      "Python",
      "Benchmarking",
    ],
  },
  {
    id: "robot-center",
    role: {
      en: "Robotics Research Engineer (Simulation & RL)",
      ko: "로보틱스 리서치 엔지니어 (Simulation & RL)",
    },
    team: {
      en: "Simulation Lab / Frontier Research Team",
      ko: "Simulation Lab / Frontier Research Team",
    },
    organization: {
      en: "Robot Center, Samsung Research · Seoul",
      ko: "삼성리서치 로봇센터 · 서울",
    },
    period: {
      en: "Jan 2018 – Dec 2021",
      ko: "2018.01 – 2021.12",
    },
    domain: "robotics",
    summary: {
      en: "Conducted reinforcement learning research for vision-based robotic manipulation with real-world Sim2Real transfer, and architected a procedural indoor synthetic data platform.",
      ko: "비전 기반 로봇 매니퓰레이션 강화학습(Sim2Real) 연구 논문을 발표하고, 웹 기반 절차적 3D 실내 합성 데이터 플랫폼 및 로봇청소기 시맨틱 매핑 검증을 수행했습니다.",
    },
    highlights: [
      {
        label: {
          en: "RL & Sim2Real Transfer",
          ko: "강화학습(RL) 및 Sim2Real 전이",
        },
        detail: {
          en: "Co-authored research on RL for vision-based manipulation (arXiv:2206.05671) and achieved Sim2Real transfer on physical service robots (BotHandy).",
          ko: "비전 기반 매니퓰레이션 강화학습 논문(arXiv:2206.05671)을 공동 저술하고 실제 물리 로봇(BotHandy)으로의 Sim2Real 전이를 달성했습니다.",
        },
      },
      {
        label: {
          en: "Synthetic Data Platform",
          ko: "웹 기반 합성 데이터 플랫폼 아키텍처",
        },
        detail: {
          en: "Architected a web-based platform for procedural indoor generation and large-scale synthetic data management.",
          ko: "절차적 실내 공간 생성 및 합성 데이터셋 관리를 위한 웹 기반 플랫폼을 설계·구축했습니다.",
        },
      },
      {
        label: {
          en: "Semantic Mapping Validation",
          ko: "시맨틱 오브젝트 매핑 알고리즘 검증",
        },
        detail: {
          en: "Developed and validated semantic object mapping algorithms for autonomous vacuum cleaners through simulation.",
          ko: "시뮬레이션 환경에서 로봇청소기용 시맨틱 오브젝트 매핑 알고리즘을 개발하고 검증했습니다.",
        },
      },
    ],
    techStack: [
      "Reinforcement Learning",
      "Sim2Real",
      "Computer Vision",
      "Synthetic Data",
      "Web Platform",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "samsung-ai-chatbot",
    title: {
      en: "Samsung.com & Enterprise AI Chatbot Assistant",
      ko: "삼성닷컴 & 엔터프라이즈 AI 챗봇 Assistant",
    },
    subtitle: {
      en: "Azure-Powered Multi-Agent Service for Global Commerce & Enterprise AX",
      ko: "Azure 인프라 기반 글로벌 커머스 · 엔터프라이즈 Multi-Agent Assistant 플랫폼",
    },
    category: "ax-llm",
    period: "2025 – 2026",
    featured: true,
    description: {
      en: "Production Multi-Agent AI Chatbot Assistant built on Microsoft Azure, serving global Samsung.com shoppers across KR, UK, US, and Canada while scaling across enterprise AX workflows.",
      ko: "Microsoft Azure 인프라 기반 Multi-Agent Service로 구축되어 한국·영국·미국·캐나다 삼성닷컴과 엔터프라이즈 AX 도메인을 지원하는 대규모 프로덕션 AI 챗봇 Assistant입니다.",
    },
    longDescription: {
      en: "Architected an Azure-based Multi-Agent Service and operated the Samsung.com AI Chatbot Assistant, scaling the core platform beyond B2C commerce into enterprise-wide AI assistant workflows. Supported high-concurrency global events including Galaxy Unpacked flagship launches, UK/US/CA Black Friday, and major domestic seasonal & brand campaigns, and delivered North America expansion to the US and Canada in November 2026.",
      ko: "Microsoft Azure 클라우드 인프라 기반으로 Multi-Agent Service를 구축하고, 삼성닷컴 AI 챗봇 Assistant 운영·개발 및 엔터프라이즈 도메인 확장을 주도했습니다. 글로벌 갤럭시 언팩, 영국·미국·캐나다 블랙 프라이데이, 국내 주요 시즌·브랜드 제휴 프로모션 등 대규모 이벤트를 안정적으로 대응하고 2026년 11월 미국·캐나다 국가 확장을 완수했습니다.",
    },
    highlights: [
      {
        en: "Built a scalable Multi-Agent Service architecture on Microsoft Azure infrastructure",
        ko: "Microsoft Azure 인프라 기반 프로덕션 Multi-Agent Service 아키텍처 구축",
      },
      {
        en: "Scaled platform architecture from global B2C commerce to enterprise AI assistant workflows",
        ko: "글로벌 B2C 커머스 챗봇에서 엔터프라이즈 AI 어시스턴트로 플랫폼 수평 확장",
      },
      {
        en: "North America rollout (United States & Canada) launched in November 2026",
        ko: "2026년 11월 미국·캐나다 북미 시장 국가 확장 오픈",
      },
      {
        en: "Delivered Galaxy Unpacked, UK/US/CA Black Friday & major domestic campaign readiness",
        ko: "글로벌 갤럭시 언팩, UK/US/CA 블랙 프라이데이 및 국내 주요 프로모션 피크 대응",
      },
    ],
    techStack: [
      "Microsoft Azure",
      "Multi-Agent Systems",
      "LLM",
      "RAG",
      "Multi-Region Rollout",
      "High-Traffic Ops",
    ],
    links: [],
  },
  {
    id: "sdui-labs",
    title: {
      en: "SDUI Labs",
      ko: "SDUI Labs (Generative UI Playground)",
    },
    subtitle: {
      en: "LLM-Driven Server-Driven UI (Generative UI) Playground for E-Commerce",
      ko: "커머스 시나리오를 위한 LLM 기반 Server-Driven UI(Generative UI) 플레이그라운드",
    },
    category: "ax-llm",
    period: "2026",
    featured: true,
    description: {
      en: "Monorepo playground prototyping LLM-driven dynamic Server-Driven UI (Generative UI) with template-bound schemas and multi-turn conversational UI updates.",
      ko: "LLM 추론과 Jinja2 템플릿 기반 JSON 스키마를 결합해 환각 없이 저지연으로 동적 UI를 렌더링하는 Server-Driven UI(Generative UI) 실험 환경입니다.",
    },
    longDescription: {
      en: "SDUI Labs prototypes production-grade Generative UI for e-commerce scenarios: shopper context feeds an LLM with function calling to choose structured Jinja2-bound SDUI schemas rendered live in React alongside multi-turn conversational AI, cart abandonment interventions, and personalized ADK sessions.",
      ko: "장바구니 이탈 방지, 자연어 비교 레이아웃 등 커머스 시나리오에서 사용자 컨텍스트와 대화 흐름에 따라 FastAPI 백엔드의 LLM Function Calling 및 Jinja2 템플릿 엔진이 동적 SDUI JSON 스키마를 생성하고, React 클라이언트가 실시간으로 UI를 갱신하는 아키텍처를 검증했습니다.",
    },
    highlights: [
      {
        en: "Template-based Generative UI (LLM + Jinja2) eliminating hallucinations with production-level latency",
        ko: "LLM + Jinja2 템플릿 결합으로 환각을 억제하고 프로덕션 수준의 저지연 Generative UI 구현",
      },
      {
        en: "Side-by-side multi-turn Conversational AI + live Server-Driven UI updates",
        ko: "멀티턴 대화형 AI 응답과 실시간 SDUI 화면 갱신이 결합된 인터랙티브 UX",
      },
      {
        en: "Context-aware e-commerce scenarios & personalized ADK session profiling",
        ko: "장바구니 이탈 방지·비교 레이아웃 및 ADK 세션 기반 사용자 개인화 지원",
      },
    ],
    techStack: [
      "FastAPI",
      "React",
      "TypeScript",
      "OpenAI Function Calling",
      "Jinja2",
      "Docker",
    ],
    links: [
      {
        label: { en: "GitHub", ko: "GitHub" },
        url: "https://github.com/simjaecheol/sdui-labs",
        type: "github",
      },
    ],
  },
  {
    id: "all-about-llm",
    title: {
      en: "All About LLM",
      ko: "All About LLM",
    },
    subtitle: {
      en: "Open Knowledge Hub & Technical Documentation for LLM Engineering",
      ko: "LLM 기술 전반을 정리·공유하는 오픈 기술 문서 및 아카이브",
    },
    category: "open-source",
    period: "2024 – Present",
    featured: true,
    description: {
      en: "A continuously maintained open-source guide centralizing LLM architectures, RAG, agent frameworks, inference serving (vLLM), and evaluation.",
      ko: "LLM 아키텍처, RAG, 에이전트 프레임워크, 추론 최적화(vLLM), 평가 기법 등 대규모 언어 모델 기술을 체계적으로 정리한 오픈 리포지토리입니다.",
    },
    longDescription: {
      en: "Maintained as a centralized, living technical guide for researchers and AI engineers exploring modern Large Language Models—covering foundational Transformer concepts, post-training, retrieval systems, agentic workflows, and production serving patterns.",
      ko: "연구자와 AI 엔지니어가 최신 LLM 생태계를 한눈에 학습하고 실무에 적용할 수 있도록 Transformer 기초부터 파인튜닝, RAG, 에이전트 워크플로우, 서빙 아키텍처까지 지속적으로 아카이빙하고 있습니다.",
    },
    highlights: [
      {
        en: "Structured technical docs covering RAG, Agents, Fine-Tuning & Serving",
        ko: "RAG, 에이전트, 파인튜닝, 서빙 전반을 다루는 체계적 기술 문서",
      },
      {
        en: "Published as an interactive static documentation site on GitHub Pages",
        ko: "GitHub Pages 기반 오픈 기술 문서 사이트로 상시 배포",
      },
    ],
    techStack: [
      "LLM",
      "RAG",
      "vLLM",
      "Agents",
      "Technical Writing",
      "GitHub Pages",
    ],
    links: [
      {
        label: { en: "Live Docs", ko: "문서 사이트" },
        url: "https://simjaecheol.github.io/all-about-llm/",
        type: "live",
      },
      {
        label: { en: "GitHub", ko: "GitHub" },
        url: "https://github.com/simjaecheol/all-about-llm",
        type: "github",
      },
    ],
  },
  {
    id: "chosun-truck",
    title: {
      en: "Chosun Truck",
      ko: "Chosun Truck (자율주행 시뮬레이터)",
    },
    subtitle: {
      en: "Vision-Based Autonomous Driving in Euro Truck Simulator 2",
      ko: "유로 트럭 시뮬레이터 2 기반 비전 자율주행 프로젝트",
    },
    category: "vision-rl",
    period: "2017 – 2018",
    description: {
      en: "Autonomous highway steering and speed control system in Euro Truck Simulator 2 built with OpenCV and TensorBox.",
      ko: "OpenCV와 TensorBox를 활용해 Euro Truck Simulator 2 고속도로 환경에서 차선 유지 조향 및 속도 제어를 구현한 프로젝트입니다.",
    },
    longDescription: {
      en: "End-to-end computer vision autonomous driving prototype operating in real time inside Euro Truck Simulator 2. Combined lane detection, object detection via TensorBox, and automated steering/throttle control on highway scenarios.",
      ko: "실시간 화면 캡처와 OpenCV 차선 인식, TensorBox 객체 탐지를 결합해 Euro Truck Simulator 2 고속도로 주행 환경에서 자율 조향 및 속도 제어를 구현했습니다.",
    },
    highlights: [
      {
        en: "Real-time lane detection & vehicle recognition using OpenCV + TensorBox",
        ko: "OpenCV + TensorBox 기반 실시간 차선 및 전방 차량 탐지",
      },
      {
        en: "Automated highway steering & cruise control demonstrated in simulation",
        ko: "고속도로 자율 조향 및 속도 제어 데모 구현",
      },
    ],
    techStack: [
      "OpenCV",
      "TensorBox",
      "Python",
      "Computer Vision",
      "Autonomous Driving",
    ],
    links: [
      {
        label: { en: "GitHub", ko: "GitHub" },
        url: "https://github.com/bethesirius/ChosunTruck",
        type: "github",
      },
      {
        label: { en: "YouTube Demo", ko: "시연 영상" },
        url: "https://www.youtube.com/watch?v=vF7J_uC045Q",
        type: "video",
      },
    ],
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "son2022reinforcement",
    title:
      "Reinforcement Learning for Vision-based Object Manipulation with Non-parametric Policy and Action Primitives",
    authors: [
      { name: "Dongwon Son" },
      { name: "Myungsin Kim" },
      { name: "Jaecheol Sim", isSelf: true },
      { name: "Wonsik Shin" },
    ],
    venue: "arXiv preprint arXiv:2206.05671",
    year: "2022",
    arxivId: "2206.05671",
    pdfUrl: "https://arxiv.org/pdf/2206.05671",
    videoUrl: "https://youtube.com/watch?v=WLoS7OXOiVI&feature=youtu.be",
    abstract:
      "Object manipulation is a crucial ability for a service robot, but it is hard to solve with reinforcement learning due to sample efficiency challenges. We propose AP-NPQL (Non-Parametric Q Learning with Action Primitives), which efficiently solves object manipulation from visual input and sparse rewards by combining a non-parametric policy with appropriate behavior priors. Across four manipulation tasks (pushing plate, stacking box, flipping cup, picking and placing plate), AP-NPQL outperforms state-of-the-art baselines in learning time and success rate, and successfully transfers to a physical robot (BotHandy) in a sim-to-real manner.",
    bibtex: `@article{son2022reinforcement,
  title={Reinforcement Learning for Vision-based Object Manipulation with Non-parametric Policy and Action Primitives},
  author={Son, Dongwon and Kim, Myungsin and Sim, Jaecheol and Shin, Wonsik},
  journal={arXiv preprint arXiv:2206.05671},
  year={2022}
}`,
    tags: [
      "Reinforcement Learning",
      "Sim2Real",
      "Vision-based Manipulation",
      "BotHandy",
    ],
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "na-expansion-2026",
    date: { en: "Nov 2026", ko: "2026년 11월" },
    badge: { en: "Global Expansion", ko: "글로벌 확장" },
    text: {
      en: "Expanded the Samsung.com AI Chatbot Assistant to the United States and Canada, and delivered UK/US/CA Black Friday peak event readiness.",
      ko: "삼성닷컴 AI 챗봇 Assistant를 미국·캐나다로 확장 오픈하고, 영국·미국·캐나다 블랙 프라이데이 대응을 완료했습니다.",
    },
    accent: "blue",
  },
  {
    id: "unpacked-enterprise-2026",
    date: { en: "2026", ko: "2026년" },
    badge: { en: "Platform & Events", ko: "플랫폼 · 행사" },
    text: {
      en: "Built an Azure-based Multi-Agent Service, expanded the AI Chatbot Assistant into enterprise AX workflows, and supported Galaxy Unpacked & major domestic retail campaigns.",
      ko: "Azure 인프라 기반 Multi-Agent Service를 구축하고 AI 챗봇 Assistant를 엔터프라이즈 도메인으로 확장했으며, 글로벌 갤럭시 언팩 및 국내 주요 대형 프로모션 대응을 완수했습니다.",
    },
    accent: "violet",
  },
  {
    id: "staff-engineer-2026",
    date: { en: "Apr 2026", ko: "2026년 4월" },
    badge: { en: "Milestone", ko: "승진" },
    text: {
      en: "Promoted to Staff Engineer at Samsung Electronics.",
      ko: "삼성전자 Staff Engineer로 승진했습니다.",
    },
    accent: "emerald",
  },
  {
    id: "transfer-ax-2025",
    date: { en: "Nov 2025", ko: "2025년 11월" },
    badge: { en: "New Role", ko: "부서 이동" },
    text: {
      en: "Transferred to AX Development Group (formerly Samsung Gauss Development Group), Samsung Electronics.",
      ko: "삼성전자 AX개발그룹(구 삼성 가우스 개발그룹)으로 합류했습니다.",
    },
    accent: "blue",
  },
];

export const EDUCATION = {
  institution: {
    en: "Chung-Ang University",
    ko: "중앙대학교",
  },
  location: {
    en: "Seoul, South Korea",
    ko: "대한민국 서울",
  },
  degree: {
    en: "B.S. in Computer Science & Engineering",
    ko: "컴퓨터공학(소프트웨어) 학사",
  },
  period: {
    en: "Mar 2011 – Feb 2018",
    ko: "2011.03 – 2018.02",
  },
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Best Reviewer",
    issuer: "Samsung Electronics",
    year: "2026",
    category: "samsung",
  },
  {
    name: "AI Application Specialist",
    issuer: "Samsung Electronics",
    year: "2025",
    category: "samsung",
  },
  {
    name: "Associate Architecture",
    issuer: "Samsung Electronics",
    year: "2022",
    category: "samsung",
  },
  {
    name: "Data Science Lv 2",
    issuer: "Samsung Electronics",
    category: "samsung",
  },
  {
    name: "SW Certificate Pro",
    issuer: "Samsung Electronics",
    year: "2018",
    category: "samsung",
  },
  {
    name: "AI Agents Fundamentals",
    issuer: "Hugging Face / AI Course",
    category: "ai",
  },
  {
    name: "LLM Part 1 — Llama 2 Fine-Tuning",
    issuer: "LLM Specialization",
    category: "ai",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "llm-ax",
    title: { en: "LLM & Enterprise AX", ko: "LLM · 엔터프라이즈 AX" },
    description: {
      en: "Production conversational AI, global service operations, and enterprise transformation",
      ko: "대규모 프로덕션 챗봇 운영, 글로벌 국가 확장 및 엔터프라이즈 AX 플랫폼 구축",
    },
    skills: [
      "Multi-Agent Systems",
      "Microsoft Azure",
      "Samsung Gauss",
      "vLLM",
      "RAG",
      "LangChain",
      "Prompt & Eval Ops",
      "Multi-Region Rollout",
    ],
  },
  {
    id: "fullstack",
    title: { en: "Full-Stack & Systems", ko: "풀스택 · 시스템 아키텍처" },
    description: {
      en: "End-to-end delivery from interactive web UI to scalable backend pipelines",
      ko: "프론트엔드부터 확장 가능한 백엔드·운영 파이프라인까지 엔드투엔드 구현",
    },
    skills: [
      "Python",
      "TypeScript",
      "React",
      "FastAPI / Node.js",
      "Docker",
      "High-Traffic Ops",
      "CI/CD",
    ],
  },
  {
    id: "robotics-rl",
    title: {
      en: "Robotics, RL & Simulation",
      ko: "로보틱스 · 강화학습 · 시뮬레이션",
    },
    description: {
      en: "Sim2Real manipulation, procedural 3D generation, and vision-based robotics",
      ko: "Sim2Real 로봇 매니퓰레이션, 절차적 3D 실내 생성 및 컴퓨터 비전",
    },
    skills: [
      "Reinforcement Learning",
      "Sim2Real",
      "3D Simulation",
      "Synthetic Data",
      "Computer Vision",
      "OpenCV",
    ],
  },
];

export const ASSISTANT_PROMPTS = {
  en: [
    "What did Jae-cheol build in 2026?",
    "Tell me about US & Canada expansion",
    "Career journey: Robotics → LLM",
    "Tech stack & publication",
  ],
  ko: [
    "2026년에 진행한 주요 프로젝트는?",
    "미국·캐나다 국가 확장과 블프 대응이 궁금해요",
    "로보틱스에서 LLM/AX로 이어진 커리어 요약",
    "보유 기술 스택과 논문·자격증 알려줘",
  ],
};

export interface FeaturedArticle {
  id: string;
  date: string;
  title: { en: string; ko: string };
  summary: { en: string; ko: string };
  tags: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: { title: string; body: string }[];
  }[];
}

export const FEATURED_ARTICLE: FeaturedArticle = {
  id: "ax-collaboration-dilemma",
  date: "2026-04-05",
  title: {
    en: "Navigating the Enterprise AX Dilemma: Strategic Breakthroughs via Process, People & Platform",
    ko: "현업 부서와의 협업에서 마주하는 AX(AI 전환) 도입의 딜레마와 전략적인 돌파구",
  },
  summary: {
    en: "Why bolting AI onto 100% unchanged legacy workflows fails—and how aligning Process (AI-First ROI), People (AI Orchestration & One-Team KPIs), and Platform (AI-Native UX, MCP & RAG) unlocks sustainable AI Transformation.",
    ko: "기존 서비스 요구사항 100% 유지와 성공적인 AI 전환(AX) 사이의 딜레마, 그리고 Process · People · Platform 3가지 축 기반의 전략적 해결 방안을 정리한 에세이입니다.",
  },
  tags: ["AX", "LLM", "Enterprise Strategy", "MCP", "RAG"],
  sections: [
    {
      heading: "현업 협업에서 마주하는 AX의 역설",
      paragraphs: [
        "최근 많은 기업과 부서에서 AI의 가능성을 목도하고 AX(AI Transformation, AI 전환)를 도입하고자 하는 움직임이 활발합니다. 하지만 막상 현업 부서들과 기획 회의를 진행하다 보면, '최신 AI(AX)를 전면 도입하되 기존의 레거시 요구사항과 일하는 방식은 100% 그대로 유지해 달라'는 역설적인 딜레마를 자주 마주하게 됩니다.",
        "단단하게 하드코딩된 비즈니스 로직과 화면을 그대로 둔 채 AI를 단순 '부품'처럼 끼워 넣는 접근은 유연하게 동작하는 에이전트(Agentic AI)나 LLM의 잠재력을 가로막습니다. 여기에 기존 레거시 유지보수 팀과 신규 AX 도입 팀 간의 KPI 차이까지 겹치면 협업 갈등이 커지게 됩니다.",
      ],
    },
    {
      heading:
        "1. Process: 'AI 추가(Add-on)'가 아닌 '비즈니스 재설계(AI First)'",
      paragraphs: [
        "AI를 단순한 기능 추가가 아니라 비즈니스 프로세스 재설계의 계기로 삼아야 합니다.",
      ],
      bullets: [
        {
          title: "선제적 ROI 산정 및 비즈니스 지표 설정 (Pre-ROI Analysis)",
          body: "모델 성능을 넘어 시간 절감액·매출 기여도 등 비즈니스 지표를 사전에 정의하고, 기존 방식 유지 대비 AI 중심 재설계의 ROI를 비교해 설득 명분을 만듭니다.",
        },
        {
          title: "유즈케이스 우선순위 선정 & Pilot Project",
          body: "Impact와 Feasibility가 높은 Low-hanging fruit부터 공략해 작은 성공(Small Win)을 만들고, 서비스 오너가 레거시를 내려놓을 신뢰를 쌓습니다.",
        },
      ],
    },
    {
      heading: "2. People: 역할 재정의와 원팀(One-Team) 거버넌스",
      paragraphs: [
        "기존 요구사항 고수는 변화에 대한 두려움과 통제력 상실 우려에서 비롯됩니다. 기술 도입 못지않게 사람의 역할 전환이 중요합니다.",
      ],
      bullets: [
        {
          title: "AI 리터러시(Literacy) 강화",
          body: "룰 베이스 프로그램과 다른 LLM의 확률적·유연한 특성을 이해할 때 비로소 불필요한 레거시 제약 요구가 줄어듭니다.",
        },
        {
          title: "AI 협업 오케스트레이터로의 역할 재정의",
          body: "현업과 서비스 오너의 역할을 단순 요구사항 하달자에서 AI 결과를 검증하고 고차원 의사결정을 내리는 오케스트레이터로 전환합니다.",
        },
        {
          title: "원팀(One-Team) 공동 KPI와 거버넌스",
          body: "레거시 팀(안정성)과 AX 팀(혁신)이 대립하지 않고 'AI 도입을 통한 최종 비즈니스 가치 창출'이라는 단일 목표로 협업할 수 있는 공동 KPI와 협의체를 구성합니다.",
        },
      ],
    },
    {
      heading: "3. Platform: AI-Native UX와 에이전틱 인프라",
      paragraphs: [
        "기존 정적 UI와 구조에 AI만 붙이면 사용성이 극심하게 제약됩니다. AI가 제대로 활약할 무대를 플랫폼 레벨에서 함께 구축해야 합니다.",
      ],
      bullets: [
        {
          title: "AI-Native UX 및 AI-Friendly 환경",
          body: "고정된 화면을 넘어 AI 응답에 맞춰 동적으로 구성되는 Generative UI를 고려하고, 에이전트가 시스템을 조작할 수 있도록 핵심 컴포넌트를 API화합니다.",
        },
        {
          title: "에이전틱 인프라 (MCP 등 표준 인터페이스)",
          body: "단순 질의응답을 넘어 레거시 API와 유기적으로 연동되는 실행형 에이전트 워크플로우를 MCP 등 표준 인터페이스로 연결합니다.",
        },
        {
          title: "AI-Ready 데이터 환경 (RAG 기반 지식 베이스)",
          body: "사내 비정형 도메인 지식을 벡터 DB와 RAG 파이프라인으로 체계화해 도메인 정확도와 레거시 호환성을 동시에 확보합니다.",
        },
      ],
    },
    {
      heading: "결론: 지속 가능한 AX 플라이휠을 향해",
      paragraphs: [
        "AX 시대의 엔지니어에게 요구되는 리더십은 코드와 모델 서빙을 넘어 Process, People, Platform이 맞물려 돌아가는 선순환 구조(AI Flywheel)를 설계하고 현업과 지속적으로 타협·설득하는 데 있습니다.",
      ],
    },
  ],
};
