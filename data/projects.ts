export type ProjectStatus =
  | "Full-Stack Web App"
  | "AI & RAG System"
  | "Android App"
  | "In Development"
  | "Client & Custom Builds"
  | "Completed System";

export type ProjectCategory =
  | "Full-Stack Web SaaS"
  | "AI & RAG Systems"
  | "AI Video & Media"
  | "Android Software"
  | "AI Business Software"
  | "E-Commerce Web"
  | "Full-Stack Web Systems"
  | "Excel Automation & BI";

export type SchematicKind =
  | "offline-ai"
  | "avatar-studio"
  | "khatapulse"
  | "ecommerce"
  | "vrs"
  | "fleet";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  shortDescription: string;
  overview: string;
  technologies: string[];
  /** Verified public GitHub repository URL, omitted for private repositories. */
  githubUrl?: string;
  repoVisibility: "public" | "private" | "client";
  /** True for vertical mobile screenshots so cards & modals frame them without awkward cropping. */
  portraitImages?: boolean;
  /** Primary visual in public/images/projects/. Null renders a structured engineering preview. */
  image: ProjectImage | null;
  /** Additional verified screenshots shown inside the project detail modal. */
  gallery: ProjectImage[];
  confirmedCapabilities: string[];
  inProgressItems?: string[];
  deploymentNote: string;
  previewKind?: SchematicKind;
}

export const projects: ProjectItem[] = [
  {
    id: "docucleanse",
    title: "DocuCleanse",
    category: "Full-Stack Web SaaS",
    status: "Full-Stack Web App",
    shortDescription:
      "Full-stack document processing and data-cleaning web application for normalizing spreadsheets, CSVs, and financial PDFs into clean structured outputs.",
    overview:
      "DocuCleanse is a B2B web application engineered with React, TypeScript, Vite, Node.js, Express, and SQLite. It parses, validates, and repairs messy financial datasets—fixing broken Excel formulas (#REF!, #DIV/0!), normalizing dates and currencies, isolating anomalies, and producing clean pre-audit reports across CSV, Excel, and PDF workflows.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "SQLite",
      "CSV / ExcelJS / XLSX",
      "PDFKit",
    ],
    githubUrl: "https://github.com/rafi11122526-prog/DocuCleanse",
    repoVisibility: "public",
    image: {
      src: "/images/projects/docucleanse-dashboard.png",
      alt: "DocuCleanse executive dashboard displaying cleaned revenue, anomaly value, and regional breakdown",
      caption:
        "DocuCleanse processed dataset summary, anomaly isolation, and regional breakdown",
    },
    gallery: [
      {
        src: "/images/projects/docucleanse-dashboard.png",
        alt: "DocuCleanse cleaned dataset summary view",
        caption:
          "Processed workbook summary with anomaly value and regional breakdown",
      },
      {
        src: "/images/projects/docucleanse-overview.png",
        alt: "DocuCleanse before and after spreadsheet normalization comparison",
        caption:
          "Before-and-after normalization workflow for formula errors, dates, and mixed currencies",
      },
    ],
    confirmedCapabilities: [
      "React 19 + TypeScript + Vite frontend paired with a Node.js + Express + SQLite backend",
      "Automated detection and repair of broken Excel formula cells (#REF!, #DIV/0!, #VALUE!)",
      "CSV & Excel (ExcelJS / XLSX) ingestion, date/currency normalization, and PDFKit export workflows",
      "Anomaly and negative-exposure flagging for clean pre-audit review",
    ],
    deploymentNote:
      "Public GitHub repository — full-stack TypeScript & Express codebase.",
  },
  {
    id: "offline-ai-app",
    title: "Offline AI App",
    category: "AI & RAG Systems",
    status: "AI & RAG System",
    shortDescription:
      "Offline-first AI knowledge assistant featuring document ingestion, RAG pipelines, hybrid retrieval, local LLM integration, and grounded citations.",
    overview:
      "Built for privacy-sensitive knowledge workflows, Offline AI App ingests local documents (PDF, Word/DOCX, and Excel spreadsheets) and answers user questions using hybrid retrieval (RAG), local LLM runtime support, and grounded source citations—available across both a React/TypeScript/Express web build and a Windows offline workstation.",
    technologies: [
      "React",
      "TypeScript",
      "Express",
      "RAG Pipelines",
      "Hybrid Retrieval",
      "Local LLM / llama.cpp",
      "Grounded Citations",
      "PDF / DOCX / Excel Ingestion",
    ],
    githubUrl: "https://github.com/rafi11122526-prog/OFFLINE_AI_APP",
    repoVisibility: "public",
    image: null,
    gallery: [],
    confirmedCapabilities: [
      "Multi-format document ingestion for PDF, DOCX, and structured Excel workbooks",
      "Hybrid retrieval architecture pairing keyword/schema checks with semantic RAG context",
      "Local LLM endpoint support (e.g., llama.cpp) for offline / air-gapped Q&A workflows",
      "Grounded source citations linking every answer back to ingested document passages",
    ],
    deploymentNote:
      "Public GitHub repository (OFFLINE_AI_APP) — source inspectable on GitHub.",
    previewKind: "offline-ai",
  },
  {
    id: "avatar-studio",
    title: "AvatarStudio / Video Generation Studio",
    category: "AI Video & Media",
    status: "In Development",
    shortDescription:
      "AI-assisted video generation studio integrating avatar processing, text-to-speech synthesis, face detection, and automated video processing.",
    overview:
      "An intelligent media production application built to streamline AI-assisted talking-avatar and explainer video creation—combining face detection, avatar alignment, text-to-speech (TTS) audio generation, and automated video composition workflows.",
    technologies: [
      "AI Video Generation",
      "Avatar Processing",
      "Text-to-Speech (TTS)",
      "Face Detection",
      "Video Processing",
      "AI Media Pipelines",
    ],
    repoVisibility: "private",
    image: null,
    gallery: [],
    confirmedCapabilities: [
      "Automated face detection and avatar framing pipeline",
      "Text-to-speech voice generation synchronized into video workflows",
      "Modular video processing stages from script input to rendered output",
    ],
    inProgressItems: [
      "Expanding multi-scene rendering controls and avatar lip/expression polish",
      "Ongoing performance optimization for local and batch video generation",
    ],
    deploymentNote:
      "Private repository — source code and internal configs are kept confidential.",
    previewKind: "avatar-studio",
  },
  {
    id: "pocketbiz",
    title: "PocketBiz",
    category: "Android Software",
    status: "Android App",
    shortDescription:
      "Offline-first Android business and expense management application built with Kotlin, Jetpack Compose, Material 3, and local Room persistence.",
    overview:
      "Published on GitHub as Expense-Tracker (PocketBiz), this native Android application helps small businesses track income, expenses, invoices, customer balances, and live profit-and-loss analytics offline using Kotlin, Jetpack Compose, and Room Database.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Room Database",
      "Navigation Compose",
      "Coroutines",
    ],
    githubUrl: "https://github.com/rafi11122526-prog/Expense-Tracker",
    repoVisibility: "public",
    portraitImages: true,
    image: {
      src: "/images/projects/pocketbiz-dashboard.jpg",
      alt: "PocketBiz Android dashboard displaying net profit, quick actions, and transaction overview",
      caption: "PocketBiz Dashboard with net profit card and quick actions",
    },
    gallery: [
      {
        src: "/images/projects/pocketbiz-dashboard.jpg",
        alt: "PocketBiz Android home dashboard",
        caption:
          "Home dashboard displaying live net profit, today's sales/expenses, and quick actions",
      },
      {
        src: "/images/projects/pocketbiz-analytics.jpg",
        alt: "PocketBiz visual analytics screen with donut chart and expense filters",
        caption:
          "Visual Analytics view with interactive Donut/Pie/Bar/Trend modes",
      },
      {
        src: "/images/projects/pocketbiz-reports.jpg",
        alt: "PocketBiz live profit and loss report cards",
        caption: "Live Profit & Loss summary and daily operating outflow report",
      },
    ],
    confirmedCapabilities: [
      "Native Kotlin + Jetpack Compose + Material 3 multi-tab interface (Dashboard, Transactions, Invoices, Customers, Reports)",
      "Offline-first Room local persistence with Coroutines & ViewModel state management",
      "Live Profit & Loss calculations with visual Donut, Bar, and Trend breakdowns",
      "Planned PDF & CSV report exports noted directly inside the application roadmap",
    ],
    deploymentNote:
      "Public GitHub repository (Expense-Tracker / PocketBiz) with Android build.",
  },
  {
    id: "khatapulse-ai-core",
    title: "KhataPulse AI Core",
    category: "AI Business Software",
    status: "In Development",
    shortDescription:
      "AI-powered business data extraction and structured ledger processing engine designed to convert messy transaction records into clean accounting entries.",
    overview:
      "KhataPulse AI Core focuses on automating tedious small-business bookkeeping—extracting unstructured invoice, receipt, and khata records via AI and validating them into structured, reconcilable ledger entries.",
    technologies: [
      "AI Data Extraction",
      "Structured Ledger Processing",
      "LLM Workflows",
      "Data Validation",
      "Business Automation",
    ],
    repoVisibility: "private",
    image: null,
    gallery: [],
    confirmedCapabilities: [
      "AI-assisted extraction of vendor, line-item, amount, and date entities from business records",
      "Schema validation converting raw text/receipts into structured ledger rows",
      "Consistent categorization and balance reconciliation checks",
    ],
    inProgressItems: [
      "Expanding multi-format receipt tolerances and export connectors",
      "Refining exception review queues for ambiguous ledger lines",
    ],
    deploymentNote:
      "Private repository — core extraction prompts and proprietary schemas are confidential.",
    previewKind: "khatapulse",
  },
  {
    id: "ecommerce-applications",
    title: "E-Commerce & Business Web Applications",
    category: "E-Commerce Web",
    status: "Client & Custom Builds",
    shortDescription:
      "Custom e-commerce storefronts, searchable product catalogues, and business-oriented web applications engineered for clarity and speed.",
    overview:
      "A suite of custom commerce and business web applications covering responsive product catalogues, brand storefronts (including herbal/retail store prototypes and wallet brand storefronts), category filtering, inquiry/cart flows, and practical admin structure.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Product Catalogues",
      "Responsive Storefronts",
    ],
    repoVisibility: "client",
    image: null,
    gallery: [],
    confirmedCapabilities: [
      "Responsive product catalogue grids with category filtering and variant presentation",
      "Clean brand storefronts designed for mobile-first browsing and fast load times",
      "Structured product data architecture prepared for straightforward inventory updates",
    ],
    deploymentNote:
      "Custom client & showcase web builds (private repositories / local deliverables).",
    previewKind: "ecommerce",
  },
  {
    id: "vrs-voice-intelligence",
    title: "VRS — Voice Recording & Intelligence Platform",
    category: "AI & RAG Systems",
    status: "Full-Stack Web App",
    shortDescription:
      "Browser-based voice recording, audio transcription, and AI summarization system built with React, TypeScript, Vite, and Express.",
    overview:
      "Publicly hosted on GitHub as VRS, this application captures microphone audio directly in the browser, runs speech-to-text transcription, and generates structured AI summaries and key takeaways for meetings, interviews, or field notes.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "Gemini API",
      "Audio Transcription",
    ],
    githubUrl: "https://github.com/rafi11122526-prog/VRS",
    repoVisibility: "public",
    image: null,
    gallery: [],
    confirmedCapabilities: [
      "In-browser microphone capture and audio session management",
      "Automated transcription paired with structured AI summary generation",
      "React + TypeScript + Express architecture with clean responsive controls",
    ],
    deploymentNote:
      "Public GitHub repository (VRS) — source code inspectable on GitHub.",
    previewKind: "vrs",
  },
  {
    id: "veh-registration-sys",
    title: "Vehicle Reservation & Fleet Management System",
    category: "Full-Stack Web Systems",
    status: "Full-Stack Web App",
    shortDescription:
      "Full-stack vehicle booking, dispatch & return inspection, maintenance scheduling, and fleet audit-logging web application.",
    overview:
      "Publicly hosted on GitHub as Veh-Registration-Sys, this TypeScript and Express web application manages vehicle reservations, scheduling collision prevention, dispatch/return checklists, maintenance tracking, and operational audit logs.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express",
      "Fleet Scheduling",
      "Audit Logging",
    ],
    githubUrl: "https://github.com/rafi11122526-prog/Veh-Registration-Sys",
    repoVisibility: "public",
    image: null,
    gallery: [],
    confirmedCapabilities: [
      "Vehicle reservation workflow with booking conflict / collision prevention",
      "Dispatch & return inspection checklists alongside maintenance tracking",
      "Structured audit logging and Express + TypeScript backend bundling",
    ],
    deploymentNote:
      "Public GitHub repository (Veh-Registration-Sys) — source inspectable on GitHub.",
    previewKind: "fleet",
  },
  {
    id: "excel-automation-bi-systems",
    title: "Al-Mahd Sports Academy & Excel BI Dashboards",
    category: "Excel Automation & BI",
    status: "Completed System",
    shortDescription:
      "Additional Automation Work: Customized 13-department Excel VBA sports academy management system alongside Executive Sales & Financial KPI dashboards.",
    overview:
      "Complementing web and AI software engineering, this completed automation portfolio delivers a central Welcome navigation portal for 13 academy departments (Al-Mahd Sports Academy 2025) plus dual-module Sales & Financial executive KPI dashboards with dynamic slicers and readiness gauges.",
    technologies: [
      "Microsoft Excel",
      "Excel VBA & Macros",
      "Power Query",
      "KPI Dashboards",
      "Slicers & Timelines",
    ],
    repoVisibility: "client",
    image: {
      src: "/images/projects/al-mahd-sports-academy-welcome.jpg",
      alt: "Al-Mahd Sports Academy Excel System 2025 welcome navigation screen",
      caption:
        "Al-Mahd Sports Academy Welcome portal linking 13 departments and dashboards",
    },
    gallery: [
      {
        src: "/images/projects/al-mahd-sports-academy-welcome.jpg",
        alt: "Al-Mahd Sports Academy Excel System 2025 welcome screen",
        caption:
          "Central Welcome portal linking 13 academy departments and dashboards",
      },
      {
        src: "/images/projects/al-mahd-branch-dashboard.jpg",
        alt: "Branch Manager Dashboard showing department readiness donut charts and KPIs",
        caption:
          "Branch Manager Dashboard with global date filters and readiness status",
      },
      {
        src: "/images/projects/al-mahd-football-dashboard.jpg",
        alt: "Football Department KPI Dashboard with training, attendance, and match summary charts",
        caption:
          "Department-level KPI dashboard with month, quarter, and year slicers",
      },
      {
        src: "/images/projects/al-mahd-department-sheet.jpg",
        alt: "Football Department structured data entry table with readiness percentage formatting",
        caption:
          "Structured department data log with conditional readiness indicators",
      },
      {
        src: "/images/projects/excel-sales-financial-dashboard.png",
        alt: "Sales and Financial Excel Dashboards displaying KPI cards, trend lines, and P&L tables",
        caption:
          "Executive Sales & Financial reporting dashboards with dynamic slicers",
      },
      {
        src: "/images/projects/excel-kpi-timeline-dashboard.png",
        alt: "Financial KPIs dashboard with sales and revenue timeline, expenses breakdown, and slicers",
        caption:
          "Revenue, COGS, and Profit Margin timeline dashboard with period controls",
      },
    ],
    confirmedCapabilities: [
      "13-department academy Welcome navigation hub with macro-driven sheet toggles",
      "Executive & Branch Manager KPI dashboards with global Year/Quarter/Month slicers",
      "Department readiness gauges alongside Sales, Revenue, Profit Margin, and P&L dashboards",
    ],
    deploymentNote: "Completed custom client Excel workbook deliverables.",
  },
];
