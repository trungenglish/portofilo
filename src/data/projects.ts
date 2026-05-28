export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  year: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  role: string;
  metrics: Metric[];
}

export const projectsData: Project[] = [
  {
    id: "aether",
    year: 2026,
    title: "Aether AI Engine",
    subtitle: "Agentic Workspace & Visual Workflows",
    description: "Designed and engineered an advanced agentic coding workspace powered by Gemini and proprietary orchestration layers. Features real-time state streaming nodes, canvas-based prompt engineering, and sandboxed execution environments. Balanced high-concurrency websocket feeds with visual canvas rendering at 60fps. Built with custom state managers and low-latency API brokers.",
    image: "/images/aether_ai.png",
    tags: ["Next.js", "React 19", "WebSockets", "Canvas API", "Gemini API"],
    role: "Lead Full-Stack Architect",
    metrics: [
      { value: "60 FPS", label: "Canvas Render" },
      { value: "<50ms", label: "State Sync" },
      { value: "15k+", label: "Active Devs" }
    ]
  },
  {
    id: "helios",
    year: 2026,
    title: "Helios Capital",
    subtitle: "High-Frequency Liquidity Aggregator",
    description: "Architected a multi-chain liquidity routing system with deep mempool inspection. Developed a custom reactive dashboard containing HSL-tailored charts, real-time slippage prediction telemetry, and gas fee optimization engines. The system processes millions of transactions daily across multiple layer-2 networks with sub-millisecond execution times.",
    image: "/images/helios_capital.png",
    tags: ["Rust", "TypeScript", "Ethers.js", "TailwindCSS", "Recharts"],
    role: "Smart Contract & UI Engineer",
    metrics: [
      { value: "Sub-ms", label: "Tx Routing" },
      { value: "$1.2M", label: "Avg Daily Vol" },
      { value: "24%", label: "Gas Saved" }
    ]
  },
  {
    id: "synthetix",
    year: 2025,
    title: "Synthetix Design Studio",
    subtitle: "WebGL UI Prototyping Platform",
    description: "Created a collaborative, WebGL-powered 3D editor for high-fidelity UI prototyping. Built custom shaders, camera controller, and glassmorphic inspector UI tools. Features seamless cloud synchronization, real-time multiplayer cursor sharing, and a declarative component compiler for React and Vue targets.",
    image: "/images/synthetix_design.png",
    tags: ["WebGL", "Three.js", "CRDTs", "Next.js", "Shaders"],
    role: "Core WebGL Developer",
    metrics: [
      { value: "100k+", label: "Projects Created" },
      { value: "<10ms", label: "Multi-User Sync" },
      { value: "0.5s", label: "Initial Load" }
    ]
  },
  {
    id: "quantum",
    year: 2025,
    title: "Quantum Analytics",
    subtitle: "Distributed Cluster Telemetry",
    description: "Designed a real-time cluster health and telemetry visualization board for enterprise-scale bare-metal deployments. Handles streaming metrics from over 5,000 servers. Implemented optimized custom charting widgets, dynamic alerts, and an interactive command palette to execute remote system diagnostics securely.",
    image: "/images/quantum_analytics.png",
    tags: ["Go", "React", "gRPC", "D3.js", "Docker"],
    role: "DevOps & Frontend Engineer",
    metrics: [
      { value: "5M+", label: "Metrics / Sec" },
      { value: "0 Lag", label: "WebGL Render" },
      { value: "<1s", label: "Alert Trigger" }
    ]
  }
];
