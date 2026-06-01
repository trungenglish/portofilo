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

export interface Project {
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
}

export const projectsData: Project[] = [
  {
    id: "nutripal",
    year: 2026,
    title: "Nutripal Ecosystem",
    detailTitle: "Full-Stack Engineer @ Nutripal Project",
    subtitle: "END-TO-END MOBILE & BACKEND ECOSYSTEM INTERACTION",
    summary: "Designed and engineered an end-to-end personal health and nutrition tracking solution, bridging frontend interfaces and database systems.",
    duration: "Jan 2026 - Present",
    description: "- Designed and developed a cross-platform mobile application using Flutter, optimizing user experience and interface transitions for health metric tracking.\n- Built high-speed backend REST APIs using FastAPI (Python), leveraging Redis cache and PostgreSQL database to achieve sub-100ms response times.\n- Configured production deployment environments, managed release bundling (App Bundle), and published the application to the Google Play Store (CH Play).",
    image: "/images/nutripal_ecosystem.png",
    tags: ["Flutter", "FastAPI", "PostgreSQL", "Redis", "Git", "CH Play Deployment"],
    role: "FULL-STACK ENGINEER",
    metrics: [
      { value: "<100ms", label: "Response Time" },
      { value: "Redis", label: "Cache Layer" },
      { value: "CH Play", label: "App Bundle" }
    ],
    theme: {
      text: "text-emerald-400",
      bg: "bg-emerald-950/20",
      border: "border-emerald-500/30",
      glow: "rgba(16, 185, 129, 0.35)",
      tagBg: "bg-emerald-950/15",
      tagText: "text-emerald-300",
      tagBorder: "border-emerald-500/20",
      accentGlow: "shadow-[0_0_20px_rgba(16,185,129,0.25)]",
      leftBorderGlow: "shadow-[0_0_10px_rgba(16,185,129,0.8)]",
      mainGlowBg: "bg-emerald-950/10"
    }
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
      text: "text-purple-400",
      bg: "bg-purple-950/20",
      border: "border-purple-500/30",
      glow: "rgba(168, 85, 247, 0.35)",
      tagBg: "bg-purple-950/15",
      tagText: "text-purple-300",
      tagBorder: "border-purple-500/20",
      accentGlow: "shadow-[0_0_20px_rgba(168,85,247,0.25)]",
      leftBorderGlow: "shadow-[0_0_10px_rgba(168,85,247,0.8)]",
      mainGlowBg: "bg-purple-950/10"
    }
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
      text: "text-cyan-400",
      bg: "bg-cyan-950/20",
      border: "border-cyan-500/30",
      glow: "rgba(6, 182, 212, 0.35)",
      tagBg: "bg-cyan-950/15",
      tagText: "text-cyan-300",
      tagBorder: "border-cyan-500/20",
      accentGlow: "shadow-[0_0_20px_rgba(6,182,212,0.25)]",
      leftBorderGlow: "shadow-[0_0_10px_rgba(6,182,212,0.8)]",
      mainGlowBg: "bg-cyan-950/10"
    }
  }
];
