export type ProjectCategory = "Full-Stack" | "AI & Tools" | "Design Systems";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  metrics: string[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
  accent: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: "Mishkat Mahabub",
  initials: "MM",
  role: "Senior Full-Stack & Design Engineer",
  headline: "Crafting fast, thoughtful web products from system to pixel.",
  bio: "I'm a product-minded software engineer specializing in Next.js, TypeScript, and accessible design systems. Over the past 6+ years I've helped startups and product teams ship resilient interfaces, developer tools, and AI-powered workflows.",
  location: "San Francisco, CA",
  timezone: "PST (UTC-8)",
  availability: "Open to select Q1/Q2 roles & advisory",
  email: "mishkatmahabub2002@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com", handle: "@mishkatmahabub" },
    { label: "LinkedIn", href: "https://linkedin.com", handle: "in/mishkatmahabub" },
    { label: "X / Twitter", href: "https://x.com", handle: "@mishkatmahabub" },
  ],
  stats: [
    { label: "Years Experience", value: "6+" },
    { label: "Products Shipped", value: "24" },
    { label: "Open Source Stars", value: "3.4k" },
    { label: "Lighthouse Avg", value: "99" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "pulse-analytics",
    title: "Pulse Telemetry",
    tagline: "Real-time product analytics & session replay",
    description:
      "A privacy-first observability dashboard handling 50M+ daily events with sub-second query filtering, custom funnel builders, and live anomaly alerts.",
    category: "Full-Stack",
    year: "2026",
    featured: true,
    metrics: ["50M+ events/day", "180ms p95 query", "99.98% uptime"],
    stack: ["Next.js", "TypeScript", "ClickHouse", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://example.com/pulse",
    repoUrl: "https://github.com",
    accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
    highlights: [
      "Architected a streaming ingestion pipeline with edge batching and zero-drop retries.",
      "Built an accessible, keyboard-first query builder with instant URL state sync.",
      "Reduced bundle size by 38% via server components and virtualized data tables.",
    ],
  },
  {
    id: "synth-studio",
    title: "Synthflow Studio",
    tagline: "Visual agentic workflow & prompt IDE",
    description:
      "Node-based workspace for composing, evaluating, and deploying multi-step LLM pipelines with side-by-side diffing and deterministic replay.",
    category: "AI & Tools",
    year: "2026",
    featured: true,
    metrics: ["12k+ active devs", "4.2x faster evals", "SOC2 ready"],
    stack: ["Next.js", "React 19", "PostgreSQL", "Vercel AI SDK", "Radix UI"],
    liveUrl: "https://example.com/synthflow",
    repoUrl: "https://github.com",
    accent: "from-violet-500/20 via-indigo-500/10 to-transparent",
    highlights: [
      "Designed a 60fps canvas with keyboard-navigable nodes and undo/redo history.",
      "Implemented streaming trace inspection with token-level latency breakdowns.",
      "Shipped one-click TypeScript SDK export for production deployments.",
    ],
  },
  {
    id: "forma-ui",
    title: "Forma Design System",
    tagline: "Multi-brand accessible component primitives",
    description:
      "A tokenized, WCAG AAA-compliant component library and Figma sync pipeline powering 14 internal and customer-facing web applications.",
    category: "Design Systems",
    year: "2025",
    metrics: ["48 components", "14 apps adopted", "100% a11y pass"],
    stack: ["TypeScript", "Tailwind v4", "shadcn/ui", "Storybook", "Playwright"],
    liveUrl: "https://example.com/forma",
    repoUrl: "https://github.com",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    highlights: [
      "Unified 3 legacy CSS frameworks into semantic OKLCH design tokens.",
      "Automated visual regression and screen-reader checks in CI on every PR.",
      "Cut new feature UI development time in half across 4 product squads.",
    ],
  },
  {
    id: "ledger-lite",
    title: "LedgerLite",
    tagline: "Automated treasury & invoice reconciliation",
    description:
      "Modern financial operations portal for SaaS founders with multi-currency ledgers, Stripe sync, and one-click accountant exports.",
    category: "Full-Stack",
    year: "2025",
    metrics: ["$120M+ tracked", "0.02s search", "4.9/5 rating"],
    stack: ["Next.js", "Drizzle ORM", "Postgres", "Stripe", "Tailwind CSS"],
    liveUrl: "https://example.com/ledgerlite",
    repoUrl: "https://github.com",
    accent: "from-sky-500/20 via-cyan-500/10 to-transparent",
    highlights: [
      "Built idempotent webhook processors for Stripe and Plaid bank feeds.",
      "Crafted a command-palette driven ledger with instant keyboard shortcuts.",
      "Achieved 100/100 Core Web Vitals across all authenticated dashboard routes.",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Staff Frontend & Design Engineer",
    company: "Northstar Labs",
    period: "2024 — Present",
    location: "San Francisco, CA",
    summary:
      "Leading frontend architecture and the core design system for an AI-native developer observability platform.",
    achievements: [
      "Led migration to Next.js App Router & React Server Components, cutting TTFB by 54%.",
      "Built and scaled the internal shadcn/ui-based component library used by 18 engineers.",
      "Mentored 5 senior/mid engineers through architecture reviews and pairing.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "ClickHouse"],
  },
  {
    role: "Senior Full-Stack Engineer",
    company: "Kiteworks Cloud",
    period: "2022 — 2024",
    location: "Remote",
    summary:
      "Owned end-to-end product delivery for collaborative workflow automation and billing infrastructure.",
    achievements: [
      "Shipped real-time multiplayer presence and optimistic mutations for 80k+ monthly users.",
      "Designed multi-tenant RBAC and audit logging APIs in Node.js and PostgreSQL.",
      "Reduced CI build and test runtime from 14 minutes to 3.5 minutes.",
    ],
    stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    role: "Product Engineer",
    company: "Studio Veloce",
    period: "2020 — 2022",
    location: "New York, NY",
    summary:
      "Partnered with early-stage founders to take 0→1 web applications from Figma prototypes to production.",
    achievements: [
      "Delivered 9 client products across fintech, developer tools, and digital health.",
      "Established accessibility testing and performance budgets as default project standards.",
    ],
    stack: ["TypeScript", "React", "GraphQL", "Prisma", "Figma"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend & UI Architecture",
    description: "Crafting responsive, accessible, 60fps interfaces.",
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix Primitives",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & Data",
    description: "Designing reliable APIs and low-latency data layers.",
    items: [
      "Node.js",
      "PostgreSQL",
      "Drizzle / Prisma",
      "Redis",
      "REST & GraphQL",
      "Edge Functions",
      "Stripe & Auth",
    ],
  },
  {
    title: "Tooling & Craft",
    description: "Keeping teams fast with strong DX and automated quality.",
    items: [
      "Playwright",
      "Vitest",
      "Figma Tokens",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "Web Vitals",
    ],
  },
];
