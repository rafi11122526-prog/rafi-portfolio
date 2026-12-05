"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  certifications,
  digiSkillsVerifyUrl,
  type CertificationGroup,
} from "@/data/certifications";
import {
  ArrowUpRightIcon,
  AwardIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExternalLinkIcon,
} from "@/components/Icons";

type CertFilter = "All" | CertificationGroup;

const filterOptions: CertFilter[] = [
  "All",
  "AI & Data",
  "Business & Growth",
  "Communication & Core",
];

export default function CertificationsShowcase() {
  const [activeFilter, setActiveFilter] = useState<CertFilter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const visibleCerts = useMemo(
    () =>
      activeFilter === "All"
        ? certifications
        : certifications.filter((cert) => cert.group === activeFilter),
    [activeFilter]
  );

  const selectedCert =
    selectedIndex !== null ? visibleCerts[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleCerts.length
        );
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleCerts.length) % visibleCerts.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedIndex, visibleCerts.length]);

  function openCertificate(index: number, trigger: HTMLElement | null) {
    lastTriggerRef.current = trigger;
    setSelectedIndex(index);
  }

  return (
    <div id="certifications" className="mt-16 border-t border-slate-800/80 pt-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
            <AwardIcon className="h-4 w-4" />
            <span>VERIFIED TRAINING CERTIFICATES</span>
          </div>
          <h3 className="mt-2.5 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
            DigiSkills.pk Certifications ({certifications.length})
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
            Completed under the DigiSkills Training Program (Ignite &amp; Virtual
            University of Pakistan). All certificates are displayed unaltered as
            issued to{" "}
            <span className="font-medium text-slate-200">RAFIULLAH SHAH</span>{" "}
            and can be verified via{" "}
            <a
              href={digiSkillsVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-white"
            >
              digiskills.pk/verify
            </a>
            .
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter certificates by category"
          className="flex flex-wrap gap-2"
        >
          {filterOptions.map((option) => {
            const selected = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setSelectedIndex(null);
                  setActiveFilter(option);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-[#3B82F6] text-white"
                    : "border border-slate-800 bg-[#101827] text-[#94A3B8] hover:border-blue-500/40 hover:text-[#F8FAFC]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCerts.map((cert, index) => (
          <article
            key={cert.id}
            className="surface-card group flex flex-col overflow-hidden rounded-2xl"
          >
            <button
              type="button"
              onClick={(e) => openCertificate(index, e.currentTarget)}
              aria-label={`View ${cert.title} certificate`}
              className="relative aspect-[1684/1190] w-full overflow-hidden border-b border-slate-800/80 bg-white text-left"
            >
              <Image
                src={cert.imageSrc}
                alt={`${cert.title} certificate issued to ${cert.holderName} (ID: ${cert.certificateId})`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute top-2.5 right-2.5 rounded-md border border-slate-700/80 bg-[#080B14]/90 px-2 py-0.5 font-mono text-[10px] font-medium text-cyan-300 shadow-sm">
                ID: {cert.certificateId}
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  {cert.group}
                </p>
                <h4 className="mt-1 text-base font-semibold leading-snug text-[#F8FAFC]">
                  {cert.title}
                </h4>
                <p className="mt-1.5 text-xs text-[#94A3B8]">{cert.batch}</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3.5 text-xs">
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  Issued {cert.issueDate}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={cert.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                  >
                    <span>PDF</span>
                    <ExternalLinkIcon className="h-3 w-3" />
                  </a>
                  <button
                    type="button"
                    onClick={(e) => openCertificate(index, e.currentTarget)}
                    className="inline-flex items-center gap-1 font-semibold text-cyan-300 transition-colors hover:text-white"
                  >
                    <span>View</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060C]/88 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedIndex(null);
            }
          }}
        >
          <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0E1525] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0E1525]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  {selectedCert.issuer}
                </p>
                <h4
                  id="cert-modal-title"
                  className="mt-1 text-lg font-semibold text-[#F8FAFC] sm:text-xl"
                >
                  {selectedCert.title}
                </h4>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelectedIndex(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#101827] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="relative aspect-[1684/1190] w-full overflow-hidden rounded-xl border border-slate-800 bg-white">
                <Image
                  src={selectedCert.imageSrc}
                  alt={`${selectedCert.title} certificate issued to ${selectedCert.holderName}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              <div className="grid gap-3 rounded-xl border border-slate-800 bg-[#080B14]/80 p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <span className="block text-[#94A3B8]">Holder Name</span>
                  <span className="mt-0.5 block font-semibold text-[#F8FAFC]">
                    {selectedCert.holderName}
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Certificate ID</span>
                  <span className="mt-0.5 block font-mono font-semibold text-cyan-300">
                    {selectedCert.certificateId}
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Issue Date</span>
                  <span className="mt-0.5 block font-mono text-slate-200">
                    {selectedCert.issueDate}
                  </span>
                </div>
                <div>
                  <span className="block text-[#94A3B8]">Batch</span>
                  <span className="mt-0.5 block text-slate-200">
                    {selectedCert.batch}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous certificate"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleCerts.length) %
                          visibleCerts.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#101827] text-slate-200 hover:border-blue-500/50"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-xs text-[#94A3B8]">
                    {selectedIndex + 1} / {visibleCerts.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next certificate"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % visibleCerts.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#101827] text-slate-200 hover:border-blue-500/50"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedCert.pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#101827] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/50"
                  >
                    <span>Open Original PDF</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#3B82F6] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <span>Verify at digiskills.pk</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
