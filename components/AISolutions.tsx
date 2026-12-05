import { profileConfig } from "@/data/profile";
import {
  ArrowRightIcon,
  CpuIcon,
  DatabaseIcon,
  GitHubIcon,
  SparklesIcon,
  VideoIcon,
} from "@/components/Icons";

const aiPillars = [
  {
    id: "rag-knowledge",
    eyebrow: "OFFLINE & HYBRID RAG",
    title: "Local-First Knowledge Assistants",
    referenceProject: "Offline AI App",
    githubUrl: "https://github.com/rafi11122526-prog/OFFLINE_AI_APP",
    description:
      "Private document Q&A systems combining multi-format ingestion (PDF, DOCX, Excel), hybrid retrieval, local LLM integration (llama.cpp), and grounded source citations.",
    highlights: [
      "Hybrid keyword + semantic retrieval over ingested files",
      "Grounded answers referencing exact source passages",
      "Designed for offline-capable & privacy-conscious environments",
    ],
    icon: CpuIcon,
  },
  {
    id: "ledger-doc-extraction",
    eyebrow: "STRUCTURED AI EXTRACTION",
    title: "Document & Business Ledger Intelligence",
    referenceProject: "KhataPulse AI Core & DocuCleanse",
    description:
      "AI-assisted extraction and deterministic validation converting receipts, messy spreadsheets, CSVs, and business ledgers into structured, reconcilable records.",
    highlights: [
      "Structured line-item & financial entity extraction",
      "Rule-based validation paired with AI parsing workflows",
      "Audit-ready export preparation across spreadsheets & PDFs",
    ],
    icon: DatabaseIcon,
  },
  {
    id: "ai-video-voice",
    eyebrow: "MULTIMODAL AI MEDIA",
    title: "Avatar Video & Voice Intelligence",
    referenceProject: "AvatarStudio & VRS",
    githubUrl: "https://github.com/rafi11122526-prog/VRS",
    description:
      "Applied media workflows integrating face detection, avatar processing, text-to-speech video pipelines, and browser-based voice recording with AI transcription & summaries.",
    highlights: [
      "Avatar framing, face detection & TTS synchronization",
      "Browser microphone capture & automated transcription",
      "Structured AI summary extraction from spoken audio",
    ],
    icon: VideoIcon,
  },
];

export default function AISolutions() {
  return (
    <section
      id="ai-solutions"
      aria-labelledby="ai-solutions-heading"
      className="border-b border-slate-800/70 bg-[#090D18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
              <SparklesIcon className="h-4 w-4" />
              <span>AI SOLUTIONS</span>
            </div>
            <h2
              id="ai-solutions-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Practical AI Systems Grounded in Real Software
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Applied LLM, RAG, document-extraction, and media-processing
              architectures built around deterministic checks, traceable outputs,
              and usable interfaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profileConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#101827] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View Public AI Repos</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <span>Discuss an AI Build</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {aiPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.id}
                className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#080B14] text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-md border border-slate-800 bg-[#080B14] px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-300">
                      {pillar.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                    {pillar.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs">
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    Built in: <span className="text-slate-200">{pillar.referenceProject}</span>
                  </span>
                  {pillar.githubUrl && (
                    <a
                      href={pillar.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-cyan-300 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Repo</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
