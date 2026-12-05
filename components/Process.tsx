import { processSteps } from "@/data/process";

export default function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
              DEVELOPMENT PROCESS
            </p>
            <h2
              id="process-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              A Structured Five-Step Delivery Workflow
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Clear communication, thoughtful architecture, and thorough
            validation at every stage.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <li
              key={step.number}
              className="surface-card relative flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-cyan-300">
                    {step.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 ml-3 bg-gradient-to-r from-blue-500/40 to-transparent"
                  />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-slate-200">
                  {step.description}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-[#94A3B8]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
