import Image from "next/image";
import { profileConfig } from "@/data/profile";
import { AwardIcon, CheckCircleIcon, LayersIcon } from "@/components/Icons";
import CertificationsShowcase from "@/components/CertificationsShowcase";

const workingPrinciples = [
  {
    title: "End-to-End Application Architecture",
    description:
      "Designing clean TypeScript frontends, structured Node.js/Express APIs, and local-first SQLite/Room persistence rather than fragile throwaway scripts.",
  },
  {
    title: "Grounded & Verifiable AI Systems",
    description:
      "Combining deterministic parsing and schema validation with RAG retrieval and source citations so business users can trust generated outputs.",
  },
  {
    title: "Practical Business Problem-Solving",
    description:
      "Choosing the right software platform—full-stack web, native Android, AI processing, or Excel automation—based on actual team workflows.",
  },
];

export default function About() {
  const { about, credential } = profileConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-slate-800/70 bg-[#090D18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
            {about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            {about.headline}
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Narrative & Core Specializations */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base leading-relaxed text-[#94A3B8]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-800/90 bg-[#101827]/70 p-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
                <LayersIcon className="h-4 w-4 text-[#3B82F6]" />
                <span>Core Specializations</span>
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {about.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Engineering Approach + NITSEP Credential */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-2xl p-6">
              <h3 className="text-base font-semibold text-[#F8FAFC]">
                Engineering Approach
              </h3>
              <div className="mt-5 space-y-4">
                {workingPrinciples.map((item) => (
                  <div
                    key={item.title}
                    className="border-l border-slate-700/80 pl-4"
                  >
                    <h4 className="text-sm font-semibold text-slate-100">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* NITSEP Certification Card */}
            <aside
              aria-label="Professional certification"
              className="rounded-2xl border border-blue-500/25 bg-gradient-to-b from-[#101827] to-[#0B111F] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <AwardIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                      {credential.program} Certification
                    </p>
                    <h3 className="text-base font-semibold text-[#F8FAFC]">
                      {credential.title}
                    </h3>
                  </div>
                </div>
                <span className="shrink-0 rounded-md border border-slate-700 bg-[#080B14] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]">
                  {credential.duration}
                </span>
              </div>

              <p className="mt-3 text-xs text-[#94A3B8]">
                Program: {credential.programFull} ({credential.program})
              </p>

              {credential.showHolderAttribution && (
                <div className="mt-4 rounded-xl border border-slate-800 bg-[#080B14]/80 px-4 py-3 text-xs space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#94A3B8]">Credential Holder:</span>
                    <span className="font-semibold text-[#F8FAFC]">
                      {credential.holderName}
                    </span>
                  </div>
                  <p className="border-t border-slate-800/80 pt-2 text-[11px] leading-relaxed text-[#94A3B8]">
                    {credential.transparencyNote}
                  </p>
                </div>
              )}

              {credential.showCertificateImage && credential.certificateImage && (
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-800">
                  <Image
                    src={credential.certificateImage}
                    alt={`${credential.program} ${credential.title} certificate issued to ${credential.holderName}`}
                    width={960}
                    height={680}
                    className="h-auto w-full object-cover"
                  />
                </div>
              )}
            </aside>
          </div>
        </div>

        <CertificationsShowcase />
      </div>
    </section>
  );
}
