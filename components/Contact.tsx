"use client";

import { useState, type FormEvent } from "react";
import { profileConfig } from "@/data/profile";
import { services } from "@/data/services";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
} from "@/components/Icons";

export default function Contact() {
  const { contact } = profileConfig;
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [serviceType, setServiceType] = useState(services[0].title);
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  function buildBriefText(): string {
    return [
      `Name: ${name.trim() || "(Not provided)"}`,
      `Email: ${senderEmail.trim() || "(Not provided)"}`,
      `Area of Interest: ${serviceType}`,
      "",
      "Project Details:",
      message.trim() || "(No details entered)",
    ].join("\n");
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setStatusMessage(
        `Could not access clipboard automatically. Email address: ${contact.email}`
      );
    }
  }

  async function handleCopyBrief() {
    if (!message.trim()) {
      setStatusMessage("Please add a short description of your project first.");
      return;
    }
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setStatusMessage(
        "Project brief copied to clipboard. Paste it into your email or preferred messaging platform."
      );
    } catch {
      setStatusMessage(
        "Clipboard access was blocked by the browser. You can use Open Email Client instead."
      );
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setStatusMessage("Please enter your name and project details.");
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry: ${serviceType} — ${name.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatusMessage(
      "Opening your default email client with your prepared brief. No automatic server email was sent."
    );
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#090D18] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
            {contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl"
          >
            {contact.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            {contact.subheadline}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Column: Email & Configurable Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-[#080B14] text-cyan-300">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#94A3B8]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="block text-[13px] font-semibold text-[#F8FAFC] hover:text-cyan-300 break-words sm:text-sm"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <MailIcon className="h-3.5 w-3.5" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#080B14] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50"
                >
                  {copiedEmail ? (
                    <>
                      <CheckIcon className="h-3.5 w-3.5 text-cyan-300" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <CopyIcon className="h-3.5 w-3.5" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>

              {!contact.isEmailConfigured && (
                <p className="mt-3 font-mono text-[11px] text-amber-300/90">
                  Placeholder email active — update in data/profile.ts before
                  publishing.
                </p>
              )}
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F8FAFC]">
                  Platforms &amp; Channels
                </h3>
                <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  ACTIVE LINKS
                </span>
              </div>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Direct channels for project discussions, proposals, and quick
                follow-ups.
              </p>

              <ul className="mt-4 space-y-2.5">
                {contact.channels
                  .filter(
                    (channel) =>
                      channel.isConfigured || contact.showUnconfiguredChannels
                  )
                  .map((channel) => {
                    const isExternal =
                      channel.isConfigured && channel.id !== "email";
                    if (channel.isConfigured) {
                      return (
                        <li key={channel.id}>
                          <a
                            href={channel.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#080B14]/85 px-4 py-3 transition-colors hover:border-blue-500/40"
                          >
                            <div className="min-w-0 pr-2">
                              <p className="text-sm font-medium text-[#F8FAFC]">
                                {channel.label}
                              </p>
                              <p className="truncate font-mono text-[11px] text-cyan-300/90">
                                {channel.handleOrPlaceholder}
                              </p>
                              <p className="mt-0.5 text-xs text-[#94A3B8]">
                                {channel.description}
                              </p>
                            </div>
                            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-cyan-300" />
                          </a>
                        </li>
                      );
                    }

                    return (
                      <li
                        key={channel.id}
                        className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-[#080B14]/50 px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-slate-200">
                            {channel.label}
                          </p>
                          <p className="text-xs text-[#94A3B8]">
                            {channel.description}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-md border border-slate-700 bg-[#101827] px-2 py-1 font-mono text-[10px] text-[#94A3B8]">
                          Not Configured
                        </span>
                      </li>
                    );
                  })}
              </ul>
            </div>
          </div>

          {/* Right Column: Honest Project Brief Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#F8FAFC]">
                    Project Brief Builder
                  </h3>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Prepare a clear inquiry and launch it in your email client
                    or copy it directly.
                  </p>
                </div>
                <span className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
                  MAILTO / CLIPBOARD
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-service"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Service / Solution Type
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="Custom Consultation / Other">
                    Custom Consultation / Other
                  </option>
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Project Challenge or Goal
                </label>
                  <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your web application, AI/RAG integration, Android app, or business automation goal..."
                  className="mt-2 w-full rounded-xl border border-slate-700/80 bg-[#080B14] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <p className="mt-4 rounded-xl border border-slate-800 bg-[#080B14]/70 px-3.5 py-2.5 text-xs leading-relaxed text-[#94A3B8]">
                {contact.responseNote}
              </p>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-4 py-3 text-xs text-cyan-200"
                >
                  {statusMessage}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  <MailIcon className="h-4 w-4" />
                  <span>Open in Email Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#080B14] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50"
                >
                  <CopyIcon className="h-4 w-4" />
                  <span>Copy Brief</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
