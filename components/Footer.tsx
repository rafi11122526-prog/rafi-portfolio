import { profileConfig } from "@/data/profile";

export default function Footer() {
  const configuredLinks = profileConfig.contact.channels.filter(
    (ch) => ch.isConfigured
  );

  return (
    <footer className="border-t border-slate-800/80 bg-[#080B14] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-slate-800/80 pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/35 bg-[#101827] font-mono text-xs font-semibold text-cyan-300"
              >
                {profileConfig.initials}
              </span>
              <div>
                <p className="text-base font-semibold text-[#F8FAFC]">
                  {profileConfig.brandName}
                </p>
                <p className="font-mono text-[10px] text-cyan-300">
                  {profileConfig.roleTitle}
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#94A3B8]">
              {profileConfig.brandStatement}
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {profileConfig.contact.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-300">
              Sections
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-3 grid grid-cols-2 gap-2"
            >
              {profileConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-300">
              Direct Channels
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {configuredLinks.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  target={ch.id !== "email" ? "_blank" : undefined}
                  rel={ch.id !== "email" ? "noopener noreferrer" : undefined}
                  className="font-medium text-cyan-300 transition-colors hover:text-white"
                >
                  {ch.label}
                </a>
              ))}
            </div>
            <p className="mt-3 font-mono text-[11px] text-[#94A3B8]">
              <a
                href={`mailto:${profileConfig.contact.email}`}
                className="hover:text-cyan-300"
              >
                {profileConfig.contact.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {profileConfig.brandName}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
