import { services, type ServiceIconKey } from "@/data/services";
import {
  CheckIcon,
  CodeIcon,
  CpuIcon,
  GlobeIcon,
  ShoppingBagIcon,
  SpreadsheetIcon,
  VideoIcon,
  type IconProps,
} from "@/components/Icons";
import type { ComponentType } from "react";

const serviceIconMap: Record<ServiceIconKey, ComponentType<IconProps>> = {
  web: GlobeIcon,
  ai: CpuIcon,
  commerce: ShoppingBagIcon,
  software: CodeIcon,
  video: VideoIcon,
  spreadsheet: SpreadsheetIcon,
};

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-slate-800/70 bg-[#090D18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
            SERVICES
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            Web Development, AI Systems &amp; Automation Services
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Focused on full-stack web products, AI-powered software, e-commerce
            storefronts, and native Android apps—with Excel automation and data
            analytics available as additional business support.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <article
                key={service.id}
                className="surface-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/25 bg-[#080B14] text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {service.badge && (
                        <span className="rounded-md border border-slate-700 bg-[#080B14] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                          {service.badge}
                        </span>
                      )}
                      <span className="font-mono text-xs font-medium text-slate-500">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-slate-800/80 pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-300"
                    >
                      <CheckIcon className="h-3.5 w-3.5 shrink-0 text-[#3B82F6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
