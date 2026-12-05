export type SkillCategoryId =
  | "full-stack-web"
  | "ai-engineering"
  | "mobile-business"
  | "automation-analytics";

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  tagline: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "full-stack-web",
    title: "Full-Stack Web Development",
    tagline:
      "Designing responsive interfaces, REST APIs, and SQLite-backed web applications.",
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "Vite",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "SQLite",
    ],
  },
  {
    id: "ai-engineering",
    title: "AI Applications & RAG Systems",
    tagline:
      "Building practical AI systems with grounded retrieval, extraction, and multimodal processing.",
    skills: [
      "AI-Powered Web Applications",
      "LLM Integrations",
      "RAG Systems",
      "Hybrid Retrieval",
      "Grounded Citations",
      "AI Data Extraction",
      "Voice Transcription & Summaries",
      "AI Video & TTS Pipelines",
    ],
  },
  {
    id: "mobile-business",
    title: "Mobile, Commerce & Business Software",
    tagline:
      "Shipping native Android apps, digital storefronts, and document/ledger workflows.",
    skills: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Room Database",
      "Android App Development",
      "E-Commerce Storefronts",
      "Business Management Software",
      "CSV, Excel & PDF Processing",
    ],
  },
  {
    id: "automation-analytics",
    title: "Excel Automation & Data Analytics",
    tagline:
      "Supporting capability for workbook engineering, Power BI reporting, and KPI modeling.",
    skills: [
      "Microsoft Excel",
      "Excel VBA & Macros",
      "Advanced Excel Formulas",
      "Power Query",
      "Power BI",
      "KPI Dashboards",
      "Data Cleaning",
    ],
  },
];
