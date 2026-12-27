export interface Metric {
  value: string;
  label: string;
}

export interface ProjectTheme {
  text: string;
  bg: string;
  border: string;
  glow: string;
  tagBg: string;
  tagText: string;
  tagBorder: string;
  accentGlow: string;
  leftBorderGlow: string;
  mainGlowBg: string;
}

export interface ArchLayer {
  label: string;
  items: string[];
  color: string;
}

export interface Experience {
  id: string;
  year: number;
  title: string;
  detailTitle?: string;
  subtitle: string;
  description: string;
  summary?: string;
  duration: string;
  image: string;
  tags: string[];
  role: string;
  metrics: Metric[];
  theme: ProjectTheme;
  type?: "web" | "mobile";
  embedUrl?: string;
  images?: string[];
  architecture?: ArchLayer[];
}

// Alias for compatibility with components expecting Project structure
export type Project = Experience;

export const experiencesData: Experience[] = [
  {
    id: "aabw_hackathon",
    year: 2026,
    title: "AABW - Agentic AI Build Week",
    detailTitle: "Participant & Builder @ Agentic AI Build Week",
    subtitle: "FIRST HACKATHON & AI DECISION SUPPORT SOLUTION",
    summary: "Built ShopWise, an AI decision support solution for the Phong Vu challenge with Team IntentOS, reaching the final round.",
    duration: "Jul 2026",
    description: "- Joined Agentic AI Build Week (AABW) as part of Team IntentOS, marking my first ever hackathon experience.\n- Built ShopWise, an AI decision support solution for the Phong Vu challenge, designed to help customers understand their needs, compare products, and make informed purchasing decisions.\n- Reached Round 2 (the final round) of the competition, successfully presenting the project in English.\n- Learned valuable lessons in teamwork, rapid debugging, pitching, and stepping outside of my comfort zone.",
    image: "/images/AGENTIC.JPG",
    tags: ["GenAI", "Agentic AI", "Hackathon", "Pitching", "ShopWise"],
    role: "HACKATHON PARTICIPANT",
    metrics: [
      { value: "Round 2", label: "Finalist" },
      { value: "IntentOS", label: "Team" },
      { value: "ShopWise", label: "Project" }
    ],
    theme: {
      text: "text-teal-200",
      bg: "bg-teal-950/25",
      border: "border-teal-400/25",
      glow: "rgba(134, 183, 165, 0.16)",
      tagBg: "bg-teal-950/25",
      tagText: "text-teal-200",
      tagBorder: "border-teal-400/20",
      accentGlow: "shadow-[0_0_20px_rgba(134,183,165,0.12)]",
      leftBorderGlow: "shadow-[0_0_10px_rgba(134,183,165,0.3)]",
      mainGlowBg: "bg-teal-950/20"
    },
    type: "web",
    architecture: [
      {
        label: "AI — Agentic Solution",
        items: ["Decision Support", "Customer Needs Analysis", "Product Comparison"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Domain — E-Commerce",
        items: ["Phong Vu Challenge", "Purchasing Confidence", "Team Collaboration"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Soft Skills — Execution",
        items: ["Rapid Prototyping", "English Pitching", "Debugging"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      }
    ]
  },
  {
    id: "macroshot",
    year: 2026,
    title: "Macroshot AI Nutrition Tracker",
    detailTitle: "Mobile & Backend Developer @ Macroshot Project",
    subtitle: "AI-POWERED MACRO TRACKING MOBILE APP",
    summary: "Designed and built an AI-powered macronutrient tracking solution, utilizing computer vision meal scans with Flutter and FastAPI.",
    duration: "Jan 2026 - Present",
    description: "Designed and built an end-to-end nutrition tracking solution where users scan meals via camera to get instant AI-powered macronutrient breakdowns. The Flutter frontend delivers a fluid 60fps experience while the FastAPI backend handles image analysis and nutritional database queries with sub-100ms latency. Database migrations managed through Alembic.",
    image: "/images/logo-macroshot.png",
    tags: ["Flutter", "FastAPI", "MySQL", "Alembic", "AI Vision", "Git"],
    role: "MOBILE & BACKEND ENGINEER",
    metrics: [
      { value: "60fps", label: "Mobile Render" },
      { value: "<100ms", label: "FastAPI Latency" },
      { value: "Alembic", label: "Migrations" }
    ],
    theme: {
      text: "text-teal-200",
      bg: "bg-teal-950/25",
      border: "border-teal-400/25",
      glow: "rgba(134, 183, 165, 0.16)",
      tagBg: "bg-teal-950/25",
      tagText: "text-teal-200",
      tagBorder: "border-teal-400/20",
      accentGlow: "shadow-[0_0_20px_rgba(134,183,165,0.12)]",
      leftBorderGlow: "shadow-[0_0_10px_rgba(134,183,165,0.3)]",
      mainGlowBg: "bg-teal-950/20"
    },
    type: "mobile",
    images: [
      "/images/1-screen-macroshot.png",
      "/images/2-screen-macroshot.png",
      "/images/3-screen-macroshot.png"
    ],
    architecture: [
      {
        label: "Mobile — Flutter UI Layer",
        items: ["Material 3 Design", "BLoC State Management", "Camera & Image Pipeline"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "API — FastAPI Backend",
        items: ["AI Nutrition Analyzer", "Auth Middleware", "Rate Limiting"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Data — MySQL + Alembic",
        items: ["Nutritional Schema", "Query Optimization", "Version-controlled Migrations"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      }
    ]
  },
  {
    id: "excellent_nodes",
    year: 2025,
    title: "Excellent Nodes Co., Ltd",
    detailTitle: "Intern Frontend Developer @ Excellent Nodes Co., Ltd",
    subtitle: "TYPE-SAFE UI ARCHITECTURE & PERFORMANCE OPTIMIZATION",
    summary: "Developed highly reusable and flexible UI components using React.js/TypeScript, optimizing the initial bundle size by 30%.",
    duration: "Sep 2025 - Dec 2025",
    description: "- Developed type-safe and dynamic UI components using React.js and TypeScript, increasing frontend development speed and component reusability by 20%.\n- Managed complex application state using Redux Toolkit, ensuring strict data synchronization and consistency across application flows.\n- Optimized application performance through Lazy Loading and Code Splitting to decrease initial bundle size by 30%, and minimized redundant re-renders using useMemo and useCallback.\n- Integrated RESTful APIs with Axios, implementing robust error handling with React Error Boundaries and managing asynchronous data states cleanly.",
    image: "/images/excellent_nodes_frontend.png",
    tags: ["React.js", "TypeScript", "Redux Toolkit", "Axios", "Code Splitting", "Performance Tuning"],
    role: "INTERN FRONTEND DEVELOPER",
    metrics: [
      { value: "-30%", label: "Bundle Size" },
      { value: "+20%", label: "Dev Efficiency" },
      { value: "Axios", label: "API Client" }
    ],
    theme: {
      text: "text-teal-200",
      bg: "bg-teal-950/25",
      border: "border-teal-400/25",
      glow: "rgba(134, 183, 165, 0.16)",
      tagBg: "bg-teal-950/25",
      tagText: "text-teal-200",
      tagBorder: "border-teal-400/20",
      accentGlow: "shadow-[0_0_20px_rgba(134,183,165,0.12)]",
      leftBorderGlow: "shadow-[0_0_10px_rgba(134,183,165,0.3)]",
      mainGlowBg: "bg-teal-950/20"
    },
    type: "web",
    architecture: [
      {
        label: "Frontend — React.js & TypeScript",
        items: ["Type-safe Components", "Props Validation", "State Integration"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "State — Redux Toolkit",
        items: ["RTK Queries", "Auth State", "Global Slice Sync"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Performance — Lazy Loading",
        items: ["Code Splitting", "useMemo Hooks", "useCallback Hooks"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      }
    ]
  },
  {
    id: "chilley",
    year: 2025,
    title: "Chilley",
    detailTitle: "Remote Intern Backend Developer @ Chilley",
    subtitle: "ROBUST BACKEND APIS & SYSTEM MONITORING",
    summary: "Built high-performance backend RESTful APIs with Go (Gin), improving query response speeds by 15% and integrating Grafana monitoring.",
    duration: "Sep 2025 - Dec 2025",
    description: "- Designed and implemented robust backend RESTful APIs using Go and Gin framework, optimizing data workflows to increase request processing speed by 15%.\n- Monitored cluster metrics and server health using Grafana dashboard integration, reducing system Mean Time to Detect (MTTD) by 20%.\n- Developed comprehensive integration test suites using the testify package, ensuring security, integrity, and operational reliability for all system APIs.",
    image: "/images/chilley_backend_v2.png",
    tags: ["Go", "Gin Framework", "PostgreSQL", "Grafana", "Integration Testing", "testify"],
    role: "REMOTE INTERN BACKEND DEVELOPER",
    metrics: [
      { value: "+15%", label: "Data Routing" },
      { value: "-20%", label: "MTTD Alert" },
      { value: "testify", label: "Integration" }
    ],
    theme: {
      text: "text-teal-200",
      bg: "bg-teal-950/25",
      border: "border-teal-400/25",
      glow: "rgba(134, 183, 165, 0.16)",
      tagBg: "bg-teal-950/25",
      tagText: "text-teal-200",
      tagBorder: "border-teal-400/20",
      accentGlow: "shadow-[0_0_20px_rgba(134,183,165,0.12)]",
      leftBorderGlow: "shadow-[0_0_10px_rgba(134,183,165,0.3)]",
      mainGlowBg: "bg-teal-950/20"
    },
    type: "web",
    architecture: [
      {
        label: "Backend — Go & Gin",
        items: ["High-performance API Routing", "JSON Bindings", "Middleware Chain"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Monitoring — Grafana Integration",
        items: ["Server Health", "Cluster Metrics Dashboard", "Alert Rules"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Testing — testify Package",
        items: ["Integration Suites", "Mocking Contracts", "Test Runners"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      }
    ]
  }
];

export const EXPERIENCES_REGISTRY = experiencesData;
