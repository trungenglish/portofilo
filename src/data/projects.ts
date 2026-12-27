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
  type?: "web" | "mobile";
  embedUrl?: string;
  images?: string[];
  architecture?: ArchLayer[];
}

export const projectsData: Project[] = [
  {
    id: "macroshot",
    year: 2026,
    title: "Macroshot AI Nutrition Tracker",
    detailTitle: "Mobile & Backend Developer @ Macroshot Project",
    subtitle: "AI-POWERED MACRO TRACKING MOBILE APP",
    summary: "Designed and built an AI-powered macronutrient tracking solution, utilizing computer vision meal scans with Flutter and FastAPI.",
    duration: "Jan 2026 - Present",
    description: "Designed and built an end-to-end nutrition tracking solution where users scan meals via camera to get instant AI-powered macronutrient breakdowns. The Flutter frontend delivers a fluid 60fps experience while the FastAPI backend handles image analysis and nutritional database queries with sub-100ms latency. Database migrations managed through Alembic.",
    image: "/images/1-screen-macroshot.png",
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
    id: "torungphim",
    year: 2025,
    title: "TorungPhim",
    detailTitle: "Lead Full-Stack Engineer @ TorungPhim",
    subtitle: "ROBUST STREAMING INFRASTRUCTURE & BACKEND ARCHITECTURE",
    summary: "Engineered a high-performance movie discovery and streaming platform with server-side rendering for SEO, real-time search, and NestJS repository pattern.",
    duration: "Jul 2025 - Sep 2025",
    description: "Engineered a high-performance movie discovery and streaming platform with server-side rendering for SEO, real-time full-text search across 10K+ titles, and an optimized media delivery pipeline. The NestJS backend implements a clean Repository pattern with Prisma ORM, achieving sub-200ms API response times under load.",
    image: "/images/torungphim_preview.png",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Tailwind CSS", "Repository Pattern"],
    role: "LEAD FULL-STACK ENGINEER",
    metrics: [
      { value: "<200ms", label: "API Latency" },
      { value: "Prisma", label: "ORM Layer" },
      { value: "NestJS", label: "Repository Pattern" }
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
    embedUrl: "https://torung-phim.vercel.app",
    architecture: [
      {
        label: "Frontend — Next.js App Router",
        items: ["React Server Components", "ISR / SSG Pages", "Image Optimization Pipeline"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "API — NestJS Controllers",
        items: ["Repository Pattern", "DTO Validation", "Guards & Interceptors"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Data — PostgreSQL + Prisma",
        items: ["Full-Text Search Index", "Relational Schema", "Migration Workflows"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      }
    ]
  },
  {
    id: "sgmacbook",
    year: 2025,
    title: "MacbookSaiGon",
    detailTitle: "Full-Stack Engineer @ MacbookSaiGon",
    subtitle: "PREMIUM E-COMMERCE PLATFORM FOR APPLE PRODUCTS",
    summary: "Designed a modern, responsive e-commerce interface and shopping cart UX, featuring a dynamic product variant selector and ZaloPay integration.",
    duration: "May 2025 - Aug 2025",
    description: "- Designed a modern, responsive e-commerce interface and a shopping cart UX.\n- Implemented a dynamic product variant system supporting color/storage selection.\n- Integrated the ZaloPay payment gateway to process real-time digital payments.",
    image: "/images/sgmacbook_preview.png",
    tags: ["ReactJS", "ExpressJS", "MongoDB", "Ant Design", "ZaloPay Integration"],
    role: "FULL-STACK ENGINEER",
    metrics: [
      { value: "ZaloPay", label: "Payment" },
      { value: "ReactJS", label: "E-Comm UI" },
      { value: "MongoDB", label: "Variant Schema" }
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
    embedUrl: "https://sgmacbookclient.vercel.app/homepage",
    architecture: [
      {
        label: "Frontend — ReactJS & Ant Design",
        items: ["E-commerce UX", "Shopping Cart", "Variant Selection"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Backend — ExpressJS API",
        items: ["ZaloPay Integration", "Product Catalog", "Order Processing"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      },
      {
        label: "Database — MongoDB Store",
        items: ["Variant Schema", "User Auth Store", "Order History"],
        color: "from-teal-400/10 to-teal-400/[0.02] border-teal-300/15"
      }
    ]
  }
];

export const PROJECTS_REGISTRY = projectsData;
