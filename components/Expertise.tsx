import { skillCategories, type SkillCategoryId } from "@/data/skills";
import {
  BarChartIcon,
  CodeIcon,
  CpuIcon,
  SmartphoneIcon,
  type IconProps,
} from "@/components/Icons";
import type { ComponentType } from "react";

const categoryIconMap: Record<SkillCategoryId, ComponentType<IconProps>> = {
  "full-stack-web": CodeIcon,
  "ai-engineering": CpuIcon,
  "mobile-business": SmartphoneIcon,
  "automation-analytics": BarChartIcon,
};

export default function Expertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
              TECHNICAL EXPERTISE
            </p>
            <h2
              id="expertise-heading"
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Core Stack Demonstrated Across Real Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#94A3B8]">
            Technologies verified directly across full-stack web builds, AI/RAG
            applications, native Android software, and business automation tools.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => {
            const Icon = categoryIconMap[category.id];
            return (
              <article
                key={category.id}
                className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/25 bg-[#080B14] text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F8FAFC]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#94A3B8]">{category.tagline}</p>
                    </div>
                  </div>

                  <ul
                    aria-label={`${category.title} skills`}
                    className="mt-6 flex flex-wrap gap-2.5"
                  >
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center rounded-lg border border-slate-700/80 bg-[#080B14]/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500/40 hover:text-cyan-200">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
