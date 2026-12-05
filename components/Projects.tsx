"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  projects,
  type ProjectCategory,
  type ProjectItem,
  type ProjectStatus,
  type SchematicKind,
} from "@/data/projects";
import { profileConfig } from "@/data/profile";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  GitHubIcon,
  GlobeIcon,
  LockIcon,
  ShoppingBagIcon,
  VideoIcon,
} from "@/components/Icons";

type FilterGroup =
  | "All"
  | "Full-Stack Web"
  | "AI & RAG"
  | "Mobile & Commerce"
  | "Excel & BI";

const filterGroups: FilterGroup[] = [
  "All",
  "Full-Stack Web",
  "AI & RAG",
  "Mobile & Commerce",
  "Excel & BI",
];

function matchesFilter(category: ProjectCategory, group: FilterGroup): boolean {
  if (group === "All") return true;
  if (group === "Full-Stack Web") {
    return (
      category === "Full-Stack Web SaaS" ||
      category === "Full-Stack Web Systems" ||
      category === "E-Commerce Web"
    );
  }
  if (group === "AI & RAG") {
    return (
      category === "AI & RAG Systems" ||
      category === "AI Video & Media" ||
      category === "AI Business Software"
    );
  }
  if (group === "Mobile & Commerce") {
    return category === "Android Software" || category === "E-Commerce Web";
  }
  return category === "Excel Automation & BI";
}

function isOngoingStatus(status: ProjectStatus): boolean {
  return status === "In Development";
}

function getStatusBadgeClasses(status: ProjectStatus): string {
  if (status === "In Development") {
    return "border-amber-400/55 bg-[#080B14]/92 text-amber-300 shadow-sm";
  }
  if (status === "AI & RAG System" || status === "Full-Stack Web App") {
    return "border-cyan-400/50 bg-[#080B14]/92 text-cyan-300 shadow-sm";
  }
  if (status === "Android App") {
    return "border-blue-400/50 bg-[#080B14]/92 text-blue-300 shadow-sm";
  }
  return "border-emerald-400/45 bg-[#080B14]/92 text-emerald-300 shadow-sm";
}

const schematicMeta: Record<
  SchematicKind,
  {
    header: string;
    stages: [string, string, string];
    footer: string;
    accent: "cyan" | "amber" | "blue";
  }
> = {
  "offline-ai": {
    header: "RAG PIPELINE // LOCAL-FIRST KNOWLEDGE",
    stages: ["PDF • DOCX • XLSX", "HYBRID RETRIEVAL", "GROUNDED CITATIONS"],
    footer: "Offline knowledge assistant • Local LLM & vector/keyword index",
    accent: "cyan",
  },
  "avatar-studio": {
    header: "AI MEDIA // VIDEO GENERATION STUDIO",
    stages: ["SCRIPT & TTS", "FACE DETECTION", "AVATAR RENDER"],
    footer: "Private repository • AI-assisted avatar & video processing",
    accent: "amber",
  },
  khatapulse: {
    header: "LEDGER CORE // AI DATA EXTRACTION",
    stages: ["RECEIPTS & NOTES", "AI EXTRACTION", "STRUCTURED LEDGER"],
    footer: "Private repository • Automated bookkeeping validation",
    accent: "amber",
  },
  ecommerce: {
    header: "COMMERCE // STOREFRONT ARCHITECTURE",
    stages: ["PRODUCT CATALOG", "VARIANT & CART UI", "RESPONSIVE STORE"],
    footer: "Custom storefront & catalogue websites • React & Next.js",
    accent: "blue",
  },
  vrs: {
    header: "AUDIO AI // VOICE INTELLIGENCE (VRS)",
    stages: ["MIC CAPTURE", "TRANSCRIPTION", "AI SUMMARY"],
    footer: "Public GitHub repo • React, TypeScript, Express & Gemini",
    accent: "cyan",
  },
  fleet: {
    header: "WEB SYSTEM // RESERVATION & FLEET",
    stages: ["BOOKING ENGINE", "DISPATCH CHECK", "AUDIT LOGS"],
    footer: "Public GitHub repo • Scheduling, inspections & fleet state",
    accent: "blue",
  },
};

function SchematicIcon({ kind }: { kind: SchematicKind }) {
  if (kind === "offline-ai" || kind === "vrs") {
    return <CpuIcon className="h-3.5 w-3.5 shrink-0" />;
  }
  if (kind === "avatar-studio") {
    return <VideoIcon className="h-3.5 w-3.5 shrink-0" />;
  }
  if (kind === "khatapulse") {
    return <DatabaseIcon className="h-3.5 w-3.5 shrink-0" />;
  }
  if (kind === "ecommerce") {
    return <ShoppingBagIcon className="h-3.5 w-3.5 shrink-0" />;
  }
  return <GlobeIcon className="h-3.5 w-3.5 shrink-0" />;
}

function ProjectSchematicPreview({
  kind,
}: {
  kind: SchematicKind;
}) {
  const meta = schematicMeta[kind];
  const colorClass =
    meta.accent === "amber"
      ? "text-amber-300 border-amber-400/30"
      : meta.accent === "blue"
        ? "text-blue-300 border-blue-400/30"
        : "text-cyan-300 border-cyan-400/30";

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0F172A] via-[#0B1221] to-[#080B14] p-5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 pr-32">
        <div
          className={`flex items-center gap-2 font-mono text-[10px] ${
            meta.accent === "amber"
              ? "text-amber-300"
              : meta.accent === "blue"
                ? "text-blue-300"
                : "text-cyan-300"
          }`}
        >
          <SchematicIcon kind={kind} />
          <span className="truncate">{meta.header}</span>
        </div>
      </div>

      <div className="my-auto py-3">
        <div className="grid grid-cols-3 gap-2">
          {meta.stages.map((stage, idx) => (
            <div
              key={stage}
              className={`flex flex-col items-center justify-center rounded-xl border bg-[#080B14]/90 px-2 py-4 text-center ${
                idx === 1 ? colorClass : "border-slate-800 text-slate-300"
              }`}
            >
              <span className="font-mono text-[9px] text-slate-500">
                0{idx + 1}
              </span>
              <span className="mt-1 font-mono text-[10px] font-medium leading-tight">
                {stage}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="font-mono text-[10px] text-[#94A3B8]">{meta.footer}</p>
    </div>
  );
}

function RepoBadge({ project }: { project: ProjectItem }) {
  if (project.githubUrl && project.repoVisibility === "public") {
    return (
      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-300">
        <GitHubIcon className="h-3 w-3" />
        <span>Public Repo</span>
      </span>
    );
  }
  if (project.repoVisibility === "private") {
    return (
      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#94A3B8]">
        <LockIcon className="h-3 w-3" />
        <span>Private Repo</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-300/90">
      <CodeIcon className="h-3 w-3" />
      <span>Custom Build</span>
    </span>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) =>
        matchesFilter(project.category, activeFilter)
      ),
    [activeFilter]
  );

  // Promote flagship full-stack web SaaS (DocuCleanse) on All view; remaining 8 arrange into a symmetrical 2x4 grid.
  const useFeaturedLayout =
    activeFilter === "All" && filteredProjects.length === 9;
  const featuredProject = useFeaturedLayout ? filteredProjects[0] : null;
  const gridProjects = useFeaturedLayout
    ? filteredProjects.slice(1)
    : filteredProjects;

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  function openProject(project: ProjectItem, trigger: HTMLElement | null) {
    lastTriggerRef.current = trigger;
    setActiveImageIndex(0);
    setSelectedProject(project);
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
              <span>SOFTWARE DEVELOPMENT PORTFOLIO</span>
            </div>
            <h2
              id="projects-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Web Applications, AI Systems &amp; Software Products
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Built across React, TypeScript, Vite, Node.js, Express, SQLite,
              Kotlin, and RAG architectures—with public source links on{" "}
              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-white"
              >
                github.com/rafi11122526-prog
              </a>{" "}
              and honest private-repo labeling where source is confidential.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-2"
          >
            {filterGroups.map((group) => {
              const selected = activeFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(group)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                    selected
                      ? "bg-[#3B82F6] text-white"
                      : "border border-slate-800 bg-[#101827] text-[#94A3B8] hover:border-blue-500/40 hover:text-[#F8FAFC]"
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Flagship Project Spotlight: DocuCleanse */}
        {featuredProject && (
          <article className="surface-card group mt-12 overflow-hidden rounded-2xl border-blue-500/30">
            <div className="grid lg:grid-cols-12">
              <button
                type="button"
                onClick={(e) => openProject(featuredProject, e.currentTarget)}
                aria-label={`Inspect ${featuredProject.title} details`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#080B14] text-left lg:col-span-7 lg:aspect-auto lg:min-h-[350px] lg:border-r lg:border-b-0"
              >
                {featuredProject.image && (
                  <>
                    <Image
                      src={featuredProject.image.src}
                      alt={featuredProject.image.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080B14]/75 via-transparent to-transparent"
                    />
                  </>
                )}
                <div className="absolute top-4 left-4 rounded-md border border-cyan-400/35 bg-[#080B14]/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-md">
                  Featured Full-Stack SaaS
                </div>
                <span
                  className={`absolute top-4 right-4 rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${getStatusBadgeClasses(
                    featuredProject.status
                  )}`}
                >
                  {featuredProject.status}
                </span>
              </button>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-cyan-300">
                      {featuredProject.category}
                    </p>
                    <RepoBadge project={featuredProject} />
                  </div>
                  <h3 className="mt-2 text-2xl font-semibold leading-snug text-[#F8FAFC]">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {featuredProject.overview}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                    {featuredProject.confirmedCapabilities
                      .slice(0, 3)
                      .map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-200"
                        >
                          <CheckCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>

                  <ul
                    aria-label={`${featuredProject.title} technologies`}
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {featuredProject.technologies.map((tech) => (
                      <li key={tech}>
                        <span className="inline-block rounded-md border border-slate-800 bg-[#080B14]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                          {tech}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  {featuredProject.githubUrl && (
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#080B14] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub Repo</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={(e) =>
                      openProject(featuredProject, e.currentTarget)
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>Inspect Project</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Symmetrical Project Grid (2x4 on All, adaptive on filtered views) */}
        <div
          className={`grid gap-6 ${featuredProject ? "mt-6" : "mt-12"} ${
            gridProjects.length === 1
              ? "mx-auto max-w-2xl grid-cols-1"
              : "md:grid-cols-2"
          }`}
        >
          {gridProjects.map((project) => {
            const ongoing = isOngoingStatus(project.status);
            return (
              <article
                key={project.id}
                className={`surface-card group flex flex-col overflow-hidden rounded-2xl ${
                  ongoing ? "border-amber-400/20" : ""
                }`}
              >
                {/* Visual Header */}
                <button
                  type="button"
                  onClick={(e) => openProject(project, e.currentTarget)}
                  aria-label={`Inspect ${project.title} details`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-[#080B14] text-left"
                >
                  {project.portraitImages && project.gallery.length >= 2 ? (
                    <div className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-[#0F172A] via-[#0B1221] to-[#080B14] px-6 py-4">
                      {project.gallery.slice(0, 2).map((screen) => (
                        <div
                          key={screen.src}
                          className="relative h-full aspect-[9/19] overflow-hidden rounded-xl border border-slate-700/80 bg-[#080B14] shadow-lg transition-transform duration-300 group-hover:scale-[1.03]"
                        >
                          <Image
                            src={screen.src}
                            alt={screen.alt}
                            fill
                            sizes="180px"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ) : project.image ? (
                    <>
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes={
                          gridProjects.length === 1
                            ? "(max-width: 768px) 100vw, 672px"
                            : "(max-width: 768px) 100vw, 50vw"
                        }
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#080B14]/70 via-transparent to-transparent"
                      />
                    </>
                  ) : (
                    <ProjectSchematicPreview
                      kind={project.previewKind ?? "offline-ai"}
                    />
                  )}

                  <span
                    className={`absolute top-3.5 right-3.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${getStatusBadgeClasses(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-cyan-300">
                        {project.category}
                      </p>
                      <RepoBadge project={project} />
                    </div>
                    <h3 className="mt-1.5 text-xl font-semibold leading-snug text-[#F8FAFC]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {project.shortDescription}
                    </p>

                    <ul
                      aria-label={`${project.title} technologies`}
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {project.technologies.slice(0, 6).map((tech) => (
                        <li key={tech}>
                          <span className="inline-block rounded-md border border-slate-800 bg-[#080B14]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                            {tech}
                          </span>
                        </li>
                      ))}
                      {project.technologies.length > 6 && (
                        <li>
                          <span className="inline-block rounded-md border border-slate-800 bg-[#080B14]/90 px-2 py-1 font-mono text-[11px] text-[#94A3B8]">
                            +{project.technologies.length - 6}
                          </span>
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                    <div className="flex items-center gap-3">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      ) : (
                        <span className="text-xs text-[#94A3B8]">
                          {project.gallery.length > 1
                            ? `${project.gallery.length} visuals in gallery`
                            : ongoing
                              ? "In development"
                              : "Architecture & scope"}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => openProject(project, e.currentTarget)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-white"
                    >
                      <span>View Details</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/85 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0E1525] shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0E1525]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    {selectedProject.category}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${getStatusBadgeClasses(
                      selectedProject.status
                    )}`}
                  >
                    {selectedProject.status}
                  </span>
                  <RepoBadge project={selectedProject} />
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-xl font-semibold text-[#F8FAFC] sm:text-2xl"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#101827] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-6 p-6">
              {selectedProject.gallery.length > 0 ? (
                <div className="space-y-3">
                  <div
                    className={`relative w-full overflow-hidden rounded-xl border border-slate-800 bg-[#080B14] ${
                      selectedProject.portraitImages
                        ? "h-[420px]"
                        : "aspect-[16/9]"
                    }`}
                  >
                    <Image
                      src={selectedProject.gallery[activeImageIndex].src}
                      alt={selectedProject.gallery[activeImageIndex].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="bg-[#080B14] object-contain p-2"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#94A3B8]">
                      {selectedProject.gallery[activeImageIndex].caption}
                    </p>

                    {selectedProject.gallery.length > 1 && (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Previous screenshot"
                          onClick={() =>
                            setActiveImageIndex((prev) =>
                              prev === 0
                                ? selectedProject.gallery.length - 1
                                : prev - 1
                            )
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-[#101827] text-slate-200 hover:border-blue-500/50"
                        >
                          <ChevronLeftIcon className="h-4 w-4" />
                        </button>
                        <span className="font-mono text-xs text-[#94A3B8]">
                          {activeImageIndex + 1} /{" "}
                          {selectedProject.gallery.length}
                        </span>
                        <button
                          type="button"
                          aria-label="Next screenshot"
                          onClick={() =>
                            setActiveImageIndex((prev) =>
                              prev === selectedProject.gallery.length - 1
                                ? 0
                                : prev + 1
                            )
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-[#101827] text-slate-200 hover:border-blue-500/50"
                        >
                          <ChevronRightIcon className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  {selectedProject.gallery.length > 1 && (
                    <div className="grid grid-cols-4 gap-2.5 pt-1 sm:grid-cols-6">
                      {selectedProject.gallery.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`View slide ${idx + 1}: ${img.caption}`}
                          aria-current={
                            idx === activeImageIndex ? "true" : undefined
                          }
                          className={`relative aspect-[16/10] overflow-hidden rounded-lg border bg-[#080B14] transition-all ${
                            idx === activeImageIndex
                              ? "border-cyan-400 ring-1 ring-cyan-400/50"
                              : "border-slate-800 opacity-70 hover:opacity-100"
                          }`}
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="120px"
                            className={
                              selectedProject.portraitImages
                                ? "object-contain"
                                : "object-cover"
                            }
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="aspect-[16/7] w-full overflow-hidden rounded-xl border border-slate-800">
                  <ProjectSchematicPreview
                    kind={selectedProject.previewKind ?? "offline-ai"}
                  />
                </div>
              )}

              {/* Overview */}
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                  Project Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {selectedProject.overview}
                </p>
              </div>

              {/* Confirmed Scope vs In Development */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-[#080B14]/70 p-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    {selectedProject.inProgressItems
                      ? "Implemented Capabilities"
                      : "Key Capabilities"}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.confirmedCapabilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200"
                      >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedProject.inProgressItems &&
                selectedProject.inProgressItems.length > 0 ? (
                  <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                      Under Active Development
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {selectedProject.inProgressItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#080B14]/70 p-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                        Technologies &amp; Stack
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-slate-700/80 bg-[#101827] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-4 border-t border-slate-800 pt-3 text-xs text-[#94A3B8]">
                      {selectedProject.deploymentNote}
                    </p>
                  </div>
                )}
              </div>

              {selectedProject.inProgressItems &&
                selectedProject.inProgressItems.length > 0 && (
                  <div className="flex flex-col gap-3 rounded-xl border border-slate-800 bg-[#080B14]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-700/80 bg-[#101827] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-[#94A3B8]">
                      {selectedProject.deploymentNote}
                    </p>
                  </div>
                )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <div>
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#101827] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>View Repository on GitHub</span>
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-[#101827]"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <span>Discuss a Similar Build</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
