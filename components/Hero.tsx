import { profileConfig } from "@/data/profile";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CodeIcon,
  CpuIcon,
  GitHubIcon,
  SmartphoneIcon,
} from "@/components/Icons";

const architectureStack = [
  {
    label: "Full-Stack Web & APIs",
    detail: "React, TypeScript, Next.js, Vite, Node.js, Express & SQLite",
    icon: CodeIcon,
    accent: "text-cyan-300",
  },
  {
    label: "AI & RAG Applications",
    detail: "Hybrid retrieval, local LLMs, document extraction & citations",
    icon: CpuIcon,
    accent: "text-blue-400",
  },
  {
    label: "Android, Media & Automation",
    detail: "Kotlin Jetpack Compose, AI video/voice & Excel BI systems",
    icon: SmartphoneIcon,
    accent: "text-cyan-300",
  },
];

export default function Hero() {
  const { brandName, roleTitle, hero, githubUrl } = profileConfig;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-architectural-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.08),transparent_50%)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left column: Primary Brand Positioning */}
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-500/25 bg-[#101827]/90 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-cyan-300">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]"
            />
            <span>{brandName.toUpperCase()} • {hero.eyebrow}</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {hero.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-500"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-[#101827]/80 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-cyan-400/50 hover:bg-[#101827]"
            >
              <span>{hero.secondaryCta.label}</span>
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1322] px-5 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-800/80 pt-6 text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-2">
              <CheckCircleIcon className="h-4 w-4 text-cyan-400" />
              <span>React, TypeScript &amp; Node.js</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircleIcon className="h-4 w-4 text-cyan-400" />
              <span>RAG &amp; AI Extraction Systems</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircleIcon className="h-4 w-4 text-cyan-400" />
              <span>Kotlin Android &amp; Business Automation</span>
            </span>
          </div>
        </div>

        {/* Right column: Engineering Profile & System Architecture Card */}
        <div className="lg:col-span-5">
          <div
            aria-label="Rafi Ullah software architecture overview"
            className="surface-glass relative rounded-2xl p-5 shadow-2xl"
          >
            {/* Window Chrome */}
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
                <span className="ml-2 font-mono text-[11px] text-[#94A3B8]">
                  rafi-ullah // engineering-stack
                </span>
              </div>
              <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-300">
                WEB &amp; AI DEV
              </span>
            </div>

            {/* Identity Header inside Workspace */}
            <div className="mt-4 rounded-xl border border-slate-800/90 bg-[#080B14]/85 p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-[#F8FAFC]">
                    {brandName}
                  </p>
                  <p className="mt-0.5 text-xs text-cyan-300">{roleTitle}</p>
                </div>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Rafi Ullah GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#101827] px-2.5 py-1.5 font-mono text-[10px] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>@rafi11122526-prog</span>
                </a>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                <div className="rounded-lg border border-slate-800 bg-[#0D1322] px-2 py-2">
                  <span className="block text-cyan-300">WEB SAAS</span>
                  <span className="mt-0.5 block text-[#94A3B8]">
                    DocuCleanse
                  </span>
                </div>
                <div className="rounded-lg border border-slate-800 bg-[#0D1322] px-2 py-2">
                  <span className="block text-blue-300">LOCAL RAG</span>
                  <span className="mt-0.5 block text-[#94A3B8]">
                    Offline AI
                  </span>
                </div>
                <div className="rounded-lg border border-slate-800 bg-[#0D1322] px-2 py-2">
                  <span className="block text-cyan-300">ANDROID</span>
                  <span className="mt-0.5 block text-[#94A3B8]">
                    PocketBiz
                  </span>
                </div>
              </div>
            </div>

            {/* Core Engineering Layers */}
            <div className="mt-4 space-y-2.5">
              {architectureStack.map((layer) => {
                const Icon = layer.icon;
                return (
                  <div
                    key={layer.label}
                    className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-[#0D1322]/90 px-3.5 py-3"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#101827]">
                      <Icon className={`h-4 w-4 ${layer.accent}`} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#F8FAFC]">
                        {layer.label}
                      </p>
                      <p className="text-xs text-[#94A3B8]">{layer.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
