export type ServiceIconKey =
  | "web"
  | "ai"
  | "commerce"
  | "software"
  | "video"
  | "spreadsheet";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  badge?: string;
  description: string;
  deliverables: string[];
  icon: ServiceIconKey;
}

export const services: ServiceItem[] = [
  {
    id: "full-stack-web-development",
    number: "01",
    title: "Full-Stack Web Application Development",
    description:
      "Build responsive, maintainable web applications using React, Next.js, TypeScript, Vite, Node.js, Express.js, and SQLite—engineered from clean UI to reliable backend APIs.",
    deliverables: [
      "React, Next.js & TypeScript frontends",
      "Node.js & Express.js REST backends",
      "SQLite persistence & file processing",
    ],
    icon: "web",
  },
  {
    id: "ai-rag-applications",
    number: "02",
    title: "AI Applications, RAG & Data Extraction",
    description:
      "Develop practical AI-powered applications featuring document ingestion, hybrid RAG retrieval, grounded citations, local LLM integration, and structured business data extraction.",
    deliverables: [
      "Offline-first & hybrid RAG systems",
      "Grounded Q&A with document citations",
      "Automated invoice & ledger extraction",
    ],
    icon: "ai",
  },
  {
    id: "ecommerce-business-websites",
    number: "03",
    title: "E-Commerce & Business Web Solutions",
    description:
      "Create structured product catalogues, modern digital storefronts, and business-oriented web portals tailored for clear navigation, speed, and operational usability.",
    deliverables: [
      "Product catalogues & storefront UI",
      "Business portals & booking workflows",
      "SEO-ready responsive architecture",
    ],
    icon: "commerce",
  },
  {
    id: "android-business-software",
    number: "04",
    title: "Android & Business Management Software",
    description:
      "Develop native Kotlin and Jetpack Compose Android applications as well as focused business software for expense tracking, invoicing, customer management, and offline reliability.",
    deliverables: [
      "Kotlin & Jetpack Compose Android UI",
      "Room / SQLite offline-first storage",
      "Finance, ledger & fleet workflows",
    ],
    icon: "software",
  },
  {
    id: "ai-video-voice-tools",
    number: "05",
    title: "AI Video, Avatar & Voice Processing",
    description:
      "Engineer multimodal AI media pipelines combining face detection, avatar processing, text-to-speech synthesis, video processing, and automated voice transcription & summaries.",
    deliverables: [
      "AI-assisted video & avatar workflows",
      "Text-to-speech & face detection pipelines",
      "Voice recording & AI summarization",
    ],
    icon: "video",
  },
  {
    id: "excel-automation-analytics",
    number: "06",
    title: "Excel Automation & Data Analytics",
    badge: "Additional Service",
    description:
      "Deliver custom Excel VBA systems, multi-department reporting workbooks, Power Query pipelines, and KPI dashboards when teams need structured spreadsheet automation alongside software tools.",
    deliverables: [
      "Excel VBA macros & department hubs",
      "Power BI & executive KPI dashboards",
      "Power Query cleaning & reconciliation",
    ],
    icon: "spreadsheet",
  },
];
