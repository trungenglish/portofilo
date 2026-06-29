# Project Blueprint: "Timeless Editorial Tech" Portfolio

## 1. Core Architecture & Tech Stack
- **Framework:** Next.js (App Router, TypeScript).
- **Styling:** Tailwind CSS.
- **Animations:** Framer Motion (Strictly professional, staggered, and intentional transitions).
- **Icons:** Lucide React (Standardized with `stroke-width={1.25}` for a minimal, premium look).

## 2. Design System (Anti-AI Aesthetic)
We strictly avoid the "generic AI-generated look" (no predictable card boxes, no neon glow borders, no blue blur blobs, and no typing animations). The interface must feel like a premium, human-crafted magazine editorial.

- **Typography:**
  - **Primary Serif (Headlines):** `Spectral` (Google Fonts). Used for H1, H2, and high-impact quotes. Use font-italic for emphasis to evoke an editorial feel.
  - **Primary Sans (UI/Body):** `Work Sans` (Google Fonts). Used for body text, navigation, labels, and UI elements.
  - **Hierarchy:**
    - H1: `text-8xl` to `text-[160px]`, `leading-[0.85]`, `tracking-tightest`.
    - Labels: `text-[11px]`, `font-semibold`, `tracking-[0.2em]`, `uppercase`.
    - Body: `text-base` to `text-lg`, `leading-relaxed` (~1.6).
- **Color Palette (Intentional Contrasts):**
  - Base Background: `#0a0a0a` (Deep Matte Black).
  - Primary Accent: `#004953` (Deep Teal) for subtle highlights and micro-interactions.
  - Secondary Depth: `#111111` (Onyx) for subtle container backgrounds.
  - Borders/Lines: `rgba(255, 255, 255, 0.03)` to `0.05` (Ultra-subtle definition to avoid "boxiness").
- **Layout Philosophy:** "Unframed" and asymmetric layouts. Use dynamic whitespace (negative space) and fine-line annotations instead of enclosing everything in rigid card grids.

## 3. Project Directory Structure 
```text
portofilo/
├── src/
│   ├── app/             # Next.js App Router Pages
│   │   ├── _components/ # Section-specific local components (Hero, etc.)
│   │   ├── blog/        # Blog route handler
│   │   ├── craft/       # Craft route handler
│   │   ├── project/     # Project route handler
│   │   ├── globals.css  # Global styles and Tailwind directives
│   │   ├── layout.tsx   # Base application layout
│   │   └── page.tsx     # Home page entry point
│   ├── components/      # Shared reusable components
│   │   ├── backgrounds/ # Interactive background elements (Galaxy, FloatingLines, etc.)
│   │   └── global/      # Navigation, Rails, ScrollProgress
│   ├── data/            # Centralized static and simulated data
│   │   ├── experiences.ts # Core registry for professional work experience (Companies)
│   │   └── projects.ts    # Core registry for personal, group, and product projects
│   └── hooks/           # Custom React hooks (e.g., useScrollVisibility.ts)
├── AI_CONTEXT.md        # This core system instruction file
└── package.json